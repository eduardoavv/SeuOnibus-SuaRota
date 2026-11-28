import { describe, it, expect } from 'vitest';
import { validate } from 'class-validator';
import { CreateLocalizacaoRfidDto } from './create-localizacao-rfid.dto.js';
describe('CreateLocalizacaoRfidDto', () => {
  it('deve aceitar identificação RFID e coordenadas válidas', async () => {
    const dto = Object.assign(new CreateLocalizacaoRfidDto(), {
      identificacaoRFID: 'RFID-001',
      latitude: -8.05,
      longitude: -34.9,
    });
    expect(await validate(dto)).toHaveLength(0);
  });
  it('deve rejeitar identificação RFID vazia', async () => {
    const dto = Object.assign(new CreateLocalizacaoRfidDto(), {
      identificacaoRFID: '',
      latitude: -8.05,
      longitude: -34.9,
    });
    const erros = await validate(dto);
    expect(erros.some((e) => e.property === 'identificacaoRFID')).toBe(true);
  });
  it('deve rejeitar RFID que não seja string', async () => {
    const dto = Object.assign(new CreateLocalizacaoRfidDto(), {
      identificacaoRFID: 123,
      latitude: -8.05,
      longitude: -34.9,
    });
    const erros = await validate(dto);
    expect(erros.some((e) => e.property === 'identificacaoRFID')).toBe(true);
  });
  it('deve rejeitar latitude fora dos limites', async () => {
    const dto = Object.assign(new CreateLocalizacaoRfidDto(), {
      identificacaoRFID: 'RFID-001',
      latitude: 100,
      longitude: -34.9,
    });
    const erros = await validate(dto);
    expect(erros.some((e) => e.property === 'latitude')).toBe(true);
  });
  it('deve rejeitar longitude fora dos limites', async () => {
    const dto = Object.assign(new CreateLocalizacaoRfidDto(), {
      identificacaoRFID: 'RFID-001',
      latitude: -8.05,
      longitude: 200,
    });
    const erros = await validate(dto);
    expect(erros.some((e) => e.property === 'longitude')).toBe(true);
  });
  it('deve rejeitar latitude não numérica', async () => {
    const dto = Object.assign(new CreateLocalizacaoRfidDto(), {
      identificacaoRFID: 'RFID-001',
      latitude: ' Recife ',
      longitude: -34.9,
    });
    const erros = await validate(dto);
    expect(erros.some((e) => e.property === 'latitude')).toBe(true);
  });
});
