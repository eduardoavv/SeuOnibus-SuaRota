# Seu Ônibus, Sua Rota — Backend

API REST desenvolvida em **NestJS**, **TypeORM** e **PostgreSQL** para gerenciamento de ônibus, rotas, paradas, localizações (incluindo checkpoints RFID), usuários, favoritos e verificação de saúde (`/health`).

## Variáveis de ambiente

Crie o arquivo `.env` em `backend/` a partir do `.env.example` e configure:

```env
DATABASE_URL="postgresql://USUARIO:SENHA@HOST:PORTA/BANCO"
DIRECT_URL="postgresql://USUARIO:SENHA@HOST:PORTA/BANCO"
DB_SSL=false
JWT_SECRET="sua-chave-jwt"
FRONTEND_URL="http://localhost:5173"
```

- **PostgreSQL local (sem SSL):** defina `DB_SSL=false`.
- **PostgreSQL na nuvem com SSL (ex.: Neon):** defina `DB_SSL=true` conforme os parâmetros da instância.

Nunca versione ou envie o `.env` para o repositório.

## Como rodar localmente ou no laboratório

Na pasta `backend/`, execute:

```bash
npm ci
npm run build
npm run migration:run
npm run seed
npm run start:dev
```

A API iniciará em `http://localhost:3000`.

### Verificar saúde da API e do banco

Com o servidor em execução:

```bash
GET http://localhost:3000/health
```

## Testes

Para rodar a suíte de testes automatizados na pasta `backend/`:

```bash
npm test
```