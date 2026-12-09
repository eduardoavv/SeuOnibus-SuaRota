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
  ApiOperation,
  ApiParam,
  ApiProperty,
  ApiResponse,
  ApiTags,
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

@ApiTags('Favoritos')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('favoritos')
export class FavoritosController {
  constructor(
    private readonly favoritosService: FavoritosService,
  ) {}

  @Post(':rotaId')
  @ApiOperation({ summary: 'Adicionar rota aos favoritos do usuário' })
  @ApiParam({ name: 'rotaId', description: 'Identificador da rota' })
  @ApiResponse({ status: 201, description: 'Favorito adicionado com sucesso.' })
  @ApiResponse({ status: 400, description: 'ID de rota inválido.' })
  @ApiResponse({ status: 401, description: 'Não autenticado.' })
  @ApiResponse({ status: 404, description: 'Rota não encontrada.' })
  criar(
    @Param('rotaId', ParseIntPipe) rotaId: number,
    @Request() request: { user: UsuarioAutenticado },
  ) {
    return this.favoritosService.criar(request.user.id, rotaId);
  }

  @Get()
  @ApiOperation({ summary: 'Listar rotas favoritas do usuário autenticado' })
  @ApiResponse({ status: 200, description: 'Lista de favoritos retornada com sucesso.' })
  @ApiResponse({ status: 401, description: 'Não autenticado.' })
  listar(@Request() request: { user: UsuarioAutenticado }) {
    return this.favoritosService.listar(request.user.id);
  }

  @Patch(':rotaId')
  @ApiOperation({ summary: 'Atualizar preferência de notificação de atraso' })
  @ApiParam({ name: 'rotaId', description: 'Identificador da rota' })
  @ApiBody({ type: AtualizarFavoritoDto })
  @ApiResponse({ status: 200, description: 'Preferência de notificação atualizada.' })
  @ApiResponse({ status: 400, description: 'Dados inválidos.' })
  @ApiResponse({ status: 401, description: 'Não autenticado.' })
  @ApiResponse({ status: 404, description: 'Favorito não encontrado.' })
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
  @ApiOperation({ summary: 'Remover rota dos favoritos do usuário' })
  @ApiParam({ name: 'rotaId', description: 'Identificador da rota' })
  @ApiResponse({ status: 200, description: 'Favorito removido com sucesso.' })
  @ApiResponse({ status: 401, description: 'Não autenticado.' })
  @ApiResponse({ status: 404, description: 'Favorito não encontrado.' })
  remover(
    @Param('rotaId', ParseIntPipe) rotaId: number,
    @Request() request: { user: UsuarioAutenticado },
  ) {
    return this.favoritosService.remover(request.user.id, rotaId);
  }
}