// @ts-check
import { defineConfig } from 'astro/config';

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  site: 'https://learnerforge.github.io',
  base: '/portfolio-6606',
  output: 'static',
  build: {
    format: 'directory',
  },
});
