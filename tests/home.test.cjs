// Short home, the project table, and the 404 page (2026-12-27).
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const data = require('../js/portfolio-data.js');
const render = require('../js/portfolio-render.js');
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');
const main = (file) => /<main[^>]*>([\s\S]*?)<\/main>/.exec(read(file))[1];
const homes = [['ko', 'index.html'], ['en', 'en/index.html']];
const escape = (value) => value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

test('Korean pages show 현재 instead of present', () => {
  assert.equal(render.displayPeriod('2023.07 – present', 'ko'), '2023.07 – 현재');
  assert.equal(render.displayPeriod('2023.07 – present', 'en'), '2023.07 – present');
  assert.equal(render.displayPeriod('2021.12 – 2023.02', 'ko'), '2021.12 – 2023.02');
  for (const file of ['index.html', 'projects/index.html']) assert.doesNotMatch(read(file), / – present/);
});

test('every case shell title matches its data title', () => {
  for (const project of data.projects) for (const [locale, prefix] of [['ko', ''], ['en', 'en/']]) {
    const title = /<title>([^<]*)<\/title>/.exec(read(`${prefix}projects/${project.slug}/index.html`))[1].replace(/&amp;/g, '&');
    assert.ok(title.startsWith(project.translations[locale].title), `${locale} ${project.slug}: ${title}`);
  }
});

test('Home stays within 700 visible non-space characters', () => {
  for (const [locale, file] of homes) {
    if (locale !== 'ko') continue; // English words run longer; the budget is set on the Korean page
    const text = main(file).replace(/<!--[\s\S]*?-->/g, '').replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/\s+/g, '');
    assert.ok(Array.from(text).length <= 700, `${file}: ${Array.from(text).length} characters`);
  }
});

test('Home order: introduction, four tiles, one paper, three news lines', () => {
  for (const [locale, file] of homes) {
    const html = main(file);
    const at = ['class="sc-intro"', 'class="sc-intro__role"', 'class="sc-intro__affiliation"', 'class="sc-intro__lede"', 'class="sc-intro__direction"', 'class="sc-intro__links"', 'id="projects-title"', 'sc-project-list--tiles', 'id="publications-title"', 'id="news-title"'].map((name) => html.indexOf(name));
    assert.ok(at.every((index, i) => index >= 0 && (i === 0 || index > at[i - 1])), `${locale} order ${at}`);
    const tiles = [...html.matchAll(/<li class="sc-project sc-project--tile" data-project="([^"]+)">([\s\S]*?)<\/li>/g)];
    assert.deepEqual(tiles.map((tile) => tile[1]), data.homeProjectSlugs);
    for (const [, slug, body] of tiles) {
      const project = data.projects.find((item) => item.slug === slug);
      const src = /<img src="(?:\.\.\/)?([^"]+)"/.exec(body)[1];
      assert.ok(JSON.stringify(project.media).includes(`"${src}"`), `${slug}: tile image is approved media`);
    }
    assert.equal((html.match(/link\.springer\.com/g) || []).length, 1, `${locale}: one paper line`);
    assert.deepEqual([...html.matchAll(/data-news-id="([^"]+)"/g)].map((match) => match[1]).sort(), data.homeNewsIds.slice().sort());
    assert.doesNotMatch(html, /view3d|data-scene3d|lf-activity|sc-map|sc-capabilities/);
    const levels = [...html.matchAll(/<h([1-6])[\s>]/g)].map((match) => Number(match[1]));
    assert.equal(levels[0], 1);
    levels.forEach((level, i) => { if (i) assert.ok(level <= levels[i - 1] + 1, `${locale} heading jump: ${levels.join('')}`); });
  }
});

test('Home never merges the journal article and the conference presentations into one number', () => {
  const total = require('../data/public-cv.json').publications.length;
  for (const [, file] of homes) assert.doesNotMatch(main(file), new RegExp(`(?:논문|실적|발표)\\s*${total}|${total}\\s*(?:편|건|publications)`));
});

