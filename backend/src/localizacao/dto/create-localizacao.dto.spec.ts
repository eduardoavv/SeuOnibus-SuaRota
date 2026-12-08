import { describe, it, expect } from 'vitest';
import { validate } from 'class-validator';
import { CreateLocalizacaoDto } from './create-localizacao.dto.js';
describe('CreateLocalizacaoDto', () => {
  it('deve aceitar localizaÃ§Ã£o vÃ¡lida', async () => {
    const dto = Object.assign(new CreateLocalizacaoDto(), {
      latitude: -8.05,
      longitude: -34.9,
      onibusId: 1,
    });
    expect(await validate(dto)).toHaveLength(0);
  });
  it('deve rejeitar latitude acima de 90', async () => {
    const dto = Object.assign(new CreateLocalizacaoDto(), {
      latitude: 91,
      longitude: -34.9,
      onibusId: 1,
    });
    const erros = await validate(dto);
    expect(erros.some((e) => e.property === 'latitude')).toBe(true);
  });
  it('deve rejeitar latitude abaixo de -90', async () => {
    const dto = Object.assign(new CreateLocalizacaoDto(), {
      latitude: -91,
      longitude: -34.9,
      onibusId: 1,
    });
    const erros = await validate(dto);
    expect(erros.some((e) => e.property === 'latitude')).toBe(true);
  });
  it('deve rejeitar longitude acima de 180', async () => {
    const dto = Object.assign(new CreateLocalizacaoDto(), {
      latitude: 0,
      longitude: 181,
      onibusId: 1,
    });
    const erros = await validate(dto);
    expect(erros.some((e) => e.property === 'longitude')).toBe(true);
  });
  it('deve rejeitar longitude abaixo de -180', async () => {
    const dto = Object.assign(new CreateLocalizacaoDto(), {
      latitude: 0,
      longitude: -181,
      onibusId: 1,
    });
    const erros = await validate(dto);
    expect(erros.some((e) => e.property === 'longitude')).toBe(true);
  });
  it('deve rejeitar onibusId nÃ£o inteiro', async () => {
    const dto = Object.assign(new CreateLocalizacaoDto(), {
      latitude: -8.05,
      longitude: -34.9,
      onibusId: 1.5,
    });
    const erros = await validate(dto);
    expect(erros.some((e) => e.property === 'onibusId')).toBe(true);
  });
  it('deve rejeitar onibusId ausente', async () => {
    const dto = Object.assign(new CreateLocalizacaoDto(), {
      latitude: -8.05,
      longitude: -34.9,
    });
    const erros = await validate(dto);
    expect(erros.some((e) => e.property === 'onibusId')).toBe(true);
  });
  it('deve rejeitar latitude nÃ£o numÃ©rica', async () => {
    const dto = Object.assign(new CreateLocalizacaoDto(), {
      latitude: 'abc',
      longitude: -34.9,
      onibusId: 1,
    });
    const erros = await validate(dto);
    expect(erros.some((e) => e.property === 'latitude')).toBe(true);
  });
});
