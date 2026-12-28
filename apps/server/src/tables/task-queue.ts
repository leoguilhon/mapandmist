import { Logger } from '@nestjs/common';

/** Runs tasks one after the other. One that fails does not stop the next. */
export class TaskQueue {
  private static readonly logger = new Logger('Table');
  private last: Promise<void> = Promise.resolve();

  add(task: () => Promise<void>): Promise<void> {
    this.last = this.last.then(task).catch((error: unknown) => {
      const details = error instanceof Error ? error.stack : String(error);
      TaskQueue.logger.error('Task failed', details);
    });
    return this.last;
  }

  /** Resolves when everything added so far is done. */
  finished(): Promise<void> {
    return this.last;
  }
}
