# AquaComunidad — Versión de implementación de las 30 HU core

Esta carpeta es una **versión separada** de la versión ampliada de 48 HU. No sobrescribe ni reemplaza `AquaComunidad_Final_48HU`.

## Alcance

Se implementa el conjunto que declara el capítulo V del informe: las 28 HU con prioridad **Must have**, más **HU-11** y **HU-20** (Should have con mayor estimación). La selección mantiene la trazabilidad con el Product Backlog y el Final Project Handbook.

- 28 HU Must have: HU-01, HU-02, HU-03, HU-04, HU-05, HU-06, HU-08, HU-10, HU-12, HU-13, HU-14, HU-15, HU-18, HU-21, HU-22, HU-23, HU-24, HU-25, HU-28, HU-31, HU-32, HU-34, HU-36, HU-39, HU-44, HU-45, HU-47 y HU-48.
- 2 HU Should have: HU-11 y HU-20.

Total: **30 HU core**.

Esta versión no presenta HU-41 como parte del alcance core. La consulta del calendario estimado de próximos abastecimientos pertenece a la versión ampliada de 48 HU.

## Archivos

- `index.html`: documento único de la aplicación.
- `styles.css`: estilos y adaptación responsive.
- `app.js`: interacciones, validaciones, navegación y lógica de la aplicación.
- `test_runtime.js`: pruebas automatizadas de lógica y renderizado con un DOM simulado.
- `TRAZABILIDAD_30_HU.md`: correspondencia entre HU, módulos y pantallas.
- `MATRIZ_ACEPTACION_30_HU.md`: guía de pruebas de aceptación que debe ejecutarse sobre la versión desplegada.
- `GUIA_VALIDACION_USUARIOS.md`: tareas y aclaración del instrumento SUS.
- `PRUEBAS_TECNICAS.md`: resultados y límites de las pruebas realizadas.

## Cómo ejecutar

1. Extrae todo el ZIP en una carpeta.
2. Mantén juntos `index.html`, `styles.css` y `app.js`.
3. Abre `index.html` en Chrome o Edge.
4. Usa el selector superior **Web / Móvil** para previsualizar ambos tamaños. En un teléfono real, la misma interfaz se adapta por CSS responsive.
5. Los tres perfiles se seleccionan después del acceso: líder comunitario, jefe de familia y responsable de servicio esencial.

## Datos de demostración

La aplicación inicia con datos de ejemplo para poder recorrer los flujos. Los formularios permiten agregar y modificar registros. El registro de administrador solicita nombre completo, comunidad, teléfono y contraseña, además del código y capacidad del reservorio. La persistencia local usa `localStorage`; los datos permanecen en el navegador/dispositivo donde se registraron.

El modo offline conserva cambios localmente y los marca como pendientes. La sincronización entre dispositivos, autenticación segura multiusuario y servicios compartidos requieren un backend, que no forma parte de estos archivos front-end.

## Tecnología

HTML, CSS y JavaScript nativo, sin frameworks ni bibliotecas externas. Se emplean variables, objetos, arrays, funciones, condicionales, bucles, eventos, validación de formularios y manipulación del DOM, en línea con el material U3S11. `localStorage` se utiliza como API del navegador para la persistencia local requerida por los flujos offline.
