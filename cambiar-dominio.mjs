// Usage: node cambiar-dominio.mjs https://nuevo-dominio.com
// Replaces the site address in the pages, sitemap.xml and robots.txt.
import { readFileSync, writeFileSync } from 'node:fs';
const nuevo = new URL(process.argv[2]).origin;
const actual = readFileSync('robots.txt', 'utf8').match(/https?:\/\/[^/\s]+/)[0];
for (const f of ['index.html', 'privacidad.html', 'terminos.html', 'sitemap.xml', 'robots.txt']) {
  writeFileSync(f, readFileSync(f, 'utf8').replaceAll(actual, nuevo));
}
console.log(`${actual} -> ${nuevo}`);
