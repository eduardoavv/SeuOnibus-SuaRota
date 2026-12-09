
import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Param,
  ParseIntPipe,
  Body,
  UseGuards,
  Request,
  BadRequestException,
} from '@nestjs/common';

import {
  ApiBearerAuth,
  ApiBody,
  ApiProperty,
} from '@nestjs/swagger';

import { IsBoolean } from 'class-validator';

import { FavoritosService } from './favoritos.service.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';

interface UsuarioAutenticado {
  id: number;
}

class AtualizarFavoritoDto {
  @ApiProperty({
    description:
      'Define se o usuário deseja receber notificações de atraso.',
    example: false,
    type: Boolean,
  })
  @IsBoolean()
  notificarAtraso!: boolean;
}

@Controller('favoritos')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
export class FavoritosController {
  constructor(
    private readonly favoritosService: FavoritosService,
  ) {}

  @Post(':rotaId')
  criar(
    @Param('rotaId', ParseIntPipe) rotaId: number,
    @Request() request: { user: UsuarioAutenticado },
  ) {
    return this.favoritosService.criar(request.user.id, rotaId);
  }

  @Get()
  listar(@Request() request: { user: UsuarioAutenticado }) {
    return this.favoritosService.listar(request.user.id);
  }

  @Patch(':rotaId')
  @ApiBody({ type: AtualizarFavoritoDto })
  atualizar(
    @Param('rotaId', ParseIntPipe) rotaId: number,
    @Body() body: AtualizarFavoritoDto,
    @Request() request: { user: UsuarioAutenticado },
  ) {
    if (typeof body?.notificarAtraso !== 'boolean') {
      throw new BadRequestException(
        'notificarAtraso deve ser verdadeiro ou falso.',
      );
    }

    return this.favoritosService.atualizarNotificacao(
      request.user.id,
      rotaId,
      body.notificarAtraso,
    );
  }

  @Delete(':rotaId')
  remover(
    @Param('rotaId', ParseIntPipe) rotaId: number,
    @Request() request: { user: UsuarioAutenticado },
  ) {
    return this.favoritosService.remover(request.user.id, rotaId);
  }
}
