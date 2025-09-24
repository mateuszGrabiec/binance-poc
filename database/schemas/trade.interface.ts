import { Document } from 'mongoose';

export interface Trade extends Document {
  readonly openTime: number;
  readonly open: number;
  readonly high: number;
  readonly low: number;
  readonly close: number;
  readonly volume: number;
  readonly closeTime: number;
  readonly quoteAssetVolume: number;
  readonly numberOfTrades: number;
  readonly takerBuyBaseAssetVolume: number;
  readonly takerBuyQuoteAssetVolume: number;
  readonly ignore: number;
}
