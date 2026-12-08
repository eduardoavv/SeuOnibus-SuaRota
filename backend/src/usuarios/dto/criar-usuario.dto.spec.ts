
import { describe, it, expect } from 'vitest';
import { validate } from 'class-validator';
import { CriarUsuarioDto } from './criar-usuario.dto.js';
import { TipoUsuario } from '../../database/entities/enums.js';

describe('CriarUsuarioDto', () => {
  it('deve aceitar dados válidos', async () => {
    const dto = Object.assign(new CriarUsuarioDto(), {
      nome: 'Emerson',
      email: 'emerson@email.com',
      senha: '123456',
      tipo: TipoUsuario.ALUNO,
    });

    const erros = await validate(dto);

    expect(erros).toHaveLength(0);
  });

  it('deve rejeitar nome vazio', async () => {
    const dto = Object.assign(new CriarUsuarioDto(), {
      nome: '',
      email: 'emerson@email.com',
      senha: '123456',
      tipo: TipoUsuario.ALUNO,
    });

    const erros = await validate(dto);

    expect(erros.some((erro) => erro.property === 'nome')).toBe(true);
  });

  it('deve rejeitar email inválido', async () => {
    const dto = Object.assign(new CriarUsuarioDto(), {
      nome: 'Emerson',
      email: 'email-invalido',
      senha: '123456',
      tipo: TipoUsuario.ALUNO,
    });

    const erros = await validate(dto);

    expect(erros.some((erro) => erro.property === 'email')).toBe(true);
  });

  it('deve rejeitar senha com menos de 6 caracteres', async () => {
    const dto = Object.assign(new CriarUsuarioDto(), {
      nome: 'Emerson',
      email: 'emerson@email.com',
      senha: '123',
      tipo: TipoUsuario.ALUNO,
    });

    const erros = await validate(dto);

    expect(erros.some((erro) => erro.property === 'senha')).toBe(true);
  });

  it('deve rejeitar tipo de usuário inválido', async () => {
    const dto = Object.assign(new CriarUsuarioDto(), {
      nome: 'Emerson',
      email: 'emerson@email.com',
      senha: '123456',
      tipo: 'SUPER_ADMIN',
    });

    const erros = await validate(dto);

    expect(erros.some((erro) => erro.property === 'tipo')).toBe(true);
  });
});
