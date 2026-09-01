import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { readFileSync } from 'node:fs';

/*
 * The docs site used to write the version down in three places, and all three
 * had drifted to v0.1.0 while the package shipped 0.2.0. Read it from the
 * package instead, the same way the component count is derived from registry.
 */
const { version } = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8')) as {
  version: string;
};

/**
 * `base` decides how built asset URLs are written.
 *
 *  - Vercel / Netlify / Cloudflare Pages serve from the domain root → '/'
 *  - GitHub Pages serves from /<repo>/ → set ONYX_BASE=/onyxkit/
 *
 * The docs use hash routing, so no SPA rewrite rules are needed on any host.
 */
export default defineConfig({
  base: process.env.ONYX_BASE ?? '/',
  define: { __ONYX_VERSION__: JSON.stringify(version) },
  plugins: [react()],
  build: {
    outDir: 'dist',
    emptyOutDir: true,
  },
});
