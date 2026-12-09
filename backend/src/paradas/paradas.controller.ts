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

import { ParadasService } from './paradas.service.js';
import { CreateParadaDto } from './dto/create-parada.dto.js';
import { UpdateParadaDto } from './dto/update-parada.dto.js';

import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { RolesGuard } from '../auth/roles.guard.js';
import { Roles } from '../auth/roles.decorator.js';
import { TipoUsuario } from '../database/entities/enums.js';

@ApiTags('Paradas')
@Controller('paradas')
export class ParadasController {
  constructor(private readonly paradasService: ParadasService) {}

  @Get()
  @ApiOperation({ summary: 'Listar paradas com filtros e paginação' })
  @ApiQuery({ name: 'page', required: false, description: 'Número da página' })
  @ApiQuery({ name: 'limit', required: false, description: 'Quantidade por página' })
  @ApiQuery({ name: 'nome', required: false, description: 'Filtrar pelo nome da parada' })
  @ApiResponse({ status: 200, description: 'Lista de paradas retornada com sucesso.' })
  findAll(
    @Query('page') page?: string,
    @Query('limit') limit?: string,
    @Query('nome') nome?: string,
  ) {
    return this.paradasService.findAll({ page, limit, nome });
  }

  @Get(':id')
  @ApiOperation({ summary: 'Buscar parada pelo ID' })
  @ApiParam({ name: 'id', description: 'Identificador da parada' })
  @ApiResponse({ status: 200, description: 'Parada encontrada.' })
  @ApiResponse({ status: 404, description: 'Parada não encontrada.' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.paradasService.findOne(id);
  }

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(TipoUsuario.ADMIN)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Cadastrar uma nova parada' })
  @ApiResponse({ status: 201, description: 'Parada cadastrada com sucesso.' })
  @ApiResponse({ status: 400, description: 'Dados inválidos.' })
  @ApiResponse({ status: 401, description: 'Não autenticado.' })
  @ApiResponse({ status: 403, description: 'Acesso restrito a administradores.' })
  create(@Body() data: CreateParadaDto) {
    return this.paradasService.create(data);
  }

  @Put(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(TipoUsuario.ADMIN)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Atualizar uma parada existente' })
  @ApiParam({ name: 'id', description: 'Identificador da parada' })
  @ApiResponse({ status: 200, description: 'Parada atualizada com sucesso.' })
  @ApiResponse({ status: 400, description: 'Dados inválidos.' })
  @ApiResponse({ status: 401, description: 'Não autenticado.' })
  @ApiResponse({ status: 403, description: 'Acesso restrito a administradores.' })
  @ApiResponse({ status: 404, description: 'Parada não encontrada.' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() data: UpdateParadaDto,
  ) {
    return this.paradasService.update(id, data);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(TipoUsuario.ADMIN)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Excluir uma parada' })
  @ApiParam({ name: 'id', description: 'Identificador da parada' })
  @ApiResponse({ status: 200, description: 'Parada excluída com sucesso.' })
  @ApiResponse({ status: 401, description: 'Não autenticado.' })
  @ApiResponse({ status: 403, description: 'Acesso restrito a administradores.' })
  @ApiResponse({ status: 404, description: 'Parada não encontrada.' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.paradasService.remove(id);
  }
}