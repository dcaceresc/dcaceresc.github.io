import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import test from 'node:test';

const page = (route) => readFileSync(`dist/${route}/index.html`, 'utf8');
const text = (html) => html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();

const projects = page('projects');
const home = readFileSync('dist/index.html', 'utf8');

const documented = [
  'https://github.com/dcaceresc/FakeGundamWikiAPI',
  'https://github.com/dcaceresc/esquema',
  'https://github.com/dcaceresc/SPPB-Exam',
  'https://github.com/dcaceresc/pulso',
  'https://github.com/dcaceresc/buzon',
  'https://github.com/dcaceresc/BuscaTuHobby',
  'https://github.com/dcaceresc/deckHub',
  'https://github.com/dcaceresc/tcg4fun',
];

test('every project links its GitHub repository and its public page when one exists', () => {
  for (const repository of documented) {
    assert.ok(projects.includes(`href="${repository}"`), `${repository} linked on projects`);
    assert.ok(home.includes(`href="${repository}"`), `${repository} linked on home`);
  }
  for (const [name, html] of [['projects', projects], ['home', home]]) {
    const sourceLinks = [...html.matchAll(/<a\b[^>]*href="https:\/\/github\.com\/dcaceresc\/[^"]+"[^>]*>[\s\S]*?<\/a>/g)].map(([tag]) => tag);
    const labelled = sourceLinks.filter((tag) => text(tag).startsWith('Ver código'));
    assert.equal(labelled.length, documented.length, `${name}: one labelled source link per project`);
    for (const tag of labelled) {
      assert.match(tag, /class="eng-icon"/, `${name}: GitHub icon inside the source link`);
      assert.match(tag, /class="eng-arrow"/, `${name}: outgoing arrow inside the source link`);
      assert.match(tag, /target="_blank"/);
      const order = [tag.indexOf('Ver código'), tag.indexOf('eng-icon'), tag.indexOf('eng-arrow')];
      assert.ok(order[0] < order[1] && order[1] < order[2], `${name}: text, then GitHub icon, then arrow`);
    }
  }
  assert.ok(projects.includes('href="https://fakegundamwikiapi.onrender.com/"'), 'documented live page');
  assert.ok(projects.includes('Ver la página'), 'live page label');
  assert.equal((projects.match(/Sin página pública enlazada/g) ?? []).length, documented.length - 1, 'missing pages are stated, not invented');
});

test('project images open an accessible lightbox instead of navigating away', () => {
  for (const [name, html] of [['projects', projects], ['home', home]]) {
    const dialog = html.match(/<dialog\b[^>]*id="project-lightbox"[\s\S]*?<\/dialog>/)?.[0];
    assert.ok(dialog, `${name} mounts the viewer once`);
    assert.equal((html.match(/id="project-lightbox"/g) ?? []).length, 1, `${name} has a single viewer`);
    assert.match(dialog, /aria-labelledby="project-lightbox-caption"/);
    assert.doesNotMatch(dialog, /Cerrar|method="dialog"/, `${name} relies on Escape and backdrop for dismissal`);
    assert.match(dialog, /<figcaption[^>]*id="project-lightbox-caption"/, 'image name stays under the image');

    const triggers = [...html.matchAll(/<a\b[^>]*class="eng-zoom"[^>]*>/g)].map(([tag]) => tag);
    assert.ok(triggers.length >= 3, `${name} exposes zoomable project images`);
    assert.ok(triggers.some((trigger) => trigger.includes('href="/projects/Buzon.png"') &&
      trigger.includes('aria-label="Ampliar imagen de Buzón"')), `${name} exposes Buzón's inbox screenshot`);
    for (const trigger of triggers) {
      assert.match(trigger, /data-lightbox/);
      assert.match(trigger, /aria-label="Ampliar imagen de [^"]+"/);
      assert.match(trigger, /href="\/projects\/[^"]+\.png"/);
    }
    assert.ok(!/target="_blank"[^>]*class="eng-zoom"|class="eng-zoom"[^>]*target="_blank"/.test(html), 'images stay in-page');
  }
  assert.match(text(projects), /FakeGundamWikiAPI/);
});

test('projects expose one preview while gallery controls are inside the lightbox', () => {
  const galleries = [
    ['Buzon', ['Buzon.png', 'Buzon-redactar.png']],
    ['SPPB', ['SPPB1.png', 'SPPB2.png', 'SPPB3.png', 'SPPB4.png']],
  ];
  for (const [name, html] of [['projects', projects], ['home', home]]) {
    for (const [prefix, files] of galleries) {
      const previews = [...html.matchAll(/<a\b[^>]*href="\/projects\/[^"]+\.png"[^>]*>/g)]
        .map(([tag]) => tag)
        .filter((tag) => tag.includes(`href="/projects/${prefix}`));
      assert.equal(previews.length, 1, `${name}: ${prefix}`);
      assert.ok(previews[0].includes(`href="/projects/${files[0]}"`));
      const data = previews[0].match(/data-images="([^"]+)"/)?.[1] ?? '';
      assert.deepEqual([...data.matchAll(/\/projects\/([^&]+\.png)/g)].map(([, file]) => file), files);
    }
    const dialog = html.match(/<dialog\b[^>]*id="project-lightbox"[\s\S]*?<\/dialog>/)?.[0];
    assert.ok(dialog, name);
    assert.match(dialog, /class="eng-lightbox-controls" hidden/);
    assert.match(dialog, /data-lightbox-previous aria-label="Imagen anterior"/);
    assert.match(dialog, /data-lightbox-next aria-label="Imagen siguiente"/);
    assert.doesNotMatch(html.replace(dialog, ''), /<button\b[^>]*data-lightbox-(?:next|previous)/);
  }
  for (const [, files] of galleries) {
    for (const file of files) assert.ok(readFileSync(`dist/projects/${file}`).length > 0);
  }
});


test('the viewer draws no border around the dialog, the image or the caption', () => {
  const css = readdirSync('dist/_astro')
    .filter((file) => file.endsWith('.css'))
    .map((file) => readFileSync(join('dist/_astro', file), 'utf8'))
    .join('\n');
  const dialog = css.match(/\.eng-lightbox\{[^}]*\}/)?.[0];
  const image = css.match(/\.eng-lightbox img\{[^}]*\}/)?.[0];
  assert.ok(dialog, 'lightbox rule present');
  assert.ok(image, 'lightbox image rule present');
  assert.match(dialog, /border:0|border:none/);
  assert.match(image, /border:0|border:none/);
  assert.doesNotMatch(dialog, /border:\s*1px/);
});