test('project table lists every project once and links only the rows with a case page', () => {
  assert.deepEqual(render.projectTableErrors(data), []);
  for (const [locale, file] of [['ko', 'projects/index.html'], ['en', 'en/projects/index.html']]) {
    const html = main(file);
    assert.match(html, /data-portfolio="project-table"/);
    const table = /<table[\s\S]*?<\/table>/.exec(html)[0];
    const body = /<tbody>([\s\S]*?)<\/tbody>/.exec(table)[1];
    const rows = body.split('</tr>').filter((row) => row.includes('<tr'));
    assert.equal(rows.length, data.projectTable.length, locale);
    data.projectTable.forEach((row, i) => {
      for (const field of ['name', 'kind', 'role', 'tech']) assert.ok(rows[i].includes(escape(row.translations[locale][field])), `${locale} row ${i + 1} ${field}`);
      const link = /href="([^"]+)"/.exec(rows[i]);
      if (row.slug) assert.ok(link && link[1].includes(`projects/${row.slug}/`), `${locale} row ${i + 1} links to its case`);
      else assert.equal(link, null, `${locale} row ${i + 1} has no link`);
    });
  }
  for (const project of data.projects) assert.ok(data.projectTable.some((row) => row.slug === project.slug), project.slug);
});

test('open-ended project rows name their end in both languages', () => {
  for (const [locale, file, end] of [['ko', 'projects/index.html', '현재'], ['en', 'en/projects/index.html', 'present']]) {
    const periods = [...main(file).matchAll(/<td class="sc-table__period">([^<]*)<\/td>/g)].map((match) => match[1]);
    assert.equal(periods.length, data.projectTable.length, locale);
    periods.forEach((period, i) => {
      assert.doesNotMatch(period, /–\s*$/, `${locale} row ${i + 1}`);
      if (/–\s*$/.test(data.projectTable[i].period)) assert.ok(period.endsWith(` – ${end}`), `${locale} row ${i + 1}: ${period}`);
    });
  }
});

test('project table validation rejects broken rows', () => {
  const errors = (mutate) => { const copy = structuredClone(data); mutate(copy.projectTable); return render.validatePortfolioData(copy).join('\n'); };
  assert.match(errors((rows) => { rows.length = 0; }), /non-empty array/);
  assert.match(errors((rows) => { rows[0].slug = 'missing-case'; }), /unknown project missing-case/);
  assert.match(errors((rows) => { delete rows[1].translations.en; }), /missing en name/);
  assert.match(errors((rows) => { rows[1].translations.ko.role = '가'.repeat(200); }), /ko role exceeds/);
  assert.match(errors((rows) => { rows[1].period = 'soon'; }), /invalid period/);
  assert.match(errors((rows) => { rows.splice(rows.findIndex((row) => row.slug === 'ai-build-lab'), 1); }), /case ai-build-lab is missing/);
  const broken = structuredClone(data); broken.projectTable = [];
  assert.equal(render.projectTableHtml(broken, '', true, 'ko'), '');
});

test('work descriptions stay at feature level: no version numbers, binaries or contribution figures', () => {
  const detail = /\bv?\d+\.\d+\.\d+\b|\b\w+\.(?:dll|exe|whl|lib)\b|\bSDK v?\d/i;
  const work = data.projects.filter((project) => project.slug !== 'ai-build-lab');
  for (const [label, value] of [['cases', work], ['table', data.projectTable], ['cv', require('../data/public-cv.json').experience]]) {
    const found = detail.exec(JSON.stringify(value));
    assert.equal(found, null, found ? `${label}: ${found[0]}` : label);
  }
});

test('404 page points old addresses to the project table', () => {
  const html = read('404.html');
  assert.match(html, /<meta name="robots" content="noindex/);
  assert.match(html, /href="\/projects\/(?:index\.html)?"/);
  assert.match(html, /href="\/en\/projects\/(?:index\.html)?"/);
});
