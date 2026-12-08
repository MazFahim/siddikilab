import { defineConfig } from 'astro/config';

// For GitHub Pages testing under a project repo, set BASE_PATH=/repo-name at build time.
// With a custom domain (siddikilab.com) leave it unset.
export default defineConfig({
  site: process.env.SITE_URL || 'https://www.siddikilab.com',
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'ignore',
});
