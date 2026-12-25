import { readdirSync } from 'node:fs';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Names of the photos dropped into public/products, so the Store never asks for one that isn't there.
const publicProducts = readdirSync(new URL('./public/products', import.meta.url)).filter((f) => /\.(webp|jpe?g|png)$/i.test(f));

export default defineConfig({
  base: '/thedivinecaster/',
  plugins: [react()],
  define: { __PUBLIC_PRODUCTS__: JSON.stringify(publicProducts) },
  build: { outDir: 'build' },
});
