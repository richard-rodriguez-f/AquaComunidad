# Trazabilidad de las 30 HU core

La selección corresponde al capítulo V del informe AquaComunidad: 28 Must have + HU-11 y HU-20. Las historias relacionadas comparten módulos, pero se conservan sus necesidades y comprobaciones particulares.

| HU | Funcionalidad del Product Backlog | Implementación / pantalla | Comprobación principal |
|---|---|---|---|
| HU-01 | Registro del administrador y configuración de comunidad | Acceso → Registro de administrador | Solicita nombre completo, comunidad, teléfono y contraseña; configura además código y capacidad del tanque/reservorio. Valida obligatorios y crea el perfil administrador asociado. |
| HU-02 | Registro de familias e integrantes | Líder → Familias | Crea familia, representante, sector e integrantes; calcula cuota sugerida. |
| HU-03 | Registro de abastecimiento | Líder → Abastecimiento | Valida cantidad y capacidad; actualiza el saldo comunal. |
| HU-04 | Visualización gráfica del nivel disponible | Líder → Inicio | Muestra litros disponibles, capacidad y porcentaje. |
| HU-05 | Registro rápido de distribución por familia | Líder → Distribución equitativa | Permite seleccionar la familia, introducir litros y ajustar rápidamente con controles ±10 L; descuenta del saldo comunal y bloquea entregas superiores al saldo distribuible. |
| HU-06 | Cálculo automático de distribución equitativa | Líder → Distribución equitativa | Calcula la cuota proporcional a integrantes y no permite superar el saldo distribuible. |
| HU-08 | Configuración de reserva prioritaria para servicios esenciales | Líder → Reservas / Configuración | Configura capacidades y mínimos de salud/escuela y permite registrar otro servicio esencial. |
| HU-10 | Cálculo de días estimados hasta el agotamiento | Líder → Proyección y alerta | Usa consumos registrados por día y saldo actual; no inventa estimación sin datos. |
| HU-11 | Alerta y sugerencia de solicitud de abastecimiento | Líder → Proyección y alerta | Muestra umbral crítico, fecha sugerida y estado «En gestión». |
| HU-12 | Registro offline-first e indicador de sincronización | Líder / familia → Sincronización | Los movimientos sin conexión quedan pendientes y pueden sincronizarse al recuperar conexión. |
| HU-13 | Consulta de disponibilidad de agua | Familia → Disponibilidad | Muestra saldo y porcentaje del reservorio comunal. |
| HU-14 | Consulta de cuota asignada | Familia → Mi cuota y criterio | Muestra la cuota registrada para el hogar. |
| HU-15 | Consulta de días estimados de disponibilidad | Familia → Disponibilidad | Calcula días con el promedio de consumo registrado; informa cuando faltan datos. |
| HU-18 | Registro del consumo de agua de la familia | Familia → Consumo | Guarda cantidad y fecha; impide cantidades no válidas o superiores al saldo de cuota. |
| HU-20 | Consulta del criterio de distribución | Familia → Mi cuota y criterio | Explica la distribución proporcional según integrantes y disponibilidad distribuible. |
| HU-21 | Solicitud de abastecimiento para servicio esencial | Servicio → Solicitar abastecimiento | Solo registra la solicitud cuando la reserva es insuficiente; identifica el servicio y deja la solicitud visible al administrador. Si la reserva es suficiente, informa que no corresponde solicitar. |
| HU-22 | Monitoreo de nivel mínimo en reserva escolar | Líder → Reservas esenciales | Muestra nivel, capacidad, mínimo configurado y alerta al caer bajo 25% de capacidad. |
| HU-23 | Registro de entrega de agua a instituciones esenciales | Líder → Entregas esenciales | Descuenta del saldo comunal y actualiza la reserva institucional correspondiente. |
| HU-24 | Notificación comunitaria de estado de racionamiento | Líder → Avisos y racionamiento / familia → Avisos | Activa/desactiva racionamiento y muestra el estado a las familias. |
| HU-25 | Reporte de fugas en la red comunal | Familia → Reportar fuga / líder → Reporte de fugas | Registra ubicación, descripción y severidad; permite seguimiento. |
| HU-28 | Aviso de mantenimiento y corte programado | Líder → Corte por limpieza / familia → Avisos | Programa fecha, hora, duración y motivo; publica aviso visible a familias. |
| HU-31 | Actualización del número de integrantes | Líder → Familias | Edita integrantes, recalcula cuota y registra el cambio en el historial del padrón. |
| HU-32 | Confirmación antes de cambiar capacidad física | Líder → Configuración | Exige confirmación explícita antes de guardar cambios de capacidad. |
| HU-34 | Ingreso mediante código de comunidad | Acceso → Ingresar con código | Valida código de comunidad antes de mostrar selección de perfiles. |
| HU-36 | Alerta de nivel bajo de agua | Familia → Inicio | Presenta alerta cuando el nivel comunal cae bajo el umbral definido. |
| HU-39 | Consulta de última sincronización | Familia / servicio → Sincronización | Muestra fecha/hora de última sincronización y cantidad pendiente. |
| HU-44 | Consulta de reserva disponible para servicio esencial | Servicio → Mi reserva | Muestra reserva actual y capacidad del servicio. |
| HU-45 | Consulta de días estimados para el servicio | Servicio → Inicio / Mi reserva | Calcula duración con consumos registrados del servicio; sin datos indica que no puede estimar. |
| HU-47 | Registro del consumo diario del servicio | Servicio → Registrar consumo | Guarda cantidad/fecha y descuenta la reserva; valida saldo disponible. |
| HU-48 | Confirmación de recepción de abastecimiento solicitado | Servicio → Solicitudes y recepción | Permite confirmar solicitud pendiente, actualiza reserva y registra fecha. |

## Correspondencia de navegación

- **Líder comunitario:** Inicio, Familias, Abastecimiento, Distribución equitativa, Reservas esenciales, Proyección y alerta, Sincronización offline, Reporte de fugas, Entregas esenciales, Corte por limpieza, Solicitudes de servicios, Avisos y racionamiento, Configuración.
- **Jefe de familia:** Inicio, Disponibilidad, Mi cuota y criterio, Consumo, Reportar fuga, Avisos comunitarios, Última información offline.
- **Responsable de servicio esencial:** Inicio, Mi reserva, Registrar consumo, Solicitar abastecimiento, Solicitudes y recepción.

## Nota sobre historias similares

No se crean páginas separadas por cada HU. Por ejemplo, HU-14 y HU-20 comparten «Mi cuota y criterio», pero la pantalla muestra tanto la cantidad asignada como la explicación del cálculo. HU-10 y HU-11 comparten «Proyección y alerta», manteniendo la estimación y la sugerencia de gestión como resultados diferenciados.
