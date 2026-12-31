#!/usr/bin/env node
/**
 * Opt-in React server rendering for the public sitemap and legal routes.
 * No browser, account request, tracking event or form submission is performed.
 * Default: validate in memory. --write requires a fresh Vite shell in dist/ and
 * writes snapshots only after every route passes. The source fingerprint is
 * updated last, only after successful generation and unchanged sources.
 */
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { mkdtemp, mkdir, writeFile, rm, copyFile } from 'node:fs/promises';
import { build } from 'esbuild';
import { loadEnv } from 'vite';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const SITE = 'https://alarmasenbarcelona.com';
export const HOME_TITLE = 'Instaladores de Alarmas y Cámaras en Barcelona | Premium Tech';
export const LEGAL_ROUTES = ['/AvisoLegal', '/Cookies', '/Privacidad'];

const ALIASES = {
  '/': 'Home', '/tecnologia': 'TecnologiaGuia',
  '/videoporteros': 'Videoporteros', '/control-accesos': 'ControlAccesos',
  '/cerraduras': 'Cerraduras', '/sonorizacion': 'Sonorizacion',
  '/redes-informaticas': 'RedesInformaticas',
  ...Object.fromEntries(['barcelona', 'sabadell', 'girona', 'tarragona', 'lleida'].flatMap(city => {
    const name = city[0].toUpperCase() + city.slice(1);
    return [[`/camaras-${city}`, `Camaras${name}`], [`/alarmas-${city}`, `Alarmas${name}`]];
  })),
};

export const stripComments = html => html.replace(/<!--[\s\S]*?-->/g, '');
export const decode = value => value.replace(/&(?:amp|quot|apos|lt|gt|#39|#x27|#\d+);/gi, entity => {
  const named = { '&amp;': '&', '&quot;': '"', '&apos;': "'", '&lt;': '<', '&gt;': '>', '&#39;': "'", '&#x27;': "'" };
  return named[entity.toLowerCase()] ?? String.fromCodePoint(Number(entity.slice(2, -1)));
});
export const plainText = html => decode(stripComments(html).replace(/<(?:script|style)\b[^>]*>[\s\S]*?<\/(?:script|style)>/gi, '').replace(/<[^>]*>/g, ' ')).replace(/\s+/g, ' ').trim();
export const tags = (html, name) => [...stripComments(html).matchAll(new RegExp(`<${name}\\b[^>]*>`, 'gi'))].map(match => {
  const attributes = {};
  for (const attr of match[0].matchAll(/([^\s=<>/]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/g)) {
    attributes[attr[1].toLowerCase()] = decode(attr[2] ?? attr[3] ?? attr[4]);
  }
  return { markup: match[0], ...attributes };
});

export function routesFromSitemap(root = ROOT) {
  const xml = readFileSync(path.join(root, 'public/sitemap.xml'), 'utf8');
  const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => decode(match[1]));
  assert.equal(new Set(urls).size, urls.length, 'Duplicate sitemap URLs');
  const routes = urls.map(value => {
    const url = new URL(value);
    assert.equal(url.origin, SITE, `Unexpected sitemap origin: ${url.origin}`);
    assert.ok(!url.search && !url.hash, `Noncanonical sitemap URL: ${value}`);
    return url.pathname;
  });
  return [...new Set([...routes, ...LEGAL_ROUTES])].sort();
}

export const routeToFilename = route => route === '/' ? 'home.html' : route.slice(1).replaceAll('/', '__') + '.html';

function pageFor(route, root) {
  const page = route.startsWith('/BlogArticle/') ? 'BlogArticle' : ALIASES[route] || route.slice(1);
  assert.match(page, /^[A-Za-z][A-Za-z0-9]*$/, `Unmapped route: ${route}`);
  assert.ok(existsSync(path.join(root, `src/pages/${page}.jsx`)), `Missing page for ${route}: ${page}`);
  return page;
}

