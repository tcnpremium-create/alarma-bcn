// Release gates exercise rendered pages and the files actually served to crawlers.
// Run PTS_VERIFY_DIST=1 after npm run prerender:ssr to require the final build.
import test, { before, after } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { mkdtemp, rm } from 'node:fs/promises';
import { spawnSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { loadConfigFromFile } from 'vite';
import {
  ROOT, SITE, HOME_TITLE, routesFromSitemap, routeToFilename,
  createRouteRenderer, composeDocument, assertDocument, semanticSummary, tags,
} from '../scripts/prerender-ssr.mjs';

const read = file => readFileSync(path.join(ROOT, file), 'utf8');
const criticalRoutes = ['/', '/camaras-barcelona', '/alarmas-barcelona', '/videoporteros'];
const localAlarmRoutes = ['/alarmas-sabadell', '/alarmas-girona', '/alarmas-lleida', '/alarmas-tarragona'];
const renderers = {};
const shell = read('index.html');
const requireDist = process.env.PTS_VERIFY_DIST === '1';

before(async () => {
  for (const [mode, privateReview] of [['production', false], ['private', true]]) {
    renderers[mode] = await createRouteRenderer({ routes: [...criticalRoutes, ...localAlarmRoutes], privateReview });
  }
});

after(async () => {
  for (const renderer of Object.values(renderers)) await renderer.close();
});

test('real SSR keeps the agreed home title and gives every critical route its own H1/canonical', () => {
  for (const route of criticalRoutes) {
    const production = composeDocument(shell, renderers.production.renderRoute(route));
    const privateHtml = composeDocument(shell, renderers.private.renderRoute(route));
    const publicSummary = assertDocument(production, route);
    const privateSummary = assertDocument(privateHtml, route, { privateReview: true });
    assert.deepEqual(privateSummary.title, publicSummary.title, `${route}: title changes in review`);
    assert.deepEqual(privateSummary.canonical, publicSummary.canonical, `${route}: canonical changes in review`);
    assert.deepEqual(privateSummary.h1, publicSummary.h1, `${route}: different landing in review`);
    assert.doesNotMatch(production, /style="[^"]*\bopacity:\s*0(?:;|")/, `${route}: hidden first render`);
    assert.equal([...production.matchAll(/\bid="contenido"/g)].length, 1, `${route}: duplicate or missing skip target`);
    assert.ok(tags(production, 'a').some(tag => tag.href === '#contenido'), `${route}: missing skip link`);
  }
  const home = semanticSummary(composeDocument(shell, renderers.production.renderRoute('/')));
  assert.equal(home.title[0], HOME_TITLE);
  assert.match(home.h1[0], /Cámaras y alarmas/i, 'The launch homepage must render the approved showroom');
});

test('home discovers cameras, Ajax and video intercoms through real anchors before client JS', () => {
  for (const mode of ['production', 'private']) {
    const html = composeDocument(shell, renderers[mode].renderRoute('/'));
    const anchors = tags(html, 'a');
    for (const route of criticalRoutes.slice(1)) {
      assert.ok(anchors.some(anchor => anchor.href === route), `${mode}: missing crawlable link to ${route}`);
    }
    assert.match(html, /<a\b[^>]*href="\/videoporteros"[^>]*>[\s\S]*?Videoporteros[\s\S]*?<\/a>/i);
  }
});

test('local alarm pages distinguish Ajax device variants in HTML and prerendered snapshots', () => {
  for (const route of localAlarmRoutes) {
    const html = composeDocument(shell, renderers.production.renderRoute(route));
    const snapshot = read(`public/__prerendered__/${routeToFilename(route)}`);
    for (const content of [html, snapshot]) {
      assert.match(content, /Hub 2 conecta por Ethernet y dos tarjetas SIM/);
      assert.match(content, /Hub 2 Plus añade WiFi/);
      assert.match(content, /Detector de movimiento PIR para interiores/);
      assert.match(content, /DoorProtect Plus añade detección de golpes e inclinación/);
      assert.doesNotMatch(content, /Triple comunicación: WiFi|Antimasking integrado|tecnología PIR dual y antienmascaramiento|cierre y vibración simultáneamente/i);
      assertDocument(content, route);
    }
  }
});

test('without local env files, private mode protects HTML, server and client while production stays public', async () => {
  const emptyDirectory = await mkdtemp(path.join(tmpdir(), 'pts-clean-env-'));
  const originalDirectory = process.cwd();
  const configurations = {};
  try {
    // The local .env.private is intentionally ignored by Git. Model CI's clean
    // checkout instead of letting that local file hide a missing mode boundary.
    process.chdir(emptyDirectory);
    for (const mode of ['production', 'private']) {
      configurations[mode] = await loadConfigFromFile({ command: 'build', mode }, path.join(ROOT, 'vite.config.js'), ROOT, 'silent');
    }
  } finally {
    process.chdir(originalDirectory);
    await rm(emptyDirectory, { recursive: true, force: true });
  }
  for (const mode of ['production', 'private']) {
    const result = configurations[mode];
    assert.equal(result.config.define['import.meta.env.VITE_PRIVATE_REVIEW'], JSON.stringify(mode === 'private' ? '1' : '0'), `${mode}: client private flag differs from the HTML boundary`);
    const plugin = result.config.plugins.flat().find(plugin => plugin.name === 'private-review-boundary');
    assert.ok(plugin, 'Review boundary plugin is required');
    const html = plugin.transformIndexHtml(shell);
    const robots = tags(html, 'meta').find(tag => tag.name === 'robots').content;
    const middlewares = [];
    plugin.configureServer({ middlewares: { use: middleware => middlewares.push(middleware) } });
    const headers = {};
    for (const middleware of middlewares) middleware({ url: '/videoporteros' }, { setHeader: (name, value) => { headers[name] = value; } }, () => {});
    if (mode === 'private') {
      assert.match(robots, /noindex/);
      assert.match(headers['X-Robots-Tag'], /noindex/);
      assert.equal(headers['Cache-Control'], 'no-store');
      assert.ok(!tags(html, 'link').some(tag => tag.rel === 'sitemap'));
    } else {
      assert.doesNotMatch(robots, /noindex|nofollow/);
      assert.equal(headers['X-Robots-Tag'], undefined);
      assert.ok(tags(html, 'link').some(tag => tag.rel === 'sitemap'));
    }
  }
});

test('every public sitemap route resolves to its own valid snapshot, never the home SPA fallback', () => {
  const manifest = JSON.parse(read('scripts/prerender-manifest.json'));
  const vercel = JSON.parse(read('vercel.json'));
  const routes = routesFromSitemap();
  assert.equal(new Set(manifest.map(item => item.route)).size, manifest.length, 'Duplicate manifest routes');
  assert.doesNotMatch(read('public/robots.txt'), /^\s*Disallow:\s*\/\s*(?:#.*)?$/mi, 'Production robots blocks the whole site');
  assert.match(read('public/robots.txt'), /Sitemap:\s*https:\/\/alarmasenbarcelona\.com\/sitemap\.xml/i);
  assert.equal(vercel.trailingSlash, false);
  assert.ok(!vercel.rewrites.some(rule => ['/(.*)', '/:path*'].includes(rule.source) && rule.destination === '/index.html'), 'Catch-all would serve home for nonexistent pages');
  for (const route of routes) {
    const entry = manifest.find(item => item.route === route);
    assert.ok(entry?.ok, `${route}: missing successful prerender manifest entry`);
    assert.equal(entry.file, routeToFilename(route));
    assertDocument(read(`public/__prerendered__/${entry.file}`), route);
    if (route !== '/') {
      const rule = vercel.rewrites.find(rule => rule.source === route);
      assert.equal(rule?.destination, `/__prerendered__/${entry.file}`, `${route}: missing static rewrite`);
    }
  }
  const home = semanticSummary(read('public/__prerendered__/home.html'));
  assert.ok(home.anchors.includes('/videoporteros'), 'Prerendered home must discover videoporteros');
  for (const rule of vercel.headers || []) {
    if (!['/(.*)', '/:path*', ...criticalRoutes].includes(rule.source)) continue;
    for (const header of rule.headers) {
      if (header.key.toLowerCase() === 'x-robots-tag') assert.doesNotMatch(header.value, /noindex|nofollow/i, 'Public Vercel header blocks indexing');
    }
  }
});

test('the contract rejects private, duplicate, empty and wrong-route HTML', () => {
  const good = composeDocument(shell, renderers.production.renderRoute('/videoporteros'));
  assert.throws(() => assertDocument(good.replace(/content="index, follow[^"\n]*"/, 'content="noindex, nofollow"'), '/videoporteros'), /private robots/);
  assert.throws(() => assertDocument(good.replace('</head>', '<title>Duplicate title</title></head>'), '/videoporteros'), /one title/);
  assert.throws(() => assertDocument(good.replace(/<h1\b[^>]*>[\s\S]*?<\/h1>/i, ''), '/videoporteros'), /one H1/);
  assert.throws(() => assertDocument(good.replace(/href="https:\/\/alarmasenbarcelona\.com\/videoporteros"/, `href="${SITE}/"`), '/videoporteros'), /self canonical/);
});

test('release artifact has fresh snapshots, public metadata, videoporteros discovery and available JS/CSS', { skip: requireDist ? false : 'Set PTS_VERIFY_DIST=1 after building the release candidate' }, () => {
  assert.ok(existsSync(path.join(ROOT, 'dist/index.html')), 'Run npm run prerender:ssr first');
  const fingerprint = spawnSync(process.execPath, ['scripts/prerender-fingerprint.mjs', '--check'], { cwd: ROOT, encoding: 'utf8' });
  assert.equal(fingerprint.status, 0, `Stale prerender blocks release:\n${fingerprint.stderr}`);
  for (const route of criticalRoutes) {
    const html = read(route === '/' ? 'dist/index.html' : `dist/__prerendered__/${routeToFilename(route)}`);
    const summary = assertDocument(html, route);
    if (route === '/') {
      assert.ok(summary.anchors.includes('/videoporteros'));
      assert.match(summary.h1[0], /Cámaras y alarmas/i, 'dist still contains the old home');
      const hero = tags(html, 'img').find(tag => tag.loading === 'eager');
      assert.ok(hero, 'Hero image must load eagerly');
      assert.ok(tags(html, 'link').some(tag => tag.rel === 'preload' && tag.as === 'image' && tag.href === hero.src), 'The home injection lost its hero image preload');
    }
    const assets = [...tags(html, 'script').map(tag => tag.src), ...tags(html, 'link').filter(tag => ['stylesheet', 'modulepreload'].includes(tag.rel)).map(tag => tag.href)].filter(Boolean);
    assert.ok(assets.some(asset => asset.startsWith('/assets/') && asset.endsWith('.js')), `${route}: missing client bundle`);
    assert.ok(assets.some(asset => asset.startsWith('/assets/') && asset.endsWith('.css')), `${route}: missing styles`);
    for (const asset of assets.filter(asset => asset.startsWith('/assets/'))) assert.ok(existsSync(path.join(ROOT, 'dist', asset)), `${route}: unavailable build asset ${asset}`);
  }
});
