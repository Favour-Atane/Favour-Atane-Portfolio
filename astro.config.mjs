import { defineConfig } from 'astro/config';
export default defineConfig({
  site: 'https://favour-atane-portfolio.vercel.app',
  trailingSlash: 'always',
  build: { format: 'directory' },
});
