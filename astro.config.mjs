import { defineConfig } from 'astro/config';
// SITE_URL debe ser la dirección pública definitiva. Cloudflare proporciona CF_PAGES_URL durante el despliegue.
export default defineConfig({
  output: 'static',
  site: process.env.SITE_URL || process.env.CF_PAGES_URL || 'https://fef-voluntarios.pages.dev',
});
