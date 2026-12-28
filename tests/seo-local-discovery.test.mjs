import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = (file) => readFileSync(new URL("../" + file, import.meta.url), "utf8");
const files = new Map(JSON.parse(read("scripts/prerender-manifest.json")).map(({ route, file }) => [route, file]));
const sitemap = read("public/sitemap.xml");

function content(route) {
  assert.ok(files.has(route), "Falta el prerender de " + route);
  return read("public/__prerendered__/" + files.get(route))
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/<(nav|header|footer|script|style)\b[^>]*>[\s\S]*?<\/\1>/gi, "");
}

function checkLinks(from, targets) {
  const html = content(from);
  const links = [...html.matchAll(/<a\b[^>]*\bhref="([^"]+)"[^>]*>([\s\S]*?)<\/a>/gi)];
  for (const to of targets) {
    assert.ok(files.has(to) && sitemap.includes(`<loc>https://alarmasenbarcelona.com${to}</loc>`), to);
    assert.ok(links.some(([, href, text]) => href === to && text.replace(/<[^>]+>/g, "").trim()), from + " → " + to);
  }
}

test("las fichas de alarma y CCTV de cada zona se conectan sin depender del menú", () => {
  for (const city of ["barcelona", "sabadell", "girona", "tarragona", "lleida"]) {
    checkLinks("/alarmas-" + city, ["/camaras-" + city]);
    checkLinks("/camaras-" + city, ["/alarmas-" + city]);
  }
});

test("la cobertura de la portada y Mataró ofrecen enlaces locales en el HTML", () => {
  checkLinks("/", ["/Mataro", "/Viladecans", "/SantCugat", "/Terrassa", "/ElPrat", "/Calculadora"]);
  checkLinks("/Mataro", ["/BlogArticle/camaras-ip-barcelona-2026", "/videoporteros"]);
  assert.match(content("/Mataro"), /cámaras de vigilancia en Mataró/i);
});

test("las comunidades llegan a videoporteros y a las guías desde páginas relacionadas", () => {
  for (const from of ["/MapaRiesgo", "/alarmas-barcelona", "/camaras-barcelona", "/camaras-sabadell"]) {
    checkLinks(from, ["/videoporteros"]);
  }
  checkLinks("/videoporteros", ["/BlogArticle/alarmas-comunidades-vecinos"]);
  checkLinks("/control-accesos", ["/BlogArticle/control-accesos-biometrico-empresas"]);
});
