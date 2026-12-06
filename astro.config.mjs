// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://github.io',
  base: '/syrovarnya-kozett',
  vite: {
    plugins: [tailwindcss()],
  },
});
