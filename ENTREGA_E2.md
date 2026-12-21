# E2 — Publicado + SEO · FEF Voluntarios

1. Abrir esta carpeta en VS Code, ejecutar `npm ci`, luego `npm run dev` y `npm run verificar`.
2. El dominio definitivo ya está configurado en `astro.config.mjs`: `https://fef-voluntarios-tc1-2.pages.dev`. No usar CF_PAGES_URL. El sitemap y robots se generan automáticamente desde ese dominio mediante endpoints estáticos de Astro; no requieren un paquete externo.
3. Copiar los cambios al repositorio original (no crear otro). `git add .`, `git commit -m "SEO: descripciones, sitemap, robots, 404 y cabeceras"`, `git push`. Confirmar el despliegue Success en Cloudflare (comando de build `npm run build`, carpeta `dist`).
4. Comprobar `/sitemap-index.xml`, `/sitemap-0.xml`, `/robots.txt`, `/cualquier-cosa` y la calificación A en https://securityheaders.com/ (Hide results). Verificar las páginas con `npm run verificar`.
5. En https://search.google.com/search-console/ añadir una propiedad de prefijo de URL con el dominio real. Elegir etiqueta HTML. Copiar solamente el valor del atributo content de la etiqueta de Google a la variable de entorno `PUBLIC_GOOGLE_SITE_VERIFICATION` en Cloudflare Pages (producción); publicar de nuevo. Alternativamente pegar la etiqueta completa en el head de `src/layouts/Layout.astro`. No usar el código de ejemplo del profesor.
6. Verificar propiedad y tomar captura 1; enviar `sitemap-index.xml` y tomar captura 2; inspeccionar la URL de inicio, solicitar indexación y tomar captura 3 (también vale cuota superada).
7. Entregar `e2.pdf` con URL y tres capturas reales.

## Cambios
- Nueve rutas estáticas con metadatos propios y un H1 por documento: inicio, convocatorias, programa, perfil, postulación y cuatro detalles.
- Se mantienen componentes, imágenes y gadgets; las pantallas ahora se abren con rutas reales y la postulación conserva el ID de la convocatoria mediante el parámetro `id`.
- Sitemap, robots, página 404 y cabeceras de Cloudflare. Search Console preparada para recibir el código real.
- El sitio sigue siendo una propuesta académica, no un portal oficial.

## Pendiente de verificación
La compilación y las pruebas SEO locales pasan con npm run verificar. Queda pendiente publicar este cambio en el repositorio, confirmar Cloudflare, comprobar la nota A y realizar Search Console. El archivo ABRIR_SIN_NPM es una copia histórica anterior, no sirve para comprobar la E2.
