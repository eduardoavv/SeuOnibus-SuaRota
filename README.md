# 🚌 Seu Ônibus, Sua Rota — No Ponto

**Seu ônibus. Sua rota. Seu tempo.**

O **No Ponto** é um sistema desenvolvido para acompanhar ônibus públicos e escolares, permitindo o gerenciamento de veículos, rotas, paradas, usuários, favoritos e registros de localização com suporte a checkpoints RFID. O objetivo é facilitar o acompanhamento dos transportes e oferecer informações que ajudem os passageiros a organizar melhor seus deslocamentos.

## 🎯 Objetivos do projeto

- Gerenciar os ônibus cadastrados no sistema.
- Identificar veículos e registrar passagens por meio de RFID.
- Cadastrar e organizar rotas e paradas.
- Registrar e consultar a localização dos ônibus.
- Gerenciar usuários, autenticação/autorização e rotas favoritas.

## 🛠️ Tecnologias utilizadas

- **TypeScript** — linguagem de programação.
- **Node.js** — ambiente de execução.
- **NestJS** — framework do backend.
- **TypeORM** — ORM e gerenciamento de entidades e migrations.
- **PostgreSQL** — sistema gerenciador de banco de dados (local ou hospedado na nuvem, como no Neon).
- **JWT / Passport** — autenticação e controle de acesso por papéis.
- **Helmet e CORS** — proteção HTTP e controle de origem (`FRONTEND_URL`).

## 📁 Estrutura do projeto

```text
SeuOnibus-SuaRota/
│
├── backend/
│   ├── src/
│   │   ├── auth/
│   │   ├── database/
│   │   ├── favoritos/
│   │   ├── health/
│   │   ├── localizacao/
│   │   ├── onibus/
│   │   ├── paradas/
│   │   ├── rotas/
│   │   ├── usuarios/
│   │   ├── app.module.ts
│   │   └── main.ts
│   │
│   ├── package.json
│   ├── package-lock.json
│   └── README.md
│
├── docs/
│   └── modelo-de-dados.md
│
└── README.md
```

## ⚙️ Módulos do sistema

| Módulo | Responsabilidade |
|---|---|
| Health (`/health`) | Verificação do status da aplicação e da conexão com o banco. |
| Auth (`/auth`) | Autenticação via JWT e controle de acesso por papéis. |
| Ônibus (`/onibus`) | Cadastro, consulta, atualização e remoção de veículos. |
| Usuários (`/usuarios`) | Gerenciamento de usuários e permissões. |
| Rotas (`/rotas`) | Gerenciamento das rotas de transporte. |
| Paradas (`/paradas`) | Cadastro e gerenciamento dos pontos de parada. |
| Localização (`/localizacoes`) | Registro e consulta de localizações, incluindo fluxo por RFID. |
| Favoritos (`/favoritos`) | Gerenciamento de rotas favoritas por usuário. |

## 🗄️ Banco de dados

O projeto utiliza **PostgreSQL** com **TypeORM** para persistência de dados e controle de estrutura via migrations.

As principais entidades são:

- **Rota**
- **Ônibus**
- **Parada**
- **Localização**
- **Usuário**
- **Favorito**

Para detalhes de configuração de variáveis de ambiente, migrations, seed e execução da API, consulte o [README do backend](./backend/README.md).

## 📚 Documentação complementar

A pasta `docs/` contém a documentação técnica do projeto, incluindo:

- `modelo-de-dados.md`: estrutura das entidades, relacionamentos, chaves estrangeiras e regras de integridade.

## 👥 Equipe de desenvolvimento

- **Eduardo Artur**
- **Emerson Sousa**
- **Marjory Leticia**

Projeto desenvolvido em equipe como atividade acadêmica do curso de Análise e Desenvolvimento de Sistemas.

---

**Seu Ônibus, Sua Rota — No Ponto**

*Seu ônibus. Sua rota. Seu tempo.*