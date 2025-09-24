import { Connection } from 'mongoose';
import { TradeSchema } from './trade.schema';

export const tradeProviders = [
  {
    provide: 'TRADE_MODEL',
    useFactory: (connection: Connection) =>
      connection.model('Trade', TradeSchema),
    inject: ['DATABASE_CONNECTION'],
  },
];
