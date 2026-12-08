import 'dotenv/config';

import { DataSource } from 'typeorm';

import {
  Rota,
  Onibus,
  Parada,
  Localizacao,
  Usuario,
  UsuarioFavoritaRota,
} from './entities/index.js';

const useSsl = process.env.DB_SSL === 'true';

export const AppDataSource = new DataSource({
  type: 'postgres',
  url: process.env.DIRECT_URL || process.env.DATABASE_URL,
  ssl:
    process.env.DB_SSL === 'true'
      ? { rejectUnauthorized: false }
      : false,
  entities: [
    Rota,
    Onibus,
    Parada,
    Localizacao,
    Usuario,
    UsuarioFavoritaRota,
  ],

  migrations: ['dist/database/migrations/*.js'],

  synchronize: false,

  logging: true,
});
