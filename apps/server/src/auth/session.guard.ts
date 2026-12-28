import {
  createParamDecorator,
  Inject,
  Injectable,
  type CanActivate,
  type ExecutionContext,
} from '@nestjs/common';
import type { Request } from 'express';
import type { User } from '../generated/prisma/client.js';
import { refuse } from '../http/errors.js';
import { AuthService } from './auth.service.js';
import { SESSION_COOKIE } from './session-tokens.js';

interface UserRequest extends Request {
  user?: User;
}

export function sessionToken(request: Request): string | undefined {
  const cookies = request.cookies as Record<string, unknown> | undefined;
  const token = cookies?.[SESSION_COOKIE];
  return typeof token === 'string' ? token : undefined;
}

/** Lets a request through only with a valid session cookie, and remembers its user. */
@Injectable()
export class SessionGuard implements CanActivate {
  constructor(@Inject(AuthService) private readonly auth: AuthService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<UserRequest>();
    const user = await this.auth.userForToken(sessionToken(request));
    if (!user) throw refuse('signed-out');
    request.user = user;
    return true;
  }
}

/** The user of a request that passed the SessionGuard. */
export const CurrentUser = createParamDecorator((_data: unknown, context: ExecutionContext) => {
  const user = context.switchToHttp().getRequest<UserRequest>().user;
  if (!user) throw refuse('signed-out');
  return user;
});