test('social links are icons and the outbound page link carries the arrow, opened in a new tab', () => {
  for (const [name, html] of [['projects', projects], ['home', home]]) {
    const pageLink = html.match(/<a\b[^>]*href="https:\/\/fakegundamwikiapi\.onrender\.com\/"[^>]*>[\s\S]*?<\/a>/)?.[0];
    assert.ok(pageLink, `${name}: documented page link`);
    assert.match(pageLink, /target="_blank"/);
    assert.match(pageLink, /rel="noopener noreferrer"/);
    assert.match(pageLink, /class="eng-arrow"/, `${name}: outgoing arrow icon`);
    assert.match(pageLink, /Ver la página/);
  }

  for (const html of [projects, home]) {
    const profiles = html.match(/<div class="shell-profiles">[\s\S]*?<\/div>/)?.[0];
    assert.ok(profiles, 'profile links present');
    assert.doesNotMatch(text(profiles), /GitHub|LinkedIn/, 'labels are replaced by icons');
    assert.equal((profiles.match(/<svg\b/g) ?? []).length, 2, 'one icon per profile');
    assert.match(profiles, /aria-label="GitHub de Diego Cáceres"/, 'icons stay named for assistive tech');
    assert.match(profiles, /aria-label="LinkedIn de Diego Cáceres"/);
    assert.match(profiles, /target="_blank" rel="noopener noreferrer"/);
  }
});

test('the inspiration credit opens in a new tab', () => {
  for (const [name, html] of [['projects', projects], ['home', home]]) {
    const credit = html.match(/<a\b[^>]*href="https:\/\/brittanychiang\.com\/"[^>]*>/)?.[0];
    assert.ok(credit, `${name}: credit link`);
    assert.match(credit, /target="_blank"/, `${name}: credit must open in a new tab`);
    assert.match(credit, /rel="noopener noreferrer"/);
  }
});
