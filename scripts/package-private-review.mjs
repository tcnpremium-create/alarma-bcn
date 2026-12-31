import { lstat, readdir, readFile, realpath, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const PROJECT_DIRECTORY = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const PRIVATE_ROBOTS = 'noindex, nofollow, noarchive';
const ROBOT_NAMES = new Set(['robots', 'googlebot', 'bingbot']);

function attributes(tag) {
  return Object.fromEntries([...tag.matchAll(/([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/g)]
    .map((match) => [match[1].toLowerCase(), match[2] ?? match[3] ?? match[4]]));
}

function robotTags(html) {
  return [...html.replace(/<!--[\s\S]*?-->/g, '').matchAll(/<meta\b[^>]*>/gi)]
    .map(([tag]) => attributes(tag))
    .filter((meta) => ROBOT_NAMES.has(meta.name?.toLowerCase()));
}

export function assertPrivateIndex(html, label = 'index.html') {
  const tags = robotTags(html);
  if (!/<head\b[^>]*>[\s\S]*<\/head\s*>/i.test(html) || tags.length === 0) {
    throw new Error(`${label}: falta una cabecera con robots privados. Compila con --mode private.`);
  }
  for (const meta of tags) {
    const directives = (meta.content ?? '').toLowerCase().split(/[\s,]+/).filter(Boolean);
    if (!['noindex', 'nofollow', 'noarchive'].every((value) => directives.includes(value))
      || ['index', 'follow', 'all'].some((value) => directives.includes(value))) {
      throw new Error(`${label}: robots no es privado (se requieren noindex, nofollow y noarchive).`);
    }
  }
}

function privateHtml(html) {
  if (!/<\/head\s*>/i.test(html)) throw new Error('HTML de revisión sin cierre de head.');
  return html
    .replace(/<meta\b[^>]*>/gi, (tag) => ROBOT_NAMES.has(attributes(tag).name?.toLowerCase()) ? '' : tag)
    .replace(/<link\b[^>]*>/gi, (tag) => {
      const rel = (attributes(tag).rel ?? '').toLowerCase().split(/\s+/);
      return rel.includes('sitemap') ? '' : tag;
    })
    .replace(/<\/head\s*>/i, `  <meta name="robots" content="${PRIVATE_ROBOTS}" />\n  </head>`);
}

async function inventory(directory) {
  const entries = [];
  for (const item of await readdir(directory, { withFileTypes: true })) {
    const absolute = path.join(directory, item.name);
    // Never follow a link out of the review bundle, even when removing it would be safe.
    if (item.isSymbolicLink()) throw new Error(`Enlace simbólico no permitido en dist-review: ${item.name}`);
    if (item.isDirectory()) {
      entries.push({ absolute, directory: true });
      entries.push(...await inventory(absolute));
    } else if (item.isFile()) {
      entries.push({ absolute, directory: false });
    } else {
      throw new Error(`Entrada no regular en dist-review: ${item.name}`);
    }
  }
  return entries;
}

function isExcluded(entry) {
  return entry.absolute.split(path.sep).includes('__prerendered__')
    || (!entry.directory && /^sitemap(?:[-._].*)?\.xml(?:\.gz)?$/i.test(path.basename(entry.absolute)));
}

export async function packagePrivateReview(projectDirectory = PROJECT_DIRECTORY) {
  const project = path.resolve(projectDirectory);
  const output = path.join(project, 'dist-review');
  // The target cannot be supplied on the command line and is never dist or public.
  if (await realpath(project) !== project) throw new Error('La raíz del proyecto no puede ser un enlace simbólico.');
  const info = await lstat(output);
  if (!info.isDirectory() || info.isSymbolicLink() || await realpath(output) !== output) {
    throw new Error('dist-review debe ser una carpeta real dentro del proyecto.');
  }
  const index = path.join(output, 'index.html');
  const entries = await inventory(output);
  const indexHtml = await readFile(index, 'utf8');
  // Fail before writes if a normal build was accidentally copied into dist-review.
  assertPrivateIndex(indexHtml);
  const htmlChanges = [];
  for (const entry of entries) {
    if (entry.directory || isExcluded(entry) || !/\.html?$/i.test(entry.absolute)) continue;
    const revised = privateHtml(await readFile(entry.absolute, 'utf8'));
    assertPrivateIndex(revised, path.relative(output, entry.absolute));
    htmlChanges.push({ file: entry.absolute, html: revised });
  }
  const removals = entries.filter(isExcluded);
  for (const entry of removals) {
    await rm(entry.absolute, { recursive: entry.directory, force: true });
  }
  for (const change of htmlChanges) await writeFile(change.file, change.html, 'utf8');
  await writeFile(path.join(output, 'robots.txt'), 'User-agent: *\nDisallow: /\n', 'utf8');
  await writeFile(path.join(output, 'LEEME-REVISION-PRIVADA.md'), `# Premium Tech Security · revisión privada

Esta carpeta contiene una propuesta local para revisión de Albert. No está autorizada su publicación, despliegue, envío a clientes ni asociación con el dominio público.

- Conserva este paquete en un entorno local o de acceso restringido.
- Las páginas declaran noindex, nofollow y noarchive; robots.txt impide el rastreo.
- Se han excluido el HTML prerenderizado público y los sitemaps de producción.
- Estas señales para buscadores no son autenticación ni una garantía de confidencialidad. No subir el paquete a una URL pública.
- El modo de revisión debe mantener bloqueados los envíos de formularios, la analítica y la administración. No contiene un backend de captación.
- Para revisar desde el repositorio, utiliza npm run dev:review. Para reconstruir este paquete, npm run build:review.
- La navegación SPA necesita un servidor local con fallback a index.html; no utilizar el proceso ni la configuración de publicación de producción.
- Los precios, teléfonos, enlaces canónicos y textos legales conservados pertenecen al proyecto de referencia; la propuesta visual no autoriza cambios comerciales.

Publicar requiere una nueva orden expresa de Albert y una validación de producción independiente.
`, 'utf8');
  const finalEntries = await inventory(output);
  if (finalEntries.some(isExcluded)) throw new Error('Quedan prerenderizados o sitemaps en dist-review.');
  for (const entry of finalEntries) {
    if (!entry.directory && /\.html?$/i.test(entry.absolute)) {
      assertPrivateIndex(await readFile(entry.absolute, 'utf8'), path.relative(output, entry.absolute));
    }
  }
  return { output, htmlFilesChecked: htmlChanges.length, removedEntries: removals.length };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  if (process.argv.length > 2) throw new Error('Este script no acepta una carpeta de destino. Solo prepara dist-review.');
  const result = await packagePrivateReview();
  console.log(`Revisión privada preparada: ${result.htmlFilesChecked} HTML comprobados; ${result.removedEntries} entradas públicas excluidas.`);
}
