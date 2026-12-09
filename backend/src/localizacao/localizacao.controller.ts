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

import { LocalizacaoService } from './localizacao.service.js';
import { CreateLocalizacaoDto } from './dto/create-localizacao.dto.js';
import { UpdateLocalizacaoDto } from './dto/update-localizacao.dto.js';
import { CreateLocalizacaoRfidDto } from './dto/create-localizacao-rfid.dto.js';

import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { RolesGuard } from '../auth/roles.guard.js';
import { Roles } from '../auth/roles.decorator.js';
import { TipoUsuario } from '../database/entities/enums.js';

@ApiTags('Localização')
@ApiBearerAuth()
@Controller('localizacoes')
@UseGuards(JwtAuthGuard, RolesGuard)
export class LocalizacaoController {
  constructor(
    private readonly localizacaoService: LocalizacaoService,
  ) {}

  @Post()
  @Roles(TipoUsuario.ADMIN)
  @ApiOperation({ summary: 'Registrar uma nova localização' })
  @ApiResponse({ status: 201, description: 'Localização registrada com sucesso.' })
  @ApiResponse({ status: 400, description: 'Dados inválidos.' })
  @ApiResponse({ status: 401, description: 'Não autenticado.' })
  @ApiResponse({ status: 403, description: 'Acesso restrito a administradores.' })
  create(@Body() data: CreateLocalizacaoDto) {
    return this.localizacaoService.create(data);
  }

  @Get()
  @ApiOperation({ summary: 'Listar localizações com filtros e paginação' })
  @ApiQuery({ name: 'page', required: false, description: 'Número da página' })
  @ApiQuery({ name: 'limit', required: false, description: 'Quantidade por página' })
  @ApiQuery({ name: 'onibusId', required: false, description: 'Filtrar pelo ID do ônibus' })
  @ApiResponse({ status: 200, description: 'Lista de localizações retornada com sucesso.' })
  @ApiResponse({ status: 401, description: 'Não autenticado.' })
  findAll(
    @Query('page') page?: string,
    @Query('limit') limit?: string,
    @Query('onibusId') onibusId?: string,
  ) {
    return this.localizacaoService.findAll({
      page,
      limit,
      onibusId,
    });
  }

  @Get(':id')
  @ApiOperation({ summary: 'Buscar localização pelo ID' })
  @ApiParam({ name: 'id', description: 'Identificador da localização' })
  @ApiResponse({ status: 200, description: 'Localização encontrada.' })
  @ApiResponse({ status: 401, description: 'Não autenticado.' })
  @ApiResponse({ status: 404, description: 'Localização não encontrada.' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.localizacaoService.findOne(id);
  }

  @Post('rfid')
  @Roles(TipoUsuario.ADMIN)
  @ApiOperation({ summary: 'Registrar localização por identificação RFID' })
  @ApiResponse({ status: 201, description: 'Localização RFID registrada.' })
  @ApiResponse({ status: 400, description: 'Dados inválidos.' })
  @ApiResponse({ status: 401, description: 'Não autenticado.' })
  @ApiResponse({ status: 403, description: 'Acesso restrito a administradores.' })
  createByRfid(@Body() data: CreateLocalizacaoRfidDto) {
    return this.localizacaoService.createByRfid(data);
  }

  @Get('rfid/:identificacaoRFID/ultima')
  @Roles(TipoUsuario.ADMIN)
  @ApiOperation({ summary: 'Buscar última localização pelo RFID' })
  @ApiParam({ name: 'identificacaoRFID', description: 'Identificação RFID do ônibus' })
  @ApiResponse({ status: 200, description: 'Última localização encontrada.' })
  @ApiResponse({ status: 401, description: 'Não autenticado.' })
  @ApiResponse({ status: 403, description: 'Acesso restrito a administradores.' })
  @ApiResponse({ status: 404, description: 'Nenhuma localização encontrada para o RFID informado.' })
  findLatestByRfid(
    @Param('identificacaoRFID') identificacaoRFID: string,
  ) {
    return this.localizacaoService.findLatestByRfid(identificacaoRFID);
  }

  @Put(':id')
  @Roles(TipoUsuario.ADMIN)
  @ApiOperation({ summary: 'Atualizar uma localização' })
  @ApiParam({ name: 'id', description: 'Identificador da localização' })
  @ApiResponse({ status: 200, description: 'Localização atualizada com sucesso.' })
  @ApiResponse({ status: 400, description: 'Dados inválidos.' })
  @ApiResponse({ status: 401, description: 'Não autenticado.' })
  @ApiResponse({ status: 403, description: 'Acesso restrito a administradores.' })
  @ApiResponse({ status: 404, description: 'Localização não encontrada.' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() data: UpdateLocalizacaoDto,
  ) {
    return this.localizacaoService.update(id, data);
  }

  @Delete(':id')
  @Roles(TipoUsuario.ADMIN)
  @ApiOperation({ summary: 'Excluir uma localização' })
  @ApiParam({ name: 'id', description: 'Identificador da localização' })
  @ApiResponse({ status: 200, description: 'Localização excluída com sucesso.' })
  @ApiResponse({ status: 401, description: 'Não autenticado.' })
  @ApiResponse({ status: 403, description: 'Acesso restrito a administradores.' })
  @ApiResponse({ status: 404, description: 'Localização não encontrada.' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.localizacaoService.remove(id);
  }
}