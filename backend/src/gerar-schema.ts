
import 'reflect-metadata';
import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { criarDocumentoSwagger } from './swagger.js';

async function gerarSchema() {
  const app = await NestFactory.create(AppModule, { logger: false });
  const document = criarDocumentoSwagger(app);

  const caminhoFavoritos = document.paths['/favoritos/{rotaId}'];

  if (!caminhoFavoritos?.patch) {
    throw new Error('Operação PATCH de favoritos não encontrada.');
  }

  caminhoFavoritos.patch = {
    ...caminhoFavoritos.patch,
    requestBody: {
      required: true,
      content: {
        'application/json': {
          schema: {
            type: 'object',
            properties: {
              notificarAtraso: {
                type: 'boolean',
                example: false,
                description:
                  'Define se o usuário deseja receber notificações de atraso.',
              },
            },
            required: ['notificarAtraso'],
          },
        },
      },
    },
  };

  const destino = resolve(process.cwd(), 'openapi.json');

  writeFileSync(
    destino,
    `${JSON.stringify(document, null, 2)}\n`,
    'utf-8',
  );

  await app.close();
}

gerarSchema().catch((erro: unknown) => {
  console.error('ERRO AO GERAR OPENAPI:', erro);
  process.exitCode = 1;
});
