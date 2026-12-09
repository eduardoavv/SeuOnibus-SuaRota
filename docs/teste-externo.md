# Teste externo — Seu Ônibus, Sua Rota

## 1. Objetivo

Avaliar a compreensão da proposta do sistema e a facilidade de utilização da API por uma pessoa externa à equipe de desenvolvimento.

## 2. Participante

O teste foi realizado por uma pessoa que não participou do desenvolvimento do projeto.

## 3. Ambiente de teste

- **Ambiente:** API publicada no Render.
- **Documentação:** Swagger.
- **Tipo de teste:** exploratório.

## 4. Percepção inicial

Antes de utilizar o sistema, o participante relatou que entendeu a proposta como uma aplicação na qual o usuário pode fazer login e consultar rotas e paradas de ônibus, ajudando estudantes a evitar atrasos.

## 5. Operações realizadas e resultados

| Operação | Endpoint | Resultado |
|---|---|---|
| Cadastro de usuário | POST `/usuarios` | HTTP 201 — sucesso |
| Login | POST `/auth/login` | HTTP 201 — sucesso |
| Consulta de rotas | GET `/rotas` | HTTP 200 — sucesso |
| Autorização JWT | Swagger Authorize | Autorização configurada |
| Atualização de favorito | PATCH `/favoritos/1` | HTTP 200 — sucesso |
| Cadastro de favorito | POST `/favoritos/3` | HTTP 409 — conflito |
| Consulta RFID | Operação RFID | HTTP 403 — acesso negado |

## 6. Feedback do participante

O participante considerou a documentação Swagger fácil de utilizar e conseguiu realizar operações como cadastro, login e consulta de rotas.

Como sugestão de melhoria, apontou a necessidade de apresentar informações mais claras sobre os parâmetros exigidos pelos endpoints, incluindo exemplos de preenchimento.

## 7. Evidências

As capturas de tela abaixo registram as operações realizadas durante o teste.

### Tela inicial do Swagger

![Swagger](./imagens/swagger.jpeg)

### Cadastro de usuário

![Cadastro](./imagens/cadastro.jpeg)

### Login

![Login](./imagens/login.jpeg)

### Consulta de rotas

![Rotas](./imagens/rotas.jpeg)

### Autorização JWT

![Autorização](./imagens/autorizacao.jpeg)

### Atualização de favorito

![Atualização de favorito](./imagens/patch-favoritos.jpeg)

### Cadastro de favorito

![Cadastro de favorito](./imagens/post-favoritos.jpeg)

### Teste de RFID

![