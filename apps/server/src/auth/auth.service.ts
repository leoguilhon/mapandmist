import { Inject, Injectable } from '@nestjs/common';
import type { Language } from '@app/dnd5e';
import type { LoginInput, RegisterInput } from '@app/shared';
import type { User } from '../generated/prisma/client.js';
import { refuse } from '../http/errors.js';
import { DATABASE, isUniqueViolation, type Database } from '../store/database.js';
import { DUMMY_HASH, hashPassword, verifyPassword } from './passwords.js';
import { AttemptLimiter } from './rate-limit.js';
import { hashSessionToken, newSessionToken, SESSION_MS } from './session-tokens.js';

const WINDOW_MS = 5 * 60 * 1000;

export interface SignedIn {
  readonly user: User;
  readonly token: string;
}

/** Accounts with email and password, and sessions kept in the database. */
@Injectable()
export class AuthService {
  private readonly perClient = new AttemptLimiter(20, WINDOW_MS);
  private readonly perEmail = new AttemptLimiter(10, WINDOW_MS);

  constructor(@Inject(DATABASE) private readonly db: Database) {}

  async register(input: RegisterInput, client: string): Promise<SignedIn> {
    if (!this.perClient.attempt(`register:${client}`)) throw refuse('too-many-attempts');
    const { displayName, email, password, language } = input;
    const passwordHash = await hashPassword(password);
    try {
      const user = await this.db.user.create({
        data: { displayName, email, passwordHash, language },
      });
      return { user, token: await this.startSession(user.id) };
    } catch (error) {
      if (isUniqueViolation(error)) throw refuse('email-taken');
      throw error;
    }
  }

  async signIn({ email, password, language }: LoginInput, client: string): Promise<SignedIn> {
    if (!this.perClient.attempt(`login:${client}`) || !this.perEmail.attempt(email)) {
      throw refuse('too-many-attempts');
    }
    let user = await this.db.user.findUnique({ where: { email } });
    const matches = await verifyPassword(password, user?.passwordHash ?? DUMMY_HASH);
    if (!user || !matches) throw refuse('wrong-credentials');
    // Signing in is a good moment to drop this person's expired sessions.
    await this.db.session.deleteMany({
      where: { userId: user.id, expiresAt: { lte: new Date() } },
    });
    if (language) user = await this.changeLanguage(user.id, language);
    return { user, token: await this.startSession(user.id) };
  }

  changeLanguage(id: string, language: Language): Promise<User> {
    return this.db.user.update({ where: { id }, data: { language } });
  }

  async signOut(token: string | undefined): Promise<void> {
    if (!token) return;
    await this.db.session.deleteMany({ where: { tokenHash: hashSessionToken(token) } });
  }

  /** The user of a session token, or undefined when it is unknown or expired. */
  async userForToken(token: string | undefined): Promise<User | undefined> {
    if (!token || token.length > 100) return undefined;
    const session = await this.db.session.findUnique({
      where: { tokenHash: hashSessionToken(token) },
      include: { user: true },
    });
    return session && session.expiresAt.getTime() > Date.now() ? session.user : undefined;
  }

  private async startSession(userId: string): Promise<string> {
    const token = newSessionToken();
    await this.db.session.create({
      data: {
        tokenHash: hashSessionToken(token),
        userId,
        expiresAt: new Date(Date.now() + SESSION_MS),
      },
    });
    return token;
  }
}
