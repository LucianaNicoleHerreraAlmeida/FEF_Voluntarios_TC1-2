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