export async function createRouteRenderer({ root = ROOT, routes = routesFromSitemap(root), privateReview = false } = {}) {
  const env = loadEnv('production', root, 'VITE_');
  if (!privateReview) {
    assert.notEqual(env.VITE_PRIVATE_REVIEW, '1', 'Production environment enables private review');
    assert.notEqual(env.VITE_REVIEW_FILE, '1', 'Production environment enables the file/hash preview');
  }
  const definitions = new Map(routes.map(route => [route.startsWith('/BlogArticle/') ? '/BlogArticle/:slug' : route, pageFor(route, root)]));
  const pages = [...new Set(definitions.values())];
  const directory = await mkdtemp(path.join(tmpdir(), 'pts-ssr-'));
  try {
    const result = await build({
      absWorkingDir: root, bundle: true, platform: 'node', format: 'cjs', write: false, sourcemap: 'inline',
      logLevel: 'silent', alias: { '@': path.join(root, 'src') }, loader: { '.css': 'empty' },
      define: {
        'import.meta.env': JSON.stringify({ ...env, MODE: 'production', BASE_URL: '/', PROD: true, DEV: false, SSR: true, VITE_PRIVATE_REVIEW: privateReview ? '1' : '0', VITE_REVIEW_FILE: '0' }),
        'process.env.NODE_ENV': '"production"',
      },
      stdin: {
        resolveDir: root, sourcefile: 'prerender-ssr-entry.jsx', loader: 'jsx',
        contents: `
          import React from 'react';
          import { renderToString } from 'react-dom/server';
          import { HelmetProvider } from 'react-helmet-async';
          import { StaticRouter } from 'react-router-dom/server';
          import { Routes, Route } from 'react-router-dom';
          import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
          import { AnimatePresence } from 'framer-motion';
          import Layout from './src/Layout.jsx';
          import CookieBanner from './src/components/CookieBanner.jsx';
          ${pages.map(page => `import ${page} from './src/pages/${page}.jsx';`).join('\n')}
          export function renderRoute(route) {
            const context = {};
            const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
            const html = renderToString(
              <HelmetProvider context={context}><QueryClientProvider client={client}>
                <StaticRouter location={route}><AnimatePresence initial={false}><Layout key={route}><Routes>
                  ${[...definitions].map(([route, page]) => `<Route path={${JSON.stringify(route)}} element={<${page} />} />`).join('\n')}
                </Routes></Layout></AnimatePresence>${privateReview ? '' : '<CookieBanner />'}</StaticRouter>
              </QueryClientProvider></HelmetProvider>
            );
            client.clear();
            const head = Object.fromEntries(['title', 'meta', 'link', 'script', 'style', 'noscript'].map(key => [key, context.helmet[key].toString()]));
            return { html, head, htmlAttributes: context.helmet.htmlAttributes.toString() };
          }
        `,
      },
    });
    const filename = path.join(directory, 'renderer.cjs');
    await writeFile(filename, result.outputFiles[0].text);
    const require = createRequire(import.meta.url);
    const { renderRoute } = require(filename);
    return { renderRoute, close: async () => { delete require.cache[filename]; await rm(directory, { recursive: true, force: true }); } };
  } catch (error) {
    await rm(directory, { recursive: true, force: true });
    throw error;
  }
}

