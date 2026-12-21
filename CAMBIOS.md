# CAMBIOS.md — Registro de prompts y modificaciones

## 26 de noviembre de 2026 — Corrección de Fase 3

### Prompt recibido (transcripción normalizada de formato)

> - Imágenes: el sitio es una aplicación React y usa `<img>` en lugar de `<Image />` (-0.08)
> - Código: todo el sitio está en un solo archivo (main.jsx), sin componentes por sección (-0.125)
> - Código: el proyecto es una aplicación React con Vite, no un sitio Astro, por lo que npm run verificar no se puede ejecutar (-0.125)
> - No hay CAMBIOS.md con el registro de los prompts (-0.25), has estos cambios

### Cambios implementados

| Observación | Cambio aplicado | Archivos |
|---|---|---|
| Imágenes | Uso de `Image` de `astro:assets` mediante un componente reutilizable, con recursos importados y alt descriptivo. | `src/components/Photo.astro`, `src/assets/` |
| Código monolítico | Separación de la interfaz en componentes nativos Astro y del comportamiento en módulos JavaScript. Eliminación de `main.jsx`. | `src/components/`, `src/pages/index.astro`, `src/scripts/portal.js`, `src/data/opportunities.js` |
| Framework y verificación | Migración a Astro estático; eliminación de dependencias directas de React y Vite; scripts de desarrollo, compilación, vista previa y verificación. | `package.json`, `astro.config.mjs`, `tsconfig.json` |
| Registro de prompts | Creación del presente archivo, con la solicitud actual y los prompts históricos disponibles. | `CAMBIOS.md` |

Se conservaron los textos, identidad visual, fotografías, cuatro oportunidades ficticias, navegación de seis pantallas y almacenamiento local de la versión principal. Se adaptaron los iconos a SVG propios y la interacción a JavaScript nativo. Los fondos decorativos CSS conservan sus URL públicas. La versión HTML de respaldo y el material de planificación se conservan como archivos históricos.

### Verificación realizada

- `node --check src/scripts/portal.js`: correcto.
- `node --check src/data/opportunities.js`: correcto.
- `npm install`: bloqueado por DNS (`EAI_AGAIN`, registry.npmjs.org).
- `npm run verificar`: el script está definido, pero no pudo ejecutar Astro por falta de dependencias instaladas. Compilación y pruebas en navegador pendientes de verificación local.

## Prompts históricos de Fase 2

El siguiente registro reproduce el contenido de `pack/prompts.md` de la entrega original. Se conserva como antecedente, no como indicación de que todos estos prompts se hayan ejecutado individualmente en esta corrección. No se inventan prompts previos no disponibles.

# PROMPTS SECUENCIALES · FASE 2 · FEF VOLUNTARIOS

> Uso: aplicar **uno a la vez** al desarrollar o revisar la plantilla. Este ZIP ya contiene una implementación React/Vite; los prompts permiten reproducir, auditar y mejorar el resultado. La autoridad sobre el contenido es `pack/plan.pdf`, luego `pack/brief.md`. No inventar convocatorias oficiales.

## PROMPT 01 · IDENTIDAD
Lee `pack/plan.pdf` y `pack/brief.md`. Construye un portal académico conceptual llamado FEF Voluntarios, sin afirmar afiliación con la FEF. Aplica el eslogan «Tu pasión también juega en la cancha», personalidad apasionada/cercana/confiable y público de mayores de 18 años. Coloca una banda visible de aviso «Proyecto académico, no oficial». No inventes datos de contacto.

## PROMPT 02 · SISTEMA DE DISEÑO
Define siete tokens del brief: fondo #F4F7FB, superficie #FFFFFF, texto #122445, texto suave #465772, borde #CAD3DF, marca #103B7A y texto sobre marca #FFFFFF. Usa Oswald en títulos e Inter en interfaz, con fallback. Crea diseño deportivo editorial, tarjetas con bordes suaves, sombras discretas y CTAs claros. Respeta contraste >=4.5:1 en texto normal.

## PROMPT 03 · RECURSOS FOTOGRÁFICOS
Usa exclusivamente los recursos previstos en `pack/imagenes/` y `pack/logos/`. Copia las cinco imágenes de aplicación a `public/imagenes/` con nombres idénticos al brief. Conserva intactas las 18 originales en `pack/imagenes/originales/`. Usa el escudo como material académico y fotos con `alt` descriptivo. No descargues fotos de sustitución.

