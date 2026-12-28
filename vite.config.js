import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// `npm run build`          -> clean URLs (/bikes/gs-150). Host must rewrite unknown paths to index.html.
// `npm run build:static`   -> hash URLs (#bikes--gs-150). Works on any static host or subfolder.
// Static build: a plain deferred script, so the site also runs in sandboxed frames and from strict hosts.
const plainTags = {
  name: 'plain-tags',
  enforce: 'post',
  transformIndexHtml: (html) => html.replace(/<script type="module" crossorigin/g, '<script defer').replace(/<link rel="stylesheet" crossorigin/g, '<link rel="stylesheet"'),
}

export default defineConfig(({ mode }) => ({
  base: mode === 'static' ? './' : '/',
  plugins: [react(), tailwindcss(), mode === 'static' && plainTags],
  define: { __HASH_ROUTES__: JSON.stringify(mode === 'static') },
  build: {
    rollupOptions: mode === 'static' ? { output: { format: 'iife' } } : {},
    outDir: mode === 'static' ? 'dist-static' : 'dist',
    assetsInlineLimit: (file) => (mode === 'static' && file.endsWith('.woff2') ? true : undefined),
  },
}))
