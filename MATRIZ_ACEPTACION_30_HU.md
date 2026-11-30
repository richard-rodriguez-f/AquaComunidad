# Matriz de pruebas de aceptación — 30 HU core

**Propósito:** comprobar que la versión funcional cumple los criterios de aceptación y escenarios Gherkin del informe. Estas pruebas se ejecutan por el equipo sobre la Landing Page desplegada (GitHub Pages), no mediante una encuesta.

> La columna «Estado» queda para completar durante la ejecución formal en la URL desplegada. Las pruebas técnicas locales de `test_runtime.js` no sustituyen esta ejecución ni sus evidencias.

| ID prueba | HU | Acción de prueba | Resultado esperado | Evidencia a guardar | Estado |
|---|---|---|---|---|---|
| PA-01 | HU-01 | Registrar nombre completo, comunidad, teléfono, contraseña, código y capacidad válidos; luego intentar enviar campos obligatorios vacíos | Se crea la comunidad y el perfil administrador; el formulario exige los campos CA01 y valida los obligatorios CA02 | Captura del formulario, confirmación y validación | Pendiente en URL desplegada |
| PA-02 | HU-02 | Registrar familia con integrantes válidos y luego intentar cero | Se crea familia y se calcula cuota; cero es rechazado | Captura de alta y validación | Pendiente en URL desplegada |
| PA-03 | HU-03 | Registrar abastecimiento válido y uno que supere capacidad | Saldo aumenta con valor válido; valor no permitido se rechaza | Captura antes/después | Pendiente en URL desplegada |
| PA-04 | HU-04 | Abrir inicio del líder y cambiar saldo | Gráfico/porcentaje coincide con saldo y capacidad | Captura de nivel | Pendiente en URL desplegada |
| PA-05 | HU-05 | Registrar distribución con controles rápidos ±10 L | Cantidad cambia y entrega queda registrada | Captura del formulario y movimiento | Pendiente en URL desplegada |
| PA-06 | HU-06 | Distribuir a familias con distinto número de integrantes | Cuota sugerida es proporcional y no excede saldo distribuible | Captura del cálculo | Pendiente en URL desplegada |
| PA-07 | HU-08 | Configurar mínimos de salud/escuela y agregar otro servicio | Capacidades y reservas quedan registradas; límites inválidos se rechazan | Captura de configuración | Pendiente en URL desplegada |
| PA-08 | HU-10 | Registrar consumos en días distintos y revisar proyección | Días estimados se calculan con promedio diario real | Captura de movimientos y proyección | Pendiente en URL desplegada |
| PA-09 | HU-11 | Llegar a umbral crítico y marcar solicitud en gestión | Se muestra recomendación y cambia el estado a «En gestión» | Captura de alerta/estado | Pendiente en URL desplegada |
| PA-10 | HU-12 | Registrar movimiento offline y reconectar | Movimiento queda pendiente y luego sincronizado | Captura de ambos estados | Pendiente en URL desplegada |
| PA-11 | HU-13 | Consultar disponibilidad como jefe de familia | Se muestra saldo y porcentaje comunal | Captura de disponibilidad | Pendiente en URL desplegada |
| PA-12 | HU-14 | Consultar cuota familiar asignada | Se muestra la cuota correspondiente a la familia seleccionada | Captura de cuota | Pendiente en URL desplegada |
| PA-13 | HU-15 | Consultar duración estimada con y sin consumos registrados | Se muestra cálculo con datos; sin datos se informa que no puede estimarse | Capturas de ambos estados | Pendiente en URL desplegada |
| PA-14 | HU-18 | Registrar consumo válido, cero y consumo superior a cuota restante | Válido se guarda con fecha; inválidos se rechazan | Captura de validación e historial | Pendiente en URL desplegada |
| PA-15 | HU-20 | Abrir explicación del criterio de reparto | Se explica proporción por integrantes y agua distribuible | Captura de criterio | Pendiente en URL desplegada |
| PA-16 | HU-21 | Intentar solicitar con reserva suficiente y luego con reserva insuficiente | Con reserva suficiente informa que no corresponde solicitar; con reserva insuficiente registra la solicitud identificando el servicio y la muestra al administrador | Capturas de ambos escenarios | Pendiente en URL desplegada |
| PA-17 | HU-22 | Reducir reserva escolar por debajo del 25% | Se muestra alerta de nivel mínimo | Captura de reserva y alerta | Pendiente en URL desplegada |
| PA-18 | HU-23 | Registrar entrega a salud/escuela/servicio configurado | Saldo comunal disminuye y reserva destino aumenta | Captura antes/después | Pendiente en URL desplegada |
| PA-19 | HU-24 | Activar y desactivar racionamiento | Estado se actualiza y aparece/desaparece aviso para familias | Capturas de ambos estados | Pendiente en URL desplegada |
| PA-20 | HU-25 | Reportar fuga menor, moderada y mayor online/offline | Incidencia guarda sector, descripción, severidad y estado de sincronización | Captura del reporte | Pendiente en URL desplegada |
| PA-21 | HU-28 | Programar mantenimiento con fecha, hora, duración y motivo | Aviso de corte se publica y es visible al perfil familiar | Captura de programación y aviso | Pendiente en URL desplegada |
| PA-22 | HU-31 | Editar integrantes de una familia | Cuota se recalcula y se registra valor anterior/nuevo en historial | Captura del padrón e historial | Pendiente en URL desplegada |
| PA-23 | HU-32 | Intentar cambiar capacidad sin confirmar y luego confirmar | Sin confirmación no guarda; con confirmación válida actualiza | Captura de validación | Pendiente en URL desplegada |
| PA-24 | HU-34 | Ingresar código válido e inválido | Código válido permite continuar; inválido muestra error | Captura de ambos casos | Pendiente en URL desplegada |
| PA-25 | HU-36 | Llevar nivel comunal por debajo del umbral | Se presenta alerta al jefe de familia | Captura de alerta | Pendiente en URL desplegada |
| PA-26 | HU-39 | Consultar sincronización online/offline | Se muestra última fecha/hora y registros pendientes | Captura de sincronización | Pendiente en URL desplegada |
| PA-27 | HU-44 | Abrir reserva del servicio esencial | Se muestra reserva actual y capacidad | Captura de reserva | Pendiente en URL desplegada |
| PA-28 | HU-45 | Registrar consumo en días distintos y revisar duración | Se calcula duración del servicio con promedio registrado | Captura de cálculo | Pendiente en URL desplegada |
| PA-29 | HU-47 | Registrar consumo diario válido y superior a reserva | Válido descuenta reserva; inválido se rechaza | Captura antes/después | Pendiente en URL desplegada |
| PA-30 | HU-48 | Confirmar recepción con solicitud pendiente y sin solicitud | Con solicitud actualiza reserva y fecha; sin solicitud muestra aviso | Captura de ambos casos | Pendiente en URL desplegada |

## Cierre de pruebas

Al ejecutar cada prueba, registrar resultado real, fecha, navegador/dispositivo, evidencia y estado **Cumple / No cumple**. Cuando una prueba no cumpla, registrar hallazgo, corregir y repetir. No marcar una prueba como cumplida por inspección del código solamente.
