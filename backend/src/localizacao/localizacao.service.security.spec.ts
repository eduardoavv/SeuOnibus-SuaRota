import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { LocalizacaoService } from './localizacao.service.js';
import { Localizacao } from '../database/entities/localizacao.entity.js';
import { Onibus } from '../database/entities/onibus.entity.js';
import { StatusOnibus } from '../database/entities/enums.js';
describe('LocalizacaoService - segurança dos dados', () => {
  let service: LocalizacaoService;
  const localizacaoRepositoryMock = {
    create: vi.fn(),
    save: vi.fn(),
    findOne: vi.fn(),
    findAndCount: vi.fn(),
    merge: vi.fn(),
    remove: vi.fn(),
  };
  const onibusRepositoryMock = {
    findOneBy: vi.fn(),
  };
  const onibusFicticio = {
    id: 1,
    placa: 'ABC1234',
    identificacaoRFID: 'RFID-SECRETO-123',
    modelo: 'Ônibus escolar',
    status: StatusOnibus.ATIVO,
    rotaId: 2,
  };
  const localizacaoFicticia = {
    id: 10,
    latitude: -8.2835,
    longitude: -35.9765,
    registradaEm: new Date('2026-11-28T12:00:00'),
    onibusId: 1,
    onibus: { ...onibusFicticio },
  };
  beforeEach(async () => {
    vi.clearAllMocks();
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        LocalizacaoService,
        {
          provide: getRepositoryToken(Localizacao),
          useValue: localizacaoRepositoryMock,
        },
        {
          provide: getRepositoryToken(Onibus),
          useValue: onibusRepositoryMock,
        },
      ],
    }).compile();
    service = module.get<LocalizacaoService>(LocalizacaoService);
  });
  it('não deve expor RFID ao criar localização', async () => {
    onibusRepositoryMock.findOneBy.mockResolvedValue(onibusFicticio);
    localizacaoRepositoryMock.create.mockReturnValue({
      ...localizacaoFicticia,
    });
    localizacaoRepositoryMock.save.mockResolvedValue({
      ...localizacaoFicticia,
    });
    const resultado = await service.create({
      latitude: -8.2835,
      longitude: -35.9765,
      onibusId: 1,
    });
    expect(resultado).not.toHaveProperty('onibus.identificacaoRFID');
    expect(resultado.onibusId).toBe(1);
  });
  it('não deve expor RFID ao criar localização por RFID', async () => {
    onibusRepositoryMock.findOneBy.mockResolvedValue(onibusFicticio);
    localizacaoRepositoryMock.create.mockReturnValue({
      ...localizacaoFicticia,
    });
    localizacaoRepositoryMock.save.mockResolvedValue({
      ...localizacaoFicticia,
    });
    const resultado = await service.createByRfid({
      identificacaoRFID: 'RFID-SECRETO-123',
      latitude: -8.2835,
      longitude: -35.9765,
    });
    expect(resultado).not.toHaveProperty('onibus.identificacaoRFID');
  });
  it('não deve expor RFID na listagem de localizações', async () => {
    localizacaoRepositoryMock.findAndCount.mockResolvedValue([
      [{ ...localizacaoFicticia }],
      1,
    ]);
    const resultado = await service.findAll();
    expect(resultado.dados[0]).not.toHaveProperty(
      'onibus.identificacaoRFID',
    );
    expect(resultado.dados[0].onibus).toHaveProperty('placa', 'ABC1234');
  });
  it('não deve expor RFID ao consultar localização por ID', async () => {
    localizacaoRepositoryMock.findOne.mockResolvedValue({
      ...localizacaoFicticia,
    });
    const resultado = await service.findOne(10);
    expect(resultado).not.toHaveProperty('onibus.identificacaoRFID');
    expect(resultado.onibus).toHaveProperty('id', 1);
  });
  it('não deve expor RFID ao consultar a última localização por RFID', async () => {
    onibusRepositoryMock.findOneBy.mockResolvedValue(onibusFicticio);
    localizacaoRepositoryMock.findOne.mockResolvedValue({
      ...localizacaoFicticia,
    });
    const resultado = await service.findLatestByRfid(
      'RFID-SECRETO-123',
    );
    expect(resultado).not.toHaveProperty('onibus.identificacaoRFID');
    expect(resultado.onibus).toHaveProperty('placa', 'ABC1234');
  });
  it('não deve expor RFID após atualizar localização', async () => {
    localizacaoRepositoryMock.findOne.mockResolvedValue({
      ...localizacaoFicticia,
    });
    localizacaoRepositoryMock.merge.mockImplementation(
      (entidade, dados) => Object.assign(entidade, dados),
    );
    localizacaoRepositoryMock.save.mockImplementation(
      async (dados) => dados,
    );
    const resultado = await service.update(10, {
      latitude: -8.3,
    });
    expect(resultado).not.toHaveProperty('onibus.identificacaoRFID');
  });
  it('não deve expor RFID após excluir localização', async () => {
    localizacaoRepositoryMock.findOne.mockResolvedValue({
      ...localizacaoFicticia,
    });
    localizacaoRepositoryMock.remove.mockResolvedValue(
      localizacaoFicticia,
    );
    const resultado = await service.remove(10);
    expect(resultado).not.toHaveProperty('onibus.identificacaoRFID');
  });
});
