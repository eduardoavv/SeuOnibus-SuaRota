import { describe, it, expect } from 'vitest';
import { validate } from 'class-validator';
import { CreateOnibusDto } from './create-onibus.dto.js';
import { StatusOnibus } from '../../database/entities/enums.js';
describe('CreateOnibusDto', () => {
  it('deve aceitar ônibus com dados válidos', async () => {
    const dto = Object.assign(new CreateOnibusDto(), {
      placa: 'ABC1D23',
      identificacaoRFID: 'RFID-001',
      modelo: 'Mercedes-Benz Escolar',
      status: Object.values(StatusOnibus)[0],
    });
    expect(await validate(dto)).toHaveLength(0);
  });
  it('deve rejeitar placa vazia', async () => {
    const dto = Object.assign(new CreateOnibusDto(), {
      placa: '',
      identificacaoRFID: 'RFID-001',
      modelo: 'Mercedes-Benz Escolar',
      status: Object.values(StatusOnibus)[0],
    });
    const erros = await validate(dto);
    expect(erros.some((e) => e.property === 'placa')).toBe(true);
  });
  it('deve rejeitar RFID vazio', async () => {
    const dto = Object.assign(new CreateOnibusDto(), {
      placa: 'ABC1D23',
      identificacaoRFID: '',
      modelo: 'Mercedes-Benz Escolar',
      status: Object.values(StatusOnibus)[0],
    });
    const erros = await validate(dto);
    expect(erros.some((e) => e.property === 'identificacaoRFID')).toBe(true);
  });
  it('deve rejeitar modelo vazio', async () => {
    const dto = Object.assign(new CreateOnibusDto(), {
      placa: 'ABC1D23',
      identificacaoRFID: 'RFID-001',
      modelo: '',
      status: Object.values(StatusOnibus)[0],
    });
    const erros = await validate(dto);
    expect(erros.some((e) => e.property === 'modelo')).toBe(true);
  });
  it('deve rejeitar status inválido', async () => {
    const dto = Object.assign(new CreateOnibusDto(), {
      placa: 'ABC1D23',
      identificacaoRFID: 'RFID-001',
      modelo: 'Mercedes-Benz Escolar',
      status: 'VOANDO',
    });
    const erros = await validate(dto);
    expect(erros.some((e) => e.property === 'status')).toBe(true);
  });
  it('deve rejeitar placa que não seja string', async () => {
    const dto = Object.assign(new CreateOnibusDto(), {
      placa: 123456,
      identificacaoRFID: 'RFID-001',
      modelo: 'Mercedes-Benz Escolar',
      status: Object.values(StatusOnibus)[0],
    });
    const erros = await validate(dto);
    expect(erros.some((e) => e.property === 'placa')).toBe(true);
  });
  it('deve rejeitar modelo que não seja string', async () => {
    const dto = Object.assign(new CreateOnibusDto(), {
      placa: 'ABC1D23',
      identificacaoRFID: 'RFID-001',
      modelo: 123,
      status: Object.values(StatusOnibus)[0],
    });
    const erros = await validate(dto);
    expect(erros.some((e) => e.property === 'modelo')).toBe(true);
  });
  it('deve rejeitar RFID que não seja string', async () => {
    const dto = Object.assign(new CreateOnibusDto(), {
      placa: 'ABC1D23',
      identificacaoRFID: 999,
      modelo: 'Mercedes-Benz Escolar',
      status: Object.values(StatusOnibus)[0],
    });
    const erros = await validate(dto);
    expect(erros.some((e) => e.property === 'identificacaoRFID')).toBe(true);
  });
});
