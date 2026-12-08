# Guia de Deploy e Operação — Seu Ônibus, Sua Rota

## 1. Arquitetura de Produção
- **URL Base da API:** `https://seuonibus-suarota.onrender.com`
- **Provedor da API:** **Render** (Web Service Node.js, plano Free — sujeito a *cold start* de ~50s após inatividade), com deploy automático a partir da branch `main`, HTTPS gerenciado pelo proxy reverso e `trust proxy` habilitado (`1`) para funcionamento correto do rate limiting (`@nestjs/throttler`).
- **Banco de Dados:** **PostgreSQL** gerenciado na **Neon** (conexão segura via SSL), com schema versionado por migrações TypeORM (`dist/database/data-source.js`) e carga inicial via seed (`dist/database/seed.js`).
- **Contrato e Tipagem:** Especificação OpenAPI em `backend/openapi.json`, documentação interativa em `/api/docs` e pacote tipado `@projeto/tipos` em `pacotes/tipos`.

## 2. Endpoints Públicos de Verificação
- **Healthcheck:** `GET https://seuonibus-suarota.onrender.com/health` (configurado como *Health Check Path* no Render; retorna HTTP `200` com `status: "ok"` e `database: "up"`).
- **Documentação Interativa (Swagger):** `https://seuonibus-suarota.onrender.com/api/docs`
- **Exemplo de Rota Pública:** `GET https://seuonibus-suarota.onrender.com/rotas`

## 3. Configuração no Render
- **Root Directory:** `backend`
- **Build Command:** `npm ci && npm run build`
- **Start Command:** `npm run start:prod`
- **Health Check Path:** `/health`

## 4. Variáveis de Ambiente Essenciais
Configure no painel **Environment** do serviço no Render (nunca commite segredos no repositório):
- `DATABASE_URL`: string de conexão PostgreSQL da **Neon** (com SSL ativo).
- `JWT_SECRET`: chave secreta para assinatura dos tokens JWT.
- `FRONTEND_URL`: origem(ns) permitida(s) no CORS (separadas por vírgula quando houver múltiplas).
- `PORT`: porta de escuta da aplicação (injetada automaticamente pelo Render).

## 5. Banco de Dados: Migrações e Seed Inicial
Os scripts de migração e seed executam sobre os arquivos compilados em `dist/database/`. A partir de `backend/`:
1. Garanta que o build esteja atualizado: `npm run build`
2. Execute as migrações pendentes na Neon: `npm run migration:run`
3. Popule os dados iniciais, se necessário: `npm run seed`
4. Para inspecionar o histórico de migrações aplicadas: `npm run migration:show`

## 6. Validação Pós-Deploy e Rollback
- **Checklist pós-deploy:**
  1. Confirmar status **Live** no painel do Render.
  2. Consultar `GET https://seuonibus-suarota.onrender.com/health` e verificar resposta HTTP `200`.
  3. Validar no pipeline (`.github/workflows/ci.yml`) a sincronia do contrato (`npm run contrato:verificar`) e dos tipos (`npm run verificar -w @projeto/tipos`).
- **Rollback de aplicação:** No painel do Render (**Events**), selecione o deploy estável anterior e clique em **Rollback to this deploy**, ou reverta o commit problemático na `main` via `git revert`.
- **Rollback de schema:** Caso uma migração recente cause inconsistência, avalie `npm run migration:revert` em `backend/` antes de restaurar a versão anterior da aplicação.
