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
import { RotasService } from './rotas.service.js';
import { CreateRotasDto } from './dto/create-rotas.dto.js';
import { UpdateRotasDto } from './dto/update-rotas.dto.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { RolesGuard } from '../auth/roles.guard.js';
import { Roles } from '../auth/roles.decorator.js';
import { TipoUsuario } from '../database/entities/enums.js';
@Controller('rotas')
export class RotasController {
  constructor(private readonly rotasService: RotasService) {}
  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(TipoUsuario.ADMIN)
  create(@Body() body: CreateRotasDto) {
    return this.rotasService.create(body);
  }
  @Get()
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
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.rotasService.findOne(id);
  }
  @Put(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(TipoUsuario.ADMIN)
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: UpdateRotasDto,
  ) {
    return this.rotasService.update(id, body);
  }
  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(TipoUsuario.ADMIN)
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.rotasService.remove(id);
  }
}
