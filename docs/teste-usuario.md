# Teste de Usuário — Limitação de Tentativas no Login

## Objetivo
Verificar o limite de tentativas de autenticação na rota de login da API.

## Implementação
Foi utilizado o pacote `@nestjs/throttler`.

- Rota protegida: `POST /auth/login`
- Limite: 5 requisições.
- Intervalo: 60 segundos.
- Resposta ao ultrapassar o limite: HTTP 429 (Too Many Requests).

## Procedimento de teste
1. Criar um usuário de teste pela rota `POST /usuarios`.
2. Enviar seis requisições para `POST /auth/login`, utilizando o mesmo e-mail e uma senha incorreta.
3. Realizar as requisições dentro da janela de 60 segundos.
4. Verificar os códigos HTTP retornados.

## Situação do teste
- [x] Implementação do Throttler.
- [x] Aplicação do limite na rota de login.
- [x] Compilação do projeto realizada com sucesso.
- [x] Teste prático com usuário de teste local.
- [x] Confirmação da resposta HTTP 429.

## Resultado
Teste realizado em 04/12/2026.

| Tentativa | Código HTTP |
|---|---|
| 1ª | 401 |
| 2ª | 401 |
| 3ª | 401 |
| 4ª | 401 |
| 5ª | 401 |
| 6ª | 429 |

**Conclusão:** O bloqueio funcionou conforme esperado. Após cinco tentativas dentro da janela de 60 segundos, a sexta requisição foi bloqueada com HTTP 429.

**Observação:** O teste foi realizado localmente com um usuário criado especificamente para essa finalidade. Não foram utilizadas credenciais de usuário externo.
