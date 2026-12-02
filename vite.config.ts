import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { trimSummary } from './spec-summary';
export default defineConfig({
  plugins: [react()],
  base: './',
  define: { __TRIM_SUMMARY__: JSON.stringify(trimSummary) },
  build: { outDir: 'dist', sourcemap: false },
  server: { port: 5192, strictPort: true },
});
