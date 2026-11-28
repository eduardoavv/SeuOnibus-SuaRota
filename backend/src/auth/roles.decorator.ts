import { SetMetadata } from '@nestjs/common';
import { TipoUsuario } from '../database/entities/enums.js';
export const ROLES_KEY = 'roles';
export const Roles = (...roles: TipoUsuario[]) =>
  SetMetadata(ROLES_KEY, roles);
