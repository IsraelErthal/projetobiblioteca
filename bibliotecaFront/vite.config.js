import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  publicDir: false,
  optimizeDeps: {
    entries: ['index.html']
  },
  build: {
    rollupOptions: {
      input: 'index.html'
    }
  },
  server: {
    port: 3007,
    strictPort: true
  },
  preview: {
    port: 3007,
    strictPort: true
  }
});
