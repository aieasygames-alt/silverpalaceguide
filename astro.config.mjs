import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://silverpalaceguide.com',
  output: 'static',
  trailingSlash: 'always',
  // Keep first-party executable scripts external so build verification can enforce no inline app scripts.
  vite: { build: { assetsInlineLimit: 0 } },
  integrations: [sitemap({ filter: (page) => !page.includes('/search/') && new URL(page).pathname !== '/' })],
});
