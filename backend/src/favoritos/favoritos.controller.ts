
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

import { ApiBearerAuth } from '@nestjs/swagger';
import { FavoritosService } from './favoritos.service.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';

interface UsuarioAutenticado {
  id: number;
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
  atualizar(
    @Param('rotaId', ParseIntPipe) rotaId: number,
    @Body('notificarAtraso') notificarAtraso: boolean,
    @Request() request: { user: UsuarioAutenticado },
  ) {
    if (typeof notificarAtraso !== 'boolean') {
      throw new BadRequestException(
        'notificarAtraso deve ser verdadeiro ou falso.',
      );
    }

    return this.favoritosService.atualizarNotificacao(
      request.user.id,
      rotaId,
      notificarAtraso,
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
