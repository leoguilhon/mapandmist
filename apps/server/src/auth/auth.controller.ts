import {
  Body,
  Controller,
  Get,
  HttpCode,
  Inject,
  Post,
  Put,
  Req,
  Res,
  UseGuards,
} from '@nestjs/common';
import { LanguageInput, LoginInput, RegisterInput, type Account } from '@app/shared';
import type { CookieOptions, Request, Response } from 'express';
import type { User } from '../generated/prisma/client.js';
import { parseBody } from '../http/errors.js';
import { looksOf } from '../profiles/looks.js';
import { AuthService, type SignedIn } from './auth.service.js';
import { languageOf } from './language-of.js';
import { CurrentUser, SessionGuard, sessionToken } from './session.guard.js';
import { SESSION_COOKIE, SESSION_MS } from './session-tokens.js';

const accountOf = (user: User): Account => {
  const { id, displayName, email } = user;
  return { id, displayName, email, language: languageOf(user), ...looksOf(user) };
};

/** Secure unless switched off for plain HTTP on this computer. */
const cookieOptions = (): CookieOptions => ({
  httpOnly: true,
  sameSite: 'lax',
  secure: process.env.SESSION_COOKIE_SECURE !== 'false',
  path: '/',
});

/** Sign-up, sign-in and sign-out. The session lives in an httpOnly cookie. */
@Controller('auth')
export class AuthController {
  constructor(@Inject(AuthService) private readonly auth: AuthService) {}

  @Post('register')
  async register(
    @Body() body: unknown,
    @Req() request: Request,
    @Res({ passthrough: true }) response: Response,
  ): Promise<Account> {
    const input = parseBody(RegisterInput, body);
    return this.finish(await this.auth.register(input, clientOf(request)), response);
  }

  @Post('login')
  @HttpCode(200)
  async login(
    @Body() body: unknown,
    @Req() request: Request,
    @Res({ passthrough: true }) response: Response,
  ): Promise<Account> {
    const input = parseBody(LoginInput, body);
    return this.finish(await this.auth.signIn(input, clientOf(request)), response);
  }

  @Post('logout')
  @HttpCode(204)
  async logout(
    @Req() request: Request,
    @Res({ passthrough: true }) response: Response,
  ): Promise<void> {
    await this.auth.signOut(sessionToken(request));
    response.clearCookie(SESSION_COOKIE, cookieOptions());
  }

  @Get('me')
  @UseGuards(SessionGuard)
  me(@CurrentUser() user: User): Account {
    return accountOf(user);
  }

  @Put('me/language')
  @UseGuards(SessionGuard)
  async changeLanguage(@CurrentUser() user: User, @Body() body: unknown): Promise<Account> {
    const { language } = parseBody(LanguageInput, body);
    return accountOf(await this.auth.changeLanguage(user.id, language));
  }

  private finish({ user, token }: SignedIn, response: Response): Account {
    response.cookie(SESSION_COOKIE, token, { ...cookieOptions(), maxAge: SESSION_MS });
    return accountOf(user);
  }
}

function clientOf(request: Request): string {
  return request.ip ?? 'unknown';
}
