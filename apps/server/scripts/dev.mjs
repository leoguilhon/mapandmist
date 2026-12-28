// Development server: Vite rebuilds the bundle on every change and the server
// process restarts with the new bundle.
import { spawn } from 'node:child_process';
import { build } from 'vite';

let child;

function restart() {
  child?.kill();
  child = spawn(process.execPath, ['--enable-source-maps', 'dist/main.js'], {
    stdio: 'inherit',
    // Vite's build sets NODE_ENV=production in this process.
    env: { ...process.env, NODE_ENV: 'development' },
  });
}

const watcher = await build({ build: { watch: {} }, logLevel: 'warn' });
watcher.on('event', (event) => {
  if (event.code === 'BUNDLE_END') {
    event.result?.close();
    restart();
  }
  if (event.code === 'ERROR') console.error(event.error);
});

const stop = () => {
  child?.kill();
  void watcher.close();
  process.exit(0);
};
process.once('SIGINT', stop);
process.once('SIGTERM', stop);
