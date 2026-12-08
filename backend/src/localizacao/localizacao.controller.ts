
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
} from '@nestjs/common';
import {
  ApiOperation,
  ApiParam,
  ApiQuery,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';

import { LocalizacaoService } from './localizacao.service.js';
import { CreateLocalizacaoDto } from './dto/create-localizacao.dto.js';
import { UpdateLocalizacaoDto } from './dto/update-localizacao.dto.js';

@ApiTags('Localização')
@Controller('localizacoes')
export class LocalizacaoController {
  constructor(
    private readonly localizacaoService: LocalizacaoService,
  ) {}

  @Post()
  @ApiOperation({ summary: 'Registrar uma nova localização' })
  @ApiResponse({ status: 201, description: 'Localização registrada com sucesso.' })
  @ApiResponse({ status: 400, description: 'Dados inválidos.' })
  create(@Body() data: CreateLocalizacaoDto) {
    return this.localizacaoService.create(data);
  }

  @Get()
  @ApiOperation({ summary: 'Listar localizações com filtros e paginação' })
  @ApiQuery({ name: 'page', required: false, description: 'Número da página' })
  @ApiQuery({ name: 'limit', required: false, description: 'Quantidade por página' })
  @ApiQuery({ name: 'onibusId', required: false, description: 'Filtrar pelo ID do ônibus' })
  @ApiResponse({ status: 200, description: 'Lista de localizações retornada com sucesso.' })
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
  @ApiResponse({ status: 404, description: 'Localização não encontrada.' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.localizacaoService.findOne(id);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Atualizar uma localização' })
  @ApiParam({ name: 'id', description: 'Identificador da localização' })
  @ApiResponse({ status: 200, description: 'Localização atualizada com sucesso.' })
  @ApiResponse({ status: 404, description: 'Localização não encontrada.' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() data: UpdateLocalizacaoDto,
  ) {
    return this.localizacaoService.update(id, data);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Excluir uma localização' })
  @ApiParam({ name: 'id', description: 'Identificador da localização' })
  @ApiResponse({ status: 200, description: 'Localização excluída com sucesso.' })
  @ApiResponse({ status: 404, description: 'Localização não encontrada.' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.localizacaoService.remove(id);
  }
}
