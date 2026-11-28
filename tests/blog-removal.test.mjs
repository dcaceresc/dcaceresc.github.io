import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import test from 'node:test';

// Puentes estáticos: el blog se retiró del portafolio y estas páginas sólo
// redirigen a la publicación editorial. No son rutas del armazón.
const EDITORIAL = 'https://dcaceresc.github.io/en-el-camino/';
const essays = [
  'el-despertar-del-rey-el-retorno-de-arturo',
  'el-vacio-existencial-postmoderno',
  'la-corona-invisible-republicas-monarquicas-en-hispanoamerica',
  'la-hispanidad-el-imperio-interior-olvidado',
  'la-llamada-a-la-aventura',
  'la-muerte-de-dios-y-el-ocaso-de-los-valores',
];
const read = (page) => readFileSync(join('dist', page), 'utf8');
const shellPages = () =>
  readdirSync('dist', { recursive: true }).filter((file) => file.endsWith('.html') && !file.startsWith('blog/'));

test('el blog no deja artículos: sólo siete páginas de redirección bajo /blog/', () => {
  const files = readdirSync('dist/blog', { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) => relative('dist/blog', join(entry.parentPath, entry.name)));
  assert.deepEqual(
    files.filter((file) => file.endsWith('index.html')).sort(),
    ['index.html', ...essays.map((slug) => `${slug}/index.html`)].sort(),
  );
  assert.deepEqual(files.filter((file) => !file.endsWith('index.html')), [], 'sin imágenes ni restos del blog');
  for (const file of files) {
    const html = read(`blog/${file}`);
    assert.doesNotMatch(html, /eng-prose|class="prose|eng-post|eng-article/, file);
    assert.doesNotMatch(html, /shell-rail|shell-skip/, `${file}: no es una página del armazón`);
  }
});

test('cada puente apunta a su ensayo, es noindex y enlaza de forma visible', () => {
  for (const slug of essays) {
    const html = read(`blog/${slug}/index.html`);
    const target = `${EDITORIAL}ensayos/${slug}/`;
    assert.ok(html.includes(`<link rel="canonical" href="${target}" />`), `${slug}: canonical`);
    assert.ok(html.includes(`<meta http-equiv="refresh" content="0; url=${target}" />`), `${slug}: refresh`);
    assert.ok(html.includes(`<a href="${target}">`), `${slug}: enlace visible`);
    assert.match(html, /<meta name="robots" content="noindex" \/>/, `${slug}: noindex`);
    assert.match(html, /<a href="\/">Volver al portafolio<\/a>/, `${slug}: vuelta al portafolio`);
    assert.match(html, /<html lang="es">/, `${slug}: idioma`);
    const titles = [...html.matchAll(/<title>([^<]*)<\/title>/g)];
    assert.equal(titles.length, 1, `${slug}: un título`);
    assert.ok(titles[0][1].endsWith('· En el camino'), `${slug}: título del destino`);
  }
  const index = read('blog/index.html');
  assert.ok(index.includes(`<link rel="canonical" href="${EDITORIAL}" />`));
  assert.ok(index.includes(`<meta http-equiv="refresh" content="0; url=${EDITORIAL}" />`));
  assert.ok(index.includes(`<a href="${EDITORIAL}">`));
  assert.match(index, /<meta name="robots" content="noindex" \/>/);
});

test('ninguna página del portafolio conserva un enlace a /blog', () => {
  const pages = shellPages();
  assert.equal(pages.length, 5);
  for (const page of pages) {
    assert.doesNotMatch(read(page), /href="\/blog/, page);
  }
  for (const file of readdirSync('dist/_astro')) {
    assert.doesNotMatch(readFileSync(join('dist/_astro', file), 'utf8'), /\/blog/, file);
  }
});

test('la cabecera compartida lleva «Escritura» al sitio editorial y conserva la navegación', () => {
  const routes = { 'index.html': '/' };
  for (const route of ['projects', 'work-experience', 'skills', 'contact']) routes[`${route}/index.html`] = `/${route}`;
  for (const [page, own] of Object.entries(routes)) {
    const html = read(page);
    const nav = html.match(/<nav\b[^>]*aria-label="Navegación principal"[\s\S]*?<\/nav>/)?.[0];
    assert.ok(nav, `${page}: navegación principal`);
    assert.deepEqual([...nav.matchAll(/href="([^"]+)"/g)].map(([, href]) => href),
      ['/', '/projects', '/work-experience', '/skills', '/contact'], page);
    assert.equal([...html.matchAll(/aria-current="page"/g)].length, 1, `${page}: una sección vigente`);
    assert.match(html, new RegExp(`<a href="${own}"[^>]*aria-current="page"`), page);
    const writing = [...html.matchAll(/<a\b([^>]*)>\s*Escritura\s*<\/a>/g)];
    assert.equal(writing.length, 1, `${page}: acceso secundario único`);
    assert.match(writing[0][1], /href="https:\/\/dcaceresc\.github\.io\/en-el-camino\/"/, page);
    assert.doesNotMatch(writing[0][1], /aria-current/, `${page}: ya no es una sección del portafolio`);
    assert.match(html, /<footer class="shell-footer">/, `${page}: pie`);
  }
});

test('la portada apunta la sección 03 al sitio editorial', () => {
  const home = read('index.html');
  const section = home.match(/<section class="eng-section" aria-labelledby="home-writing">[\s\S]*?<\/section>/)?.[0];
  assert.ok(section, 'sección 03 presente');
  assert.match(section, /<a href="https:\/\/dcaceresc\.github\.io\/en-el-camino\/">Leer En el camino<\/a>/);
  assert.doesNotMatch(section, /href="\/blog/);
});

test('la tipografía de artículos y sus estilos ya no se empaquetan', () => {
  const pkg = JSON.parse(readFileSync('package.json', 'utf8'));
  const lock = JSON.parse(readFileSync('package-lock.json', 'utf8'));
  assert.equal(pkg.devDependencies?.['@tailwindcss/typography'], undefined);
  assert.equal(lock.packages[''].devDependencies?.['@tailwindcss/typography'], undefined);
  assert.deepEqual(lock.packages[''].dependencies, pkg.dependencies, 'lock y package.json coinciden');
  assert.equal(lock.packages['node_modules/@tailwindcss/typography'], undefined);
  const css = readdirSync('dist/_astro').filter((file) => file.endsWith('.css'))
    .map((file) => readFileSync(join('dist/_astro', file), 'utf8')).join('');
  assert.doesNotMatch(css, /\.prose\b|\.eng-post-list|\.eng-article\b/);
  for (const page of shellPages()) assert.doesNotMatch(read(page), /class="prose|prose-invert/, page);
});

test('las fuentes del blog no sobreviven en el repositorio', () => {
  for (const path of ['src/content.config.ts', 'src/content/blog', 'src/pages/blog']) {
    assert.equal(existsSync(path), false, path);
  }
  assert.match(read('index.html'), /publicación editorial personal independiente/);
});
