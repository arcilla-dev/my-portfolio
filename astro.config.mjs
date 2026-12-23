// @ts-check
import { defineConfig } from 'astro/config';
import mkcert from 'vite-plugin-mkcert';
import tailwindcss from '@tailwindcss/vite';

import vercel from '@astrojs/vercel';

// https://astro.build/config
export default defineConfig({
  vite: {
    plugins: [tailwindcss(), mkcert()],
  },
  output: "static",
  adapter: vercel(),
});