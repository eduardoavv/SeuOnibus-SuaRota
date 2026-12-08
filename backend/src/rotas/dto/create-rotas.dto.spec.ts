import { describe, it, expect } from 'vitest';
import { validate } from 'class-validator';
import { CreateRotasDto } from './create-rotas.dto.js';
describe('CreateRotasDto', () => {
  it('deve aceitar uma rota vÃ¡lida', async () => {
    const dto = Object.assign(new CreateRotasDto(), {
      nome: 'Rota Escolar Centro',
      descricao: 'Rota para estudantes',
    });
    expect(await validate(dto)).toHaveLength(0);
  });
  it('deve rejeitar nome vazio', async () => {
    const dto = Object.assign(new CreateRotasDto(), {
      nome: '',
      descricao: 'Rota escolar',
    });
    const erros = await validate(dto);
    expect(erros.some((e) => e.property === 'nome')).toBe(true);
  });
  it('deve rejeitar nome que nÃ£o seja string', async () => {
    const dto = Object.assign(new CreateRotasDto(), {
      nome: 123,
    });
    const erros = await validate(dto);
    expect(erros.some((e) => e.property === 'nome')).toBe(true);
  });
  it('deve aceitar descriÃ§Ã£o opcional', async () => {
    const dto = Object.assign(new CreateRotasDto(), {
      nome: 'Rota Escolar',
    });
    expect(await validate(dto)).toHaveLength(0);
  });
  it('deve rejeitar descriÃ§Ã£o que nÃ£o seja string', async () => {
    const dto = Object.assign(new CreateRotasDto(), {
      nome: 'Rota Escolar',
      descricao: 123,
    });
    const erros = await validate(dto);
    expect(erros.some((e) => e.property === 'descricao')).toBe(true);
  });
});
