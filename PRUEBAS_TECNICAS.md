# Resultados de pruebas técnicas locales

Fecha de ejecución: 29-11-2026.

## Resultado automatizado

- Script: `test_runtime.js`.
- Resultado: **43/43 comprobaciones aprobadas** (incluye validación de HU-01, rechazo de solicitud HU-21 cuando la reserva es suficiente y sincronización de incidencias offline).
- Tipo de prueba: pruebas de lógica y renderizado con un DOM simulado en Node.js.
- Se comprobaron los tres perfiles, rutas principales, validaciones, cálculo de distribución, consumos, reservas, solicitudes, confirmaciones, avisos, mantenimiento, modo offline, sincronización, retorno a selección de perfiles y selector Web/Móvil.

## Verificaciones estáticas

- `node --check app.js`: sin errores de sintaxis.
- CSS analizado con `tinycss2`: 0 errores de parseo.
- Hoja responsive: 6 media queries y meta viewport.
- `index.html` carga `styles.css` y `app.js` como recursos locales.
- Los SVG decorativos incluyen `aria-hidden="true"` y `focusable="false"`; navegación activa, conexión y menú móvil exponen estados ARIA; se incorpora enlace para saltar al contenido principal.
- El perfil de servicio esencial aplica la identidad morada oficial (`#8B5CF6`) en el distintivo y un tono morado más oscuro (`#6D28D9`) en el avatar para mantener el contraste de las iniciales.
- No se detectaron frameworks ni bibliotecas externas enlazadas.
- El selector Web/Móvil conserva el estado de perfil y pantalla; el diseño responsive real se adapta mediante CSS.

## Alcance de estos resultados

Las 43 comprobaciones son pruebas técnicas locales automatizadas, no equivalen a la ejecución formal de todos los criterios de aceptación sobre GitHub Pages ni a una prueba visual en navegadores reales. Para cerrar el capítulo VI se debe ejecutar la matriz `MATRIZ_ACEPTACION_30_HU.md` sobre la URL pública y guardar capturas/evidencias reales.

La sincronización actual es local/demostrativa. Para sincronizar datos entre diferentes dispositivos y usuarios hace falta un backend compartido. La autenticación de demostración tampoco reemplaza una autenticación segura de producción.
