import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    port: 5173,
    proxy: {
      '/auth/google': {
        target: 'http://localhost:9000', 
        changeOrigin: true,
        secure: false,
      },
    },
  },
});