## PROMPT 04 · NAVEGACIÓN RESPONSIVE
Implementa la navegación Inicio, Convocatorias, El programa, Mi perfil; subpantallas de Detalle y Postulación desde las acciones. Cabecera clara en escritorio y menú desplegable en móvil con estados accesibles. Al navegar, cambia el título de pestaña y lleva al inicio de la pantalla.

## PROMPT 05 · INICIO IMPACTANTE
Construye el hero fotográfico con overlay de alto contraste, titular «LA PASIÓN TAMBIÉN JUEGA FUERA DE LA CANCHA», bajada y CTAs «Explorar oportunidades» y «Conoce el programa». Añade banda de valores, tres pasos EXPLORA/ELIGE/POSTULA, composición partida foto-texto, tres oportunidades destacadas y CTA final. Usa el diseño del boceto del PDF.

## PROMPT 06 · LISTADO Y FILTROS
Construye Convocatorias con cuatro oportunidades ficticias claramente identificadas como ejemplos. Implementa búsqueda por texto, filtro de área (Logística, Comunicación, Eventos, Comunidad), filtro de ciudad (Quito, Guayaquil, Cuenca), contador y estado sin coincidencias con limpiar filtros. Nunca indiques cupos o fechas inventados.

## PROMPT 07 · FICHA DE OPORTUNIDAD
Cada tarjeta enlaza a su detalle con foto, ciudad, modalidad, tareas y requisitos. Añade botón «Quiero postularme» hacia el formulario y «Volver a convocatorias». Muestra aviso de que el proceso no pertenece a la FEF ni envía postulaciones reales.

## PROMPT 08 · FORMULARIO DE PRUEBA
Construye un formulario con nombre, email, área, disponibilidad, motivación opcional y checkbox de consentimiento. Valida los obligatorios. Al enviar, guarda **solo** en `localStorage`; presenta confirmación explícita y evita cualquier petición a servidor. No solicites cédula, dirección ni información sensible.

## PROMPT 09 · PERFIL LOCAL
Muestra las postulaciones guardadas por el navegador con cantidad, evento, ciudad, fecha y estado «Guardada». Si no hay registros, usa estado vacío con CTA. Permite borrar con confirmación. No inventes autenticación, certificados ni selección oficial.

## PROMPT 10 · PROGRAMA Y FAQ
Implementa la presentación 50/50 foto-texto, beneficios de trabajo en equipo, aprendizaje y experiencia; FAQ desplegable sobre carácter académico, requisitos, postulación, datos y búsqueda por ciudad. Añade aria-expanded y etiquetas adecuadas a controles.

## PROMPT 11 · ANIMACIONES DEPORTIVAS
Implementa en CSS y JS las reglas de `pack/ANIMACIONES.md`: escalonado del hero, movimiento inicial muy leve de foto, reveal on scroll con IntersectionObserver (una vez), hover de tarjetas con elevación + zoom <=1.065, CTA con brillo suave y flecha desplazada, transición corta de página, FAQ animada. Mantén interacciones rápidas y evita scroll hijacking, parallax fuerte o transiciones que oculten información importante. Respeta `prefers-reduced-motion: reduce`; ofrece siempre contenido legible.

## PROMPT 12 · OPTIMIZACIÓN MOBILE
Prueba ancho 375px, 768px y 1440px. Evita desbordamiento horizontal, reduce tamaño de tipografía, apila tarjetas y formulario, mantén botones táctiles cómodos y navegación móvil clara. Las fotos deben utilizar `object-fit: cover` sin deformarse.

## PROMPT 13 · REVISIÓN DE ACCESIBILIDAD Y ÉTICA
Verifica texto alternativo, foco de teclado, contraste, formularios validados, avisos de privacidad local y aclaración visible de carácter académico en todas las pantallas. No debe haber enlaces falsos ni promesas de voluntariado oficial. Evita animaciones con destellos rápidos.

## PROMPT 14 · PRUEBA FINAL Y EMPAQUETADO
Ejecuta `npm install` y `npm run build` si hay conectividad. Revisa que `package.json` esté al mismo nivel que `src`, `public` y `index.html`. Comprueba apertura de las seis vistas y navegación. Deja el `pack/` completo con `plan.pdf`, `brief.md`, `prompts.md`, fuentes, imágenes, logos, referencias y `ANIMACIONES.md`. No añadas `node_modules` al ZIP.

