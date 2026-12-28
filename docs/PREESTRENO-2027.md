# Premium Tech Security · preparación del estreno 2027

## Decisión del propietario — 28/12/2026

Preparar la nueva web con alta calidad visual y una base SEO sólida. El estreno se reserva para 2027; no hay fecha concreta acordada. El rediseño permanece en la rama `redesign/premium-2027` y en la PR #95 en borrador. No fusionar, promover a producción ni programar una publicación automática. La web pública continúa atendiendo clientes con su versión vigente.

## Experiencia comercial

- Cámaras primero y alarmas después, visibles al entrar; cada tarjeta se despliega con información, acceso al servicio y presupuesto contextual.
- Logo corporativo legible; fondo grafito con textura tecnológica discreta. Movimiento solo como respuesta a la interacción y compatible con movimiento reducido.
- Barra móvil única con llamada, WhatsApp y Camarito. Se oculta durante formularios, diálogos, menú y preferencias de cookies.
- Camarito es una guía programada, sin API generativa ni nuevos costes. Orienta por sistema y espacio y abre el formulario existente con el servicio seleccionado. La elección del espacio se usa para la orientación, no se envía como un dato adicional del presupuesto.
- Kits conservados en su fuente central de datos: precios, dispositivos y condiciones no se modifican por el rediseño.
- Se retiran los montajes del chat legado roto y el seguimiento legado de teléfonos. Se mantienen LeadAPI, atribución de origen y analítica condicionada al consentimiento.

## SEO que se conserva y refuerza

- URLs públicas, canónicas, títulos y descripciones comerciales estables. El H1 de la portada mantiene cámaras, alarmas y Barcelona y da prioridad visual a cámaras por indicación del propietario.
- Contenido estático visible desde el primer HTML. Se eliminan animaciones de entrada que dejaban encabezados y textos invisibles en snapshots.
- HTML real regenerado con navegador para las 70 rutas del manifiesto.
- Auditoría de etiquetas únicas que ignora comentarios HTML y verifica título, descripción, H1, canónica, robots, sitemap y rewrites.
- Las vistas previas se mantienen fuera del índice. No retirar la protección de Vercel.
- El posicionamiento se medirá después del estreno con consultas y páginas reales en Search Console y conversiones consentidas. No se garantiza una posición concreta.

## Comprobaciones antes de estrenar

### Verificación de esta revisión — 28/12/2026

- 111 pruebas existentes del proyecto superadas.
- Build y regeneración real de las 70 páginas completados; huella de snapshots vigente y 0 referencias a assets rotos.
- 67 URLs del sitemap auditadas: 0 avisos y 0 problemas.
- 140 vistas automatizadas (70 rutas en móvil y escritorio): 0 errores JavaScript, 0 desbordamientos horizontales, 0 imágenes locales cargadas rotas y 0 IDs duplicados detectados.
- 70 encabezados principales visibles con JavaScript desactivado; portada comprobada a 320, 375, 768, 1024 y 1440 px.
- Recorridos de las dos tarjetas principales, cuatro servicios de Camarito, menú móvil, cierre con Escape, ciclo y devolución de foco verificados.
- 17 comprobaciones del formulario y consentimiento superadas con respuestas simuladas: validación, éxito, error 503, reintento, corte de red, servicio, página de origen e idempotencia. Los cuatro POST de prueba fueron interceptados; no se enviaron solicitudes ni correos reales.
- La analítica sigue sujeta al consentimiento; los eventos comprobados no incluyen nombre, teléfono ni correo.

Estas comprobaciones son de laboratorio. No certifican Core Web Vitals de usuarios reales, una conformidad WCAG completa ni entrega de correo en producción.

### Pase de lanzamiento pendiente

1. Revisar la misma revisión de código que se vaya a publicar en móvil y escritorio.
2. Ejecutar las pruebas existentes, el control de snapshots, el build y la auditoría de indexabilidad.
3. Verificar navegación, teclados, menú, desplegables y Camarito; comprobar el formulario con solicitudes interceptadas durante desarrollo.
4. Revisar las condiciones comerciales, fotografías propias y datos de contacto vigentes con el propietario.
5. En el estreno acordado, verificar el formulario real desde el dominio oficial y confirmar recepción del aviso interno, sin enviar comunicaciones a clientes de prueba.
6. Tras publicar, revisar HTTP, canónicas, robots, sitemap, indexación y medición. Comparar solicitudes reales y visitas a páginas comerciales, no solo posiciones.

### Límite de las vistas previas

El backend acepta como origen los dominios oficiales; las previews de Vercel no se añaden a esa lista. Una prueba local interceptada valida la interfaz y el tratamiento de la respuesta, pero no acredita recepción de correo ni alta de un contacto real. Las comprobaciones de entrega corresponden al dominio oficial durante el estreno acordado.

## Presentación a clientes — borrador para el lanzamiento

**Asunto:** Estrenamos la nueva web de Premium Tech Security

Hola:

Empezamos 2027 con una nueva web pensada para ponértelo más fácil.

Ahora puedes encontrar nuestras soluciones de cámaras de seguridad, alarmas Ajax, videoporteros y control de accesos de una forma más clara, consultar los kits y pedir un presupuesto para tu instalación.

También te presentamos a Camarito, nuestra guía para ayudarte a elegir por dónde empezar.

Descubre la nueva web: https://alarmasenbarcelona.com

Si quieres mejorar la seguridad de tu vivienda, negocio o comunidad, estaremos encantados de ayudarte.

Premium Tech Security
638 10 99 47

**Estado:** borrador; no enviado. Adaptar la fecha de apertura y comprobar el enlace público antes de compartirlo.
