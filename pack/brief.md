# BRIEF MAESTRO — FEF VOLUNTARIOS

**Fase:** 2 · Pack de desarrollo | **Fecha:** 12 de noviembre de 2026  
**Fuente primaria:** `pack/plan.pdf` (Fase 1). Este documento traduce el plan a especificaciones ejecutables; las mejoras de movimiento están documentadas como ajuste de la Fase 2.

## 01. Identidad y alcance
- **Nombre:** FEF Voluntarios.
- **Naturaleza:** concepto académico ficticio, inspirado en la Federación Ecuatoriana de Fútbol. **No es un portal oficial, no existe vínculo institucional y no hay convocatorias activas verificadas.**
- **Propuesta:** explorar ejemplos de oportunidades de voluntariado en fútbol ecuatoriano, conocer tareas y requisitos y registrar postulaciones de prueba.
- **Público:** estudiantes y jóvenes de 18 años o más interesados en logística, comunicación, eventos y comunidad.
- **Personalidad:** apasionada, cercana, confiable.
- **Eslogan:** Tu pasión también juega en la cancha.
- **Descripción SEO:** Explora oportunidades de voluntariado futbolístico, conoce requisitos y postúlate para vivir el deporte desde otra perspectiva.
- **Voz:** motivadora, juvenil, directa y responsable; no atribuir oportunidades ficticias a una federación real.

## 02. Referencias visuales vinculadas a capturas
- `referencias/referencia-fef.png` · https://www.fef.ec/ 
  - **1a** Cabecera institucional con navegación jerárquica → header de la web.
  - **1b** Hero con fotografía deportiva y titular potente → portada Inicio.
- `referencias/referencia-galapagos.png` · https://galapagosconservation.org.uk/es/support-us/volunteering/
  - **2a** CTA primario visible junto a la navegación → Explorar convocatorias.
  - **2b** Composición partida texto y foto → sección explicativa de Programa.
Las capturas se incluyen en el pack; no reproducir textos ni contenido ajeno fuera de la cita visual.

## 03. Tokens de color (7)
| Rol | HEX | Uso |
|---|---|---|
| Fondo | `#F4F7FB` | Fondo de páginas |
| Superficie | `#FFFFFF` | Tarjetas y formularios |
| Texto | `#122445` | Texto primario |
| Texto suave | `#465772` | Descripciones |
| Borde | `#CAD3DF` | Líneas y contornos |
| Marca | `#103B7A` | Botón principal y acentos |
| Texto sobre marca | `#FFFFFF` | Texto en botones de marca |
**Contraste del plan:** texto/fondo 14.3:1; suave/fondo 6.8:1; blanco/marca 10.9:1. **Accentos complementarios de apoyo** de estética deportiva: azul de estadio y dorado de la FEF en encabezados, sin reemplazar los siete tokens accesibles.

## 04. Tipografía
- **Oswald**: encabezados y titulares; pesos 500/600/700. Licencia OFL. https://fonts.google.com/specimen/Oswald
- **Inter**: párrafos, botones, navegación, formularios; pesos 400/500/600/700/800. Licencia OFL. https://fonts.google.com/specimen/Inter
- `fuentes/tipografias.css` contiene la declaración remota de Google Fonts. **Los .woff2 no están incluidos** y requieren conexión al cargar por primera vez. Fallback Arial/sans-serif.

## 05. Forma, layout y comportamiento
- Diseño responsive escritorio/tablet/móvil; desktop ancho, grilla de 3 tarjetas; móvil una columna.
- Esquinas discretas (4–8 px en componentes), bordes de 1 px, sombras suaves, cabecera visible arriba, navegación horizontal escritorio y menú desplegable móvil.
- Composición editorial: hero de alto contraste, imágenes reales, títulos en mayúsculas, secciones intercaladas claras/azul.
- **Transiciones Fase 2:** abrir nuevas vistas con entrada vertical discreta; stagger en hero; revelado por scroll con IntersectionObserver; hover de tarjetas con elevación y zoom de imagen; destello breve en CTA; microinteracciones de flechas, menú y preguntas frecuentes. Definiciones técnicas y tiempos en `ANIMACIONES.md`.
- Prioridad UX: legibilidad, contrastes, foco de teclado, navegación usable en móvil, desactivar animación si el sistema indica `prefers-reduced-motion`.

## 06. Sitemap / páginas y orden de secciones
| Ruta de pantalla en app | Texto del menú | Título navegador | Secciones en orden |
|---|---|---|---|
| Inicio (`inicio`) | Inicio | FEF Voluntarios · Inicio | hero, banda de valores, cómo funciona (3 pasos), experiencia fotográfica, oportunidades destacadas, CTA final |
| Convocatorias (`convocatorias`) | Convocatorias | Convocatorias · FEF Voluntarios | banner, buscador + filtros, listado tarjetas, vacío de resultados |
| Detalle (`detalle`) | Desde tarjeta | Detalle de convocatoria · FEF Voluntarios | volver, título + imagen, resumen, tareas, requisitos, CTA |
| Postulación (`postulacion`) | Desde detalle | Postulación · FEF Voluntarios | cabecera, resumen oportunidad, formulario/consentimiento, confirmación |
| Mi perfil (`perfil`) | Mi perfil | Mi perfil · FEF Voluntarios | cabecera, resumen local, registros o estado vacío, borrar registros |
| Programa (`programa`) | El programa | Programa y preguntas frecuentes · FEF Voluntarios | banner, presentación en dos columnas, beneficios, FAQ |

