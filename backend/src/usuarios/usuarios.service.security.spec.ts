import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { UsuariosService } from './usuarios.service.js';
import { Usuario } from '../database/entities/usuario.entity.js';
describe('UsuariosService - seguranÃ§a dos dados', () => {
  let service: UsuariosService;
  const usuarioRepositoryMock = {
    find: vi.fn(),
    findOne: vi.fn(),
    findOneBy: vi.fn(),
    save: vi.fn(),
  };
  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UsuariosService,
        {
          provide: getRepositoryToken(Usuario),
          useValue: usuarioRepositoryMock,
        },
      ],
    }).compile();
    service = module.get<UsuariosService>(UsuariosService);
    vi.clearAllMocks();
  });
  it('nÃ£o deve retornar senha na listagem de usuÃ¡rios', async () => {
    usuarioRepositoryMock.find.mockResolvedValue([
      {
        id: 1,
        nome: 'Emerson',
        email: 'emerson@email.com',
        senha: '$2b$10$hashficticio',
        tipo: 'ALUNO',
      },
    ]);
    const resultado = await service.listar();
    expect(resultado[0]).not.toHaveProperty('senha');
    expect(resultado[0]).toEqual({
      id: 1,
      nome: 'Emerson',
      email: 'emerson@email.com',
      tipo: 'ALUNO',
    });
  });
  it('nÃ£o deve retornar senha ao buscar usuÃ¡rio por ID', async () => {
    usuarioRepositoryMock.findOne.mockResolvedValue({
      id: 1,
      nome: 'Emerson',
      email: 'emerson@email.com',
      senha: '$2b$10$hashficticio',
      tipo: 'ALUNO',
    });
    const resultado = await service.buscarPorId(1);
    expect(resultado).not.toHaveProperty('senha');
    expect(resultado).toEqual({
      id: 1,
      nome: 'Emerson',
      email: 'emerson@email.com',
      tipo: 'ALUNO',
    });
  });
  it('nÃ£o deve retornar senha apÃ³s atualizar usuÃ¡rio', async () => {
    const usuario = {
      id: 1,
      nome: 'Emerson',
      email: 'emerson@email.com',
      senha: '$2b$10$hashficticio',
      tipo: 'ALUNO',
    };
    usuarioRepositoryMock.findOneBy.mockResolvedValue(usuario);
    usuarioRepositoryMock.save.mockImplementation(async (dados) => dados);
    const resultado = await service.atualizar(1, {
      nome: 'Emerson Sousa',
    });
    expect(resultado).not.toHaveProperty('senha');
    expect(resultado).toEqual({
      id: 1,
      nome: 'Emerson Sousa',
      email: 'emerson@email.com',
      tipo: 'ALUNO',
    });
  });
});
