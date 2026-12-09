import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Put,
  Query,
  UseGuards,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiParam,
  ApiQuery,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';

import { RotasService } from './rotas.service.js';
import { CreateRotasDto } from './dto/create-rotas.dto.js';
import { UpdateRotasDto } from './dto/update-rotas.dto.js';

import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { RolesGuard } from '../auth/roles.guard.js';
import { Roles } from '../auth/roles.decorator.js';
import { TipoUsuario } from '../database/entities/enums.js';

@ApiTags('Rotas')
@Controller('rotas')
export class RotasController {
  constructor(private readonly rotasService: RotasService) {}

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(TipoUsuario.ADMIN)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Cadastrar uma nova rota' })
  @ApiResponse({ status: 201, description: 'Rota cadastrada com sucesso.' })
  @ApiResponse({ status: 400, description: 'Dados inválidos.' })
  @ApiResponse({ status: 401, description: 'Não autenticado.' })
  @ApiResponse({ status: 403, description: 'Acesso restrito a administradores.' })
  create(@Body() body: CreateRotasDto) {
    return this.rotasService.create(body);
  }

  @Get()
  @ApiOperation({ summary: 'Listar rotas com filtros e paginação' })
  @ApiQuery({ name: 'page', required: false, description: 'Número da página' })
  @ApiQuery({ name: 'limit', required: false, description: 'Quantidade por página' })
  @ApiQuery({ name: 'nome', required: false, description: 'Filtrar pelo nome da rota' })
  @ApiResponse({ status: 200, description: 'Lista de rotas retornada com sucesso.' })
  findAll(
    @Query('page') page?: string,
    @Query('limit') limit?: string,
    @Query('nome') nome?: string,
  ) {
    return this.rotasService.findAll({
      page,
      limit,
      nome,
    });
  }

  @Get(':id')
  @ApiOperation({ summary: 'Buscar rota pelo ID' })
  @ApiParam({ name: 'id', description: 'Identificador da rota' })
  @ApiResponse({ status: 200, description: 'Rota encontrada.' })
  @ApiResponse({ status: 404, description: 'Rota não encontrada.' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.rotasService.findOne(id);
  }

  @Put(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(TipoUsuario.ADMIN)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Atualizar uma rota existente' })
  @ApiParam({ name: 'id', description: 'Identificador da rota' })
  @ApiResponse({ status: 200, description: 'Rota atualizada com sucesso.' })
  @ApiResponse({ status: 400, description: 'Dados inválidos.' })
  @ApiResponse({ status: 401, description: 'Não autenticado.' })
  @ApiResponse({ status: 403, description: 'Acesso restrito a administradores.' })
  @ApiResponse({ status: 404, description: 'Rota não encontrada.' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: UpdateRotasDto,
  ) {
    return this.rotasService.update(id, body);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(TipoUsuario.ADMIN)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Excluir uma rota' })
  @ApiParam({ name: 'id', description: 'Identificador da rota' })
  @ApiResponse({ status: 200, description: 'Rota excluída com sucesso.' })
  @ApiResponse({ status: 401, description: 'Não autenticado.' })
  @ApiResponse({ status: 403, description: 'Acesso restrito a administradores.' })
  @ApiResponse({ status: 404, description: 'Rota não encontrada.' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.rotasService.remove(id);
  }
}