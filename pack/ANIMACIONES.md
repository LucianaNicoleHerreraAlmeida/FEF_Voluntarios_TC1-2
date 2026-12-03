# Guía de animaciones — FEF Voluntarios · Fase 2

**Idea:** energía de estadio con movimiento editorial elegante, no una interfaz recargada.

| Efecto | Cuándo | Tiempo objetivo | Aplicación |
|---|---|---|---|
| Entrada de pantalla | Al navegar entre vistas | 550 ms | Opacidad + desplazamiento vertical de 12 px |
| Hero escalonado | Al abrir Inicio | 600–800 ms con retrasos de 120–650 ms | Kicker → título → párrafo → CTA → nota |
| Foto hero | Primera carga de Inicio | 2100 ms | Escala de 1.06 a 1, sin desplazamiento continuo |
| Secciones por scroll | Primer ingreso al viewport | 760 ms | Y +25 px a 0; IntersectionObserver, una vez |
| Tarjetas | Hover de mouse | 360 ms | Elevación 8 px y sombra; fotografía escala 1.065 |
| CTA | Hover / clic | 180–750 ms | Eleva 3 px; destello único; flecha avanza 4 px |
| Pasos del proceso | Hover | 360 ms | Microelevación y sombra |
| FAQ | Abrir una pregunta | 300 ms | Entrada discreta de la respuesta |

**Accesibilidad:** mediante `@media (prefers-reduced-motion: reduce)` se anulan las animaciones y se mantiene todo el contenido visible. No hay auto-scroll continuo ni autoplay de vídeo. En móvil, los hover no son indispensables para entender ni usar las acciones.

**Archivos implementados:** `src/styles.css` (keyframes, transiciones, estados) y `src/main.jsx` (observador de scroll y cambio de vista).

**Nota de alcance:** el plan original indicaba animaciones sutiles. Las microinteracciones se amplían en la Fase 2 sin cambiar la arquitectura ni los contenidos principales.
