import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

// Domain-agnostic build. Production domain (radassemblies.com) set at deploy
// time; safe to leave default for the Vercel preview URL.
export default defineConfig({
  site: 'https://radassemblies.com',
  integrations: [tailwind()],
  build: { inlineStylesheets: 'auto' },
});
