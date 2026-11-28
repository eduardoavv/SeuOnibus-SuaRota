import { describe, it, expect } from 'vitest';
import { validate } from 'class-validator';
import { UpdateRotasDto } from './update-rotas.dto.js';
describe('UpdateRotasDto', () => {
  it('deve aceitar atualização somente do nome', async () => {
    const dto = Object.assign(new UpdateRotasDto(), {
      nome: 'Rota Atualizada',
    });
    expect(await validate(dto)).toHaveLength(0);
  });
  it('deve aceitar atualização somente da descrição', async () => {
    const dto = Object.assign(new UpdateRotasDto(), {
      descricao: 'Nova descrição',
    });
    expect(await validate(dto)).toHaveLength(0);
  });
  it('deve aceitar objeto vazio por se tratar de atualização parcial', async () => {
    const dto = Object.assign(new UpdateRotasDto(), {});
    expect(await validate(dto)).toHaveLength(0);
  });
  it('deve rejeitar nome que não seja string', async () => {
    const dto = Object.assign(new UpdateRotasDto(), {
      nome: 123,
    });
    const erros = await validate(dto);
    expect(erros.some((e) => e.property === 'nome')).toBe(true);
  });
});
