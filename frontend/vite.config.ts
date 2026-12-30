import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', '');
  const backendOrigin = env.VITE_BACKEND_ORIGIN?.trim().replace(/\/+$/, '');

  return {
    plugins: [react(), tailwindcss()],
    server: {
      port: 3000,
      ...(backendOrigin
        ? {
            proxy: {
              '/api': {
                target: backendOrigin,
                changeOrigin: true,
                rewrite: (path) => path.replace(/^\/api/, ''),
              },
            },
          }
        : {}),
    },
    preview: {
      port: 3000,
    },
  };
});
