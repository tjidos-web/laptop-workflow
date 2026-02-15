
import { defineConfig } from 'vite';

export default defineConfig({
  // Set base to './' so it works on any subfolder (like GitHub Pages)
  base: './',
  build: {
    outDir: 'dist',
    emptyOutDir: true,
  },
  server: {
    port: 3000
  }
});
