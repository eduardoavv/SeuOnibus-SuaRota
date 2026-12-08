import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { StrategiesModule } from '../auth/strategies/strategies.module.js';
import { Rota } from '../database/entities/rota.entity.js';
import { RotasController } from './rotas.controller.js';
import { RotasService } from './rotas.service.js';
@Module({
  imports: [TypeOrmModule.forFeature([Rota]), StrategiesModule],
  controllers: [RotasController],
  providers: [RotasService],
})
export class RotasModule {}
