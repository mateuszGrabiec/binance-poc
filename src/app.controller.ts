import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Get('/trades/load')
  lastTrades() {
    return this.appService.getLastTrades();
  }

  @Get('/trades/db')
  getTradesFromDb() {
    return this.appService.findAll();
  }

  // TODO this should have amount & currency if not pick up itself
  @Get('/trades/simulate')
  simulateTrade() {
    return this.appService.simulateTrade();
  }
}
