import test, { before, after } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, mkdir, writeFile, readFile, rm, symlink, access } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import vm from 'node:vm';
import { build } from 'esbuild';
import { assertPrivateIndex, packagePrivateReview } from '../scripts/package-private-review.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const require = createRequire(import.meta.url);
const renderers = {};
const componentChecks = {};
const effectCode = {};
let compiledDirectory;

before(async () => {
  compiledDirectory = await mkdtemp(path.join(tmpdir(), 'pts-private-components-'));
  for (const [mode, enabled] of [['normal', '0'], ['private', '1']]) {
    const shared = {
      absWorkingDir: root,
      bundle: true,
      platform: 'node',
      format: 'cjs',
      write: false,
      logLevel: 'silent',
      alias: { '@': path.join(root, 'src') },
      loader: { '.css': 'empty' },
      define: { 'import.meta.env': JSON.stringify({ VITE_PRIVATE_REVIEW: enabled }), 'process.env.NODE_ENV': '"production"' },
    };
    const rendered = await build({
      ...shared,
      stdin: {
        resolveDir: root,
        sourcefile: 'private-seo-render-check.jsx',
        loader: 'jsx',
        contents: `
          import React from 'react';
          import { renderToString } from 'react-dom/server';
          import { HelmetProvider } from 'react-helmet-async';
          import AdvancedSEO from './src/components/seo/AdvancedSEO.jsx';
          import PageSEO from './src/components/seo/PageSEO.jsx';
          import LocalitySEO from './src/components/seo/LocalitySEO.jsx';
          import CityLandingSEO from './src/components/seo/CityLandingSEO.jsx';
          import ServiceShowroom from './src/private2027/ServiceShowroom.jsx';
          import { MemoryRouter } from 'react-router-dom';
          import { LeadDrawerProvider } from './src/context/LeadDrawerContext.jsx';
          export { AFTERCARE_FAQS } from './src/private2027/Aftercare.jsx';
          export { handlePrivateQuoteLink } from './src/private2027/PrivateLayout.jsx';
          const components = { AdvancedSEO, PageSEO, LocalitySEO, CityLandingSEO };
          export function renderSEO(name, props) {
            const context = {};
            const Component = components[name];
            renderToString(<HelmetProvider context={context}><Component {...props} /></HelmetProvider>);
            return Object.fromEntries(['title', 'meta', 'link', 'script'].map(key => [key, context.helmet[key].toString()]));
          }
          export function renderAlarmShowroom() {
            const context = {};
            const html = renderToString(<HelmetProvider context={context}><MemoryRouter initialEntries={['/alarmas-barcelona']}><LeadDrawerProvider><ServiceShowroom type="alarms" /></LeadDrawerProvider></MemoryRouter></HelmetProvider>);
            return { html, script: context.helmet.script.toString() };
          }
        `,
      },
    });
    const target = path.join(compiledDirectory, `${mode}.cjs`);
    await writeFile(target, rendered.outputFiles[0].text);
    renderers[mode] = require(target).renderSEO;
    componentChecks[mode] = require(target);
    const effects = await build({
      ...shared,
      entryPoints: ['src/components/seo/SEOHead.jsx'],
      plugins: [{
        name: 'capture-effect-without-browser',
        setup(builder) {
          builder.onResolve({ filter: /^react$/ }, () => ({ path: 'effect', namespace: 'test-effect' }));
          builder.onLoad({ filter: /.*/, namespace: 'test-effect' }, () => ({ contents: 'export const useEffect = callback => callback();', loader: 'js' }));
        },
      }],
    });
    effectCode[mode] = effects.outputFiles[0].text;
  }
});

after(async () => {
  if (compiledDirectory) await rm(compiledDirectory, { recursive: true, force: true });
});

