import mongoose from 'mongoose';
import { env } from './env.js';

export async function connectMongo(): Promise<typeof mongoose> {
  const conn = await mongoose.connect(env.mongoUri, {
    autoIndex: true,
  });
  return conn;
}
