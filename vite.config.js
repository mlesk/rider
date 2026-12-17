import { defineConfig } from 'vite';

// base './' keeps the build relocatable (static hosting, or bundled into a WKWebView / Capacitor iOS shell).
export default defineConfig({
  base: './',
  build: { target: 'es2020', chunkSizeWarningLimit: 1200 },
  server: { port: 5173 }
});
