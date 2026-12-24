import { defineConfig } from 'astro/config';

// Your live address: used for canonical links, the sitemap and link previews. Keep it in step with site.url.
export default defineConfig({
  site: 'https://marlow.nesdesign.co',
  // Styles are small: inline them so the first paint never waits for a stylesheet.
  build: { inlineStylesheets: 'always' },
  devToolbar: { enabled: false },
});
