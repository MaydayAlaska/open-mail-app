import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

const enableSf = process.env.VITE_ENABLE_SF_SYMBOLS === 'true';

export default defineConfig({
  plugins: [react()],
  base: './',
  resolve: {
    alias: {
      '@sf-icons': path.resolve(
        __dirname,
        enableSf ? 'src/data/sfIcons.ts' : 'src/data/sfIconsEmpty.ts'
      ),
    },
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
  },
});
