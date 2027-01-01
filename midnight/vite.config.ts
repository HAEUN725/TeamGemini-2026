import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
  // Keep the other Pages apps in dist intact.
  build: { outDir: '../dist/midnight', emptyOutDir: true },
});
