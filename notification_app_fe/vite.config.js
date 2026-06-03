import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    fs: {
      // Allow importing and building files from the parent directory (logging_middleware)
      allow: ['..']
    },
    proxy: {
      '/evaluation-service': {
        target: 'http://4.224.186.213',
        changeOrigin: true
      }
    }
  },
  resolve: {
    alias: {
      // Map axios imports globally to the frontend's node_modules installation
      'axios': path.resolve(__dirname, 'node_modules/axios')
    }
  }
});
