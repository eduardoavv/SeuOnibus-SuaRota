
import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { UsuarioFavoritaRota } from '../database/entities/usuario-favorita-rota.entity.js';
import { Rota } from '../database/entities/rota.entity.js';

@Injectable()
export class FavoritosService {
  constructor(
    @InjectRepository(UsuarioFavoritaRota)
    private readonly favoritosRepository: Repository<UsuarioFavoritaRota>,

    @InjectRepository(Rota)
    private readonly rotasRepository: Repository<Rota>,
  ) {}

  async criar(usuarioId: number, rotaId: number) {
    const rota = await this.rotasRepository.findOneBy({
      id: rotaId,
    });

    if (!rota) {
      throw new NotFoundException('Rota não encontrada.');
    }

    const existente = await this.favoritosRepository.findOneBy({
      usuarioId,
      rotaId,
    });

    if (existente) {
      throw new ConflictException('Essa rota já está nos favoritos.');
    }

    const favorito = this.favoritosRepository.create({
      usuarioId,
      rotaId,
      notificarAtraso: true,
    });

    const salvo = await this.favoritosRepository.save(favorito);

    return {
      usuarioId: salvo.usuarioId,
      rotaId: salvo.rotaId,
      notificarAtraso: salvo.notificarAtraso,
      criadoEm: salvo.criadoEm,
    };
  }

  async listar(usuarioId: number) {
    const favoritos = await this.favoritosRepository.find({
      where: { usuarioId },
      relations: { rota: true },
      order: { criadoEm: 'DESC' },
    });

    return favoritos.map((favorito) => ({
      rotaId: favorito.rotaId,
      nome: favorito.rota.nome,
      descricao: favorito.rota.descricao,
      notificarAtraso: favorito.notificarAtraso,
      criadoEm: favorito.criadoEm,
    }));
  }

  async atualizarNotificacao(
    usuarioId: number,
    rotaId: number,
    notificarAtraso: boolean,
  ) {
    const favorito = await this.buscarFavorito(usuarioId, rotaId);

    favorito.notificarAtraso = notificarAtraso;

    const atualizado = await this.favoritosRepository.save(favorito);

    return {
      usuarioId: atualizado.usuarioId,
      rotaId: atualizado.rotaId,
      notificarAtraso: atualizado.notificarAtraso,
    };
  }

  async remover(usuarioId: number, rotaId: number) {
    const favorito = await this.buscarFavorito(usuarioId, rotaId);

    await this.favoritosRepository.remove(favorito);

    return { mensagem: 'Favorito removido com sucesso.' };
  }

  private async buscarFavorito(
    usuarioId: number,
    rotaId: number,
  ) {
    const favorito = await this.favoritosRepository.findOneBy({
      usuarioId,
      rotaId,
    });

    if (!favorito) {
      throw new NotFoundException('Favorito não encontrado.');
    }

    return favorito;
  }
}
