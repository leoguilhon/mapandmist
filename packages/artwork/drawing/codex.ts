import { spawn } from 'node:child_process';
import { mkdtemp, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import { homedir, tmpdir } from 'node:os';
import path from 'node:path';
import { createInterface } from 'node:readline';

/**
 * Draws with Codex, the command-line tool of OpenAI, signed in with whoever runs this.
 * It spends the limits of their plan. `CODEX` says where it is when it is not on the PATH.
 */
const CODEX = process.env.CODEX ?? 'codex';
/** It only passes the request on, so the lightest model will do. */
const MODEL = process.env.CODEX_MODEL ?? 'gpt-6-luna';
const PATIENCE = 8 * 60_000;

const ERRAND = `Call the built-in image_gen tool exactly once with the request below, unchanged. \
It takes one to four minutes: while the script says it is still running, keep calling wait until \
it has completed and the picture was returned. Never finish earlier. Do not run shell commands, \
do not read or write other files, do not judge the picture. When it has completed, answer only: \
done. When it was refused or failed, do not try again; answer with the reason it gave.

Request: `;

const EDIT = 'Edit the attached picture: give it to the tool as the one to edit. ';

/** One picture, as Codex made it. With `base`, a PNG, it changes that picture instead of starting anew. */
export async function drawWithCodex(request: string, base?: Buffer): Promise<Buffer> {
  // An empty folder: it needs nothing of this project.
  const folder = await mkdtemp(path.join(tmpdir(), 'artwork-'));
  try {
    const attached = base && path.join(folder, 'base.png');
    if (attached) await writeFile(attached, base);
    const errand = attached ? ERRAND + EDIT : ERRAND;
    const events = await run(folder, errand + request, attached);
    const thread = /"thread_id":"([0-9a-f-]+)"/.exec(events)?.[1];
    const home = process.env.CODEX_HOME ?? path.join(homedir(), '.codex');
    const made = path.join(home, 'generated_images', thread ?? 'none');
    const [file] = await readdir(made).catch(() => []);
    // A refusal is an answer: whoever runs this decides what to do about it.
    if (!file) throw new Error(`No picture came back: ${events.slice(-600)}`);
    const picture = await readFile(path.join(made, file));
    await rm(made, { recursive: true });
    return picture;
  } finally {
    await rm(folder, { recursive: true, force: true });
  }
}

function run(folder: string, prompt: string, attached?: string): Promise<string> {
  const options = ['--json', '--ephemeral', '--skip-git-repo-check', '-s', 'read-only'];
  const settings = ['-c', 'model_reasoning_effort=low', '-c', 'approval_policy=never'];
  const images = attached ? [`--image=${attached}`] : [];
  return new Promise((done, fail) => {
    const codex = spawn(CODEX, ['exec', ...options, ...images, '-m', MODEL, ...settings, '-'], {
      cwd: folder,
      stdio: ['pipe', 'pipe', 'ignore'],
      timeout: PATIENCE,
    });
    let events = '';
    codex.stdout.on('data', (data: Buffer) => (events += data.toString()));
    codex.on('error', fail);
    codex.on('close', (code) =>
      code === 0
        ? done(events)
        : fail(new Error(`Codex ended with ${code}: ${events.slice(-600)}`)),
    );
    codex.stdin.end(prompt);
  });
}

/** How much of the plan is spent, in percent: of the current hours and of the week. */
export interface Spent {
  readonly hours: number;
  readonly week: number;
}

export function readSpent(): Promise<Spent> {
  return new Promise((done, fail) => {
    const server = spawn(CODEX, ['app-server'], {
      stdio: ['pipe', 'pipe', 'ignore'],
      timeout: 30_000,
    });
    const send = (message: object) => server.stdin.write(`${JSON.stringify(message)}\n`);
    server.on('error', fail);
    server.on('close', () => fail(new Error('Codex did not say how much is spent.')));
    createInterface({ input: server.stdout }).on('line', (line) => {
      const message = JSON.parse(line) as {
        id?: number;
        result?: { rateLimits?: Record<'primary' | 'secondary', { usedPercent: number } | null> };
      };
      if (message.id === 1) {
        send({ method: 'initialized' });
        send({ id: 2, method: 'account/rateLimits/read' });
      }
      if (message.id === 2 && message.result?.rateLimits) {
        const { primary, secondary } = message.result.rateLimits;
        done({ hours: primary?.usedPercent ?? 0, week: secondary?.usedPercent ?? 0 });
        server.kill();
      }
    });
    const clientInfo = { name: 'artwork', title: null, version: '0' };
    send({ id: 1, method: 'initialize', params: { clientInfo } });
  });
}
