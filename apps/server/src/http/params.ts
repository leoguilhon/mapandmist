import { Param, ParseUUIDPipe } from '@nestjs/common';
import { refuse } from './errors.js';

/** An id in the route. A malformed one is just something that does not exist. */
export const IdParam = (name: string) =>
  Param(name, new ParseUUIDPipe({ exceptionFactory: () => refuse('not-found') }));
