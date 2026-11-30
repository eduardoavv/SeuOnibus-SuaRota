import { describe, it, expect } from 'vitest';
import { validate } from 'class-validator';
import { CreateParadaDto } from './create-parada.dto.js';
describe('CreateParadaDto', () => {
  it('deve aceitar parada com dados vÃ¡lidos', async () => {
    const dto = Object.assign(new CreateParadaDto(), {
      nome: 'Parada Central',
      latitude: -8.05,
      longitude: -34.9,
    });
    expect(await validate(dto)).toHaveLength(0);
  });
  it('deve rejeitar nome vazio', async () => {
    const dto = Object.assign(new CreateParadaDto(), {
      nome: '',
      latitude: -8.05,
      longitude: -34.9,
    });
    const erros = await validate(dto);
    expect(erros.some((e) => e.property === 'nome')).toBe(true);
  });
  it('deve rejeitar latitude superior a 90', async () => {
    const dto = Object.assign(new CreateParadaDto(), {
      nome: 'Parada',
      latitude: 91,
      longitude: -34.9,
    });
    const erros = await validate(dto);
    expect(erros.some((e) => e.property === 'latitude')).toBe(true);
  });
  it('deve rejeitar latitude inferior a -90', async () => {
    const dto = Object.assign(new CreateParadaDto(), {
      nome: 'Parada',
      latitude: -91,
      longitude: -34.9,
    });
    const erros = await validate(dto);
    expect(erros.some((e) => e.property === 'latitude')).toBe(true);
  });
  it('deve rejeitar longitude superior a 180', async () => {
    const dto = Object.assign(new CreateParadaDto(), {
      nome: 'Parada',
      latitude: 0,
      longitude: 181,
    });
    const erros = await validate(dto);
    expect(erros.some((e) => e.property === 'longitude')).toBe(true);
  });
  it('deve rejeitar longitude inferior a -180', async () => {
    const dto = Object.assign(new CreateParadaDto(), {
      nome: 'Parada',
      latitude: 0,
      longitude: -181,
    });
    const erros = await validate(dto);
    expect(erros.some((e) => e.property === 'longitude')).toBe(true);
  });
  it('deve aceitar latitude e longitude nos limites', async () => {
    const dto = Object.assign(new CreateParadaDto(), {
      nome: 'Parada nos limites',
      latitude: 90,
      longitude: 180,
    });
    expect(await validate(dto)).toHaveLength(0);
  });
  it('deve rejeitar latitude nÃ£o numÃ©rica', async () => {
    const dto = Object.assign(new CreateParadaDto(), {
      nome: 'Parada',
      latitude: 'abc',
      longitude: 0,
    });
    const erros = await validate(dto);
    expect(erros.some((e) => e.property === 'latitude')).toBe(true);
  });
});
