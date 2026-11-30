
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { ForbiddenException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { RolesGuard } from './roles.guard.js';
import { TipoUsuario } from '../database/entities/enums.js';

describe('RolesGuard', () => {
  let guard: RolesGuard;
  let reflector: Reflector;

  beforeEach(() => {
    reflector = {
      getAllAndOverride: vi.fn(),
    } as unknown as Reflector;

    guard = new RolesGuard(reflector);
  });

  function criarContexto(tipo?: TipoUsuario) {
    return {
      getHandler: vi.fn(),
      getClass: vi.fn(),
      switchToHttp: () => ({
        getRequest: () => ({
          user: tipo ? { id: 1, email: 'teste@email.com', tipo } : undefined,
        }),
      }),
    } as any;
  }

  it('deve permitir acesso quando não existem perfis exigidos', () => {
    vi.mocked(reflector.getAllAndOverride).mockReturnValue(undefined);

    expect(guard.canActivate(criarContexto())).toBe(true);
  });

  it('deve permitir acesso ao ADMIN', () => {
    vi.mocked(reflector.getAllAndOverride).mockReturnValue([
      TipoUsuario.ADMIN,
    ]);

    expect(guard.canActivate(criarContexto(TipoUsuario.ADMIN))).toBe(true);
  });

  it('deve bloquear acesso do ALUNO à rota de ADMIN', () => {
    vi.mocked(reflector.getAllAndOverride).mockReturnValue([
      TipoUsuario.ADMIN,
    ]);

    expect(() =>
      guard.canActivate(criarContexto(TipoUsuario.ALUNO)),
    ).toThrow(ForbiddenException);
  });

  it('deve bloquear acesso do RESPONSAVEL à rota de ADMIN', () => {
    vi.mocked(reflector.getAllAndOverride).mockReturnValue([
      TipoUsuario.ADMIN,
    ]);

    expect(() =>
      guard.canActivate(criarContexto(TipoUsuario.RESPONSAVEL)),
    ).toThrow(ForbiddenException);
  });

  it('deve bloquear acesso sem usuário autenticado', () => {
    vi.mocked(reflector.getAllAndOverride).mockReturnValue([
      TipoUsuario.ADMIN,
    ]);

    expect(() => guard.canActivate(criarContexto())).toThrow(
      ForbiddenException,
    );
  });
});
