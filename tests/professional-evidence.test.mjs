import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const page = (route) => readFileSync(`dist/${route}/index.html`, 'utf8');
const text = (html) => html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
const projects = page('projects');
const experience = page('work-experience');
const skills = page('skills');
const articles = [...projects.matchAll(/<article\b[^>]*>[\s\S]*?<\/article>/g)].map(([html]) => html);

test('projects lead with the existing API and separate unfinished work', () => {
  assert.equal(articles.length, 8, 'original projects retained alongside the accepted GitHub selection');
  assert.ok(articles[0].includes('FakeGundamWikiAPI'), 'API comes first');
  assert.ok(projects.indexOf('Proyectos en desarrollo') > projects.indexOf('FakeGundamWikiAPI'));
  assert.ok(!/href="\s*"/.test(projects), 'no empty links');
  assert.ok(/href="https:\/\/fakegundamwikiapi.onrender.com\/"/.test(articles[0]));
  assert.ok(articles[0].includes('API REST') && articles[0].includes('didáctic'));
  assert.ok(articles[0].includes('.NET 10'));
  for (const [name, technology] of [['BuscaTuHobby', 'Angular'], ['DeckHub', 'Laravel']]) {
    const article = articles.find((html) => html.includes(`>${name}</h3>`));
    assert.ok(article?.includes(technology), name);
    assert.ok(article.includes('En desarrollo'), name);
    assert.ok(/href="https:\/\/github\.com\/dcaceresc\/[a-zA-Z0-9-]+"[^>]*target="_blank"[\s\S]*?>\s*Ver código/.test(article), `${name} links source, not a claimed demo`);
  }
});

test('FakeGundamWikiAPI documents .NET 10 consistently', () => {
  assert.ok(articles[0].includes('.NET 10'));
  assert.ok(!articles[0].includes('.NET 8'));
  assert.ok(text(skills).includes('FakeGundamWikiAPI — .NET 10'));
  const hobby = articles.find((html) => html.includes('id="busca-tu-hobby"'));
  assert.ok(hobby.includes('.NET 10 y Angular'));
  assert.ok(!hobby.includes('.NET 8'));
});

test('project summaries explain documented purpose and technology without invented proof', () => {
  for (const article of articles) {
    const content = text(article);
    assert.ok(content.includes('Objetivo') && content.includes('Tecnología'));
    if (/id="(?:fake-gundam-wiki-api|busca-tu-hobby|deckhub)"/.test(article)) {
      assert.ok(/<img\b[^>]*alt="[^"]+"/.test(article), 'original project images retained with names');
    }
  }
  assert.ok(!text(projects).includes('BuscaTuGumpla'));
  assert.ok(!text(projects).includes('En Contrucción'));
});

test('GitHub selection adds technical tools, mobile assessment and a secondary web project', () => {
  for (const [id, name, repo, technologies] of [
    ['esquema', 'Esquema', 'esquema', ['Go', 'SQL Server', 'MySQL', 'PostgreSQL']],
    ['sppb-exam', 'SPPB Exam', 'SPPB-Exam', ['Angular', 'Ionic', 'Capacitor']],
    ['pulso', 'Pulso', 'pulso', ['Go', 'Spotify', 'Soloist']],
    ['buzon', 'Buzón', 'buzon', ['Go', 'Bubble Tea', 'Google Chat']],
    ['tcg4fun', 'TCG4Fun', 'tcg4fun', ['Next.js', 'React', 'Supabase', 'PostgreSQL', 'Drizzle']],
  ]) {
    const article = articles.find((html) => html.includes(`id="${id}"`));
    assert.ok(article, `${name} has its own summary`);
    assert.ok(text(article).includes(name), `${name} uses its current display name`);
    assert.ok(article.includes(`href="https://github.com/dcaceresc/${repo}"`), `${name} uses the current public source URL`);
    for (const technology of technologies) assert.ok(text(article).includes(technology), `${name}: ${technology}`);
    assert.ok(!/Google Play|validación clínica|clínicamente validada/.test(text(article)), 'no unverified publication or clinical claims');
  }
  const sppb = text(articles.find((html) => html.includes('id="sppb-exam"')));
  for (const value of ['equilibrio', 'marcha', 'silla']) assert.ok(sppb.includes(value));
});

test('BuscaTuHobby reflects the repository purpose and retains its development status', () => {
  const hobby = text(articles.find((html) => html.includes('id="busca-tu-hobby"')));
  for (const value of ['comparar precios', 'Gunplas', 'maquetas', '.NET 10', 'Angular', 'En desarrollo']) assert.ok(hobby.includes(value), value);
  assert.ok(!hobby.includes('carrito'), 'do not retain the outdated shopping-cart description');
});

test('experience prioritizes documented contributions and retains employers and dates', () => {
  const content = text(experience);
  assert.ok(content.indexOf('Experiencia profesional') < content.indexOf('Educación'));
  for (const value of ['Facultad de Economía y Negocios', 'Hospital Clínico', 'Universidad de Chile',
    'Octubre 2021', 'Actualidad', 'Agosto 2015', 'Septiembre 2021',
    'Desarrollador de Software', 'Analista Programador', 'gestión académica', 'integración de datos']) {
    assert.ok(content.includes(value), value);
  }
  assert.ok(!/libres de errores|funcionamiento ininterrumpido/.test(content));
});

test('education and certificate remain accessible', () => {
  const content = text(experience);
  for (const value of ['Universidad Católica del Maule', 'Marzo 2008', 'Diciembre 2015', 'Ingeniero Civil Informático']) {
    assert.ok(content.includes(value), value);
  }
  assert.ok(/<a\b[^>]*href="\/Titulo.pdf"[^>]*>\s*Ver certificado\s*<\/a>/.test(experience));
});

