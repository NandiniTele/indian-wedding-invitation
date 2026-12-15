import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import c from './src/weddingConfig.js';

const title = `${c.bride} & ${c.groom} | Wedding Invitation`;
const apiTarget = process.env.VITE_API_TARGET || 'http://127.0.0.1:3001';
const apiProxy = {
  '/api': {
    target: apiTarget,
    changeOrigin: true,
  },
};

export default defineConfig({
  base: './',
  server: {
    host: 'localhost',
    port: 5173,
    strictPort: false,
    proxy: apiProxy,
  },
  preview: {
    host: 'localhost',
    port: 4173,
    proxy: apiProxy,
  },
  plugins: [
    react(),
    {
      name: 'meta',
      transformIndexHtml: (html) =>
        html.replaceAll('%TITLE%', title).replaceAll('%DESC%', c.invite),
    },
  ],
});
