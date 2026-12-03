import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  optimizeDeps: {
    exclude: ['lucide-react'],
    include: ['react', 'react-dom', 'react-router-dom', 'framer-motion', 'recharts'],
  },
  build: {
    cssCodeSplit: true,
    // scripts/prerender-meta.mjs reads it to modulepreload each route's lazy chunks
    manifest: true,
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true,
        drop_debugger: true,
      },
    },
    // No manualChunks: a forced "charts-vendor" chunk pulled react-dom into it and made every page
    // download recharts. Rollup's own splitting keeps recharts inside the lazy /admin chunk.
    chunkSizeWarningLimit: 1000,
    sourcemap: false, // Disable sourcemaps in production for smaller bundle
  },
  server: {
    hmr: {
      overlay: true,
    },
    // Local functions (`netlify dev` listens on 8888) for the /admin area.
    proxy: {
      '/.netlify/functions': 'http://localhost:8888',
    },
  },
});
