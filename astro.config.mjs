import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://cachimbohub.com',
  trailingSlash: 'never',
  build: { format: 'file', inlineStylesheets: 'never' },
});
