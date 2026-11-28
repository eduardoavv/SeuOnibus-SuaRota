import {
  IsEmail,
  IsNotEmpty,
  IsString,
  MinLength,
  IsIn,
} from 'class-validator';
import { TipoUsuario } from '../../database/entities/enums.js';
export class CriarUsuarioDto {
  @IsString()
  @IsNotEmpty({ message: 'O nome e obrigatorio.' })
  nome: string;
  @IsEmail({}, { message: 'Informe um e-mail valido.' })
  @IsNotEmpty({ message: 'O e-mail e obrigatorio.' })
  email: string;
  @IsString()
  @IsNotEmpty({ message: 'A senha e obrigatoria.' })
  @MinLength(6, {
    message: 'A senha deve ter pelo menos 6 caracteres.',
  })
  senha: string;
  @IsString()
  @IsNotEmpty({ message: 'O tipo de usuario e obrigatorio.' })
  @IsIn(
    [
      TipoUsuario.ALUNO,
      TipoUsuario.RESPONSAVEL,
      TipoUsuario.PASSAGEIRO,
    ],
    { message: 'Tipo de usuario invalido para cadastro.' },
  )
  tipo: TipoUsuario;
}
