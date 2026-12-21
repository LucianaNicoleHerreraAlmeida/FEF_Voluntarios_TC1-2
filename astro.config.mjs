import { defineConfig } from 'astro/config';
// Dominio público definitivo. No usar CF_PAGES_URL (URL temporal del despliegue).
export default defineConfig({
  output: 'static',
  site: 'https://fef-voluntarios-tc1-2.pages.dev',
});
