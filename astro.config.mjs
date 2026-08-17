// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  // GitHub Pages (repo project site): se sirve bajo /macroquil_website/,
  // no en la raíz del dominio.
  site: 'https://robmanuix.github.io',
  base: '/macroquil_website/',
  vite: {
    plugins: [tailwindcss()],
  },
});
