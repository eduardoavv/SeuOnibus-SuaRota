
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { UnauthorizedException } from '@nestjs/common';
import { AuthService } from './auth.service.js';

describe('AuthService', () => {
  let authService: AuthService;

  const usuariosServiceMock = {
  verificarSenha: vi.fn(),
  buscarPorEmail: vi.fn(),
  };

  const jwtServiceMock = {
    signAsync: vi.fn(),
  };

  beforeEach(() => {
    vi.clearAllMocks();

    authService = new AuthService(
      usuariosServiceMock as any,
      jwtServiceMock as any,
    );
  });

  it('deve realizar login e retornar token JWT', async () => {
    const usuario = {
      id: 1,
      nome: 'Emerson',
      email: 'emerson@email.com',
      tipo: 'ALUNO',
    };

    usuariosServiceMock.verificarSenha.mockResolvedValue(true);
    usuariosServiceMock.buscarPorEmail.mockResolvedValue(usuario);
    jwtServiceMock.signAsync.mockResolvedValue('token-teste');

    const resultado = await authService.login(
      'emerson@email.com',
      '123456',
    );

    expect(resultado.access_token).toBe('token-teste');
    expect(resultado.usuario).toEqual(usuario);
    expect(jwtServiceMock.signAsync).toHaveBeenCalledWith({
      sub: 1,
      email: 'emerson@email.com',
      tipo: 'ALUNO',
    });
  });

  it('deve rejeitar login com senha inválida', async () => {
    usuariosServiceMock.verificarSenha.mockResolvedValue(false);

    await expect(
      authService.login('emerson@email.com', 'senhaerrada'),
    ).rejects.toThrow(UnauthorizedException);

    expect(usuariosServiceMock.buscarPorEmail).not.toHaveBeenCalled();
  });

  it('deve rejeitar login quando usuário não for encontrado', async () => {
    usuariosServiceMock.verificarSenha.mockResolvedValue(true);
    usuariosServiceMock.buscarPorEmail.mockResolvedValue(null);
    await expect(
      authService.login('emerson@email.com', '123456'),
    ).rejects.toThrow(UnauthorizedException);
  });
});
