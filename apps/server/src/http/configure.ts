import type { INestApplication } from '@nestjs/common';
import cookieParser from 'cookie-parser';
import type { NextFunction, Request, Response } from 'express';
import { ErrorFilter } from './error-filter.js';

/** Types a plain form of another site cannot send. */
const SAFE_TYPES = ['application/json', 'image/'];
const CHANGES = new Set(['POST', 'PUT', 'PATCH', 'DELETE']);

/**
 * Shared HTTP setup: every route lives under /api and changes must be sent as
 * JSON or as an image. Browsers cannot send either to another site without
 * asking it first (CORS), and this server allows no other origin, so a page
 * elsewhere cannot act with someone's cookie.
 */
export function configureHttp(app: INestApplication): void {
  app.setGlobalPrefix('api');
  app.useGlobalFilters(new ErrorFilter());
  // Behind a proxy the client address comes from X-Forwarded-For; only the
  // given number of proxies is trusted.
  const proxies = Number(process.env.TRUSTED_PROXIES ?? 0);
  if (Number.isInteger(proxies) && proxies > 0) {
    (app.getHttpAdapter().getInstance() as { set(key: string, value: unknown): void }).set(
      'trust proxy',
      proxies,
    );
  }
  app.use(cookieParser());
  app.use((request: Request, response: Response, next: NextFunction) => {
    const type = (request.headers['content-type'] ?? '').toLowerCase();
    if (CHANGES.has(request.method) && !SAFE_TYPES.some((safe) => type.startsWith(safe))) {
      response.status(415).json({ error: 'invalid-request' });
      return;
    }
    next();
  });
}
