import { Controller, Post, Body, UseGuards } from '@nestjs/common';
import { ThrottlerGuard } from '@nestjs/throttler';

import { AuthService } from './auth.service.js';
import { LoginDto } from './dto/login.dto.js';


@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}
 
  @UseGuards(ThrottlerGuard)
  @Post('login')
  login(@Body() dados: LoginDto) {
    return this.authService.login(dados.email, dados.senha);
  }
}