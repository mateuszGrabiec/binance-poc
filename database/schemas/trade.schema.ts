import * as mongoose from 'mongoose';

export const TradeSchema = new mongoose.Schema({
  openTime: Number,
  open: Number,
  high: Number,
  low: Number,
  close: Number,
  volume: Number,
  closeTime: Number,
  quoteAssetVolume: Number,
  numberOfTrades: Number,
  takerBuyBaseAssetVolume: Number,
  takerBuyQuoteAssetVolume: Number,
  ignore: Number,
});
