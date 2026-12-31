# Lanzamiento Premium Tech Security 2027

## Objetivo y estado

- Fecha solicitada: **1 de enero de 2027, 08:00, Europe/Madrid**.
- Instante equivalente: **2027-01-01T07:00:00Z**.
- La orden expresa actual permite preparar esa publicación futura. La restricción del `AGENTS.md` del 28 de diciembre queda subordinada a esta nueva orden, tal como indica el propio documento.
- **Este archivo no programa ni ejecuta una publicación.** No hay un identificador de tarea de lanzamiento confirmado en este runbook.
- Las comprobaciones de infraestructura de este documento fueron de lectura. No se contrató ningún servicio, no se crearon despliegues y no se cambiaron DNS ni aliases.

La web nueva se integra en el código React existente. El HTML autocontenido de revisión V7 no es un artefacto de producción: incluye restricciones deliberadas de indexación, red, formularios y navegación de archivo.

## Registro del candidato

Completar con evidencia del candidato final, después de terminar las ediciones. No sustituir estos campos por el último despliegue de la cuenta sin verificar su procedencia.

| Campo | Estado |
| --- | --- |
| SHA del candidato revisado | Pendiente de fijar tras terminar la integración |
| PR del candidato | Pendiente; ninguna PR V7 estaba abierta durante la auditoría inicial |
| Deployment ID del candidato | Pendiente; no se ha creado en esta preparación |
| Entorno del candidato | Debe ser `production` si se va a promover sin recompilar |
| URL única comprobada | Pendiente |
| Resultado de pruebas y revisión visual | Registrar los resultados finales; no reutilizar los de la versión antigua |
| Alojamiento apto para uso comercial sin coste adicional | Pendiente de resolver |
| Programador, tarea y credencial de promoción | Pendientes de verificar; no escribir credenciales en este archivo |
| Estado del lanzamiento | **No programado por este documento** |

## Referencia pública y rollback

Estado observado el 31 de diciembre de 2026:

| Elemento | Valor verificado |
| --- | --- |
| Repositorio | `tcnpremium-create/alarma-bcn` |
| Rama pública | `main` |
| SHA de restauración | `227eb0d9fe96bc795b61d7e7857b607648c8d5f3` |
| Commit | `Restaurar web original y mantener 2027 solo en pruebas (#98)` |
| Deployment público | `dpl_3QvuBJxp7ojZH1RHEYDW2DoeoS29` |
| Estado y entorno | `READY`, `production` |
| URL única | <https://alarma-7gwb0hwmv-alarmasenbarcelona.vercel.app> |
| Dominios asignados | `alarmasenbarcelona.com` y `www.alarmasenbarcelona.com` |
| Proyecto Vercel | `alarma-bcn` |

Antes de cualquier cambio, volver a comprobar que los dominios siguen apuntando a esta referencia. Si alguien ha publicado otra revisión entretanto, registrar y evaluar esa diferencia; no sobrescribirla por suposición.

El último despliegue global observado era una preview antigua de `preview/premium-2027-20261228`, SHA `aff9065ace5d39646a9ff5bfd4f8ab337348820a`. **No es el candidato V7 y no debe promoverse.**

El conector de Vercel confirmó el registro A `76.76.21.21`, nameservers externos y `misconfigured:false`. Los aliases de ambos dominios señalaban al deployment de restauración. La migración Cloudflare de la PR #84 sigue sin fusionar.

