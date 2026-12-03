# Revisión final · Fase 3

**Entrega:** 12 de noviembre de 2026

## Recorrido verificable

Inicio → Convocatorias → filtro por ciudad/área/búsqueda → Detalle → Formulario → Mi perfil → Borrar registro.

## Criterios de UX y recursos

- Versión escritorio y móvil mediante CSS responsive.
- Navegación con menú desplegable para pantallas estrechas.
- Hero con entrada escalonada, transición de tarjetas y botones; respeta `prefers-reduced-motion`.
- Texto alternativo de imágenes y foco de teclado.
- 18 fotos originales dentro de `pack/imagenes/originales`, y 5 copias seleccionadas para la web.
- Capturas oficiales suministradas (FEF y Galapagos Conservation Trust) incluidas solo como referencia académica.
- Tipografías Oswald e Inter declaradas con Google Fonts; no se distribuyen archivos .woff2.
- Avisos visibles: proyecto académico no afiliado, convocatorias de ejemplo, registro sin envío.

## Validación de código

- La versión ABRIR_SIN_NPM no necesita npm ni servidores externos para funcionar con fuente de reserva.
- La versión React/Vite contiene `package.json` en la raíz.
- En este entorno, npm no pudo conectar con registry.npmjs.org (`EAI_AGAIN`), por lo que no se confirma compilación con Vite. Se ofrece la variante sin dependencias como alternativa funcional.

## Actualización — 26 de noviembre de 2026

Las referencias a React/Vite de la revisión anterior son históricas. El proyecto principal ahora usa Astro nativo, componentes separados y `astro:assets`. Se añadió `npm run verificar` (`astro check && astro build`) y `CAMBIOS.md`. Los módulos JS pasan `node --check`; el registro npm no es accesible desde este entorno, de modo que la compilación Astro y las pruebas visuales no se han confirmado. Consultar el README actualizado.