export function composeDocument(shell, rendered) {
  assert.equal([...shell.matchAll(/<div\b[^>]*\bid=["']root["'][^>]*>\s*<\/div>/gi)].length, 1, 'Expected one empty React root; run vite build before writing snapshots');
  let html = stripComments(shell);
  const dynamicMetas = tags(rendered.head.meta, 'meta');
  html = html.replace(/<meta\b[^>]*>/gi, markup => {
    const current = tags(markup, 'meta')[0];
    return dynamicMetas.some(next => next.name && next.name === current.name || next.property && next.property === current.property) ? '' : markup;
  });
  const head = Object.values(rendered.head).join('\n');
  html = html.replace(/<\/head>/i, () => `${head}\n</head>`);
  html = html.replace(/<div\b[^>]*\bid=["']root["'][^>]*>\s*<\/div>/i, () => `<div id="root">${rendered.html}</div>`);
  if (rendered.htmlAttributes) html = html.replace(/<html\b[^>]*>/i, () => `<html ${rendered.htmlAttributes}>`);
  return html;
}

export function semanticSummary(html) {
  const clean = stripComments(html);
  const title = [...clean.matchAll(/<title\b[^>]*>([\s\S]*?)<\/title>/gi)].map(match => plainText(match[1]));
  const h1 = [...clean.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)].map(match => plainText(match[1]));
  const canonical = tags(clean, 'link').filter(tag => tag.rel === 'canonical').map(tag => tag.href);
  const anchors = tags(clean, 'a').map(tag => tag.href).filter(Boolean);
  return { title, h1, canonical, anchors, textWords: plainText(clean).split(' ').length };
}

export function assertDocument(html, route, { privateReview = false } = {}) {
  const summary = semanticSummary(html);
  const label = `${privateReview ? 'private' : 'production'} ${route}`;
  assert.equal(summary.title.length, 1, `${label}: exactly one title`);
  assert.ok(summary.title[0].length > 5, `${label}: nonempty title`);
  if (route === '/') assert.equal(summary.title[0], HOME_TITLE, `${label}: preserve the agreed home title`);
  assert.equal(summary.h1.length, 1, `${label}: exactly one H1`);
  assert.ok(summary.h1[0].length > 3, `${label}: readable H1`);
  assert.equal(summary.canonical.length, 1, `${label}: exactly one canonical`);
  assert.equal(new URL(summary.canonical[0]).href, new URL(route, SITE).href, `${label}: self canonical`);
  const robots = tags(html, 'meta').filter(tag => ['robots', 'googlebot', 'bingbot'].includes(tag.name?.toLowerCase()));
  assert.ok(robots.some(tag => tag.name.toLowerCase() === 'robots'), `${label}: robots directive`);
  for (const tag of robots) {
    const values = (tag.content || '').toLowerCase().split(/[\s,]+/);
    if (privateReview) {
      assert.ok(values.includes('noindex') && values.includes('nofollow'), `${label}: private robots protection`);
      assert.ok(!values.includes('index') && !values.includes('follow'), `${label}: contradictory robots`);
    } else assert.ok(!values.some(value => ['noindex', 'nofollow', 'none'].includes(value)), `${label}: inherited private robots`);
  }
  if (!privateReview) assert.doesNotMatch(plainText(html), /Revisión privada|Maqueta privada|Envío desactivado en la revisión/, `${label}: private UI escaped into production`);
  for (const match of stripComments(html).matchAll(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)) JSON.parse(match[1]);
  for (const script of tags(html, 'script')) assert.doesNotMatch(script.src || '', /googletagmanager|google-analytics|googlesyndication|js\.hs-scripts/i, `${label}: tracking loaded before consent`);
  return summary;
}

function sourceStamp(root) {
  const files = [];
  function walk(directory) {
    for (const name of readdirSync(directory).sort()) {
      const file = path.join(directory, name);
      if (statSync(file).isDirectory()) walk(file);
      else files.push(file);
    }
  }
  walk(path.join(root, 'src'));
  files.push(...['index.html', 'public/sitemap.xml', 'vite.config.js', 'package.json'].map(file => path.join(root, file)));
  const hash = createHash('sha256');
  for (const file of files.sort()) hash.update(path.relative(root, file)).update(readFileSync(file));
  return hash.digest('hex');
}

export async function prerenderSSR({ root = ROOT, write = false } = {}) {
  const stamp = sourceStamp(root);
  const routes = routesFromSitemap(root);
  const shellPath = path.join(root, write ? 'dist/index.html' : 'index.html');
  assert.ok(existsSync(shellPath), 'A fresh vite build is required before --write');
  const shell = readFileSync(shellPath, 'utf8');
  const renderer = await createRouteRenderer({ root, routes });
  const documents = [], failures = [], changes = [];
  try {
    for (const route of routes) {
      try {
        const html = composeDocument(shell, renderer.renderRoute(route));
        const current = assertDocument(html, route);
        assert.doesNotMatch(html, /style="[^"]*\bopacity:\s*0(?:;|")/, `${route}: initial animation hides prerendered content`);
        assert.equal([...html.matchAll(/\bid="contenido"/g)].length, 1, `${route}: one accessible skip-link destination`);
        assert.ok(tags(html, 'a').some(tag => tag.href === '#contenido'), `${route}: missing skip link`);
        const file = routeToFilename(route);
        const oldPath = path.join(root, 'public/__prerendered__', file);
        const before = existsSync(oldPath) ? semanticSummary(readFileSync(oldPath, 'utf8')) : null;
        if (!before || JSON.stringify([before.title, before.h1, before.canonical]) !== JSON.stringify([current.title, current.h1, current.canonical])) {
          changes.push({ route, before: before && { title: before.title, h1: before.h1, canonical: before.canonical }, after: { title: current.title, h1: current.h1, canonical: current.canonical } });
        }
        documents.push({ route, file, html });
      } catch (error) { failures.push({ route, error: error.message }); }
    }
  } finally { await renderer.close(); }
  assert.equal(sourceStamp(root), stamp, 'Sources changed during rendering; discard the run and regenerate after edits finish');
  if (failures.length) throw new Error(`SSR contract failed (${failures.length}/${routes.length}); no snapshots or fingerprint written:\n${JSON.stringify(failures, null, 2)}`);
  const home = documents.find(document => document.route === '/');
  assert.ok(semanticSummary(home.html).anchors.includes('/videoporteros'), 'Home must link to videoporteros in its initial HTML');
  if (write) {
    const stage = await mkdtemp(path.join(tmpdir(), 'pts-ssr-snapshots-'));
    try {
      for (const document of documents) await writeFile(path.join(stage, document.file), document.html);
      assert.equal(sourceStamp(root), stamp, 'Sources changed before writing snapshots');
      await mkdir(path.join(root, 'public/__prerendered__'), { recursive: true });
      for (const document of documents) await copyFile(path.join(stage, document.file), path.join(root, 'public/__prerendered__', document.file));
      await writeFile(path.join(root, 'scripts/prerender-manifest.json'), JSON.stringify(documents.map(({ route, file }) => ({ route, file, ok: true })), null, 2) + '\n');
      assert.equal(sourceStamp(root), stamp, 'Sources changed before fingerprint; rebuild remains blocked');
      execFileSync(process.execPath, [path.join(root, 'scripts/prerender-fingerprint.mjs'), '--write'], { cwd: root, stdio: 'inherit' });
    } finally { await rm(stage, { recursive: true, force: true }); }
  }
  return { mode: write ? 'written' : 'validation-only', routes: documents.length, metadataChanges: changes };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    assert.ok(process.argv.slice(2).every(arg => ['--check', '--write'].includes(arg)), 'Use --check (default) or --write');
    console.log(JSON.stringify(await prerenderSSR({ write: process.argv.includes('--write') }), null, 2));
  } catch (error) { console.error(error.message); process.exitCode = 1; }
}
