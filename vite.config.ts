import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Base relativa para que a demo funcione em qualquer subdiretório (link/QR/hosting estático).
export default defineConfig({
  base: './',
  plugins: [react()],
});
