// One-minute film contracts: data shape, placement, captions, page scripts, PDF isolation and asset checks.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const data = require('../js/portfolio-data.js');
const render = require('../js/portfolio-render.js');
const validator = require('../scripts/validate-portfolio.cjs');
const player = require('../js/film-player.js');

const clone = (value) => JSON.parse(JSON.stringify(value));
const filmProjects = data.projects.filter((project) => project.film);
const errorsAfter = (change) => {
  const candidate = clone(data);
  change(candidate.projects.find((project) => project.film).film);
  return render.dataErrors(candidate).join('\n');
};

test('film records are valid and malformed ones are rejected', () => {
  assert.ok(filmProjects.length > 0);
  assert.deepEqual(render.dataErrors(data), []);
  assert.match(errorsAfter((film) => { film.path = 'assets/films/other.mp4'; }), /film: path must be/);
  assert.match(errorsAfter((film) => { film.durationSeconds = 70; }), /durationSeconds/);
  assert.match(errorsAfter((film) => { film.extra = 1; }), /allows only/);
  assert.match(errorsAfter((film) => { film.ko.cues[1].start = film.ko.cues[0].end - 1; }), /overlaps/);
  assert.match(errorsAfter((film) => { film.en.cues[0].end = film.en.cues[0].start + 2; }), /at least 3\.5 seconds/);
  assert.match(errorsAfter((film) => { film.en.cues.pop(); }), /same times/);
  assert.match(errorsAfter((film) => { film.ko.caption = '소개 영상'; }), /reconstruction/);
});

test('the film sits under the header without a figure number and nothing changes without it', () => {
  for (const project of filmProjects) {
    for (const locale of ['ko', 'en']) {
      const html = render.caseStudyHtml(data, project.slug, '../../', false, locale);
      const figure = html.slice(html.indexOf('</header>') + 9).match(/^<figure[\s\S]*?<\/figure>/)[0];
      assert.match(figure, new RegExp(`data-film="${project.slug}"`));
      assert.match(figure, /<video controls playsinline preload="none"/);
      assert.doesNotMatch(figure, /autoplay|muted|sc-figure__label/);

      const without = clone(data);
      delete without.projects.find((item) => item.slug === project.slug).film;
      const plain = render.caseStudyHtml(without, project.slug, '../../', false, locale);
      const numbers = (text) => [...text.matchAll(/sc-figure__label">[^<]*/g)].map(String);
      assert.doesNotMatch(plain, /data-film/);
      assert.deepEqual(numbers(html), numbers(plain), `${project.slug} ${locale}: figure numbers are unchanged`);
    }
  }
});

test('the player adds both caption tracks and shows the page language', () => {
  const project = filmProjects[0];
  for (const lang of ['ko', 'en']) {
    const video = {
      textTracks: [],
      getAttribute: () => project.slug,
      addTextTrack(kind, label, language) {
        const track = { kind, language, mode: 'disabled', cues: [], addCue(cue) { this.cues.push(cue); } };
        this.textTracks.push(track);
        return track;
      }
    };
    const doc = { body: { getAttribute: () => lang }, querySelectorAll: () => [video] };
    class Cue { constructor(start, end, text) { Object.assign(this, { start, end, text }); } }
    player.mount(doc, data, Cue);
    player.mount(doc, data, Cue);
    assert.deepEqual(video.textTracks.map((track) => track.language), ['ko', 'en'], 'mounting twice adds no duplicates');
    for (const track of video.textTracks) {
      assert.equal(track.mode, track.language === lang ? 'showing' : 'disabled');
      assert.deepEqual(track.cues.map((cue) => ({ ...cue })), project.film[track.language].cues);
    }
  }
});

test('film pages load the caption script after nav.js; other case pages do not load it', () => {
  for (const project of data.projects) {
    for (const prefix of ['', 'en/']) {
      const html = fs.readFileSync(path.join(root, prefix, 'projects', project.slug, 'index.html'), 'utf8');
      if (!project.film) { assert.doesNotMatch(html, /film-player/); continue; }
      assert.match(html, /js\/nav\.js"><\/script>\s*<script src="[./]+js\/film-player\.js"><\/script>\s*<script src="[./]+js\/local-media-data\.js"/);
      assert.match(html, new RegExp(`<article class="td-case-fallback">[\\s\\S]*assets/films/${project.slug}\\.webp`));
    }
  }
});

test('film never reaches the PDF source', () => {
  const { canonicalPdfSource, pdfSourceDigest } = require('../scripts/portfolio-pdf-source.cjs');
  const without = clone(data);
  for (const project of without.projects) delete project.film;
  assert.equal(pdfSourceDigest(canonicalPdfSource(clone(data), [], {})), pdfSourceDigest(canonicalPdfSource(without, [], {})));
});

test('film assets pass, and missing or undeclared files are reported', (t) => {
  assert.deepEqual(validator.filmAssetErrors(root), []);
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'films-'));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  assert.match(validator.filmAssetErrors(dir).join('\n'), /missing assets\/films\/[\s\S]*missing assets\/films\//);
  fs.mkdirSync(path.join(dir, 'assets', 'films'), { recursive: true });
  fs.writeFileSync(path.join(dir, 'assets', 'films', 'stray.mp4'), 'x');
  assert.match(validator.filmAssetErrors(dir).join('\n'), /stray\.mp4: undeclared film file/);
});
