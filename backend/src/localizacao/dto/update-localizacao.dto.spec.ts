import { describe, it, expect } from 'vitest';
import { validate } from 'class-validator';
import { UpdateLocalizacaoDto } from './update-localizacao.dto.js';
describe('UpdateLocalizacaoDto', () => {
  it('deve aceitar atualizaÃ§Ã£o somente de latitude', async () => {
    const dto = Object.assign(new UpdateLocalizacaoDto(), {
      latitude: -8.05,
    });
    expect(await validate(dto)).toHaveLength(0);
  });
  it('deve aceitar atualizaÃ§Ã£o somente de longitude', async () => {
    const dto = Object.assign(new UpdateLocalizacaoDto(), {
      longitude: -34.9,
    });
    expect(await validate(dto)).toHaveLength(0);
  });
  it('deve aceitar atualizaÃ§Ã£o somente de onibusId', async () => {
    const dto = Object.assign(new UpdateLocalizacaoDto(), {
      onibusId: 2,
    });
    expect(await validate(dto)).toHaveLength(0);
  });
  it('deve aceitar objeto vazio', async () => {
    const dto = Object.assign(new UpdateLocalizacaoDto(), {});
    expect(await validate(dto)).toHaveLength(0);
  });
  it('deve rejeitar latitude fora dos limites', async () => {
    const dto = Object.assign(new UpdateLocalizacaoDto(), {
      latitude: 95,
    });
    const erros = await validate(dto);
    expect(erros.some((e) => e.property === 'latitude')).toBe(true);
  });
  it('deve rejeitar longitude fora dos limites', async () => {
    const dto = Object.assign(new UpdateLocalizacaoDto(), {
      longitude: 190,
    });
    const erros = await validate(dto);
    expect(erros.some((e) => e.property === 'longitude')).toBe(true);
  });
  it('deve rejeitar onibusId nÃ£o inteiro', async () => {
    const dto = Object.assign(new UpdateLocalizacaoDto(), {
      onibusId: 2.5,
    });
    const erros = await validate(dto);
    expect(erros.some((e) => e.property === 'onibusId')).toBe(true);
  });
});
