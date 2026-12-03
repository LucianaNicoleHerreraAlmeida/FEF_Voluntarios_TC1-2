# FEF Voluntarios · Fase 3 corregida · Astro

## Ejecutar el proyecto principal

1. Descomprime el ZIP y abre la carpeta `FEF_Voluntarios_Fase_3_CORREGIDA` en VS Code.
2. Abre Terminal en esa carpeta, donde está `package.json`. Usa Node.js 22 LTS (recomendado) y conexión a internet para instalar dependencias.

```bash
npm install
npm run verificar
npm run dev
```

Abre la URL de Astro (normalmente http://localhost:4321). Para generar el sitio estático usa `npm run build`; para revisar la compilación, `npm run preview`.

No ejecutes npm desde `pack/`. `npm run verificar` ejecuta `astro check && astro build && node scripts/verificar-tc1.mjs` y debe terminar sin errores para confirmar la entrega.

## Estructura

- `src/pages/index.astro`: página de entrada y composición de las seis pantallas.
- `src/components/`: componentes Astro de cabecera, pie, inicio (hero, valores, pasos, sección destacada, tarjetas y CTA), convocatorias, detalle, postulación, perfil, programa, iconos, botones e imágenes.
- `src/components/Photo.astro`: componente oficial `Image` de `astro:assets`, con importaciones locales y texto alternativo.
- `src/assets/`: imágenes de contenido procesadas por Astro.
- `src/data/opportunities.js`: datos originales de las cuatro oportunidades ilustrativas.
- `src/scripts/portal.js`: navegación, filtros, formularios, FAQ, animaciones y almacenamiento local, sin React.
- `src/styles.css`: sistema visual original, adaptado a los estados ocultos.
- `public/`: imágenes de fondo CSS originales y recursos públicos.
- `pack/`: material académico de fases anteriores, incluyendo fotografías originales y prompts.
- `CAMBIOS.md`: registro de la solicitud actual y prompts históricos disponibles.

`ABRIR_SIN_NPM/` conserva la versión HTML histórica de respaldo para exposición sin instalación; no es el proyecto Astro evaluable. El prototipo no es oficial, no transmite datos a la FEF y almacena los registros de prueba solo en el navegador.

## Estado de verificación

Se verificó la sintaxis de los módulos JavaScript con Node. La instalación de las dependencias falló en el entorno de trabajo por DNS (EAI_AGAIN), por lo que no se pudo completar `astro check` ni `astro build`. Ejecutar los comandos anteriores localmente antes de entregar.

### Actualización de identidad y selector de intereses
La versión principal Astro incluye el nuevo selector «Tu talento también juega», el favicon FEF y los cambios de identidad. `ABRIR_SIN_NPM` es una vista auxiliar anterior, no sustituye la ejecución de Astro ni incluye el nuevo selector interactivo.


## TC1
Ejecutar `npm install`, `npm run verificar` y `npm run dev`. Comprobar el icono en ventana privada y abrir `/favicon-96x96.png` directamente. La URL de Cloudflare Pages en astro.config.mjs es provisional; cambiarla por la URL publicada o configurar SITE_URL. Para mantener los commits, copiar los archivos actualizados al repositorio original sin borrar .git.

La comprobación adicional inspecciona el HTML generado, los enlaces de iconos, el Open Graph y los archivos rastreados por Git. Consulta ENTREGA_TC1.md para la entrega y la URL definitiva.
