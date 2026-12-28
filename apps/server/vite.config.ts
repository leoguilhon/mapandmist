import { defineConfig } from 'vitest/config';

/**
 * The server is bundled with Vite: workspace packages are TypeScript source, so
 * they are compiled into the bundle, while npm dependencies stay external. Nest
 * constructors name their injection tokens with @Inject, so no decorator type
 * metadata is needed.
 */
export default defineConfig({
  build: {
    ssr: 'src/main.ts',
    outDir: 'dist',
    target: 'node24',
    sourcemap: true,
    emptyOutDir: true,
    rollupOptions: { output: { entryFileNames: 'main.js', format: 'es' } },
  },
  ssr: { noExternal: [/^@app\//] },
  test: { globalSetup: './test/database.ts' },
});
