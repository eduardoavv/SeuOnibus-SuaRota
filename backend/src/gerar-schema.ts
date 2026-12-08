import 'reflect-metadata';
import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { criarDocumentoSwagger } from './swagger.js';

async function gerarSchema() {
  const app = await NestFactory.create(AppModule, { logger: false });
  const document = criarDocumentoSwagger(app);
  const destino = resolve(process.cwd(), 'openapi.json');

  writeFileSync(destino, `${JSON.stringify(document, null, 2)}\n`, 'utf-8');
  await app.close();
}

gerarSchema();