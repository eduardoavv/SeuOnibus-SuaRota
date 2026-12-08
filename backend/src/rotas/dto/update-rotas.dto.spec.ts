import { describe, it, expect } from 'vitest';
import { validate } from 'class-validator';
import { UpdateRotasDto } from './update-rotas.dto.js';
describe('UpdateRotasDto', () => {
  it('deve aceitar atualizaÃ§Ã£o somente do nome', async () => {
    const dto = Object.assign(new UpdateRotasDto(), {
      nome: 'Rota Atualizada',
    });
    expect(await validate(dto)).toHaveLength(0);
  });
  it('deve aceitar atualizaÃ§Ã£o somente da descriÃ§Ã£o', async () => {
    const dto = Object.assign(new UpdateRotasDto(), {
      descricao: 'Nova descriÃ§Ã£o',
    });
    expect(await validate(dto)).toHaveLength(0);
  });
  it('deve aceitar objeto vazio por se tratar de atualizaÃ§Ã£o parcial', async () => {
    const dto = Object.assign(new UpdateRotasDto(), {});
    expect(await validate(dto)).toHaveLength(0);
  });
  it('deve rejeitar nome que nÃ£o seja string', async () => {
    const dto = Object.assign(new UpdateRotasDto(), {
      nome: 123,
    });
    const erros = await validate(dto);
    expect(erros.some((e) => e.property === 'nome')).toBe(true);
  });
});
