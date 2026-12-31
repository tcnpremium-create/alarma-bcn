import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'
import path from 'path'
import { readFileSync } from 'node:fs'

export default defineConfig(({ mode }) => {
  // The named private mode must remain protected in a clean checkout, where
  // ignored .env.private files do not exist. Keep HTML, server and client aligned.
  const privateReview = mode === 'private' || loadEnv(mode, process.cwd(), '').VITE_PRIVATE_REVIEW === '1';
  return {
  define: {
    'import.meta.env.VITE_PRIVATE_REVIEW': JSON.stringify(privateReview ? '1' : '0'),
  },
  plugins: [react(), {
    name: 'private-review-boundary',
    transformIndexHtml(html) {
      if (!privateReview) return html;
      return html.replace(/<meta name="robots"[^>]*>/g, '<meta name="robots" content="noindex, nofollow, noarchive" />')
        .replace(/<link rel="sitemap"[^>]*>/g, '')
        .replace(/<link rel="icon"[^>]*>/g, '<link rel="icon" type="image/webp" href="/images/logo-premium-negro.webp" />');
    },
    configureServer(server) {
      // Local review wrapper. Never copied to the production output.
      server.middlewares.use((request, response, next) => {
        if (request.url?.split('?')[0] !== '/__review') return next();
        response.setHeader('Content-Type', 'text/html; charset=utf-8');
        response.setHeader('X-Robots-Tag', 'noindex, nofollow');
        response.setHeader('Cache-Control', 'no-store');
        response.end(readFileSync(path.resolve(__dirname, 'scripts/review-shell.html'), 'utf8'));
      });
      if (!privateReview) return;
      server.middlewares.use((request, response, next) => {
        response.setHeader('X-Robots-Tag', 'noindex, nofollow, noarchive');
        response.setHeader('Cache-Control', 'no-store');
        if (request.url?.split('?')[0] === '/robots.txt') {
          response.setHeader('Content-Type', 'text/plain');
          response.end('User-agent: *\nDisallow: /\n');
        } else if (request.url?.startsWith('/api/')) {
          response.statusCode = 403;
          response.setHeader('Content-Type', 'application/json');
          response.end(JSON.stringify({ error: 'Private review: API disabled' }));
        } else next();
      });
    },
  }],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
  }
  };
})
