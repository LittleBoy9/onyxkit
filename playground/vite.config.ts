import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

/**
 * `base` decides how built asset URLs are written.
 *
 *  - Vercel / Netlify / Cloudflare Pages serve from the domain root → '/'
 *  - GitHub Pages serves from /<repo>/ → set VEIL_BASE=/veil.ui/
 *
 * The docs use hash routing, so no SPA rewrite rules are needed on any host.
 */
export default defineConfig({
  base: process.env.VEIL_BASE ?? '/',
  plugins: [react()],
  build: {
    outDir: 'dist',
    emptyOutDir: true,
  },
});
