import { readdir, readFile, mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';
import postcss from 'postcss';
import tailwindcss from 'tailwindcss';
import autoprefixer from 'autoprefixer';
import { assertPrivateIndex } from './package-private-review.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DEFAULT_OUTPUT = path.resolve(ROOT, '../deliverables/Premium_Tech_Security_2027_Revision_Privada.html');
const MIME = {
  '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp',
  '.svg': 'image/svg+xml', '.gif': 'image/gif', '.avif': 'image/avif', '.ico': 'image/x-icon',
  '.woff': 'font/woff', '.woff2': 'font/woff2', '.ttf': 'font/ttf', '.otf': 'font/otf',
};

export function hashTarget(href, currentHash = '#/') {
  if (!href || href.startsWith('#/')) return null;
  if (href.startsWith('#')) {
    const route = currentHash.startsWith('#/') ? currentHash.slice(1).split('#')[0] : '/';
    return `#${route}#${href.slice(1)}`;
  }
  if (href.startsWith('/') && !href.startsWith('//')) return `#${href}`;
  try {
    const parsed = new URL(href);
    if (['alarmasenbarcelona.com', 'www.alarmasenbarcelona.com'].includes(parsed.hostname)) {
      return `#${parsed.pathname}${parsed.search}${parsed.hash}`;
    }
  } catch { /* Not an absolute URL. */ }
  return null;
}

// This function is embedded only in the standalone file, never in the web build.
export function installFileRuntime(assets, targetFor) {
  const assetUrl = (value) => {
    if (typeof value !== 'string' || value.startsWith('data:')) return value;
    if (assets[value]) return assets[value];
    let clean = value.split(/[?#]/)[0];
    if (clean.startsWith('file:') || /^https?:\/\/(?:www\.)?alarmasenbarcelona\.com\//.test(clean)) {
      try { clean = new URL(clean).pathname; } catch { return value; }
    }
    try { clean = decodeURIComponent(clean); } catch { /* Keep original path. */ }
    const localPath = clean.match(/\/(?:images|icons)\/.*$/)?.[0] ?? clean;
    return assets[localPath] ?? value;
  };
  const cssUrls = (value) => typeof value === 'string'
    ? value.replace(/url\(\s*(['"]?)([^)'"\s]+)\1\s*\)/g, (_, quote, url) => `url("${assetUrl(url)}")`)
    : value;
  const sourceSet = (value) => typeof value === 'string'
    ? value.replace(/(^|,\s*)(\/(?:images|icons)\/[^\s,]+)/g, (_, prefix, url) => `${prefix}${assetUrl(url)}`)
    : value;
  const attributeValue = (name, value) => {
    const key = String(name).toLowerCase();
    if (['src', 'poster', 'href', 'xlink:href'].includes(key)) return assetUrl(value);
    if (key === 'srcset') return sourceSet(value);
    if (key === 'style') return cssUrls(value);
    return value;
  };
  const originalAttribute = Element.prototype.setAttribute;
  Element.prototype.setAttribute = function (name, value) {
    return originalAttribute.call(this, name, attributeValue(name, value));
  };
  for (const [prototype, property, transform] of [
    [HTMLImageElement.prototype, 'src', assetUrl],
    [HTMLImageElement.prototype, 'srcset', sourceSet],
    [HTMLSourceElement.prototype, 'src', assetUrl],
    [HTMLSourceElement.prototype, 'srcset', sourceSet],
    [HTMLVideoElement.prototype, 'poster', assetUrl],
  ]) {
    const descriptor = Object.getOwnPropertyDescriptor(prototype, property);
    if (!descriptor?.set || !descriptor.configurable) continue;
    Object.defineProperty(prototype, property, { ...descriptor, set(value) { descriptor.set.call(this, transform(value)); } });
  }
  const originalProperty = CSSStyleDeclaration.prototype.setProperty;
  CSSStyleDeclaration.prototype.setProperty = function (name, value, priority) {
    return originalProperty.call(this, name, cssUrls(value), priority);
  };
  for (const property of ['backgroundImage', 'background', 'maskImage', 'listStyleImage']) {
    const descriptor = Object.getOwnPropertyDescriptor(CSSStyleDeclaration.prototype, property);
    if (!descriptor?.set || !descriptor.configurable) continue;
    Object.defineProperty(CSSStyleDeclaration.prototype, property, { ...descriptor, set(value) { descriptor.set.call(this, cssUrls(value)); } });
  }
  const fixElement = (element) => {
    if (!(element instanceof Element)) return;
    for (const name of ['src', 'srcset', 'poster', 'style']) {
      const oldValue = element.getAttribute(name);
      if (!oldValue) continue;
      const replacement = attributeValue(name, oldValue);
      if (replacement !== oldValue) originalAttribute.call(element, name, replacement);
    }
  };
  new MutationObserver((records) => {
    for (const record of records) {
      if (record.type === 'attributes') fixElement(record.target);
      for (const node of record.addedNodes) {
        fixElement(node);
        if (node instanceof Element) node.querySelectorAll('[src],[srcset],[poster],[style]').forEach(fixElement);
      }
    }
  }).observe(document.documentElement, { subtree: true, childList: true, attributes: true, attributeFilter: ['src', 'srcset', 'poster', 'style'] });

  // The file cannot send a lead or analytics call, even if a legacy widget mounts.
  window.fetch = () => Promise.reject(new Error('Revisión privada: conexiones desactivadas.'));
  try { navigator.sendBeacon = () => false; } catch { /* CSP blocks connections too. */ }
  document.addEventListener('submit', (event) => { event.preventDefault(); event.stopImmediatePropagation(); }, true);
  const privateContact = (url) => /^(?:tel:|mailto:|https?:\/\/(?:api\.)?whatsapp\.com\/|https?:\/\/wa\.me\/)/i.test(url ?? '');
  const showBlocked = () => window.dispatchEvent(new CustomEvent('private-review-submit-blocked'));
  const originalOpen = window.open.bind(window);
  window.open = (url, ...args) => { if (privateContact(String(url))) { showBlocked(); return null; } return originalOpen(url, ...args); };
  document.addEventListener('click', (event) => {
    const anchor = event.target instanceof Element ? event.target.closest('a[href]') : null;
    if (!anchor) return;
    const href = anchor.getAttribute('href');
    if (privateContact(href)) { event.preventDefault(); event.stopImmediatePropagation(); showBlocked(); return; }
    // Let the page's React handler choose its exact service. PrivateLayout
    // handles generic quote links in document bubble phase without navigation.
    if (href === '/#contacto' || href === '#contacto') return;
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const target = targetFor(href, location.hash);
    if (!target) return;
    event.preventDefault();
    location.hash = target;
    const fragment = target.slice(1).split('#')[1];
    if (fragment) setTimeout(() => {
      try { document.getElementById(decodeURIComponent(fragment))?.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch { /* Invalid fragment has no target. */ }
    }, 100);
  }, true);
  if (!location.hash.startsWith('#/')) {
    const fragment = location.hash ? location.hash.slice(1) : '';
    const initialHash = `#/${fragment ? `#${fragment}` : ''}`;
    try { history.replaceState(null, '', `${location.pathname}${location.search}${initialHash}`); }
    catch { try { location.hash = initialHash; } catch { /* Some embedded file viewers disable history. */ } }
  }
  document.documentElement.dataset.privateReview = 'true';
  document.documentElement.dataset.offlineReview = 'true';
}

async function localAssets(directory, base = directory, result = {}) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    if (entry.isSymbolicLink()) throw new Error('No se incluyen enlaces simbólicos en el HTML privado.');
    const file = path.join(directory, entry.name);
    if (entry.isDirectory()) await localAssets(file, base, result);
    else {
      const mime = MIME[path.extname(entry.name).toLowerCase()];
      if (!mime) continue;
      const url = `/${path.relative(base, file).split(path.sep).join('/')}`;
      result[url] = `data:${mime};base64,${(await readFile(file)).toString('base64')}`;
    }
  }
  return result;
}

export async function exportPrivateHtml(output = DEFAULT_OUTPUT) {
  const assets = await localAssets(path.join(ROOT, 'public'));
  const adjustments = [];
  const result = await build({
    absWorkingDir: ROOT,
    entryPoints: ['src/main.jsx'],
    // PostCSS embeds the public font as a data URL below.
    external: ['/fonts/*'],
    outfile: path.join(ROOT, '.private-html-memory/app.js'),
    write: false,
    bundle: true,
    splitting: false,
    format: 'iife',
    platform: 'browser',
    target: 'es2020',
    minify: true,
    sourcemap: false,
    metafile: true,
    jsx: 'automatic',
    alias: { '@': path.join(ROOT, 'src') },
    loader: { '.js': 'jsx', '.png': 'dataurl', '.jpg': 'dataurl', '.jpeg': 'dataurl', '.webp': 'dataurl', '.svg': 'dataurl', '.gif': 'dataurl', '.avif': 'dataurl', '.woff': 'dataurl', '.woff2': 'dataurl', '.ttf': 'dataurl', '.otf': 'dataurl' },
    define: {
      'process.env.NODE_ENV': '"production"',
      'import.meta.env': JSON.stringify({ MODE: 'private', DEV: false, PROD: true, BASE_URL: './', VITE_PRIVATE_REVIEW: '1', VITE_REVIEW_FILE: '1' }),
    },
    plugins: [{
      name: 'file-review-anchor-compatibility',
      setup(builder) {
        builder.onLoad({ filter: /[\\/]src[\\/]pages[\\/]Sonorizacion\.jsx$/ }, async ({ path: file }) => {
          const contents = await readFile(file, 'utf8');
          const revised = contents.replace('document.querySelector(window.location.hash)', "document.getElementById(decodeURIComponent(window.location.hash.slice(1).split('#')[1] || ''))");
          if (revised !== contents) adjustments.push('Sonorizacion: fragmento interno compatible con HashRouter, solo en exportación');
          return { contents: revised, loader: 'jsx', resolveDir: path.dirname(file) };
        });
      },
    }],
    logLevel: 'warning',
  });
  const scriptOutput = result.outputFiles.find((file) => file.path.endsWith('.js'));
  const cssOutput = result.outputFiles.find((file) => file.path.endsWith('.css'));
  if (!scriptOutput || !cssOutput) throw new Error('La compilación no produjo ambos JS y CSS.');
  const processed = await postcss([
    tailwindcss(path.join(ROOT, 'tailwind.config.js')),
    autoprefixer(),
    { postcssPlugin: 'offline-fonts', AtRule(rule) { if (rule.name === 'import' && /https?:|\/\//i.test(rule.params)) rule.remove(); } },
  ]).process(cssOutput.text, { from: path.join(ROOT, 'src/index.css'), map: false });
  let css = processed.css.replace(/url\(\s*(['"]?)(\/[^)'"\s]+)\1\s*\)/g, (original, quote, url) => assets[url] ? `url("${assets[url]}")` : original);
  css += '\nhtml,body{font-family:Inter,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif}';
  const runtime = `(()=>{const assets=${JSON.stringify(assets)};const targetFor=${hashTarget.toString()};(${installFileRuntime.toString()})(assets,targetFor);\n${scriptOutput.text}\n})();`;
  const favicon = assets['/images/logo-premium-negro.webp'] ?? assets['/icons/icon-192.png'] ?? '';
  const csp = "default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data: https:; font-src data:; connect-src 'none'; form-action 'none'; frame-src 'none'; object-src 'none'; base-uri 'none'; media-src data:; worker-src 'none'";
  const html = `<!doctype html>
<html lang="es" data-private-review="true" data-offline-review="true">
<head>
<meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="${csp}">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow, noarchive">
<meta name="referrer" content="no-referrer">
<title>Premium Tech Security · Revisión privada 2027</title>
<link rel="icon" href="${favicon}">
<style>${css.replace(/<\/style/gi, '<\\/style')}</style>
</head>
<body>
<div id="root"></div>
<noscript><main style="padding:3rem;color:#fff;background:#15191b;font-family:system-ui"><h1>Premium Tech Security · Revisión privada</h1><p>Abre este archivo con JavaScript activado en un navegador para recorrer la propuesta. No se envían formularios ni datos.</p></main></noscript>
<script>${runtime.replace(/<\/script/gi, '<\\/script')}</script>
</body>
</html>`;
  assertPrivateIndex(html, 'HTML privado autónomo');
  if (/<script\b[^>]*\bsrc\s*=/i.test(html)) throw new Error('Se ha detectado un script externo en la entrega.');
  if (/<link\b[^>]*rel=["'](?:stylesheet|sitemap)["']/i.test(html)) throw new Error('Dependencia externa de estilo o sitemap en la entrega.');
  if (/import\.meta\.env|VITE_SUPABASE_ANON_KEY|VITE_SUPABASE_URL/.test(scriptOutput.text)) throw new Error('Queda una referencia de entorno sin resolver.');
  await mkdir(path.dirname(output), { recursive: true });
  await writeFile(output, html, 'utf8');
  return { output, bytes: Buffer.byteLength(html), localAssets: Object.keys(assets).length, embeddedJavaScriptBytes: scriptOutput.contents.length, embeddedCssBytes: Buffer.byteLength(css), sourceModules: Object.keys(result.metafile.inputs).length, adjustments, fonts: 'Inter Latin variable embedded, system fallback', network: 'fetch disabled; CSP connect-src none and form-action none; existing HTTPS images only when not local' };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  if (process.argv.length > 2) throw new Error('Ejecuta este exportador sin argumentos; no publica ni sirve el resultado.');
  console.log(JSON.stringify(await exportPrivateHtml(), null, 2));
}
