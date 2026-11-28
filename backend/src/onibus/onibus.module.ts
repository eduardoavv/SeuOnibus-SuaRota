import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { StrategiesModule } from '../auth/strategies/strategies.module.js';
import { Onibus } from '../database/entities/onibus.entity.js';
import { OnibusController } from './onibus.controller.js';
import { OnibusService } from './onibus.service.js';
@Module({
  imports: [TypeOrmModule.forFeature([Onibus]), StrategiesModule],
  controllers: [OnibusController],
  providers: [OnibusService],
})
export class OnibusModule {}
