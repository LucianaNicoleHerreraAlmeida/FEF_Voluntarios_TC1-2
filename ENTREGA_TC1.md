# Entrega TC1 — FEF Voluntarios

## Rúbrica (6 puntos)

| Criterio | Puntos | Evidencia / comprobación |
|---|---:|---|
| Repositorio público sin node_modules ni dist | 1.00 | .gitignore incluido; confirmar visibilidad en GitHub y git ls-files |
| Historial P2 + TC1 | 1.00 | Mantener .git original; git log --oneline |
| Favicon en public y head | 1.50 | public/favicon.ico, favicon.svg, favicon-96x96.png; src/layouts/Layout.astro |
| Icono Google | 0.75 | public/favicon-96x96.png: 96 × 96 |
| Open Graph | 1.25 | public/og.jpg: 1200 × 630, 114081 bytes; título, descripción, URL e imagen en Layout.astro |
| Compila sin errores | 0.50 | npm run verificar (pendiente de ejecución con dependencias instaladas) |

## Actualizar el repositorio original

1. Descomprimir y copiar el contenido de esta carpeta dentro de la carpeta original que contiene `.git` y `package.json`. Conservar `.git`. No iniciar un repositorio nuevo si ya existe uno. No copiar node_modules ni dist.
2. En la terminal de esa carpeta, ejecutar `git status`, `git remote -v` y `git log --oneline`. Confirmar el commit P2 real. Si no existe, recuperar el proyecto P2 original y subirlo antes de aplicar TC1; no inventar historial.
3. Ejecutar `npm install`, después `npm run verificar`. El resultado debe ser exitoso. Ejecutar `npm run dev` y abrir la dirección indicada en una ventana privada. Abrir también `/favicon-96x96.png` y `/og.jpg` desde ese servidor. Detenerlo con Ctrl+C.
4. Revisar `astro.config.mjs`: la URL de respaldo es provisional. Cuando se conozca el dominio definitivo, sustituirla por la URL real, o configurar SITE_URL durante el despliegue. CF_PAGES_URL permite usar el dominio de despliegue de Cloudflare si no hay SITE_URL. No presentar la URL provisional como publicada.
5. Ejecutar `git add .`, `git commit -m "TC1: favicon, ícono para Google y Open Graph"` y `git push`.
6. Confirmar repositorio Public, historial de ambos avances y ausencia de node_modules/dist en GitHub. Si ya estaban rastreados, quitarlos del índice con `git rm -r --cached --ignore-unmatch node_modules dist` antes del commit.
7. Entregar únicamente el enlace público del repositorio en Canvas.

El proyecto es académico, no oficial. Revisar los materiales y fotografías del directorio pack antes de publicar para confirmar que se cuenta con permiso de difusión. La carpeta ABRIR_SIN_NPM es una copia auxiliar histórica, no utilizarla para evaluar TC1. La instalación en el entorno de preparación falló por DNS EAI_AGAIN; no se certifica la compilación hasta ejecutarla localmente.

## Diagnóstico del icono

Abrir la dirección exacta que imprime Astro (puede no ser 4321). Añadir `/fef-tc1-20261126.png` y comprobar el escudo. Ver el código fuente de la página y buscar `fef-tc1-20261126.png` y `og:image`. Si no aparecen, se está sirviendo otra carpeta o versión. Usar una ventana privada. La publicación e indexación en Google corresponden a clases posteriores.
