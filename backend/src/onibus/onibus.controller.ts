import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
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

import { OnibusService } from './onibus.service.js';
import { CreateOnibusDto } from './dto/create-onibus.dto.js';
import { UpdateOnibusDto } from './dto/update-onibus.dto.js';

import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { RolesGuard } from '../auth/roles.guard.js';
import { Roles } from '../auth/roles.decorator.js';
import { TipoUsuario } from '../database/entities/enums.js';

@ApiTags('Ônibus')
@Controller('onibus')
export class OnibusController {
  constructor(private readonly onibusService: OnibusService) {}

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(TipoUsuario.ADMIN)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Cadastrar um novo ônibus' })
  @ApiResponse({ status: 201, description: 'Ônibus cadastrado com sucesso.' })
  @ApiResponse({ status: 400, description: 'Dados inválidos.' })
  @ApiResponse({ status: 401, description: 'Não autenticado.' })
  @ApiResponse({ status: 403, description: 'Acesso restrito a administradores.' })
  create(@Body() createOnibusDto: CreateOnibusDto) {
    return this.onibusService.create(createOnibusDto);
  }

  @Get()
  @ApiOperation({ summary: 'Listar ônibus com filtros e paginação' })
  @ApiQuery({ name: 'page', required: false, description: 'Número da página' })
  @ApiQuery({ name: 'limit', required: false, description: 'Quantidade por página' })
  @ApiQuery({ name: 'status', required: false, description: 'Filtrar pelo status do ônibus' })
  @ApiQuery({ name: 'placa', required: false, description: 'Filtrar pela placa' })
  @ApiResponse({ status: 200, description: 'Lista de ônibus retornada com sucesso.' })
  findAll(
    @Query('page') page?: string,
    @Query('limit') limit?: string,
    @Query('status') status?: string,
    @Query('placa') placa?: string,
  ) {
    return this.onibusService.findAll({
      page,
      limit,
      status,
      placa,
    });
  }

  @Get(':id')
  @ApiOperation({ summary: 'Buscar ônibus pelo ID' })
  @ApiParam({ name: 'id', description: 'Identificador do ônibus' })
  @ApiResponse({ status: 200, description: 'Ônibus encontrado.' })
  @ApiResponse({ status: 404, description: 'Ônibus não encontrado.' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.onibusService.findOne(id);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(TipoUsuario.ADMIN)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Atualizar dados de um ônibus' })
  @ApiParam({ name: 'id', description: 'Identificador do ônibus' })
  @ApiResponse({ status: 200, description: 'Ônibus atualizado com sucesso.' })
  @ApiResponse({ status: 400, description: 'Dados inválidos.' })
  @ApiResponse({ status: 401, description: 'Não autenticado.' })
  @ApiResponse({ status: 403, description: 'Acesso restrito a administradores.' })
  @ApiResponse({ status: 404, description: 'Ônibus não encontrado.' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateOnibusDto: UpdateOnibusDto,
  ) {
    return this.onibusService.update(id, updateOnibusDto);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(TipoUsuario.ADMIN)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Excluir um ônibus' })
  @ApiParam({ name: 'id', description: 'Identificador do ônibus' })
  @ApiResponse({ status: 200, description: 'Ônibus excluído com sucesso.' })
  @ApiResponse({ status: 401, description: 'Não autenticado.' })
  @ApiResponse({ status: 403, description: 'Acesso restrito a administradores.' })
  @ApiResponse({ status: 404, description: 'Ônibus não encontrado.' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.onibusService.remove(id);
  }
}