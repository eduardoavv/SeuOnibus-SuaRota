import { describe, it, expect } from 'vitest';
import { validate } from 'class-validator';
import { UpdateParadaDto } from './update-parada.dto.js';
describe('UpdateParadaDto', () => {
  it('deve aceitar atualizaÃ§Ã£o somente do nome', async () => {
    const dto = Object.assign(new UpdateParadaDto(), {
      nome: 'Parada Atualizada',
    });
    expect(await validate(dto)).toHaveLength(0);
  });
  it('deve aceitar atualizaÃ§Ã£o somente da latitude', async () => {
    const dto = Object.assign(new UpdateParadaDto(), {
      latitude: -8.05,
    });
    expect(await validate(dto)).toHaveLength(0);
  });
  it('deve aceitar atualizaÃ§Ã£o somente da longitude', async () => {
    const dto = Object.assign(new UpdateParadaDto(), {
      longitude: -34.9,
    });
    expect(await validate(dto)).toHaveLength(0);
  });
  it('deve aceitar objeto vazio', async () => {
    const dto = Object.assign(new UpdateParadaDto(), {});
    expect(await validate(dto)).toHaveLength(0);
  });
  it('deve rejeitar nome vazio quando informado', async () => {
    const dto = Object.assign(new UpdateParadaDto(), {
      nome: '',
    });
    const erros = await validate(dto);
    expect(erros.some((e) => e.property === 'nome')).toBe(true);
  });
  it('deve rejeitar latitude fora do limite', async () => {
    const dto = Object.assign(new UpdateParadaDto(), {
      latitude: 95,
    });
    const erros = await validate(dto);
    expect(erros.some((e) => e.property === 'latitude')).toBe(true);
  });
  it('deve rejeitar longitude fora do limite', async () => {
    const dto = Object.assign(new UpdateParadaDto(), {
      longitude: -200,
    });
    const erros = await validate(dto);
    expect(erros.some((e) => e.property === 'longitude')).toBe(true);
  });
  it('deve rejeitar latitude nÃ£o numÃ©rica', async () => {
    const dto = Object.assign(new UpdateParadaDto(), {
      latitude: ' Recife ',
    });
    const erros = await validate(dto);
    expect(erros.some((e) => e.property === 'latitude')).toBe(true);
  });
});
