import 'reflect-metadata';
import { existsSync } from 'node:fs';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { configureHttp } from './http/configure.js';
import { openDatabase } from './store/database.js';
import { TableRooms } from './tables/table-rooms.js';

const DEFAULT_PORT = 3100;

if (existsSync('.env')) process.loadEnvFile('.env');
const databaseUrl = process.env.DATABASE_URL;
if (!databaseUrl) {
  throw new Error('DATABASE_URL is not set. Copy apps/server/.env.example to apps/server/.env.');
}

const database = openDatabase(databaseUrl);
const folders = {
  uploads: process.env.UPLOADS_DIR ?? 'uploads',
  readyMaps: process.env.READY_MAPS_DIR ?? '../../packages/adventures/maps',
  artwork: process.env.ARTWORK_DIR ?? '../../packages/artwork',
};
const app = await NestFactory.create(AppModule.create(database, folders));
configureHttp(app);
await app.get(TableRooms).open(app.getHttpServer());

const shutdown = async () => {
  await app.close();
  await database.$disconnect();
  process.exit(0);
};
process.once('SIGINT', () => void shutdown());
process.once('SIGTERM', () => void shutdown());

await app.listen(Number(process.env.PORT ?? DEFAULT_PORT), process.env.HOST ?? '127.0.0.1');
