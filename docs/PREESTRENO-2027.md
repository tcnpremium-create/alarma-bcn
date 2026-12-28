# Premium Tech Security · preparación y autorización del estreno

## Decisión vigente del propietario — 28/12/2026

Tras revisar la segunda versión visual, Albert indica: «Así me gusta más. Ponle más detalles y ponlo a producción».

Esta instrucción autoriza añadir los detalles finales y publicar ahora, y sustituye la decisión anterior de esperar hasta 2027. La publicación se realiza desde `main` después de comprobar la revisión final de la PR #95 y sus controles. Vercel debe generar un build con entorno de producción; no se promociona directamente el deployment de preview, porque el endpoint de presupuestos bloquea los envíos en ese entorno.

La comunicación a clientes no forma parte de esta publicación y el texto preparado más abajo sigue siendo un borrador no enviado.

## Experiencia comercial — segunda revisión visual

- Cámaras y alarmas visibles al entrar, con cámaras en primer lugar. Cada tarjeta despliega información y enlaces al servicio y sus kits.
- Una sola llamada principal a Presupuesto en la cabecera de la portada, siempre accesible. Conserva el servicio o kit elegido. Dentro de cada kit abierto se mantiene una acción contextual «Elegir este kit».
- Se retiran la barra móvil de tres botones, los banners repetidos de presupuesto y el popup al intentar salir. Teléfono y WhatsApp permanecen en el menú, el pie y Camarito.
- Camarito queda en una cápsula pequeña, que se oculta durante formularios, menú, preferencias de cookies y su propio diálogo. El panel tiene desplazamiento interno y cabe en una pantalla de 375 × 600 px.
- Nueva dirección visual: grafito, reflejos cian, rojo corporativo reservado para la acción principal, tipografía clara y fotografía de producto más protagonista. Portada y secciones inferiores mantienen una paleta coherente.
- La imagen de óptica `pts-optics-2027.webp` es una composición original generada para este diseño, rotulada como composición visual. No representa un modelo comercial concreto ni una instalación de un cliente. Archivo optimizado de aproximadamente 95 kB.
- Un brillo breve al entrar y transiciones discretas. El movimiento respeta la preferencia del usuario de reducir animaciones; no se añade vídeo automático ni una escena 3D pesada.
- Kits más compactos, equipamiento y condiciones al desplegar, otros servicios secundarios, proceso, preguntas frecuentes y enlaces locales útiles.
- Camarito es una guía programada, sin API generativa ni nuevos costes. Orienta por sistema y espacio y abre el formulario existente con el servicio seleccionado. La elección del espacio se usa para la orientación, no se envía como un dato adicional del presupuesto.
- Kits conservados en su fuente central de datos: precios, dispositivos y condiciones no se modifican por el rediseño.
- Se retiran los montajes del chat legado roto y el seguimiento legado de teléfonos. Se mantienen LeadAPI, atribución de origen y analítica condicionada al consentimiento.

La portada recibe el rediseño completo de esta revisión. La cabecera, Camarito y la retirada del popup de salida se aplican al conjunto de la web. Las páginas interiores conservan su contenido comercial específico.

### Detalles finales solicitados tras aprobar el diseño

- Marco óptico con esquinas y marcas finas, etiqueta contextual CCTV/Ajax en escritorio y cambio de imagen con una transición breve. El foco de teclado queda visible en tarjetas y enlaces. La preferencia de movimiento reducido desactiva estas animaciones.
- Navegación dentro del flujo para ir a cámaras, alarmas, otras soluciones y proceso de instalación. Los anclajes respetan la altura de la cabecera; cámaras y alarmas mantienen el contexto del presupuesto. No se añade otra barra fija.
- En móviles con poca altura se reserva espacio lateral para que Camarito no tape esta navegación. Los enlaces conservan una altura táctil mínima de 44 px.

## Referencias y herramientas

- Referencias contrastadas: [Ubiquiti Physical Security](https://www.ui.com/physical-security) y [Verkada Cameras](https://www.verkada.com/security-cameras/). Se estudia la prioridad visual del producto y la explicación de beneficios; no se copian sus recursos gráficos.
- [Motion: accesibilidad](https://motion.dev/docs/react-accessibility): preferencia de movimiento reducido y animaciones que no dificultan leer ni interactuar.
- Conectores Figma y Webflow verificados. Figma disponible con asiento de visualización; no se afirma haber creado un archivo de Figma ni migrado la web a Webflow. Framer y MagicPath se revisaron como opciones, sin instalar ni contratar herramientas.
- Ejecución: composición gráfica original, componentes React/CSS del proyecto, GitHub y Vercel. No se añaden suscripciones ni una API generativa al sitio.
- Desactivada la barra de herramientas de Vercel en nuevas previews mediante `enablePreviewFeedback: false`. Se conserva la protección de acceso del proyecto. [Documentación oficial](https://vercel.com/docs/vercel-toolbar/managing-toolbar).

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
- 70 encabezados principales visibles con JavaScript desactivado; portada comprobada a 320, 375, 390, 768, 1024 y 1440 px, incluyendo alturas móviles de 600 px.
- 19 recorridos funcionales de la revisión final: presupuesto único, servicio seleccionado, kit elegido, desplegables, preguntas frecuentes, menú, Camarito, foco, Escape, preferencias de cookies y los cuatro accesos rápidos con sus contextos de servicio.
- Un POST completamente simulado en esta revisión confirma servicio, página de origen e idempotencia. No se enviaron solicitudes ni correos reales. La revisión anterior había cubierto además validación, éxito, error 503, reintento y corte de red.
- La analítica sigue sujeta al consentimiento; los eventos comprobados no incluyen nombre, teléfono ni correo.

Estas comprobaciones son de laboratorio. No certifican Core Web Vitals de usuarios reales, una conformidad WCAG completa ni entrega de correo en producción.

### Pase de publicación autorizado

1. Revisar la misma revisión de código que se vaya a publicar en móvil y escritorio.
2. Ejecutar las pruebas existentes, el control de snapshots, el build y la auditoría de indexabilidad.
3. Verificar navegación, teclados, menú, desplegables y Camarito; comprobar el formulario con solicitudes interceptadas durante desarrollo.
4. Revisar las condiciones comerciales, fotografías propias y datos de contacto vigentes con el propietario.
5. Después del despliegue, comprobar el dominio oficial, la respuesta de la función de presupuestos y la conexión a la base de datos mediante consultas de lectura. Las pruebas simuladas no acreditan la entrega de correo; no se generan solicitudes ficticias ni avisos reales durante esta revisión.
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