Referencias: [commit público](https://github.com/tcnpremium-create/alarma-bcn/commit/227eb0d9fe96bc795b61d7e7857b607648c8d5f3), [deployment público](https://vercel.com/alarmasenbarcelona/alarma-bcn/3QvuBJxp7ojZH1RHEYDW2DoeoS29), [PR Cloudflare #84](https://github.com/tcnpremium-create/alarma-bcn/pull/84).

## Condiciones que deben cumplirse

### Alojamiento y coste

Las dos conexiones Vercel disponibles devolvieron únicamente equipos Hobby. No se verificó un equipo Pro o Enterprise ya contratado. Los [Términos de Vercel, apartado 4](https://vercel.com/legal/terms), limitan Hobby al uso personal o no comercial. No se ha verificado una excepción contractual para este proyecto.

Por tanto, el alojamiento comercial a coste adicional cero permanece pendiente. No contratar un plan, transferir el proyecto ni migrar DNS automáticamente. Resolverlo con un destino existente y autorizado que admita este uso, o con una alternativa gratuita debidamente comprobada.

Cloudflare es una alternativa a evaluar, no un destino listo. La [PR #84](https://github.com/tcnpremium-create/alarma-bcn/pull/84) necesita integración actualizada, staging real, acceso autorizado, entrega de correo verificada, endpoints, crons y paridad SEO. Su adaptador de correo usa HTTPS y no traslada Gmail SMTP automáticamente. La documentación de esa PR registra problemas históricos del proveedor de correo que no pueden darse por resueltos por la mera presencia de una clave.

[Pages Free](https://developers.cloudflare.com/pages/platform/limits/) incluye límites de builds y archivos; [Pages Functions](https://developers.cloudflare.com/pages/functions/pricing/) comparte la cuota gratuita de solicitudes de Workers. Verificar los límites y la cuenta concretos antes de seleccionar esa opción. No se ha cambiado de proveedor.

### Separación de revisión y publicación

- `SHOWROOM_2027` controla el diseño. No debe depender del reloj del visitante.
- `VITE_PRIVATE_REVIEW` controla el aislamiento de la maqueta. Debe estar ausente o ser `0` en el build público.
- `VITE_REVIEW_FILE` controla la navegación del archivo offline. Debe estar ausente o ser `0` en producción.
- El sitio público utiliza `BrowserRouter`, el formulario real y los mecanismos existentes de consentimiento.
- `PrivateQuote`, el bloqueo de envíos y las etiquetas de revisión solo corresponden al modo privado.
- El `noindex` de las áreas privadas legítimas no debe retirarse. Las comprobaciones de indexabilidad se aplican a las rutas comerciales y legales previstas, no indiscriminadamente a todos los archivos.

El renderer SSR incluye comprobaciones contra ambos flags privados y contra textos de maqueta en las páginas públicas. La comprobación final debe abarcar también el build que se servirá y sus cabeceras HTTP.

### Artefactos que no deben publicarse

El repositorio es público. Revisar la lista exacta de archivos antes del commit, del ZIP compartido o de cualquier subida por CLI.

- Excluir `docs/PRIVATE-*`, exportaciones privadas, respuestas de Search Console/OpenSEO, capturas con datos de cuenta y registros de herramientas.
- Excluir `.env*`, `dist-review`, HTML autocontenidos privados y archivos de configuración local con credenciales.
- No copiar el contenido de `dist-review` a `dist` ni a `public`.
- Mantener `src/private2027/`: su nombre procede de la fase de diseño, pero sus componentes se reutilizan ahora en el sitio público. No borrarlo por una coincidencia textual con «private».
- Los scripts de exportación privada pueden permanecer como herramientas de desarrollo si no se ejecutan en el build de producción ni copian su salida al directorio público.
- Los `.gitignore` no sustituyen la revisión de archivos ya versionados o incluidos explícitamente en un archivo comprimido.

Comprobaciones de lectura útiles:

```bash
git diff --cached --name-only
git status --short
git check-ignore docs/PRIVATE-SEO-BASELINE-20261229.json .env.private public/private-review.html
```

No añadir todo el árbol de trabajo sin inspeccionar primero qué contiene.

## Construcción y validación del candidato

Congelar las ediciones del código antes de regenerar los snapshots. Si cambia un componente durante o después de la regeneración, regenerar de nuevo; no actualizar únicamente la huella para silenciar un error.

Secuencia prevista para el código integrado:

```bash
npm ci
npm test
npm run lint
npm run prerender:ssr
npm run build
node scripts/audit-indexability.mjs
```

Registrar las salidas reales y resolver errores relevantes. `prerender:ssr` genera HTML a partir del código React; no es una prueba de navegador ni una medición de Core Web Vitals. El flujo existente `prerender` sigue siendo una alternativa si el entorno autorizado dispone del navegador requerido.

La validación de publicación debe cubrir:

1. Portada, cámaras, alarmas, videoporteros, accesos, páginas locales, blog, contacto y textos legales; las rutas directas y las recargas deben funcionar.
2. HTML inicial con contenido útil y visible, un H1, un título, canonical correcto y enlaces rastreables. Comprobar que los estados iniciales de animación no ocultan contenido esencial cuando no se ejecuta JavaScript.
3. Sitemap, robots, redirects, errores 404 reales y coincidencia entre contenido prerenderizado y aplicación.
4. Assets existentes, JavaScript y CSS actuales, incluidas las cargas de rutas diferidas. El hero debe mostrar cámaras completas y reconocibles.
5. Navegación móvil y escritorio, foco, Escape, cierre de diálogos, enlace para saltar al contenido, movimiento reducido y preferencias de cookies accesibles.
6. Precios e inclusiones coherentes entre cards, diálogos, calculadora, páginas y marcado estructurado.
7. El recorrido del formulario debe distinguir solicitud guardada, aviso por correo, resultado no confirmado y fallo. Los reintentos deben conservar la protección contra duplicados.

**`GET /api/lead` solo acredita liveness.** Una respuesta `{ok:true}` no demuestra credenciales, persistencia ni recepción de correo. Las pruebas con servicios simulados tampoco acreditan por sí solas la entrega real del proveedor. No enviar datos de clientes durante la revisión.

El modo privado y el backend de Vercel Preview bloquean deliberadamente los envíos. No eliminar ese límite para hacer pasar una prueba; usar el entorno correspondiente y registrar qué se ha comprobado realmente.

No escribir una puntuación Lighthouse ni declarar Core Web Vitals aprobados si no existe una ejecución y un resultado verificables.

## Producción preparada sin cambio de dominio

Esta sección describe el procedimiento posible una vez resuelto el alojamiento. No constituye una instrucción ya ejecutada.

La [CLI de Vercel](https://vercel.com/docs/cli/deploy) admite `vercel deploy --prod --skip-domain`. El build utiliza el entorno de producción y mantiene los dominios personalizados en la versión anterior. Probar su URL única: la URL genérica de producción de Vercel puede señalar al build recién creado.

El tool MCP `create_deployment` disponible no expone un argumento `skip-domain`. La ruta mediante MCP requeriría desactivar previamente `autoAssignCustomDomains` en el proyecto, verificarlo y crear el build de producción después. No confundir `skipAutoDetectionConfirmation` con la asignación de dominios. La lectura normalizada auditada del proyecto no mostró el valor actual de `autoAssignCustomDomains`.

La protección observada es Vercel Authentication para URLs que no sean dominios personalizados; Password Protection estaba desactivado. Los tools de acceso a URLs protegidas pueden crear enlaces compartibles y `vercel curl` puede crear un token de bypass. No tratar esas operaciones como lecturas sin efectos ni incluir sus tokens en informes.

Referencia: [preparar y promover producción](https://vercel.com/docs/deployments/promoting-a-deployment).

## Activación a la hora solicitada

La [API de promoción](https://vercel.com/docs/rest-api/projects/point-production-traffic-to-a-given-deployment) cambia el tráfico sin recompilar, pero solo admite un deployment con `target:"production"`. Una preview devuelve `422` y necesita otro build con configuración de producción.

La promoción es inmediata al solicitarla; el endpoint no tiene un campo de fecha futura. Hace falta un ejecutor autenticado que la solicite a la hora prevista. Las credenciales de una conexión MCP en esta conversación no prueban que n8n, DOT o GitHub Actions dispongan de esas mismas credenciales.

Limitaciones verificadas:

- [Cron Jobs Hobby](https://vercel.com/docs/schedules/cron-jobs/manage-cron-jobs): una vez al día y en cualquier momento de la hora indicada.
- [Vercel Schedules Hobby](https://vercel.com/docs/schedules/limits): ventana de variación obligatoria de 15 minutos. La fecha única usa un schedule dinámico y una cola.
- [GitHub Actions schedule](https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows#schedule): puede retrasarse o descartarse con carga elevada y necesita el workflow en la rama predeterminada. Los runners estándar del repositorio público son [gratuitos](https://docs.github.com/en/actions/concepts/billing-and-usage).

Ninguno de esos hechos permite prometer las 08:00 exactas. Si se configura un ejecutor, registrar su identificador, zona horaria, fecha única, resultado de prueba y mecanismo de seguimiento. Una tarea de recordatorio no equivale a una tarea capaz de publicar.

La activación debe comprobar el SHA y deployment ID revisados, el dominio actual esperado, la fecha de 2027 y que no se ha ejecutado ya. Debe rechazar un candidato distinto o no validado, evitar ejecuciones simultáneas y comprobar los aliases y la respuesta pública después de solicitar la promoción.

## Verificación posterior y recuperación

Después de publicar, comprobar ambos dominios, contenido específico del candidato, rutas prioritarias, assets, indexabilidad y recorrido de contacto. No basta con que una página de autenticación o un HTML antiguo responda 200.

Si hay un fallo crítico, el destino de recuperación observado es el deployment `dpl_3QvuBJxp7ojZH1RHEYDW2DoeoS29`, correspondiente al SHA `227eb0d9fe96bc795b61d7e7857b607648c8d5f3`. Confirmar que sigue disponible y sirvió producción antes de solicitar rollback. Un rollback reasigna tráfico; no equivale a fusionar una rama ni a reconstruir la aplicación.

Tras recuperar, verificar aliases, página pública y formularios, desactivar cualquier repetición pendiente del lanzamiento y registrar el resultado. No prometer que el rollback corrige cambios de datos o servicios externos: su alcance es el deployment servido.

## Evidencia existente y límites

La versión pública de restauración tenía Build check, CodeQL y status Vercel correctos. La vigilancia diaria SEO de GitHub también presentaba ejecuciones correctas. Estos resultados corresponden a `227eb0d…`, **no al candidato nuevo**.

El código nuevo y su documentación se preparan localmente. La auditoría independiente no abrió un navegador, no hizo envíos reales, no publicó, no cambió configuraciones y no ejecutó ninguna programación. Completar el registro del candidato únicamente con los resultados obtenidos al cerrar esta preparación.
