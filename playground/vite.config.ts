import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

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
  plugins: [react()],
  build: {
    outDir: 'dist',
    emptyOutDir: true,
  },
});
