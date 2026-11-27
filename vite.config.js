import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// VITE_BASE lets the same app be published under a sub-path, e.g.
// GitHub Pages at /krishi-vaani/. Docker and local runs use "/".
export default defineConfig({
  root: 'client',
  base: process.env.VITE_BASE || '/',
  plugins: [react()],
  build: {
    outDir: '../dist',
    emptyOutDir: true,
  },
  server: {
    port: 5173,
    proxy: { '/api': 'http://localhost:3000' },
    // The app bundles the offline engine from ../server.
    fs: { allow: ['..'] },
  },
});
