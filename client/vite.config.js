import { defineConfig } from 'vite';

export default defineConfig({
  server: {
    proxy: {
      '/scale': 'http://localhost:8080'
    }
  }
});
