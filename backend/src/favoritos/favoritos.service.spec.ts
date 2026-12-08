
import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { NotFoundException, ConflictException } from '@nestjs/common';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { FavoritosService } from './favoritos.service.js';
import { UsuarioFavoritaRota } from '../database/entities/usuario-favorita-rota.entity.js';
import { Rota } from '../database/entities/rota.entity.js';

describe('FavoritosService - segurança e regras de negócio', () => {
  let service: FavoritosService;

  const favoritosRepositoryMock = {
    find: vi.fn(),
    findOneBy: vi.fn(),
    create: vi.fn(),
    save: vi.fn(),
    remove: vi.fn(),
  };

  const rotasRepositoryMock = {
    findOneBy: vi.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        FavoritosService,
        {
          provide: getRepositoryToken(UsuarioFavoritaRota),
          useValue: favoritosRepositoryMock,
        },
        {
          provide: getRepositoryToken(Rota),
          useValue: rotasRepositoryMock,
        },
      ],
    }).compile();

    service = module.get<FavoritosService>(FavoritosService);

    vi.clearAllMocks();
  });

  it('deve criar um favorito para o usuário informado', async () => {
    rotasRepositoryMock.findOneBy.mockResolvedValue({ id: 10 });
    favoritosRepositoryMock.findOneBy.mockResolvedValue(null);

    favoritosRepositoryMock.create.mockImplementation((dados) => dados);

    favoritosRepositoryMock.save.mockImplementation(async (dados) => ({
      ...dados,
      criadoEm: new Date(),
    }));

    const resultado = await service.criar(1, 10);

    expect(favoritosRepositoryMock.create).toHaveBeenCalledWith({
      usuarioId: 1,
      rotaId: 10,
      notificarAtraso: true,
    });

    expect(resultado.usuarioId).toBe(1);
    expect(resultado.rotaId).toBe(10);
  });

  it('deve listar somente os favoritos do usuário informado', async () => {
    favoritosRepositoryMock.find.mockResolvedValue([]);

    await service.listar(2);

    expect(favoritosRepositoryMock.find).toHaveBeenCalledWith({
      where: { usuarioId: 2 },
      relations: { rota: true },
      order: { criadoEm: 'DESC' },
    });
  });

  it('não deve permitir alterar favorito pertencente a outro usuário', async () => {
    favoritosRepositoryMock.findOneBy.mockResolvedValue(null);

    await expect(
      service.atualizarNotificacao(2, 10, false),
    ).rejects.toThrow(NotFoundException);

    expect(favoritosRepositoryMock.save).not.toHaveBeenCalled();
  });

  it('não deve permitir remover favorito pertencente a outro usuário', async () => {
    favoritosRepositoryMock.findOneBy.mockResolvedValue(null);

    await expect(
      service.remover(2, 10),
    ).rejects.toThrow(NotFoundException);

    expect(favoritosRepositoryMock.remove).not.toHaveBeenCalled();
  });

  it('não deve cadastrar favorito para uma rota inexistente', async () => {
    rotasRepositoryMock.findOneBy.mockResolvedValue(null);

    await expect(
      service.criar(1, 999),
    ).rejects.toThrow(NotFoundException);

    expect(favoritosRepositoryMock.save).not.toHaveBeenCalled();
  });

  it('não deve permitir cadastrar a mesma rota duas vezes para o usuário', async () => {
    rotasRepositoryMock.findOneBy.mockResolvedValue({ id: 10 });

    favoritosRepositoryMock.findOneBy.mockResolvedValue({
      usuarioId: 1,
      rotaId: 10,
    });

    await expect(
      service.criar(1, 10),
    ).rejects.toThrow(ConflictException);

    expect(favoritosRepositoryMock.save).not.toHaveBeenCalled();
  });

  it('deve permitir atualizar a notificação do próprio favorito', async () => {
    const favorito = {
      usuarioId: 1,
      rotaId: 10,
      notificarAtraso: true,
    };

    favoritosRepositoryMock.findOneBy.mockResolvedValue(favorito);

    favoritosRepositoryMock.save.mockImplementation(async (dados) => dados);

    const resultado = await service.atualizarNotificacao(1, 10, false);

    expect(resultado.notificarAtraso).toBe(false);
    expect(favoritosRepositoryMock.save).toHaveBeenCalled();
  });

  it('deve permitir remover o próprio favorito', async () => {
    const favorito = {
      usuarioId: 1,
      rotaId: 10,
      notificarAtraso: true,
    };

    favoritosRepositoryMock.findOneBy.mockResolvedValue(favorito);
    favoritosRepositoryMock.remove.mockResolvedValue(favorito);

    const resultado = await service.remover(1, 10);

    expect(favoritosRepositoryMock.remove).toHaveBeenCalledWith(favorito);
    expect(resultado.mensagem).toBe('Favorito removido com sucesso.');
  });
});
