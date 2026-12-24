import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // avani.github.io is a GitHub Pages *user* site, served from the domain root.
  base: '/',
  build: {
    outDir: 'dist',
    // Keep screenshots/fonts as real files instead of inlining them as base64.
    assetsInlineLimit: 0,
  },
});
