import { validate } from 'class-validator';
import { LoginDto } from './login.dto.js';
describe('LoginDto', () => {
  it('should accept valid credentials', async () => {
    const dto = Object.assign(new LoginDto(), {
      email: 'emerson@email.com',
      senha: '123456',
    });
    expect(await validate(dto)).toHaveLength(0);
  });
  it('should reject an invalid email', async () => {
    const dto = Object.assign(new LoginDto(), {
      email: 'email-invalido',
      senha: '123456',
    });
    expect(await validate(dto)).not.toHaveLength(0);
  });
  it('should reject an empty email', async () => {
    const dto = Object.assign(new LoginDto(), {
      email: '',
      senha: '123456',
    });
    expect(await validate(dto)).not.toHaveLength(0);
  });
  it('should reject an empty password', async () => {
    const dto = Object.assign(new LoginDto(), {
      email: 'emerson@email.com',
      senha: '',
    });
    expect(await validate(dto)).not.toHaveLength(0);
  });
  it('should reject a non-string password', async () => {
    const dto = Object.assign(new LoginDto(), {
      email: 'emerson@email.com',
      senha: 123456,
    });
    expect(await validate(dto)).not.toHaveLength(0);
  });
});
