import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import path from 'node:path';
import { tmpdir } from 'node:os';
import vm from 'node:vm';
import { exportPrivateHtml, hashTarget, installFileRuntime } from '../scripts/export-private-html.mjs';

test('file navigation preserves the current HashRouter route for section anchors', () => {
  assert.equal(hashTarget('#camaras', '#/'), '#/#camaras');
  assert.equal(hashTarget('#contenido', '#/videoporteros'), '#/videoporteros#contenido');
  assert.equal(hashTarget('#alarmas', '#/?view=mobile#camaras'), '#/?view=mobile#alarmas');
  assert.equal(hashTarget('/alarmas-barcelona#kits', '#/'), '#/alarmas-barcelona#kits');
  assert.equal(hashTarget('https://alarmasenbarcelona.com/videoporteros', '#/'), '#/videoporteros');
  assert.equal(hashTarget('#/camaras-barcelona', '#/'), null, 'React Router links keep their own handler');
  assert.equal(hashTarget('https://ajax.systems/', '#/'), null);
});

test('file runtime resolves dynamically constructed image paths and blocks outgoing requests', async () => {
  class Element {
    constructor() { this.attributes = {}; this.dataset = {}; }
    setAttribute(name, value) { this.attributes[name] = value; }
    getAttribute(name) { return this.attributes[name] ?? null; }
    closest() { return this; }
    querySelectorAll() { return []; }
  }
  class Image extends Element {}
  class Source extends Element {}
  class Video extends Element {}
  class Style { setProperty(name, value) { this[name] = value; } }
  const listeners = new Map();
  let observedScroll = '';
  const location = { hash: '#/videoporteros', pathname: '/review.html', search: '' };
  const document = {
    documentElement: new Element(),
    addEventListener(name, callback) { listeners.set(name, callback); },
    getElementById(id) { return { scrollIntoView() { observedScroll = id; } }; },
  };
  const window = { fetch() { throw new Error('Original fetch must not run'); }, open() { return 'external'; }, dispatchEvent() {} };
  const context = {
    Element, HTMLImageElement: Image, HTMLSourceElement: Source, HTMLVideoElement: Video,
    CSSStyleDeclaration: Style, MutationObserver: class { observe() {} },
    window, document, navigator: { sendBeacon() { throw new Error('Original beacon must not run'); } },
    location, history: {}, URL, Promise, Error,
    CustomEvent: class { constructor(type) { this.type = type; } },
    setTimeout(callback) { callback(); },
  };
  const image = 'data:image/webp;base64,UkVWSUVX';
  const assets = { '/images/logo-premium-blanco.webp': image };
  vm.runInNewContext(`(${installFileRuntime.toString()})(${JSON.stringify(assets)}, ${hashTarget.toString()});`, context);
  const logo = new Image();
  logo.setAttribute('src', `/images/logo-premium-${'blanco'}.webp`);
  assert.equal(logo.getAttribute('src'), image);
  const styled = new Element();
  styled.setAttribute('style', "background-image: url('/images/logo-premium-blanco.webp')");
  assert.ok(styled.getAttribute('style').includes(image));
  await assert.rejects(window.fetch('/api/lead'), /conexiones desactivadas/);
  assert.equal(context.navigator.sendBeacon('https://example.com/analytics'), false);
  assert.equal(window.open('https://wa.me/34638109947'), null);
  const anchor = new Element();
  anchor.setAttribute('href', '#contenido');
  let prevented = false;
  listeners.get('click')({ target: anchor, button: 0, preventDefault() { prevented = true; } });
  assert.equal(prevented, true);
  assert.equal(location.hash, '#/videoporteros#contenido');
  assert.equal(observedScroll, 'contenido');
  for (const route of ['#/Promociones', '#/BlogArticle/elegir-alarma-hogar-barcelona']) {
    for (const href of ['/#contacto', '#contacto']) {
      location.hash = route;
      const quoteLink = new Element();
      quoteLink.setAttribute('href', href);
      const click = { target: quoteLink, button: 0, defaultPrevented: false, preventDefault() { this.defaultPrevented = true; } };
      listeners.get('click')(click);
      assert.equal(location.hash, route, 'Export capture must never navigate before the page quote handler');
      assert.equal(click.defaultPrevented, false, 'React quote handler or PrivateLayout fallback retains ownership');
    }
  }
});

test('complete export contains valid inline code, compiled CSS, local images and private CSP', async (t) => {
  const directory = await mkdtemp(path.join(tmpdir(), 'pts-private-html-'));
  t.after(() => rm(directory, { recursive: true, force: true }));
  const output = path.join(directory, 'review.html');
  const receipt = await exportPrivateHtml(output);
  const html = await readFile(output, 'utf8');
  assert.equal(receipt.output, output);
  assert.ok(receipt.localAssets >= 50);
  assert.match(html, /connect-src 'none'; form-action 'none'/);
  assert.match(html, /name="robots" content="noindex, nofollow, noarchive"/);
  assert.doesNotMatch(html, /<script\b[^>]*\bsrc\s*=/i);
  assert.doesNotMatch(html, /<link\b[^>]*rel=["'](?:stylesheet|sitemap)["']/i);
  const script = html.match(/<script>([\s\S]*)<\/script>/)?.[1];
  assert.ok(script);
  assert.doesNotThrow(() => new vm.Script(script), 'Inline executable JavaScript parses as a complete script');
  assert.doesNotMatch(script, /import\.meta\.env|VITE_SUPABASE_ANON_KEY|VITE_SUPABASE_URL/);
  const assets = JSON.parse(script.match(/const assets=(\{[\s\S]*?\});const targetFor=/)[1]);
  for (const asset of ['/images/camaras-hero-dome.webp', '/images/ajax/motionprotect.webp', '/images/logo-premium-blanco.webp']) {
    assert.match(assets[asset], /^data:image\/webp;base64,/);
  }
  const css = html.match(/<style>([\s\S]*?)<\/style>/)?.[1];
  assert.ok(css);
  assert.doesNotMatch(css, /@tailwind\b/);
  assert.match(css, /\.s27-hero/);
  assert.match(css, /\.flex\s*\{/);
});
