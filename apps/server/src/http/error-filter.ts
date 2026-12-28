import { Catch, HttpException, Logger, type ArgumentsHost } from '@nestjs/common';
import type { ErrorCode } from '@app/shared';
import { isErrorCode } from '@app/shared';
import type { Request, Response } from 'express';

/** Errors raised by Express or Nest themselves, such as a malformed JSON body. */
function codeForStatus(status: number): ErrorCode {
  if (status === 404) return 'not-found';
  return status < 500 ? 'invalid-request' : 'server-error';
}

/** Every error leaves as `{ error: code }`; unexpected ones are logged with the route, never the body. */
@Catch()
export class ErrorFilter {
  private readonly logger = new Logger('Http');

  catch(exception: unknown, host: ArgumentsHost): void {
    const http = host.switchToHttp();
    const request = http.getRequest<Request>();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    if (status >= 500) {
      this.logger.error(
        `${request.method} ${request.path}`,
        exception instanceof Error ? exception.stack : String(exception),
      );
    }
    const body = exception instanceof HttpException ? exception.getResponse() : undefined;
    const given = typeof body === 'object' ? (body as { error?: unknown }).error : undefined;
    const error = isErrorCode(given) ? given : codeForStatus(status);
    http.getResponse<Response>().status(status).json({ error });
  }
}
