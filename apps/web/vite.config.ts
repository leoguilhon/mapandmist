// By path, so Vite compiles it into the configuration (Node cannot load the package's TypeScript).
import { APP_NAME } from '../../packages/shared/src/brand.js';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// The API is served on the page's own origin, so the session cookie stays
// first-party and no cross-origin access is needed.
const SERVER = process.env.TABLETOP_SERVER ?? 'http://127.0.0.1:3100';

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'app-name',
      transformIndexHtml: (html) => html.replaceAll('%APP_NAME%', APP_NAME),
    },
  ],
  // The largest file is the monsters of the SRD, which only game masters load.
  build: { chunkSizeWarningLimit: 600 },
  server: {
    port: 5180,
    strictPort: true,
    proxy: {
      '/api': { target: SERVER },
      '/rooms': { target: SERVER, ws: true },
    },
  },
});
