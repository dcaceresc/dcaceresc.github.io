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
// Las páginas de `blog/` son redirecciones estáticas al sitio editorial y se
// verifican en su propia prueba, no como secciones del portafolio.
const pages = readdirSync('dist', { recursive: true })
  .filter((file) => file.endsWith('index.html') && !file.startsWith('blog/'));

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
  assert.equal(pages.length, 5);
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

test('the removed blog leaves a static bridge to the editorial site', () => {
  const redirects = readdirSync('dist/blog', { recursive: true })
    .filter((file) => file.endsWith('index.html'));
  assert.equal(redirects.length, 7, 'índice del blog y seis ensayos');

  const essays = [
    'el-despertar-del-rey-el-retorno-de-arturo',
    'el-vacio-existencial-postmoderno',
    'la-corona-invisible-republicas-monarquicas-en-hispanoamerica',
    'la-hispanidad-el-imperio-interior-olvidado',
    'la-llamada-a-la-aventura',
    'la-muerte-de-dios-y-el-ocaso-de-los-valores',
  ];

  for (const page of redirects) {
    const html = readFileSync(join('dist/blog', page), 'utf8');
    const slug = page.replace(/\/?index\.html$/, '');
    const target = slug === ''
      ? 'https://dcaceresc.github.io/en-el-camino/'
      : `https://dcaceresc.github.io/en-el-camino/ensayos/${slug}/`;

    assert.match(html, new RegExp(`<link rel="canonical" href="${target}"`), `${page}: canonical al destino nuevo`);
    assert.match(html, new RegExp(`<meta http-equiv="refresh" content="0; url=${target}"`), `${page}: redirección estática declarada`);
    assert.match(html, /<meta name="robots" content="noindex"/, `${page}: no se indexa`);
    assert.match(html, new RegExp(`<a href="${target}">`), `${page}: enlace visible al destino`);
    assert.match(html, /Volver al portafolio/, `${page}: camino de vuelta`);

    if (slug !== '') {
      assert.ok(essays.includes(slug), `${page}: corresponde a un ensayo migrado`);
    }
  }

  for (const slug of essays) {
    assert.ok(redirects.includes(`${slug}/index.html`), `la antigua URL /blog/${slug}/ conserva su puente`);
  }
});
