import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { StrategiesModule } from '../auth/strategies/strategies.module.js';
import { Parada } from '../database/entities/parada.entity.js';
import { ParadasController } from './paradas.controller.js';
import { ParadasService } from './paradas.service.js';
@Module({
  imports: [TypeOrmModule.forFeature([Parada]), StrategiesModule],
  controllers: [ParadasController],
  providers: [ParadasService],
})
export class ParadasModule {}