test('private SEO rendering changes only robots, retaining public title, canonical and schema', () => {
  const cases = [
    ['AdvancedSEO', { title: 'Título de referencia', description: 'Descripción de referencia', canonicalUrl: 'https://alarmasenbarcelona.com/videoporteros' }],
    ['PageSEO', { title: 'Título de referencia', description: 'Descripción de referencia', canonicalUrl: 'https://alarmasenbarcelona.com/videoporteros' }],
    ['LocalitySEO', { city: 'Sabadell', canonicalUrl: 'https://alarmasenbarcelona.com/alarmas-sabadell' }],
    ['CityLandingSEO', { path: '/alarmas-barcelona' }],
  ];
  for (const [name, props] of cases) {
    const normal = renderers.normal(name, props);
    const privateResult = renderers.private(name, props);
    assert.match(privateResult.meta, /name="robots" content="noindex, nofollow, noarchive"/, name);
    const stripRobots = (meta) => meta.replace(/<meta\b[^>]*name="robots"[^>]*\/>/g, '');
    assert.equal(stripRobots(privateResult.meta), stripRobots(normal.meta), `${name}: other metadata`);
    for (const field of ['title', 'link', 'script']) assert.equal(privateResult[field], normal[field], `${name}: ${field}`);
    if (name === 'CityLandingSEO') assert.doesNotMatch(normal.meta, /name="robots"/);
    else assert.match(normal.meta, /content="index, follow,/);
  }
  const explicitNoindex = renderers.normal('PageSEO', { title: 'Privada ya existente', noindex: true });
  assert.match(explicitNoindex.meta, /name="robots" content="noindex, nofollow"/);
});

test('alarm showroom FAQ schema matches all five visible answers and normal landing defaults remain intact', () => {
  const { html, script } = componentChecks.private.renderAlarmShowroom();
  const graphFrom = (markup) => JSON.parse(markup.match(/<script\b[^>]*>([\s\S]*?)<\/script>/)[1])['@graph'];
  const faq = graphFrom(script).find((node) => node['@type'] === 'FAQPage').mainEntity;
  const visible = [...html.matchAll(/<details><summary>([\s\S]*?)<\/summary><p>([\s\S]*?)<\/p><\/details>/g)]
    .map((match) => ({ q: match[1].replace(/<svg[\s\S]*?<\/svg>/g, '').trim(), a: match[2] }));
  assert.equal(visible.length, 5);
  assert.deepEqual(visible, componentChecks.private.AFTERCARE_FAQS);
  assert.deepEqual(faq.map((question) => ({ q: question.name, a: question.acceptedAnswer.text })), visible);
  const normal = graphFrom(renderers.normal('CityLandingSEO', { path: '/alarmas-barcelona' }).script).find((node) => node['@type'] === 'FAQPage').mainEntity;
  assert.equal(normal.length, 7);
  assert.equal(normal[0].name, '¿Cuánto tiempo tarda la instalación de una alarma Ajax?');
});

test('private quote fallback preserves the page handler service and opens generic links without navigation', () => {
  const { handlePrivateQuoteLink } = componentChecks.private;
  const calls = [];
  const openDrawer = (service) => calls.push(service);
  const event = (href, prevented = false) => ({
    defaultPrevented: prevented,
    target: { closest() { return { getAttribute() { return href; } }; } },
    preventDefault() { this.defaultPrevented = true; },
  });
  // Promociones/BlogArticle already called openDrawer with the exact service.
  for (const service of ['Alarma', 'Cámaras de seguridad', 'Alarma Hogar']) {
    calls.length = 0;
    const click = event('/#contacto');
    click.preventDefault();
    openDrawer(service);
    assert.equal(handlePrivateQuoteLink(click, '/BlogArticle/guia', openDrawer, 'Anterior'), false);
    assert.deepEqual(calls, [service]);
  }
  calls.length = 0;
  const generic = event('#contacto');
  assert.equal(handlePrivateQuoteLink(generic, '/camaras-barcelona', openDrawer, 'Alarma'), true);
  assert.equal(generic.defaultPrevented, true);
  assert.deepEqual(calls, ['Cámaras de seguridad']);
  calls.length = 0;
  assert.equal(handlePrivateQuoteLink(event('/#contacto'), '/Promociones', openDrawer, 'Alarma Hogar'), true);
  assert.deepEqual(calls, ['Alarma Hogar']);
  assert.equal(handlePrivateQuoteLink(event('#alarmas'), '/', openDrawer), false);
});

function runHead(mode, noindex) {
  const robots = { name: 'robots', content: 'index, follow' };
  const nodes = [robots];
  const document = {
    title: '',
    head: { appendChild: (node) => nodes.push(node) },
    createElement: () => ({}),
    querySelector(selector) {
      const name = selector.match(/meta\[(?:name|property)="([^"]+)"\]/)?.[1];
      return name ? nodes.find((node) => node.name === name) ?? null : null;
    },
  };
  const context = { module: { exports: {} }, document };
  vm.runInNewContext(effectCode[mode], context);
  context.module.exports.default({ title: 'Título intacto', description: 'Descripción intacta', noindex });
  return { document, nodes, robots };
}

test('SEOHead effect keeps normal behavior and overrides robots only in private mode', () => {
  assert.equal(runHead('normal', false).robots.content, 'index, follow');
  assert.equal(runHead('normal', true).robots.content, 'noindex, nofollow');
  for (const noindex of [true, false]) {
    const result = runHead('private', noindex);
    assert.equal(result.robots.content, 'noindex, nofollow, noarchive');
    assert.equal(result.document.title, 'Título intacto');
    assert.equal(result.nodes.find((node) => node.name === 'description').content, 'Descripción intacta');
  }
});

async function fixture(t, robots = 'noindex, nofollow, noarchive') {
  const project = await mkdtemp(path.join(tmpdir(), 'pts-private-package-'));
  t.after(() => rm(project, { recursive: true, force: true }));
  const output = path.join(project, 'dist-review');
  await mkdir(path.join(output, '__prerendered__'), { recursive: true });
  await mkdir(path.join(project, 'public'), { recursive: true });
  await mkdir(path.join(project, 'dist'), { recursive: true });
  const sourceRobots = 'User-agent: *\nAllow: /\nSitemap: https://alarmasenbarcelona.com/sitemap.xml\n';
  await writeFile(path.join(project, 'public/robots.txt'), sourceRobots);
  await writeFile(path.join(project, 'dist/index.html'), 'production sentinel');
  await writeFile(path.join(output, 'index.html'), `<!doctype html><html><head><title>Se conserva</title><link rel="canonical" href="https://alarmasenbarcelona.com/"><link rel="sitemap" href="/sitemap.xml"><meta name="robots" content="${robots}"></head><body><main>Review</main></body></html>`);
  await writeFile(path.join(output, '404.html'), '<html><head><meta name="robots" content="noindex, nofollow"></head><body>404</body></html>');
  await writeFile(path.join(output, '__prerendered__/Home.html'), '<html><head><meta name="robots" content="index, follow"></head><body>Public</body></html>');
  await writeFile(path.join(output, 'sitemap.xml'), '<urlset/>');
  await writeFile(path.join(output, 'robots.txt'), sourceRobots);
  return { project, output, sourceRobots };
}

test('packager removes public indexable artifacts only from dist-review and checks every remaining HTML', async (t) => {
  const { project, output, sourceRobots } = await fixture(t);
  const result = await packagePrivateReview(project);
  assert.equal(result.htmlFilesChecked, 2);
  await assert.rejects(access(path.join(output, '__prerendered__')));
  await assert.rejects(access(path.join(output, 'sitemap.xml')));
  assert.equal(await readFile(path.join(output, 'robots.txt'), 'utf8'), 'User-agent: *\nDisallow: /\n');
  const index = await readFile(path.join(output, 'index.html'), 'utf8');
  assertPrivateIndex(index);
  assert.match(index, /<title>Se conserva<\/title>/);
  assert.match(index, /rel="canonical" href="https:\/\/alarmasenbarcelona.com\/"/);
  assert.doesNotMatch(index, /rel="sitemap"/);
  assertPrivateIndex(await readFile(path.join(output, '404.html'), 'utf8'));
  assert.match(await readFile(path.join(output, 'LEEME-REVISION-PRIVADA.md'), 'utf8'), /no son autenticación/);
  assert.equal(await readFile(path.join(project, 'dist/index.html'), 'utf8'), 'production sentinel');
  assert.equal(await readFile(path.join(project, 'public/robots.txt'), 'utf8'), sourceRobots);
});

test('packager rejects a normal build before any removals or writes', async (t) => {
  const { project, output, sourceRobots } = await fixture(t, 'index, follow');
  await assert.rejects(packagePrivateReview(project), /robots no es privado/);
  await access(path.join(output, '__prerendered__/Home.html'));
  await access(path.join(output, 'sitemap.xml'));
  assert.equal(await readFile(path.join(output, 'robots.txt'), 'utf8'), sourceRobots);
});

test('packager rejects a symbolic link before it can touch data outside dist-review', async (t) => {
  const { project, output, sourceRobots } = await fixture(t);
  await symlink(path.join(project, 'public'), path.join(output, 'outside'));
  await assert.rejects(packagePrivateReview(project), /Enlace simbólico no permitido/);
  assert.equal(await readFile(path.join(project, 'public/robots.txt'), 'utf8'), sourceRobots);
  await access(path.join(output, 'sitemap.xml'));
});

test('private index check rejects missing, contradictory or incomplete directives', () => {
  for (const robots of ['noindex, nofollow', 'noindex, nofollow, noarchive, index', 'index, follow']) {
    assert.throws(() => assertPrivateIndex(`<html><head><meta name="robots" content="${robots}"></head></html>`));
  }
  assert.throws(() => assertPrivateIndex('<html><head><!-- <meta name="robots" content="noindex, nofollow, noarchive"> --></head></html>'));
  assert.doesNotThrow(() => assertPrivateIndex('<html><head><meta NAME=robots content="noindex, nofollow, noarchive"></head></html>'));
});
