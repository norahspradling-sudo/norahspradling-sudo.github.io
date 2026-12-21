// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://norahspradling-sudo.github.io',
  output: 'static',
  redirects: {
    '/cv': '/resume#cv',
    '/media/videos': '/media/performance-videos',
    '/media/screendance': '/media/videography',
    '/media/screendance/rumination': '/media/videography/rumination',
    '/media/videography/spoken-word': '/media/videography/projection-commission',
  },
  vite: {
    plugins: [tailwindcss()]
  }
});