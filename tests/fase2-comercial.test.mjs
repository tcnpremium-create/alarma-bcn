import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
const dir = 'public/__prerendered__/';
const read = file => readFileSync(dir + file, 'utf8');
test('Las páginas prerenderizadas tienen metadatos sociales y entidades únicas', () => {
  const files = readdirSync(dir).filter(f => f.endsWith('.html'));
  assert.ok(files.length >= 70);
  for (const file of files) {
    const html = read(file);
    for (const prop of ['image','url']) {
      const values = [...html.matchAll(new RegExp('property="og:' + prop + '" content="(https://[^"]+)"', 'g'))];
      assert.equal(values.length, 1, file + ' og:' + prop);
    }
    const nodes = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)]
      .flatMap(m => { const data = JSON.parse(m[1]); return data['@graph'] || [data]; });
    for (const type of ['FAQPage','LocalBusiness','BreadcrumbList']) {
      const n = nodes.filter(node => node['@type'] === type).length;
      assert.ok(n <= 1, file + ' ' + type);
      if (file.startsWith('BlogArticle__') && type === 'LocalBusiness') assert.equal(n, 1, file);
    }
  }
});
test('Cada comparativa apunta a su selector y Sabadell enlaza a videoporteros', () => {
  for (const name of ['alarmas-barcelona.html','camaras-barcelona.html']) {
    const html = read(name);
    assert.match(html,/href="#comparar-kits"/);
    assert.equal(html.split('id="comparar-kits"').length,2);
  }
  assert.match(read('camaras-sabadell.html'),/instalación de videoporteros para comunidades/);
});
