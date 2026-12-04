import 'reflect-metadata';
import { ExecutionContext } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { describe, expect, it } from 'vitest';
import { RolesGuard } from './roles.guard.js';
import { TipoUsuario } from '../database/entities/enums.js';
import { OnibusController } from '../onibus/onibus.controller.js';
import { ParadasController } from '../paradas/paradas.controller.js';
import { RotasController } from '../rotas/rotas.controller.js';
import { LocalizacaoController } from '../localizacao/localizacao.controller.js';
import { UsuariosController } from '../usuarios/usuarios.controller.js';
import { FavoritosController } from '../favoritos/favoritos.controller.js';
import { AuthController } from './auth.controller.js';

type PapelTeste = TipoUsuario | 'ANONIMO';

interface CasoMatriz {
  modulo: string;
  metodoHttp: string;
  rota: string;
  controller: new (...args: any[]) => unknown;
  handler: string;
  exigeJwt: boolean;
  permitidos: PapelTeste[];
}

const TODOS_PAPEIS: PapelTeste[] = [
  'ANONIMO',
  TipoUsuario.ALUNO,
  TipoUsuario.RESPONSAVEL,
  TipoUsuario.PASSAGEIRO,
  TipoUsuario.ADMIN,
];

const AUTENTICADOS: PapelTeste[] = [
  TipoUsuario.ALUNO,
  TipoUsuario.RESPONSAVEL,
  TipoUsuario.PASSAGEIRO,
  TipoUsuario.ADMIN,
];

const MATRIZ_ACESSO: CasoMatriz[] = [
  { modulo: 'Auth', metodoHttp: 'POST', rota: '/auth/login', controller: AuthController, handler: 'login', exigeJwt: false, permitidos: TODOS_PAPEIS },

  { modulo: 'Usuarios', metodoHttp: 'POST', rota: '/usuarios', controller: UsuariosController, handler: 'criar', exigeJwt: false, permitidos: TODOS_PAPEIS },
  { modulo: 'Usuarios', metodoHttp: 'GET', rota: '/usuarios', controller: UsuariosController, handler: 'listar', exigeJwt: true, permitidos: [TipoUsuario.ADMIN] },
  { modulo: 'Usuarios', metodoHttp: 'GET', rota: '/usuarios/:id', controller: UsuariosController, handler: 'buscarPorId', exigeJwt: true, permitidos: [TipoUsuario.ADMIN] },
  { modulo: 'Usuarios', metodoHttp: 'PUT', rota: '/usuarios/:id', controller: UsuariosController, handler: 'atualizar', exigeJwt: true, permitidos: [TipoUsuario.ADMIN] },
  { modulo: 'Usuarios', metodoHttp: 'DELETE', rota: '/usuarios/:id', controller: UsuariosController, handler: 'excluir', exigeJwt: true, permitidos: [TipoUsuario.ADMIN] },

  { modulo: 'Onibus', metodoHttp: 'GET', rota: '/onibus', controller: OnibusController, handler: 'findAll', exigeJwt: false, permitidos: TODOS_PAPEIS },
  { modulo: 'Onibus', metodoHttp: 'GET', rota: '/onibus/:id', controller: OnibusController, handler: 'findOne', exigeJwt: false, permitidos: TODOS_PAPEIS },
  { modulo: 'Onibus', metodoHttp: 'POST', rota: '/onibus', controller: OnibusController, handler: 'create', exigeJwt: true, permitidos: [TipoUsuario.ADMIN] },
  { modulo: 'Onibus', metodoHttp: 'PATCH', rota: '/onibus/:id', controller: OnibusController, handler: 'update', exigeJwt: true, permitidos: [TipoUsuario.ADMIN] },
  { modulo: 'Onibus', metodoHttp: 'DELETE', rota: '/onibus/:id', controller: OnibusController, handler: 'remove', exigeJwt: true, permitidos: [TipoUsuario.ADMIN] },

  { modulo: 'Paradas', metodoHttp: 'GET', rota: '/paradas', controller: ParadasController, handler: 'findAll', exigeJwt: false, permitidos: TODOS_PAPEIS },
  { modulo: 'Paradas', metodoHttp: 'GET', rota: '/paradas/:id', controller: ParadasController, handler: 'findOne', exigeJwt: false, permitidos: TODOS_PAPEIS },
  { modulo: 'Paradas', metodoHttp: 'POST', rota: '/paradas', controller: ParadasController, handler: 'create', exigeJwt: true, permitidos: [TipoUsuario.ADMIN] },
  { modulo: 'Paradas', metodoHttp: 'PUT', rota: '/paradas/:id', controller: ParadasController, handler: 'update', exigeJwt: true, permitidos: [TipoUsuario.ADMIN] },
  { modulo: 'Paradas', metodoHttp: 'DELETE', rota: '/paradas/:id', controller: ParadasController, handler: 'remove', exigeJwt: true, permitidos: [TipoUsuario.ADMIN] },

  { modulo: 'Rotas', metodoHttp: 'GET', rota: '/rotas', controller: RotasController, handler: 'findAll', exigeJwt: false, permitidos: TODOS_PAPEIS },
  { modulo: 'Rotas', metodoHttp: 'GET', rota: '/rotas/:id', controller: RotasController, handler: 'findOne', exigeJwt: false, permitidos: TODOS_PAPEIS },
  { modulo: 'Rotas', metodoHttp: 'POST', rota: '/rotas', controller: RotasController, handler: 'create', exigeJwt: true, permitidos: [TipoUsuario.ADMIN] },
  { modulo: 'Rotas', metodoHttp: 'PUT', rota: '/rotas/:id', controller: RotasController, handler: 'update', exigeJwt: true, permitidos: [TipoUsuario.ADMIN] },
  { modulo: 'Rotas', metodoHttp: 'DELETE', rota: '/rotas/:id', controller: RotasController, handler: 'remove', exigeJwt: true, permitidos: [TipoUsuario.ADMIN] },

  { modulo: 'Localizacao', metodoHttp: 'GET', rota: '/localizacoes', controller: LocalizacaoController, handler: 'findAll', exigeJwt: true, permitidos: AUTENTICADOS },
  { modulo: 'Localizacao', metodoHttp: 'GET', rota: '/localizacoes/:id', controller: LocalizacaoController, handler: 'findOne', exigeJwt: true, permitidos: AUTENTICADOS },
  { modulo: 'Localizacao', metodoHttp: 'POST', rota: '/localizacoes', controller: LocalizacaoController, handler: 'create', exigeJwt: true, permitidos: [TipoUsuario.ADMIN] },
  { modulo: 'Localizacao', metodoHttp: 'POST', rota: '/localizacoes/rfid', controller: LocalizacaoController, handler: 'createByRfid', exigeJwt: true, permitidos: [TipoUsuario.ADMIN] },
  { modulo: 'Localizacao', metodoHttp: 'GET', rota: '/localizacoes/rfid/:identificacaoRFID/ultima', controller: LocalizacaoController, handler: 'findLatestByRfid', exigeJwt: true, permitidos: [TipoUsuario.ADMIN] },
  { modulo: 'Localizacao', metodoHttp: 'PUT', rota: '/localizacoes/:id', controller: LocalizacaoController, handler: 'update', exigeJwt: true, permitidos: [TipoUsuario.ADMIN] },
  { modulo: 'Localizacao', metodoHttp: 'DELETE', rota: '/localizacoes/:id', controller: LocalizacaoController, handler: 'remove', exigeJwt: true, permitidos: [TipoUsuario.ADMIN] },

  { modulo: 'Favoritos', metodoHttp: 'POST', rota: '/favoritos/:rotaId', controller: FavoritosController, handler: 'criar', exigeJwt: true, permitidos: AUTENTICADOS },
  { modulo: 'Favoritos', metodoHttp: 'GET', rota: '/favoritos', controller: FavoritosController, handler: 'listar', exigeJwt: true, permitidos: AUTENTICADOS },
  { modulo: 'Favoritos', metodoHttp: 'PATCH', rota: '/favoritos/:rotaId', controller: FavoritosController, handler: 'atualizar', exigeJwt: true, permitidos: AUTENTICADOS },
  { modulo: 'Favoritos', metodoHttp: 'DELETE', rota: '/favoritos/:rotaId', controller: FavoritosController, handler: 'remover', exigeJwt: true, permitidos: AUTENTICADOS },
];

