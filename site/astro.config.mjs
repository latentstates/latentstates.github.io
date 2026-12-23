// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// Static site for latentstates.org. Same stack as the lab site prototype
// (Astro 6, Tailwind 4 through Vite), with no adapter: GitHub Pages can serve dist/.
export default defineConfig({
  site: 'https://latentstates.org',
  build: { assets: 'assets' },
  vite: { plugins: [tailwindcss()] },
});
