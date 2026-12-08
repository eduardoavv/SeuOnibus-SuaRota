import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { OnibusService } from './onibus.service.js';
import { Onibus } from '../database/entities/onibus.entity.js';
import { StatusOnibus } from '../database/entities/enums.js';
describe('OnibusService - seguranÃ§a dos dados', () => {
  let service: OnibusService;
  const onibusRepositoryMock = {
    create: vi.fn(),
    save: vi.fn(),
    findAndCount: vi.fn(),
    findOneBy: vi.fn(),
    merge: vi.fn(),
    remove: vi.fn(),
  };
  const onibusFicticio = {
    id: 1,
    placa: 'ABC1234',
    identificacaoRFID: 'RFID-SECRETO-123',
    modelo: 'Ã”nibus escolar',
    status: StatusOnibus.ATIVO,
    rotaId: 2,
  };
  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        OnibusService,
        {
          provide: getRepositoryToken(Onibus),
          useValue: onibusRepositoryMock,
        },
      ],
    }).compile();
    service = module.get<OnibusService>(OnibusService);
    vi.clearAllMocks();
  });
  it('nÃ£o deve expor RFID ao criar Ã´nibus', async () => {
    onibusRepositoryMock.create.mockReturnValue({ ...onibusFicticio });
    onibusRepositoryMock.save.mockResolvedValue({ ...onibusFicticio });
    const resultado = await service.create({
      ...onibusFicticio,
    });
    expect(resultado).not.toHaveProperty('identificacaoRFID');
    expect(resultado).toHaveProperty('placa', 'ABC1234');
  });
  it('nÃ£o deve expor RFID na listagem', async () => {
    onibusRepositoryMock.findAndCount.mockResolvedValue([
      [{ ...onibusFicticio }],
      1,
    ]);
    const resultado = await service.findAll();
    expect(resultado.dados[0]).not.toHaveProperty('identificacaoRFID');
    expect(resultado.dados[0]).toHaveProperty('placa', 'ABC1234');
  });
  it('nÃ£o deve expor RFID na consulta por ID', async () => {
    onibusRepositoryMock.findOneBy.mockResolvedValue({
      ...onibusFicticio,
    });
    const resultado = await service.findOne(1);
    expect(resultado).not.toHaveProperty('identificacaoRFID');
    expect(resultado).toHaveProperty('id', 1);
  });
  it('nÃ£o deve expor RFID apÃ³s atualizar Ã´nibus', async () => {
    const onibus = { ...onibusFicticio };
    onibusRepositoryMock.findOneBy.mockResolvedValue(onibus);
    onibusRepositoryMock.merge.mockImplementation((entidade, dados) =>
      Object.assign(entidade, dados),
    );
    onibusRepositoryMock.save.mockImplementation(async (dados) => dados);
    const resultado = await service.update(1, {
      modelo: 'Novo modelo',
    });
    expect(resultado).not.toHaveProperty('identificacaoRFID');
    expect(resultado).toHaveProperty('modelo', 'Novo modelo');
  });
  it('nÃ£o deve expor RFID apÃ³s excluir Ã´nibus', async () => {
    const onibus = { ...onibusFicticio };
    onibusRepositoryMock.findOneBy.mockResolvedValue(onibus);
    onibusRepositoryMock.remove.mockResolvedValue(onibus);
    const resultado = await service.remove(1);
    expect(resultado).not.toHaveProperty('identificacaoRFID');
    expect(resultado).toHaveProperty('id', 1);
  });
});
