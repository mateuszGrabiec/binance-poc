import { Inject, Injectable } from '@nestjs/common';
import 'dotenv/config';
import { MainClient } from 'binance';
import { Trade } from 'database/schemas/trade.interface';
import { Model } from 'mongoose';

const client = new MainClient({
  api_key: process.env.BINANCE_API_KEY,
  api_secret: process.env.BINANCE_SECRET_KEY,
  testnet: true,
});

@Injectable()
export class AppService {
  constructor(
    @Inject('TRADE_MODEL')
    private tradesModel: Model<Trade>,
  ) {}

  getHello(): string {
    return 'Hello World!' + process.env.DUMMYENV;
  }

  async getLastTrades(): Promise<any> {
    const trades = [];
    try {
      const response = await client.getKlines({
        startTime: new Date().valueOf() - 3600000 * 24 * 7,
        endTime: new Date().valueOf(),
        symbol: 'BTCUSDT',
        interval: '1h',
      });
      console.log('🚀 ~ AppService ~ getLastTrades ~ response:', response);
    } catch (err) {
      console.error('Failed fetch trades', err);
    }

    return trades;
  }

  async findAll(): Promise<Trade[]> {
    return this.tradesModel.find().exec();
  }
}
