# Guia de Deploy e Operação — Seu Ônibus, Sua Rota

## 1. Visão Geral da Produção
- **Backend:** API NestJS / TypeScript publicada em ambiente gerenciado com HTTPS ativo e `trust proxy` habilitado (`1`).
- **Banco de Dados:** PostgreSQL gerenciado na **Neon** com migrações TypeORM e seed inicial.
- **Contrato da API:** Especificação OpenAPI em `backend/openapi.json`, documentação interativa em `/api/docs` e pacote tipado `@projeto/tipos` em `pacotes/tipos`.

## 2. Variáveis de Ambiente Essenciais
Configure no provedor de deploy (nunca commite segredos no repositório):
- `DATABASE_URL`: string de conexão PostgreSQL (Neon, com SSL habilitado).
- `PORT`: porta HTTP de escuta da aplicação (padrão `3000`).
- `FRONTEND_URL`: origem(ns) permitida(s) no CORS (separadas por vírgula quando houver múltiplas).
- `JWT_SECRET`: chave de assinatura dos tokens JWT.

## 3. Fluxo de Build, Migrações e Verificação
1. Instalar dependências do monorepo na raiz (`npm ci`).
2. Compilar o backend (`npm run build` em `backend/`).
3. Executar migrações pendentes (`npm run migration:run` em `backend/`).
4. Subir o serviço (`npm run start:prod`) e validar disponibilidade via `GET /health`.
5. Verificar aderência do contrato OpenAPI (`npm run contrato:verificar` em `backend/`) e tipos (`npm run verificar -w @projeto/tipos` na raiz).

## 4. Monitoramento e Rollback
- **Healthcheck:** Consulte `GET /health` após cada deploy para confirmar resposta HTTP `200` e conectividade saudável.
- **Rollback de aplicação:** Reverta para o commit/release estável anterior no provedor de deploy ou via `git revert` na branch de trabalho e redeploy.
- **Rollback de schema:** Caso uma migração apresente falha após o deploy, avalie `npm run migration:show` e `npm run migration:revert` com cautela para evitar perda de dados.
