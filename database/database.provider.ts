import * as mongoose from 'mongoose';
import 'dotenv/config';

export const databaseProviders = [
  {
    provide: 'DATABASE_CONNECTION',
    useFactory: (): Promise<typeof mongoose> => {
      if (process.env.MONGO_DB_URI) {
        return mongoose.connect(process.env.MONGO_DB_URI);
      } else {
        throw new Error('MONGO_DB_URI was not provided');
      }
    },
  },
];
