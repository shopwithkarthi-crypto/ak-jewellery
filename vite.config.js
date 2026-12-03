import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { fileURLToPath, URL } from 'node:url';

/** Puts the configured brand name (VITE_BRAND_NAME in .env) into index.html. */
function brandHtml(brandName) {
  const escaped = brandName.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  return {
    name: 'brand-html',
    transformIndexHtml: (html) => html.replaceAll('__BRAND_NAME__', escaped),
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_');
  return {
    plugins: [react(), tailwindcss(), brandHtml(env.VITE_BRAND_NAME || 'AK Jewellery')],
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
      },
    },
    server: {
      port: 5173,
      open: false,
    },
    build: {
      target: 'es2022',
      cssCodeSplit: true,
      chunkSizeWarningLimit: 700,
      rolldownOptions: {
        output: {
          // Long-lived vendor chunks: they change far less often than the site's own code.
          codeSplitting: {
            groups: [
              {
                name: 'react',
                test: /node_modules[\/](react|react-dom|scheduler|react-router)[\/]/,
                priority: 3,
              },
              {
                name: 'motion',
                test: /node_modules[\/](motion|motion-dom|motion-utils|framer-motion)[\/]/,
                priority: 2,
              },
              {
                name: 'gsap',
                test: /node_modules[\/](gsap|@gsap)[\/]/,
                priority: 2,
              },
              {
                name: 'forms',
                test: /node_modules[\/](zod|react-hook-form|@hookform)[\/]/,
                priority: 2,
              },
            ],
          },
        },
      },
    },
  };
});
