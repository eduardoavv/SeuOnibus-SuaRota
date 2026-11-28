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
import { LocalizacaoService } from './localizacao.service.js';
import { CreateLocalizacaoDto } from './dto/create-localizacao.dto.js';
import { UpdateLocalizacaoDto } from './dto/update-localizacao.dto.js';
import { CreateLocalizacaoRfidDto } from './dto/create-localizacao-rfid.dto.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { RolesGuard } from '../auth/roles.guard.js';
import { Roles } from '../auth/roles.decorator.js';
import { TipoUsuario } from '../database/entities/enums.js';
@Controller('localizacoes')
export class LocalizacaoController {
  constructor(
    private readonly localizacaoService: LocalizacaoService,
  ) {}
  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(TipoUsuario.ADMIN)
  create(@Body() data: CreateLocalizacaoDto) {
    return this.localizacaoService.create(data);
  }
  @Post('rfid')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(TipoUsuario.ADMIN)
  createByRfid(@Body() data: CreateLocalizacaoRfidDto) {
    return this.localizacaoService.createByRfid(data);
  }
  @Get('rfid/:identificacaoRFID/ultima')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(TipoUsuario.ADMIN)
  findLatestByRfid(
    @Param('identificacaoRFID') identificacaoRFID: string,
  ) {
    return this.localizacaoService.findLatestByRfid(identificacaoRFID);
  }
  @Get()
  @UseGuards(JwtAuthGuard)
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
  @UseGuards(JwtAuthGuard)
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.localizacaoService.findOne(id);
  }
  @Put(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(TipoUsuario.ADMIN)
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() data: UpdateLocalizacaoDto,
  ) {
    return this.localizacaoService.update(id, data);
  }
  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(TipoUsuario.ADMIN)
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.localizacaoService.remove(id);
  }
}
