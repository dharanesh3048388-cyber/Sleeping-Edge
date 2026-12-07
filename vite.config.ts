import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    // Explicit and environment-independent. Previously this was keyed off
    // GITHUB_ACTIONS, so any build outside CI emitted root-relative asset
    // paths and shipped a blank page. The site is served from the apex of
    // sleepingedge.com, so the base is the web root. Override with SITE_BASE
    // only if the site is ever served from a subpath again.
    base: process.env.SITE_BASE ?? '/',
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: {
        '@': path.resolve(import.meta.dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
    build: {
      sourcemap: false,
      minify: 'esbuild' as const,
    },
    esbuild: {
      legalComments: 'none' as const,
    },
  };
});