## Actualización 15 · Identidad y experiencia interactiva
**Fecha:** 26 de noviembre de 2026.

**Prompt utilizado:** «Quiero que me hagas el zip nuevo con ya el logo arriba en esa parte pequeñita de la página web, donde en vez del uno sale la FEF. Quiero que me hagas un cambio inédito, o sea, un cambio de una página web, algo súper novedoso».

**Cambios:** favicon con el escudo existente; reemplazo de los indicadores 01 del hero y del primer paso por el escudo mediante el componente Photo (Image de Astro); nuevo componente Match.astro con selector accesible de intereses y recomendación de una de las cuatro experiencias ilustrativas existentes; navegación al detalle y estilos adaptables. Se mantiene el carácter académico, sin enviar datos ni inventar convocatorias. No se alteran las funcionalidades de postulación.

## Correccion del favicon
Prompt: no sirve lo del logo en la pestaña del navegador.
Se incorpora un favicon ICO multirresolucion y PNG de 64 px con version de URL para evitar cache.


## Favicon desde el PDF del logo
Prompt: ya ahora con ese pdf haz eso del logo del navegador.
- Extraido el escudo de Logo_FEF.pdf, ajustado para su lectura en dimensiones pequenas y convertido a PNG e ICO.
- Nuevo nombre de favicon para evitar cache; actualizado Astro y la vista auxiliar.


## TC1 — Favicon, ícono para Google y Open Graph (26/11/2026)

Prompt de la usuaria: «Quiero que sea el mismo logo de FEF y se ponga ahí» (pestaña del navegador). Referencia: Diapositivas-Favicon-y-OpenGraph.pdf.

- Se extrajo el escudo del PDF y se generaron localmente los iconos ICO, PNG, SVG (imagen raster incrustada), Apple y Android, y el manifest.
- Se creó Layout.astro con las etiquetas de favicon y Open Graph; se integró en index.astro.
- Se creó og.jpg con fotografía del proyecto, escudo y eslogan; 1200 × 630 px y menos de 300 KB.
- Se configuró site con URL provisional, pendiente de confirmar al publicar.
- Pendiente de ejecutar npm run verificar y comprobar en el navegador.

## 26 de noviembre de 2026 — Revisión final TC1

**Prompt:** Quiero que ya me des todo el proyecto en base a la tabla que te mandé y con todos los puntos para que sea seis de seis.

**Cambios:** comprobación automática del HTML compilado y recursos TC1, declaración ICO de varios tamaños, configuración de URL de Cloudflare y guía de entrega con los dos commits. La compilación queda pendiente por el error DNS EAI_AGAIN del registro npm. No se crearon commits ficticios ni se publicó un repositorio en nombre de la estudiante.

## TC1 — revisión según los dos documentos del profesor

Prompt: «necesito esto que sigas a la pie de la letra».

Se mantienen las funcionalidades existentes. Se conserva el paquete completo de iconos y Open Graph, se añade un nombre nuevo para el PNG del favicon para evitar reutilizar la caché anterior y se actualiza la vista auxiliar. El generador de iconos fue local, no RealFaviconGenerator. La URL pública sigue pendiente de confirmación. No se modifica ni inventa el historial Git.

## Revisión del 3 de diciembre de 2026
- Recomendador por intereses: cuatro opciones, explicación de afinidad, tarea sugerida, modalidad, indicador accesible, restablecimiento y vínculo al detalle. Se incorporó también a ABRIR_SIN_NPM.
- Tipografía Inter con respaldo del sistema, jerarquía de tamaños, foco visible, diseño adaptable y transiciones con respeto a movimiento reducido.
- Búsqueda insensible a tildes y mayúsculas, limpieza de filtros y redacción del formulario. La versión sin npm muestra confirmación de guardado local.
- Validación realizada: sintaxis JavaScript con node --check. No se pudo ejecutar la compilación Astro por falta de acceso al registro npm ni la prueba visual en navegador por restricciones del entorno. Las pruebas manuales quedan pendientes.

## Corrección de tarjetas del recomendador
Se aislaron los estilos de radio de los formularios generales; texto interno, contraste, indicador de selección y diseño adaptable.

## E2 — SEO
Ver ENTREGA_E2.md: rutas, metadatos, sitemap, robots, 404 y cabeceras; validación de producción pendiente.
