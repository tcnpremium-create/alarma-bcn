import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const cities = ['barcelona', 'sabadell', 'girona', 'tarragona', 'lleida'];
const routes = [...cities.map(city => 'camaras-' + city), ...cities.map(city => 'alarmas-' + city), 'control-accesos', 'videoporteros', 'sonorizacion'];

for (const slug of routes) {
  test(slug + ': una sola miga de pan estructurada y URLs no repetidas', () => {
    const html = readFileSync(new URL('../public/__prerendered__/' + slug + '.html', import.meta.url), 'utf8');
    const nodes = [...html.matchAll(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)].flatMap(([, raw]) => {
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed['@graph']) ? parsed['@graph'] : [parsed];
    });
    const crumbs = nodes.filter(node => node['@type'] === 'BreadcrumbList');
    assert.equal(crumbs.length, 1, 'Debe existir una sola navegación estructurada');
    const items = crumbs[0].itemListElement;
    assert.ok(items.length >= 2);
    assert.deepEqual(items.map(item => item.position), items.map((_, i) => i + 1));
    assert.ok(items.every(item => typeof item.item === 'string' && item.item.startsWith('https://alarmasenbarcelona.com')));
    assert.equal(new Set(items.map(item => item.item)).size, items.length);
    assert.equal(items.at(-1).item, 'https://alarmasenbarcelona.com/' + slug);
  });
}