test('skills prioritize .NET and connect only documented projects with their status', () => {
  const content = text(skills);
  const headings = [...skills.matchAll(/<h2\b[^>]*>([\s\S]*?)<\/h2>/g)].map(([, body]) => text(body));
  assert.equal(headings[0], '.NET (Framework/Core)');
  for (const value of ['Angular', 'Laravel', 'SQL', 'Git', 'JavaScript/TypeScript', 'SQL Server', 'MySQL', 'PostgreSQL', 'GitHub', 'Bitbucket']) {
    assert.ok(content.includes(value), value);
  }
  for (const repo of ['FakeGundamWikiAPI', 'BuscaTuHobby', 'deckHub']) {
    assert.ok(skills.includes(`href="https://github.com/dcaceresc/${repo}"`), `${repo} repository linked`);
  }
  for (const id of ['fake-gundam-wiki-api', 'busca-tu-hobby', 'deckhub']) {
    assert.ok(!skills.includes(`href="/projects#${id}"`), `${id} no longer links locally`);
    assert.ok(projects.includes(`id="${id}"`), `${id} remains documented`);
  }
  assert.ok(content.includes('En desarrollo'));
  assert.ok(!/Experto|OpenAI|Semantic Kernel|RAG/.test(content), 'no new proficiency or AI claims');
});

test('SQL skill retains its engines and links the Go terminal client Esquema', () => {
  const sections = [...skills.matchAll(/<section\b[^>]*>[\s\S]*?<\/section>/g)].map(([html]) => html);
  const sql = sections.find((html) => /<h2\b[^>]*>SQL<\/h2>/.test(html));
  assert.ok(sql, 'SQL skill section exists');
  const content = text(sql);
  assert.ok(content.includes('Gestión de bases de datos con SQL Server, MySQL y PostgreSQL.'));
  assert.ok(content.includes('Esquema — Cliente SQL de terminal escrito en Go para SQL Server, MySQL y PostgreSQL.'));
  const link = sql.match(/<a\b[^>]*href="https:\/\/github\.com\/dcaceresc\/esquema"[^>]*>[\s\S]*?<\/a>/)?.[0];
  assert.ok(link, 'Esquema repository linked within the SQL card');
  assert.ok(text(link).includes('Esquema'), 'meaningful link text');
  if (/target="_blank"/.test(link)) {
    const rel = link.match(/rel="([^"]*)"/)?.[1].split(/\s+/) ?? [];
    assert.ok(rel.includes('noopener') && rel.includes('noreferrer'), 'safe new-tab link');
  }
});

test('skills retain the six original cards, statuses and compact layout', () => {
  const sections = [...skills.matchAll(/<section\b[^>]*>[\s\S]*?<\/section>/g)].map(([html]) => html);
  const headings = sections.map((html) => text(html.match(/<h2\b[^>]*>([\s\S]*?)<\/h2>/)[1]));
  assert.equal(sections.length, 12);
  assert.equal(new Set(headings).size, 12, 'unique skill headings');
  assert.deepEqual(headings.slice(0, 6), ['.NET (Framework/Core)', 'SQL', 'Angular', 'Git', 'Laravel', 'JavaScript/TypeScript']);
  assert.match(skills, /class="eng-grid"/);
  for (const section of sections) {
    assert.match(section, /class="eng-card"/);
  }
  for (const [index, label] of [[0, 'FakeGundamWikiAPI — .NET 10'], [2, 'BuscaTuHobby — En desarrollo'], [4, 'DeckHub — En desarrollo']]) {
    assert.ok(text(sections[index]).includes(label), label);
  }
});

for (const [heading, technologies, repositories, development] of [
  ['Go', ['Go', 'Esquema', 'Pulso', 'Buzón'], ['esquema', 'pulso', 'buzon'], false],
  ['Ionic y Capacitor', ['Ionic', 'Capacitor', 'SPPB Exam'], ['SPPB-Exam'], false],
  ['React y Next.js', ['React', 'Next.js', 'TCG4Fun'], ['tcg4fun'], true],
  ['Supabase y Drizzle', ['Supabase', 'Drizzle', 'PostgreSQL', 'TCG4Fun'], ['tcg4fun'], true],
  ['Integración de APIs', ['Spotify Web API', 'Soloist', 'Pulso'], ['pulso'], false],
  ['Astro y Tailwind CSS', ['Astro', 'Tailwind CSS', 'portafolio'], ['dcaceresc.github.io'], false],
]) {
  test(`skill ${heading} connects documented technologies to their source and status`, () => {
    const sections = [...skills.matchAll(/<section\b[^>]*>[\s\S]*?<\/section>/g)].map(([html]) => html);
    const section = sections.find((html) => text(html.match(/<h2\b[^>]*>([\s\S]*?)<\/h2>/)[1]) === heading);
    assert.ok(section, `missing skill: ${heading}`);
    for (const technology of technologies) assert.ok(text(section).includes(technology), technology);
    const links = [...section.matchAll(/<a\b[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g)];
    assert.deepEqual(links.map(([, href]) => href), repositories.map((repo) => `https://github.com/dcaceresc/${repo}`));
    for (const [, , body] of links) assert.ok(text(body).length > 3, 'meaningful source link text');
    assert.equal(text(section).includes('En desarrollo'), development, 'documented development status');
    assert.doesNotMatch(text(section), /experto|producción|validación clínica|publicad[oa]|completad[oa]/i);
  });
}

test('each professional page has one main heading and ordered section headings', () => {
  for (const [name, html] of Object.entries({ projects, experience, skills })) {
    assert.equal([...html.matchAll(/<h1\b/g)].length, 1, name);
    assert.ok(!/<h[5-6]\b/.test(html), name);
  }
});
