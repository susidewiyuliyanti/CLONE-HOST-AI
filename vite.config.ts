import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig, type Plugin } from 'vite';

const projectRoot = path.dirname(fileURLToPath(import.meta.url));

// Keep the AI Studio media passthrough available during local development.
function aistudioMediaPlugin(): Plugin {
  return {
    name: 'vite-plugin-aistudio-media',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        if (!req.url?.startsWith('/assets/aistudio/')) return next();

        try {
          const rawPath = req.url.split('?')[0].split('#')[0];
          const relativePath = decodeURIComponent(rawPath).replace(/^\//, '');
          const mediaRoot = path.resolve(projectRoot, 'public', 'assets', 'aistudio');
          const filePath = path.resolve(projectRoot, 'public', relativePath);

          if (
            !filePath.startsWith(mediaRoot + path.sep) ||
            !fs.existsSync(filePath) ||
            !fs.statSync(filePath).isFile()
          ) {
            return next();
          }

          const mimeTypes: Record<string, string> = {
            '.jpg': 'image/jpeg',
            '.jpeg': 'image/jpeg',
            '.png': 'image/png',
            '.gif': 'image/gif',
            '.webp': 'image/webp',
            '.svg': 'image/svg+xml',
            '.bmp': 'image/bmp',
            '.ico': 'image/x-icon',
            '.mp4': 'video/mp4',
            '.webm': 'video/webm',
            '.ogv': 'video/ogg',
            '.mp3': 'audio/mpeg',
            '.wav': 'audio/wav',
            '.ogg': 'audio/ogg',
            '.pdf': 'application/pdf',
          };

          res.setHeader(
            'Content-Type',
            mimeTypes[path.extname(filePath).toLowerCase()] || 'application/octet-stream',
          );
          res.setHeader('Cache-Control', 'no-cache');
          fs.createReadStream(filePath).pipe(res);
        } catch {
          next();
        }
      });
    },
  };
}

export default defineConfig({
  // Explicit root base ensures generated asset URLs work on the Pages project domain.
  base: '/',
  plugins: [react(), tailwindcss(), aistudioMediaPlugin()],
  resolve: {
    alias: {
      '@': projectRoot,
    },
  },
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    emptyOutDir: true,
  },
  server: {
    hmr: process.env.DISABLE_HMR !== 'true',
    watch: process.env.DISABLE_HMR === 'true' ? null : {},
  },
});
