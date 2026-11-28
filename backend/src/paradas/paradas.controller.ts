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
import { ParadasService } from './paradas.service.js';
import { CreateParadaDto } from './dto/create-parada.dto.js';
import { UpdateParadaDto } from './dto/update-parada.dto.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { RolesGuard } from '../auth/roles.guard.js';
import { Roles } from '../auth/roles.decorator.js';
import { TipoUsuario } from '../database/entities/enums.js';
@Controller('paradas')
export class ParadasController {
  constructor(private readonly paradasService: ParadasService) {}
  @Get()
  findAll(
    @Query('page') page?: string,
    @Query('limit') limit?: string,
    @Query('nome') nome?: string,
  ) {
    return this.paradasService.findAll({ page, limit, nome });
  }
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.paradasService.findOne(id);
  }
  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(TipoUsuario.ADMIN)
  create(@Body() data: CreateParadaDto) {
    return this.paradasService.create(data);
  }
  @Put(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(TipoUsuario.ADMIN)
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() data: UpdateParadaDto,
  ) {
    return this.paradasService.update(id, data);
  }
  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(TipoUsuario.ADMIN)
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.paradasService.remove(id);
  }
}
