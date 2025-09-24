import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Get('/trades')
  lastTrades() {
    return this.appService.getLastTrades();
  }

  @Get('/trades/db')
  getTradesFromDb() {
    return this.appService.findAll();
  }
}
