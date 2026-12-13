import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import test from 'node:test';

// `blog/` contiene sólo páginas estáticas de redirección al sitio editorial:
// no forman parte del armazón del portafolio y tienen sus propias pruebas.
const pages = readdirSync('dist', { recursive: true })
  .filter((file) => file.endsWith('.html') && !file.startsWith('blog/'));
const routes = ['/', '/projects', '/work-experience', '/skills', '/contact'];
const read = (page) => readFileSync(join('dist', page), 'utf8');

test('engineering shell supplies Spanish, forced dark theme, skip link and one main on every page', () => {
  assert.equal(pages.length, 5);
  for (const page of pages) {
    const html = read(page);
    assert.match(html, /<html\b[^>]*lang="es"[^>]*class="dark"/, page);
    assert.match(html, /<meta name="color-scheme" content="dark"/, page);
    assert.match(html, /<title>Diego Cáceres · Portafolio de desarrollo de software<\/title>/, page);
    assert.equal([...html.matchAll(/<main\b/g)].length, 1, page);
    assert.match(html, /<main\b[^>]*id="contenido"[^>]*tabindex="-1"/, page);
    assert.match(html, /<a\b[^>]*href="#contenido"[^>]*>Saltar al contenido<\/a>/, page);
  }
});

test('one authoritative nav keeps five primary routes and marks writing as secondary', () => {
  for (const page of pages) {
    const html = read(page);
    const navs = [...html.matchAll(/<nav\b[^>]*aria-label="Navegación principal"[^>]*>([\s\S]*?)<\/nav>/g)];
    assert.equal(navs.length, 1, page);
    const links = [...navs[0][1].matchAll(/<a\b([^>]*)>/g)].map(([, attrs]) => attrs);
    assert.deepEqual(links.map((attrs) => attrs.match(/href="([^"]+)"/)[1]), routes, page);
    const active = links.filter((attrs) => attrs.includes('aria-current="page"'));
    assert.equal(active.length, 1, page);
    const writing = [...html.matchAll(/<a\b([^>]*)>\s*En el camino\s*<\/a>/g)];
    assert.equal(writing.length, 1, `${page}: secondary writing access`);
    assert.match(writing[0][1], /href="https:\/\/dcaceresc\.github\.io\/en-el-camino\/"/, `${page}: writing lives on its own site`);
    assert.match(writing[0][1], /aria-label="Escritura: En el camino, publicación editorial personal"/, page);
    assert.doesNotMatch(writing[0][1], /aria-current/, `${page}: writing is no longer a portfolio section`);
    const expected = page === 'index.html' ? '/' : '/' + page.split('/')[0];
    assert.match(active[0], new RegExp(`href="${expected}"`), page);
    assert.match(html, /Ingeniero Civil Informático/, page);
    for (const [url, label] of [
      ['https://github.com/dcaceresc', 'GitHub de Diego Cáceres'],
      ['https://www.linkedin.com/in/dcaceresc/', 'LinkedIn de Diego Cáceres'],
    ]) {
      const anchor = [...html.matchAll(/<a\b([^>]*)>/g)]
        .find(([, attrs]) => attrs.includes(`href="${url}"`))?.[1];
      assert.ok(anchor, page);
      assert.ok(anchor.includes(`aria-label="${label}"`), page);
      assert.match(anchor, /rel="noopener noreferrer"/, page);
    }
  }
});

test('S3 ends every generated route with visible inspiration credit distinct from copyright', () => {
  for (const page of pages) {
    const html = read(page);
    const footers = [...html.matchAll(/<footer\b[^>]*>([\s\S]*?)<\/footer>/g)];
    assert.equal(footers.length, 1, page);
    const footer = footers[0][1];
    assert.match(footer, /Diego Cáceres\. Todos los derechos reservados\./, page);
    assert.match(footer, /<a\b[^>]*href="https:\/\/brittanychiang.com\/"[^>]*>Diseño inspirado en el portafolio de Brittany Chiang<\/a>\s*<\/p>\s*$/, page);
    assert.doesNotMatch(footers[0][0], /hidden|aria-hidden|display:\s*none/, page);
    assert.ok(html.indexOf('</main>') < html.indexOf('<footer'), page);
    assert.doesNotMatch(html.slice(html.indexOf('</footer>')), /<(?:main|section|article|p)\b/, page);
  }
});

test('shipped CSS maps engineering tokens and reorganizes the rail without a drawer', () => {
  const css = readdirSync('dist/_astro').filter((file) => file.endsWith('.css'))
    .map((file) => readFileSync(join('dist/_astro', file), 'utf8')).join('\n');
  for (const color of ['#101e30', '#172a40', '#edf4fa', '#b4c5d8', '#80deea', '#a0e8cf', '#40566e']) {
    assert.ok(css.includes(color), color);
  }
  assert.match(css, /grid-template-columns:19rem minmax\(0,1fr\)/);
  assert.match(css, /max-width:90rem/);
  // The production optimizer expresses max-width as the equivalent range syntax.
  assert.match(css, /@media[^{}]*\((?:max-width:60rem|width<=60rem)\)[\s\S]*?\.shell-layout\{display:block/);
  assert.match(css, /\.shell-nav-link\[aria-current=page\]/);
  assert.match(css, /:focus-visible/);
});
