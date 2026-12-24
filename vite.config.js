import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Relative base keeps the build portable to any static host, including GitHub Pages.
export default defineConfig({
  plugins: [react()],
  base: './',
});
