import { Inject, Injectable } from '@nestjs/common';
import 'dotenv/config';
import { MainClient } from 'binance';
import { Trade } from 'database/schemas/trade.interface';
import { Model } from 'mongoose';
import { CreateTradeDto } from 'database/schemas/create-trade-dto';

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
    return 'Hello World!';
  }

  private async createTrade(trade: CreateTradeDto): Promise<Trade> {
    const createdCat = new this.tradesModel(trade);
    return createdCat.save();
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

      await Promise.all(
        response.map(async (kline) => {
          await this.createTrade({
            openTime: kline[0],
            // TODO refactor to func instead of those ugly duplication
            open: parseFloat(kline[1].toString()),
            high: parseFloat(kline[2].toString()),
            low: parseFloat(kline[3].toString()),
            close: parseFloat(kline[4].toString()),
            volume: parseFloat(kline[5].toString()),
            closeTime: kline[6],
            quoteAssetVolume: parseFloat(kline[7].toString()),
            numberOfTrades: kline[8],
            takerBuyBaseAssetVolume: parseFloat(kline[9].toString()),
            takerBuyQuoteAssetVolume: parseFloat(kline[10].toString()),
            ignore: parseFloat(kline[11].toString()),
          });
        }),
      );
    } catch (err) {
      console.error('Failed fetch trades', err);
    }

    return trades;
  }

  async findAll(): Promise<Trade[]> {
    return this.tradesModel.find();
  }

  // Endpoint simulating trades
  async simulateTrade(startTime?: Date): Promise<string> {
    // possible improve add error if date is bigger than now -2 days if its still be simuulated
    const startTimeEpoch =
      startTime?.valueOf() ?? new Date().valueOf() - 3600000 * 24 * 2; //get by param or data from last 2 days
    const klines = await this.tradesModel
      .find({ closeTime: { $gte: startTimeEpoch } })
      .exec();
    // Alg get from klines minus 1 day (better will be define a trend based on vector calculation)
    // order by date if get first and last value
    // CASE 1
    // if last val is bigger than first simulate sell => for this show diference beetween price
    // (as in this case user seeled crypto difference wil be potetial save or potential loss)
    // CASE 2
    // if first val is bigger than last simulate buy => for this show diference beetween price
    const sorted = klines.sort((a, b) => a.closeTime - b.closeTime); // Betterd will be sort on mondo than in code
    const oldKlines = klines.filter(
      (k) => k.closeTime > startTimeEpoch.valueOf() + 3600000 * 24,
    );
    const lastOldKline = oldKlines.pop();
    const userPrice = oldKlines[0].low;
    const valueNow = sorted.pop()?.low;
    if (!valueNow) {
      throw new Error('Unalble to connect with binance');
    }
    if (userPrice < lastOldKline!.low) {
      return `Value of your asset ${userPrice > valueNow ? 'loss' : 'groved'}: ${valueNow - userPrice} USDT value for 1 BTC`;
    } else {
      return `If bot didn't sell ${userPrice > valueNow ? 'loss' : 'earn'} in today will be: ${userPrice - valueNow} USDT  for 1 BTC`;
    }
  }
}