No hay backend, inicio de sesión ni administración; no simularlos como reales.

## 07. Flujo interactivo completo
1. Abrir Inicio → pulsar **Explorar oportunidades** → Convocatorias.
2. Escribir en buscador y filtrar por área y ciudad → lista de demostración.
3. Pulsar **Ver oportunidad** → Detalle.
4. Pulsar **Quiero postularme** → Postulación de prueba.
5. Introducir nombre, email, área, disponibilidad, motivación y aceptar aviso académico.
6. Validar campos y guardar en `localStorage` del navegador → Confirmación.
7. Pulsar **Ver mi perfil** → lista de registros con estado «Registro de demostración».
8. Desde perfil se pueden borrar los registros locales confirmando la acción.
El formulario nunca envía información a servidores externos. Evitar datos sensibles reales.

## 08. Contenido final y demostrativo
### Inicio
- Eyebrow: LA OTRA CARA DEL FÚTBOL.
- Hero: LA PASIÓN TAMBIÉN JUEGA FUERA DE LA CANCHA.
- Bajada: Detrás de cada gran partido hay personas que hacen que todo suceda. Descubre cómo vivir el fútbol desde adentro.
- Botones: **Explorar oportunidades** → Convocatorias; **Conoce el programa** → Programa.
- Tres pasos: EXPLORA, ELIGE, POSTULA; CTA final: NO SOLO LO VEAS. VÍVELO.
### Convocatorias
- Encabezado: CONVOCATORIAS.
- Filtros: búsqueda libre; área Logística/Comunicación/Eventos/Comunidad; ciudad Quito/Guayaquil/Cuenca.
- Ejemplos **sin fechas ni cupos reales**: Asistencia en jornadas deportivas (Quito); Apoyo en contenidos y prensa (Guayaquil); Experiencia de voluntariado en torneos (Quito); Activaciones de fútbol y comunidad (Cuenca).
- El estado debe describirse como **«Convocatorias ilustrativas»**, no ofertas abiertas vigentes.
### Detalle
- Imagen, categoría, ciudad, modalidad, disponibilidad contextual, descripción, tareas, requisitos y botón «Quiero postularme».
- Aviso: «Este proceso es una demostración académica. Ninguna postulación se envía a la Federación Ecuatoriana de Fútbol».
### Postulación
- Campos obligatorios: nombre, correo válido, área, disponibilidad, consentimiento académico. Motivo opcional 400 caracteres máximo.
- CTA: «Guardar postulación de prueba»; confirmación: guardado en este navegador y sin envío a la FEF.
### Perfil
- Total de registros de prueba; entradas con actividad, nombre, ciudad y fecha. Estado «Guardada»; botón «Borrar registros de demostración» con confirmación.
### Programa
- Título: EL PROGRAMA. Sección: TU PASIÓN PUEDE HACER MÁS.
- Beneficios: TRABAJO EN EQUIPO, APRENDIZAJE, EXPERIENCIA.
- FAQ: si el portal es oficial, experiencia previa, funcionamiento de inscripción, privacidad local, búsqueda por ciudad.
### Footer global
- FEF. VOLUNTARIOS; «Propuesta académica de diseño web», «No afiliada ni operada por la FEF», «Fotografías aportadas para este proyecto».
- No inventar email institucional ni perfiles sociales oficiales para esta propuesta.

## 09. Inventario de recursos y rutas exactas
- `pack/plan.pdf` · documento académico (Fase 1).
- `pack/logos/logo-fef-referencia.png` / `public/logos/logo-fef-referencia.png` · escudo aportado (uso académico).
- `pack/referencias/referencia-fef.png`, `referencia-galapagos.png` · capturas suministradas.
- `pack/imagenes/hero-estadio.jpg` → `public/imagenes/hero-estadio.jpg` · foto principal.
- `pack/imagenes/equipo-voluntarios.jpg` → `public/imagenes/equipo-voluntarios.jpg` · experiencia grupal.
- `pack/imagenes/jornada-logistica.jpg` → `public/imagenes/jornada-logistica.jpg` · jornada en cancha.
- `pack/imagenes/evento-juvenil.jpg` → `public/imagenes/evento-juvenil.jpg` · evento deportivo.
- `pack/imagenes/actividad-comunitaria.jpg` → `public/imagenes/actividad-comunitaria.jpg` · comunidad deportiva.
- `pack/imagenes/originales/` · las 18 fotos originales aportadas, sin editar.
- `pack/fuentes/tipografias.css` · declaración de Oswald/Inter.

## 10. Implementación entregada
- Stack: React 19 + Vite 6 + Lucide React; código fuente `src/main.jsx` y `src/styles.css`; recursos estáticos en `public/`; dependencias declaradas en `package.json` en la raíz del proyecto.
- No se requiere cambiar `pack/plan.pdf` para iniciar la app. La Fase 2 incorpora decisiones de implementación que se deben contrastar con el plan aprobado antes de evaluación.
- Comandos: `npm install`, `npm run dev`, `npm run build`.
- Criterios de aceptación: todas las vistas y botones navegables; imágenes sin roturas; búsqueda, filtros, formulario, perfil y FAQ operativos; responsividad; reducir movimiento; indicación conceptual presente; compilación sin errores.
