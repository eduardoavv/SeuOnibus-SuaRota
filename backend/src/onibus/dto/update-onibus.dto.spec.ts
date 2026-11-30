import { describe, it, expect } from 'vitest';
import { validate } from 'class-validator';
import { UpdateOnibusDto } from './update-onibus.dto.js';
import { StatusOnibus } from '../../database/entities/enums.js';
describe('UpdateOnibusDto', () => {
  it('deve aceitar atualizaÃ§Ã£o somente da placa', async () => {
    const dto = Object.assign(new UpdateOnibusDto(), {
      placa: 'ABC1D23',
    });
    expect(await validate(dto)).toHaveLength(0);
  });
  it('deve aceitar atualizaÃ§Ã£o somente do modelo', async () => {
    const dto = Object.assign(new UpdateOnibusDto(), {
      modelo: 'Volvo Escolar',
    });
    expect(await validate(dto)).toHaveLength(0);
  });
  it('deve aceitar atualizaÃ§Ã£o somente do status', async () => {
    const dto = Object.assign(new UpdateOnibusDto(), {
      status: Object.values(StatusOnibus)[0],
    });
    expect(await validate(dto)).toHaveLength(0);
  });
  it('deve aceitar atualizaÃ§Ã£o somente do RFID', async () => {
    const dto = Object.assign(new UpdateOnibusDto(), {
      identificacaoRFID: 'RFID-002',
    });
    expect(await validate(dto)).toHaveLength(0);
  });
  it('deve aceitar objeto vazio', async () => {
    const dto = Object.assign(new UpdateOnibusDto(), {});
    expect(await validate(dto)).toHaveLength(0);
  });
  it('deve rejeitar placa que nÃ£o seja string', async () => {
    const dto = Object.assign(new UpdateOnibusDto(), {
      placa: 123,
    });
    const erros = await validate(dto);
    expect(erros.some((e) => e.property === 'placa')).toBe(true);
  });
  it('deve rejeitar status invÃ¡lido', async () => {
    const dto = Object.assign(new UpdateOnibusDto(), {
      status: 'INEXISTENTE',
    });
    const erros = await validate(dto);
    expect(erros.some((e) => e.property === 'status')).toBe(true);
  });
  it('deve rejeitar modelo vazio quando informado', async () => {
    const dto = Object.assign(new UpdateOnibusDto(), {
      modelo: '',
    });
    const erros = await validate(dto);
    expect(erros.some((e) => e.property === 'modelo')).toBe(true);
  });
});
