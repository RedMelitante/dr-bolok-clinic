// @ts-check
import { defineConfig } from 'astro/config';

// Production URL, used for self-referencing canonical tags and absolute Open
// Graph URLs. Override with SITE_URL at build time if the domain ever changes.
const site = process.env.SITE_URL || 'https://drbolok.com';

export default defineConfig({
  site,
  output: 'static',
  trailingSlash: 'ignore',
  build: {
    format: 'directory',
  },
});