describe('Matriz de Acesso (Papel x Rota x Método HTTP)', () => {
  const reflector = new Reflector();
  const rolesGuard = new RolesGuard(reflector);

  for (const caso of MATRIZ_ACESSO) {
    const methodRef = caso.controller.prototype[caso.handler];
    const guardsClasse = Reflect.getMetadata('__guards__', caso.controller) ?? [];
    const guardsMetodo = Reflect.getMetadata('__guards__', methodRef) ?? [];
    const todosGuards = [...guardsClasse, ...guardsMetodo];

    it(`${caso.metodoHttp} ${caso.rota} (${caso.modulo}) deve respeitar a exigência de autenticação`, () => {
      const possuiJwtGuard = todosGuards.some((g) => g.name === 'JwtAuthGuard');
      expect(possuiJwtGuard).toBe(caso.exigeJwt);
    });

    for (const papel of TODOS_PAPEIS) {
      const esperadoPermitido = caso.permitidos.includes(papel);

      it(`${caso.metodoHttp} ${caso.rota} -> papel ${papel} deve ser ${esperadoPermitido ? 'PERMITIDO' : 'BLOQUEADO'}`, () => {
        if (papel === 'ANONIMO' && caso.exigeJwt) {
          expect(esperadoPermitido).toBe(false);
          return;
        }

        const context = {
          getHandler: () => methodRef,
          getClass: () => caso.controller,
          switchToHttp: () => ({
            getRequest: () => ({
              user:
                papel === 'ANONIMO'
                  ? undefined
                  : { id: 1, email: 'teste@exemplo.com', tipo: papel },
            }),
          }),
        } as unknown as ExecutionContext;

        if (esperadoPermitido) {
          expect(rolesGuard.canActivate(context)).toBe(true);
        } else {
          expect(() => rolesGuard.canActivate(context)).toThrow();
        }
      });
    }
  }
});