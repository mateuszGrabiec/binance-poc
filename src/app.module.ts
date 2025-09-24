import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { DatabaseModule } from 'database/database.module';
import { tradeProviders } from 'database/schemas/trade.poviders';

@Module({
  imports: [DatabaseModule],
  controllers: [AppController],
  providers: [AppService, ...tradeProviders],
})
export class AppModule {}
