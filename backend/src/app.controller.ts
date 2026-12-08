
import { Controller, Get } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { AppService } from './app.service.js';

@ApiTags('Aplicação')
@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  @ApiOperation({ summary: 'Verificar a mensagem inicial da API' })
  @ApiResponse({ status: 200, description: 'Mensagem retornada com sucesso.' })
  getHello(): string {
    return this.appService.getHello();
  }

  @Get('health')
  @ApiOperation({ summary: 'Verificar a saúde da API' })
  @ApiResponse({ status: 200, description: 'API funcionando.' })
  getHealth() {
    return {
      status: 'ok',
      message: 'API funcionando!',
      timestamp: new Date().toISOString(),
    };
  }
}
