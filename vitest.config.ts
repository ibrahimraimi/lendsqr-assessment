import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'svg-loader',
      transform(code, id) {
        if (id.endsWith('.svg') || id.endsWith('.png') || id.endsWith('.jpg')) {
          return 'export default "mocked-file"';
        }
      },
    },
  ],
  test: {
    environment: 'jsdom',
    setupFiles: ['./setupTests.ts'],
    globals: true,
    include: ['tests/**/*.test.{ts,tsx}'],
    css: false,
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './'),
    },
  },
});
