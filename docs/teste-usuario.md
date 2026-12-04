@'
# Teste de Usuário — Limitação de Tentativas no Login

## Objetivo
Verificar a implementação do limite de tentativas de acesso na rota de login da API.

## Implementação
Foi configurado o pacote `@nestjs/throttler` na autenticação.

- Rota protegida: `POST /auth/login`
- Limite configurado: 5 requisições.
- Intervalo: 60 segundos (1 minuto).
- Resposta esperada ao ultrapassar o limite: HTTP 429 (Too Many Requests).

## Procedimento de teste
1. Utilizar um usuário de teste válido.
2. Enviar requisições para a rota `POST /auth/login`.
3. Realizar mais de 5 requisições dentro de 60 segundos, a partir do mesmo IP.
4. Verificar se a API bloqueia as requisições excedentes com HTTP 429.

## Situação do teste
- [x] Implementação do Throttler.
- [x] Aplicação do limite na rota de login.
- [x] Compilação do projeto realizada com sucesso.
- [ ] Teste prático com usuário externo.
- [ ] Confirmação da resposta HTTP 429.

**Observação:** O teste prático está pendente devido à instabilidade na conexão com o banco de dados Neon.

## Resultado
A implementação foi realizada, mas o funcionamento prático do bloqueio ainda precisa ser confirmado.
'@ | Set-Content -Path .\docs\teste-usuario.md -Encoding UTF8