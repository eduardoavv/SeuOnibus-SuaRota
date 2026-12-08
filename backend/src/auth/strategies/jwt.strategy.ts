import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
interface PayloadJwt {
  sub: number;
  email: string;
  tipo: string;
}
@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(configService: ConfigService) {
    const secret = configService.get<string>('JWT_SECRET');
    if (!secret) {
      throw new Error('JWT_SECRET não foi configurado.');
    }
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: secret,
    });
  }
  validate(payload: PayloadJwt) {
    if (!payload.sub || !payload.email || !payload.tipo) {
      throw new UnauthorizedException('Token inválido.');
    }
    return {
      id: payload.sub,
      email: payload.email,
      tipo: payload.tipo,
    };
  }
}
