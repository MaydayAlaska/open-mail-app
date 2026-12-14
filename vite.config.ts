import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import fs from 'fs';

/** Caratteri, mappe e decodificatori che pdf.js legge a richiesta: serviti in `pdfjs/`. */
const pdfAssets = (): Plugin => {
  const root = path.resolve(__dirname, 'node_modules/pdfjs-dist');
  const dirs = ['cmaps', 'standard_fonts', 'wasm'];
  return {
    name: 'pdfjs-assets',
    configureServer(server) {
      server.middlewares.use('/pdfjs', (req, res, next) => {
        const [dir, name] = (req.url ?? '').split('?')[0].split('/').filter(Boolean);
        const file = dirs.includes(dir) && name ? path.join(root, dir, path.basename(name)) : '';
        if (!file || !fs.existsSync(file)) return next();
        if (file.endsWith('.js')) res.setHeader('Content-Type', 'text/javascript');
        if (file.endsWith('.wasm')) res.setHeader('Content-Type', 'application/wasm');
        fs.createReadStream(file).pipe(res);
      });
    },
    generateBundle() {
      for (const dir of dirs)
        for (const name of fs.readdirSync(path.join(root, dir)))
          this.emitFile({
            type: 'asset',
            fileName: `pdfjs/${dir}/${name}`,
            source: fs.readFileSync(path.join(root, dir, name)),
          });
    },
  };
};

const enableSf = process.env.VITE_ENABLE_SF_SYMBOLS === 'true';

export default defineConfig({
  plugins: [react(), pdfAssets()],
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
