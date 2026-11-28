import { validate } from 'class-validator';
import { AtualizarUsuarioDto } from './atualizar-usuario.dto.js';
import { TipoUsuario } from '../../database/entities/enums.js';
describe('AtualizarUsuarioDto', () => {
  it('should accept a valid name', async () => {
    const dto = Object.assign(new AtualizarUsuarioDto(), { nome: 'Emerson' });
    expect(await validate(dto)).toHaveLength(0);
  });
  it('should accept a valid email', async () => {
    const dto = Object.assign(new AtualizarUsuarioDto(), { email: 'emerson@email.com' });
    expect(await validate(dto)).toHaveLength(0);
  });
  it('should accept a valid password', async () => {
    const dto = Object.assign(new AtualizarUsuarioDto(), { senha: '123456' });
    expect(await validate(dto)).toHaveLength(0);
  });
  it('should accept a valid user type', async () => {
    const dto = Object.assign(new AtualizarUsuarioDto(), {
      tipo: Object.values(TipoUsuario)[0],
    });
    expect(await validate(dto)).toHaveLength(0);
  });
  it('should accept an empty object', async () => {
    const dto = new AtualizarUsuarioDto();
    expect(await validate(dto)).toHaveLength(0);
  });
  it('should reject an empty name', async () => {
    const dto = Object.assign(new AtualizarUsuarioDto(), { nome: '' });
    expect(await validate(dto)).not.toHaveLength(0);
  });
  it('should reject an invalid email', async () => {
    const dto = Object.assign(new AtualizarUsuarioDto(), { email: 'email-invalido' });
    expect(await validate(dto)).not.toHaveLength(0);
  });
  it('should reject a short password', async () => {
    const dto = Object.assign(new AtualizarUsuarioDto(), { senha: '123' });
    expect(await validate(dto)).not.toHaveLength(0);
  });
  it('should reject an invalid user type', async () => {
    const dto = Object.assign(new AtualizarUsuarioDto(), { tipo: 'INVALIDO' });
    expect(await validate(dto)).not.toHaveLength(0);
  });
});
