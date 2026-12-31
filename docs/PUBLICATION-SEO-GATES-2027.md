# Comprobaciones SEO del candidato de publicación 2027

Este documento describe comprobaciones del código y del artefacto de publicación.
No contiene datos privados de Search Console ni Analytics. Pasar las pruebas no
publica la web, no solicita indexación y no garantiza posiciones en buscadores.

## Generación del HTML sin navegador

La alternativa `scripts/prerender-ssr.mjs` renderiza los componentes reales de
React con `StaticRouter`, las rutas correspondientes, `Layout` y
`HelmetProvider`. Mantiene los parámetros de los artículos del blog. No usa
`App/AuthProvider`, cuyo estado inicial de carga no representa la página pública.
No sustituye páginas por plantillas genéricas ni reutiliza el HTML antiguo como
fuente de contenido. Los metadatos proceden de cada componente.

La lista comprende las URLs del sitemap y las tres páginas legales, actualmente
70 rutas. La lectura del sitemap rechaza URLs de otro dominio, parámetros,
fragmentos y duplicados. Cada ruta debe tener un título, un H1 legible, una
canónica propia y directivas públicas de robots. El título acordado de la home
está fijado como contrato; el aspecto de la página puede cambiar sin cambiarlo.

Las animaciones iniciales se desactivan en el render de servidor mediante la API
real de Motion (`AnimatePresence initial={false}`), para que el HTML no llegue
con imágenes o textos en `opacity: 0`. En el cliente siguen disponibles las
interacciones y transiciones. Los contextos de animación de productos Ajax y
pestañas CCTV muestran su primer estado desde el principio.

Leaflet se carga después de montar el componente en el navegador. El HTML de
servidor conserva una alternativa accesible con la zona de servicio y un enlace
de mapa; el resto de Sobre Nosotros se renderiza completo. Los esquemas de
Servicios utilizan la URL canónica, sin depender de `window.location`.

## Comandos

### 1. Comprobación en memoria, durante las modificaciones

```bash
node scripts/prerender-ssr.mjs --check
node --test tests/seo-production-contract-2027.test.mjs
```

El primer comando no modifica snapshots, manifiesto, rewrites ni huella.
Devuelve las diferencias de título, H1 y canónica frente a los snapshots que
existían. El segundo comprueba componentes reales en modo público y privado.
Su prueba del artefacto final se omite deliberadamente hasta activar el paso 3.

### 2. Regeneración tras terminar los cambios

```bash
npm run prerender:ssr
```

El proceso genera una build Vite inicial, valida todas las rutas en memoria,
escribe los snapshots y el manifiesto sólo después de validar el conjunto,
actualiza la huella al final, regenera los rewrites y ejecuta la build final con
sincronización de assets e inyección de la home. Una modificación de fuentes
durante el render detiene el proceso. No se debe ejecutar `--write` sobre un
`dist/index.html` ya prerenderizado; exige el shell vacío de una build nueva.

La huella nunca se actualiza manualmente para ocultar un fallo. El comando de
build normal conserva la comprobación que impide publicar snapshots obsoletos.

### 3. Gate obligatorio del artefacto final

```bash
PTS_VERIFY_DIST=1 node --test tests/seo-production-contract-2027.test.mjs
node --test tests/seo-service-pages.test.mjs tests/seo-videoporteros-discovery.test.mjs tests/seo-service-dedup.test.mjs
```

Este paso exige `dist/` y una huella válida. Comprueba el HTML inicial de la home,
cámaras, alarmas y videoporteros, y que sus bundles JS y hojas CSS existan en esa
misma build. La home debe enlazar a `/videoporteros` con un enlace HTML normal.
La versión pública no puede incluir etiquetas `noindex`, controles de revisión
privada ni un formulario simulado como sustituto del recorrido de captación.

## Separación de revisión privada y producción

- `SHOWROOM_2027` decide la presentación. No activa protección privada.
- `VITE_PRIVATE_REVIEW=1` conserva `noindex, nofollow, noarchive` en la revisión.
- `vite --mode private` activa esas mismas protecciones y la bandera del cliente
  aunque no exista ningún `.env.private`, como sucede en un clon limpio de CI.
- `VITE_REVIEW_FILE=1` pertenece a la exportación local con navegación por hash.
- La generación pública rechaza ambas variables cuando están activadas.
- El plugin de Vite se prueba en ambos modos: la revisión añade `X-Robots-Tag`
  y elimina el sitemap del documento; la configuración pública no lo hace.
  La prueba se ejecuta desde un directorio temporal sin archivos de entorno.
- `robots.txt`, sitemap, manifiesto y rewrites deben conservar las rutas
  comerciales. No debe existir un rewrite general de rutas desconocidas a la
  home, que convertiría errores reales en respuestas con contenido incorrecto.

## Verificación necesaria fuera de estas pruebas

El SSR no ejecuta efectos del navegador. La configuración de consentimiento y
la lógica de formularios permanecen en el bundle real, pero estas pruebas no
demuestran que un formulario haya entregado un correo o un lead. Hay que validar
la interacción en la vista previa, con un mecanismo de prueba que no cree
solicitudes ficticias en la operación comercial.

Antes de promover el candidato, comprobar también la respuesta HTTP del hosting:
estado, canónica, `X-Robots-Tag`, robots, sitemap y una URL inexistente que devuelva
404. Las pruebas locales no ven cabeceras añadidas por la plataforma. Una página
con HTTP 200 y permiso de indexación puede seguir sin indexarse; esa situación se
comprueba por separado en Search Console.

La revisión visual debe verificar los estados móviles y de escritorio, el menú,
los cambios de kit, el presupuesto, el enlace de salto al contenido y el panel de
preferencias de cookies. El rediseño no requiere cambiar títulos, URLs ni
canónicas que ya estén establecidos.
