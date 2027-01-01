# Lanzamiento Premium Tech Security 2027

## Objetivo y estado

- Fecha solicitada: **1 de enero de 2027, 08:00, Europe/Madrid**.
- Instante equivalente: **2027-01-01T07:00:00Z**.
- La nueva orden expresa del 31 de diciembre, recogida en `AGENTS.md`, permite preparar esa publicación futura. **No fusionar en `main`, promover ni cambiar los dominios públicos antes del instante solicitado.**
- La rama `release/premium-2027-20270101` y la [PR #99](https://github.com/tcnpremium-create/alarma-bcn/pull/99) ya están creadas. Una preview inicial llegó a `READY`; las correcciones posteriores han superado 134 pruebas locales y se preparan para un segundo commit. La preview inicial no es el candidato final.
- Se ha desactivado la asignación automática de dominios personalizados de producción. El cambio está corroborado por un evento de Vercel con el valor explícito `false`, registrado más abajo.
- **A este corte del procedimiento, el lanzamiento todavía no está programado y no se ha creado el build final de producción preparado.** Este archivo no programa ni ejecuta la publicación.
- Los dominios públicos siguen asignados al deployment de restauración `dpl_3QvuBJxp7ojZH1RHEYDW2DoeoS29`. No se han contratado servicios ni cambiado DNS.

La web nueva se integra en el código React existente. El HTML autocontenido de revisión V7 no es un artefacto de producción: incluye restricciones deliberadas de indexación, red, formularios y navegación de archivo.

## Registro del candidato

Este registro separa la preview inicial de los identificadores definitivos. Después de terminar la corrección de CI, fijar el SHA y el deployment final en la tarea de lanzamiento y su registro definitivo. No hace falta insertar en este archivo el SHA del propio commit que lo contiene. **Nunca seleccionar `latest` ni reutilizar los identificadores iniciales por suposición.**

| Campo | Estado |
| --- | --- |
| Rama de preparación | `release/premium-2027-20270101` |
| PR del candidato | [#99](https://github.com/tcnpremium-create/alarma-bcn/pull/99) |
| SHA de la preview inicial, no final | `1b7969e0f63849578d5d7aba4b066a15a64780b2` |
| Preview inicial, no final | `dpl_HtfVuFqwYADkS4RQrStHZKuwfHen`, `READY` |
| Estado de CI | Correcciones posteriores con 134 pruebas locales aprobadas; falta comprobar CI remoto del commit definitivo |
| SHA final revisado | Se fijará después de la corrección y de comprobar CI en verde |
| Deployment ID final | Se fijará tras construir y verificar producción sin cambiar los dominios |
| Entorno del candidato | Debe ser `production` si se va a promover sin recompilar |
| URL única final comprobada | Pendiente de registrar junto al deployment final |
| Resultado de pruebas y revisión visual | Registrar los resultados finales; no reutilizar los de la versión antigua |
| Alojamiento y coste | Vercel existente, Hobby; condición comercial documentada, sin bloqueo técnico observado ni contratación adicional |
| Programador y tarea | Pendientes de crear y confirmar con los identificadores finales; no escribir credenciales en este archivo |
| Estado del lanzamiento | **Todavía no programado en este corte del procedimiento** |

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

La preview antigua de `preview/premium-2027-20261228`, SHA `aff9065ace5d39646a9ff5bfd4f8ab337348820a`, tampoco es el candidato final. **La lista global de despliegues puede contener versiones antiguas o incompletas; su orden no determina qué se publica.**

El conector de Vercel confirmó el registro A `76.76.21.21`, nameservers externos y `misconfigured:false`. Los aliases de ambos dominios señalaban al deployment de restauración. La migración Cloudflare de la PR #84 sigue sin fusionar.

Referencias: [commit público](https://github.com/tcnpremium-create/alarma-bcn/commit/227eb0d9fe96bc795b61d7e7857b607648c8d5f3), [deployment público](https://vercel.com/alarmasenbarcelona/alarma-bcn/3QvuBJxp7ojZH1RHEYDW2DoeoS29), [PR Cloudflare #84](https://github.com/tcnpremium-create/alarma-bcn/pull/84).

## Condiciones que deben cumplirse

### Alojamiento y coste

Las dos conexiones Vercel disponibles devolvieron únicamente equipos Hobby. No se verificó un equipo Pro o Enterprise ya contratado. Los [Términos de Vercel, apartado 4](https://vercel.com/legal/terms), limitan Hobby al uso personal o no comercial. No se ha verificado una excepción contractual para este proyecto.

Esta es una **condición comercial del alojamiento existente**, no un rechazo técnico observado. La preview inicial se ha construido y el cambio de asignación automática ha sido aceptado. No se ha observado un error de pago ni una denegación técnica por el plan en estas operaciones; tampoco debe interpretarse su éxito como una excepción contractual.

El procedimiento utiliza el proyecto Vercel actual y mantiene el límite de 0 € de coste adicional. No contratar un plan, transferir el proyecto, crear servicios de pago ni migrar DNS automáticamente. La [PR Cloudflare #84](https://github.com/tcnpremium-create/alarma-bcn/pull/84) sigue siendo una alternativa sin fusionar y no forma parte de este lanzamiento.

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

### Ajuste de proyecto ya aplicado

El proyecto `prj_8tsV1bm8OQaCN8DeKr2hnLUUeuaW` recibió `autoAssignCustomDomains:false`. Aunque `get_project` y `list_projects` normalizan su respuesta y omiten ese campo, el registro de eventos lo confirma de forma independiente:

| Evidencia | Valor |
| --- | --- |
| Evento | `uev_E7MZHOhEYlkJQK2JAay44TwI` |
| Tipo | `project-auto-assign-custom-production-domains-updated` |
| Fecha UTC | `2026-12-31T10:39:32.559Z` |
| Proyecto del payload | `prj_8tsV1bm8OQaCN8DeKr2hnLUUeuaW` / `alarma-bcn` |
| Valor del payload | `autoAssignCustomDomains: false` |
| Lectura utilizada | `list_user_events`, filtrado por proyecto y tipo, `withPayload:"true"` |

El evento indica que se desactivó la asignación automática. Para repetir esa lectura, `since` debe ser una fecha ISO 8601, no un timestamp numérico en forma de texto. El [contrato del PATCH del proyecto](https://vercel.com/docs/rest-api/projects/update-an-existing-project) también define HTTP 200 como actualización satisfactoria.

### Crear y comprobar el build final

Después de corregir CI y comprobar la revisión definitiva de la PR #99:

1. Identificar la preview correspondiente al SHA final, comprobar que está `READY` y revisar su contenido.
2. Confirmar que no hay un evento posterior que haya reactivado la asignación automática y que los dominios comerciales siguen en el deployment de restauración.
3. Crear un deployment en el proyecto existente con `name:"alarma-bcn"`, `project:"prj_8tsV1bm8OQaCN8DeKr2hnLUUeuaW"`, `deploymentId` de esa preview comprobada, `target:"production"` y `withLatestCommit:false`.
4. Esperar al resultado de construcción y comprobar ID, SHA, `target:"production"` y estado `READY`. El SHA debe coincidir con la revisión definitiva, no con la preview inicial de este documento.
5. Probar la URL única del build de producción. Registrar los resultados y volver a comprobar que ambos dominios comerciales continúan en la versión anterior.
6. Fijar ese deployment de producción y su SHA en la tarea y el registro definitivo del lanzamiento. No crear la programación con identificadores provisionales.

El [endpoint de creación](https://vercel.com/docs/rest-api/deployments/create-a-new-deployment) conserva la fuente del deployment anterior al usar `withLatestCommit:false`; `true` elimina el SHA fijado y utiliza el último commit. El cambio de preview a producción reconstruye con el entorno de producción, por lo que hay que comprobar **este nuevo build** antes de programar su promoción.

El tool MCP `create_deployment` no expone `skip-domain`: la separación depende del ajuste de proyecto ya aplicado. No confundir `skipAutoDetectionConfirmation` con la asignación de dominios. La [CLI de Vercel](https://vercel.com/docs/cli/deploy) tiene `--prod --skip-domain`, pero no se presupone que una autenticación MCP esté disponible también en la CLI.

Los dominios personalizados permanecen en la versión anterior mientras no se promueva el nuevo build. La URL genérica `<project>-<team>.vercel.app` puede mostrar el build preparado antes: usar siempre la **URL única protegida** para revisar el candidato. El entorno de producción puede acceder a servicios y datos reales; no enviar solicitudes de clientes ni generar leads durante estas comprobaciones.

La protección observada es Vercel Authentication para URLs que no sean dominios personalizados; Password Protection estaba desactivado. Los tools de acceso a URLs protegidas pueden crear enlaces compartibles y `vercel curl` puede crear un token de bypass. No tratar esas operaciones como lecturas sin efectos ni incluir sus tokens en informes.

Referencia: [preparar y promover producción](https://vercel.com/docs/deployments/promoting-a-deployment).

## Activación a la hora solicitada

La [API de promoción](https://vercel.com/docs/rest-api/projects/point-production-traffic-to-a-given-deployment) cambia el tráfico sin recompilar, pero solo admite un deployment con `target:"production"`. Una preview devuelve `422` y necesita otro build con configuración de producción.

La promoción es inmediata al solicitarla; el endpoint no tiene un campo de fecha futura. Hace falta un ejecutor autenticado que la solicite a la hora prevista. Las credenciales de una conexión MCP en esta conversación no prueban que n8n, DOT o GitHub Actions dispongan de esas mismas credenciales.

El conector de Automations permite crear una tarea única con `timing_mode:"exact_schedule"`, `default_timezone:"Europe/Madrid"`, `thread_mode:"existing_chat"` y este horario:

```ical
BEGIN:VEVENT
DTSTART;TZID=Europe/Madrid:20270101T080000
END:VEVENT
```

La tarea debe contener el SHA final, el deployment `production` exacto, el proyecto, la referencia pública esperada, las condiciones de parada y el rollback. Debe poder operar con los conectores existentes sin depender de que persista el filesystem de esta sesión. Guardar y comprobar el ID devuelto, `is_enabled`, `next_run_time` y el estado de programación antes de afirmar que está programada. **En este corte todavía no se ha creado esa tarea.**

Limitaciones verificadas:

- [Cron Jobs Hobby](https://vercel.com/docs/schedules/cron-jobs/manage-cron-jobs): una vez al día y en cualquier momento de la hora indicada.
- [Vercel Schedules Hobby](https://vercel.com/docs/schedules/limits): ventana de variación obligatoria de 15 minutos. La fecha única usa un schedule dinámico y una cola.
- [GitHub Actions schedule](https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows#schedule): puede retrasarse o descartarse con carga elevada y necesita el workflow en la rama predeterminada. Los runners estándar del repositorio público son [gratuitos](https://docs.github.com/en/actions/concepts/billing-and-usage).

La hora programada inicia la ejecución; no garantiza el segundo exacto en que el dominio cambia, por la latencia del ejecutor y las herramientas. Preparar el build antes elimina el tiempo de compilación en ese momento. Si se configura un ejecutor, registrar su identificador, zona horaria, fecha única y mecanismo de seguimiento. Una tarea de recordatorio no equivale a una tarea capaz de publicar.

La activación debe comprobar el SHA y deployment ID revisados, CI en verde, el dominio actual esperado, que ya se ha alcanzado `2027-01-01T07:00:00Z` y que no se ha ejecutado ya. Debe rechazar un candidato distinto o no validado, evitar ejecuciones simultáneas y comprobar los aliases y la respuesta pública después de solicitar `request_promote` del **deployment de producción exacto**. Si falta acceso o cambia la referencia pública, detenerse sin sustituir el candidato por otro.

No fusionar la PR antes de la hora solicitada. A partir de esa hora, alinear `main` con la revisión comprobada utilizando `expected_head_sha` al fusionar y verificando también la base prevista. Mantener la asignación automática desactivada durante ese proceso para que el build disparado por el merge no sustituya al deployment elegido. No reactivarla sin comprobar qué revisión y qué build quedarán como referencia.

Como alternativa, fusionar a las 08:00 con asignación automática activa iniciaría otro build y publicaría después de finalizarlo. Esa vía no conserva el binario de la preview ni permite afirmar que la web estará visible exactamente a las 08:00; no mezclar ambos procedimientos durante la ejecución.

## Verificación posterior y recuperación

Después de publicar, comprobar ambos dominios, contenido específico del candidato, rutas prioritarias, assets, indexabilidad y recorrido de contacto. No basta con que una página de autenticación o un HTML antiguo responda 200.

Si hay un fallo crítico, el destino de recuperación observado es el deployment `dpl_3QvuBJxp7ojZH1RHEYDW2DoeoS29`, correspondiente al SHA `227eb0d9fe96bc795b61d7e7857b607648c8d5f3`. Confirmar que sigue disponible y sirvió producción antes de solicitar `request_rollback` con ese `deploymentId` y el proyecto `prj_8tsV1bm8OQaCN8DeKr2hnLUUeuaW`. **No usar `request_promote` para recuperar una versión que ya fue promovida anteriormente.** Un rollback reasigna tráfico; no equivale a fusionar una rama ni a reconstruir la aplicación.

Tras recuperar, verificar aliases, página pública y formularios, desactivar cualquier repetición pendiente del lanzamiento y registrar el resultado. No prometer que el rollback corrige cambios de datos o servicios externos: su alcance es el deployment servido.

## Evidencia existente y límites

La versión pública de restauración tenía Build check, CodeQL y status Vercel correctos. La vigilancia diaria SEO de GitHub también presentaba ejecuciones correctas. Estos resultados corresponden a `227eb0d…`, **no al candidato nuevo**.

El código inicial ya se ha subido a la rama y PR #99, su preview está `READY` y se ha desactivado la asignación automática de dominios de producción. Las correcciones posteriores han superado 134 pruebas locales y se preparan para el segundo commit; falta comprobar CI remoto y construir el candidato de producción definitivo. Estos hechos no convierten la preview inicial en un candidato final aprobado. No se ha programado aún el lanzamiento ni cambiado los dominios comerciales.

La revisión independiente de infraestructura y la actualización de este runbook fueron de lectura, salvo la edición de este documento; no hicieron envíos reales ni ejecutaron una publicación. Los cambios de preparación descritos fueron realizados por el coordinador y se recogen aquí a partir de resultados verificables. Completar el registro definitivo exclusivamente con el candidato y los resultados obtenidos después de cerrar la corrección de CI.
