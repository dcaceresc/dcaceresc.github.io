import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import test from 'node:test';

const navigation = [
  ['/', 'Inicio'], ['/projects', 'Proyectos'],
  ['/work-experience', 'Experiencia laboral'], ['/skills', 'Habilidades'],
  ['/contact', 'Contacto'],
];
const home = readFileSync('dist/index.html', 'utf8');
const pages = readdirSync('dist', { recursive: true })
  .filter((file) => file.endsWith('index.html'));

test('home presents .NET experience for hiring without consultancy copy', () => {
  assert.match(home, /problemas concretos/, 'profile leads with the problem, not the stack');
  assert.match(home, /El stack es el medio/);
  assert.doesNotMatch(home, /Desarrollador Full Stack/);
  assert.match(home, /gestión académica y clínica/);
  assert.doesNotMatch(home, /¿Todavía dependes de Excel|Mi misión es catalizar/);
  assert.match(home, /alt="Foto de Diego Cáceres"/);
});

test('home offers working project and contact calls to action', () => {
  for (const [href, label] of [['/projects', 'Ver proyectos'], ['/contact', 'Contactar']]) {
    assert.match(home, new RegExp(`<a\\b[^>]*href="${href}"[^>]*>\\s*${label}\\s*</a>`));
    assert.ok(pages.includes(`${href.slice(1)}/index.html`));
  }
});

test('all pages expose ordered Spanish navigation with one current section', () => {
  assert.equal(pages.length, 12);
  for (const page of pages) {
    const html = readFileSync(join('dist', page), 'utf8');
    const sidebar = html.match(/<nav\b[^>]*aria-label="Navegación principal"[\s\S]*?<\/nav>/)?.[0];
    assert.ok(sidebar, page);
    const links = [...sidebar.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/g)]
      .filter(([, attributes]) => /href="\//.test(attributes));
    assert.deepEqual(links.map(([, attributes, body]) => [
      attributes.match(/href="([^"]+)"/)[1], body.replace(/<[^>]+>/g, '').trim(),
    ]), navigation, page);
    const pathname = '/' + relative('dist', join('dist', page)).replace(/index\.html$/, '').replace(/\/$/, '');
    const expected = pathname === '' || pathname === '/' ? '/' : '/' + pathname.split('/')[1];
    if (expected === '/blog') {
      const writing = [...html.matchAll(/<a\b([^>]*)>\s*Escritura\s*<\/a>/g)];
      assert.equal(writing.length, 1, `${page}: secondary writing access`);
      assert.match(writing[0][1], /href="\/blog"/);
      assert.match(writing[0][1], /aria-current="page"/, `${page}: writing marks the active section`);
      assert.equal(links.filter(([, attributes]) => /aria-current="page"/.test(attributes)).length, 0, `${page}: writing is not a primary item`);
      continue;
    }
    const active = links.filter(([, attributes]) => /aria-current="page"/.test(attributes));
    assert.equal(active.length, 1, page);
    assert.equal(active[0][1].match(/href="([^"]+)"/)[1], expected, page);
    assert.match(active[0][1], /shell-nav-link/, page);
  }
});

test('technical skill links point directly to their respective GitHub repositories', () => {
  const html = readFileSync('dist/skills/index.html', 'utf8');
  const content = html.match(/<h1\b[^>]*>Habilidades técnicas<\/h1>([\s\S]*?)<footer\b/)?.[1];
  assert.ok(content);
  const links = [...content.matchAll(/<a\b[^>]*href="([^"]+)"/g)].map((match) => match[1]);
  assert.deepEqual(links, [
    'https://github.com/dcaceresc/FakeGundamWikiAPI',
    'https://github.com/dcaceresc/sqlterm',
    'https://github.com/dcaceresc/BuscaTuHobby',
    'https://github.com/dcaceresc/deckHub',
    'https://github.com/dcaceresc/sqlterm',
    'https://github.com/dcaceresc/pulso',
    'https://github.com/dcaceresc/SPPB-Exam',
    'https://github.com/dcaceresc/tcg4fun',
    'https://github.com/dcaceresc/tcg4fun',
    'https://github.com/dcaceresc/pulso',
    'https://github.com/dcaceresc/dcaceresc.github.io',
  ]);
});

test('shared navigation stays visible without a mobile drawer and retains professional links', () => {
  for (const page of pages) {
    const html = readFileSync(join('dist', page), 'utf8');
    assert.doesNotMatch(html, /data-drawer-|default-sidebar|Abrir menú|-translate-x-full/);
    assert.match(html, /class="shell-rail"/);
    assert.match(html, /aria-label="Navegación principal"/);
    assert.match(html, /href="https:\/\/github.com\/dcaceresc"/);
    assert.match(html, /href="https:\/\/www.linkedin.com\/in\/dcaceresc\/"/);
  }
});
