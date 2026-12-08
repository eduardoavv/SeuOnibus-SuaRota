
import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Localizacao } from '../database/entities/localizacao.entity.js';
import { Onibus } from '../database/entities/onibus.entity.js';
import { CreateLocalizacaoDto } from './dto/create-localizacao.dto.js';
import { UpdateLocalizacaoDto } from './dto/update-localizacao.dto.js';
import { CreateLocalizacaoRfidDto } from './dto/create-localizacao-rfid.dto.js';

interface FiltrosLocalizacao {
  page?: string;
  limit?: string;
  onibusId?: string;
}

type OnibusResposta = Pick<
  Onibus,
  'id' | 'placa' | 'modelo' | 'status' | 'rotaId'
>;

type LocalizacaoResposta = Pick<
  Localizacao,
  'id' | 'latitude' | 'longitude' | 'registradaEm' | 'onibusId'
> & {
  onibus?: OnibusResposta;
};

@Injectable()
export class LocalizacaoService {
  constructor(
    @InjectRepository(Localizacao)
    private readonly localizacaoRepository: Repository<Localizacao>,

    @InjectRepository(Onibus)
    private readonly onibusRepository: Repository<Onibus>,
  ) {}

  private paraResposta(
    localizacao: Localizacao,
  ): LocalizacaoResposta {
    const resposta: LocalizacaoResposta = {
      id: localizacao.id,
      latitude: localizacao.latitude,
      longitude: localizacao.longitude,
      registradaEm: localizacao.registradaEm,
      onibusId: localizacao.onibusId,
    };

    if (localizacao.onibus) {
      resposta.onibus = {
        id: localizacao.onibus.id,
        placa: localizacao.onibus.placa,
        modelo: localizacao.onibus.modelo,
        status: localizacao.onibus.status,
        rotaId: localizacao.onibus.rotaId,
      };
    }

    return resposta;
  }

  private async buscarEntidade(id: number): Promise<Localizacao> {
    const localizacao = await this.localizacaoRepository.findOne({
      where: { id },
      relations: { onibus: true },
    });

    if (!localizacao) {
      throw new NotFoundException('Localização não encontrada');
    }

    return localizacao;
  }

  async create(data: CreateLocalizacaoDto) {
    const onibus = await this.onibusRepository.findOneBy({
      id: data.onibusId,
    });

    if (!onibus) {
      throw new NotFoundException('Ônibus não encontrado');
    }

    const localizacao = this.localizacaoRepository.create({
      ...data,
      onibus,
    });

    const salva = await this.localizacaoRepository.save(localizacao);

    return this.paraResposta(salva);
  }

  async createByRfid(data: CreateLocalizacaoRfidDto) {
    const onibus = await this.onibusRepository.findOneBy({
      identificacaoRFID: data.identificacaoRFID,
    });

    if (!onibus) {
      throw new NotFoundException(
        'Ônibus não encontrado para esse RFID',
      );
    }

    const localizacao = this.localizacaoRepository.create({
      latitude: data.latitude,
      longitude: data.longitude,
      onibusId: onibus.id,
      onibus,
    });

    const salva = await this.localizacaoRepository.save(localizacao);

    return this.paraResposta(salva);
  }

  async findLatestByRfid(identificacaoRFID: string) {
    const onibus = await this.onibusRepository.findOneBy({
      identificacaoRFID,
    });

    if (!onibus) {
      throw new NotFoundException(
        'Ônibus não encontrado para esse RFID',
      );
    }

    const localizacao = await this.localizacaoRepository.findOne({
      where: { onibusId: onibus.id },
      relations: { onibus: true },
      order: { registradaEm: 'DESC' },
    });

    if (!localizacao) {
      throw new NotFoundException(
        'Nenhuma localização encontrada para esse ônibus',
      );
    }

    return this.paraResposta(localizacao);
  }

  async findAll(filtros: FiltrosLocalizacao = {}) {
    const page =
      filtros.page === undefined ? 1 : Number(filtros.page);

    const limit =
      filtros.limit === undefined ? 10 : Number(filtros.limit);

    if (
      !Number.isInteger(page) ||
      !Number.isInteger(limit) ||
      page < 1 ||
      limit < 1 ||
      limit > 100
    ) {
      throw new BadRequestException(
        'Página e limite devem ser números inteiros positivos. O limite máximo é 100.',
      );
    }

    let onibusId: number | undefined;

    if (filtros.onibusId !== undefined) {
      onibusId = Number(filtros.onibusId);

      if (!Number.isInteger(onibusId) || onibusId < 1) {
        throw new BadRequestException(
          'O ID do ônibus deve ser um número inteiro positivo.',
        );
      }
    }

    const where = onibusId !== undefined ? { onibusId } : {};

    const [dados, total] =
      await this.localizacaoRepository.findAndCount({
        where,
        relations: { onibus: true },
        skip: (page - 1) * limit,
        take: limit,
        order: { registradaEm: 'DESC' },
      });

    return {
      dados: dados.map((localizacao) =>
        this.paraResposta(localizacao),
      ),
      total,
      pagina: page,
      limite: limit,
      totalPaginas: Math.ceil(total / limit),
    };
  }

  async findOne(id: number) {
    const localizacao = await this.buscarEntidade(id);

    return this.paraResposta(localizacao);
  }

  async update(id: number, data: UpdateLocalizacaoDto) {
    const localizacao = await this.buscarEntidade(id);

    if (data.onibusId !== undefined) {
      const onibus = await this.onibusRepository.findOneBy({
        id: data.onibusId,
      });

      if (!onibus) {
        throw new NotFoundException('Ônibus não encontrado');
      }

      localizacao.onibus = onibus;
    }

    this.localizacaoRepository.merge(localizacao, data);

    const atualizada =
      await this.localizacaoRepository.save(localizacao);

    return this.paraResposta(atualizada);
  }

  async remove(id: number) {
    const localizacao = await this.buscarEntidade(id);

    await this.localizacaoRepository.remove(localizacao);

    return this.paraResposta(localizacao);
  }
}
