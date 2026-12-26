const test = require('node:test'); const assert = require('node:assert/strict');
const data = require('../js/portfolio-data.js');
const by = slug => data.projects.find(p => p.slug === slug);
const text = JSON.stringify(data.projects);
const fs = require('fs'); const path = require('path');
const cv = require('../data/public-cv.json');
const cvRows = () => cv.experience.flatMap((entry, ei) => entry.areas.flatMap((area, ai) => Object.entries(area.translations).flatMap(([locale, copy]) => (copy.rows || []).map(row => ({ row, label: `experience[${ei}].areas[${ai}].${locale}: ${row.project}` })))));
const stalePhrases = ['8개 3D 모델', 'eight 3D models', '3단 가상 범퍼', 'three-tier virtual bumper', 'three-zone virtual bumper', '계획 CT 정합', '계속 유지보수합니다', '2024 – present', 'v1.24 — 프로젝트 시작 화면'];
test('refresh 2026-11: no stale facts remain', () => {
  for (const stale of stalePhrases) {
    assert.ok(!text.includes(stale), stale);
  }
});
test('refresh 2026-11: no unqualified gating or CT-registration claims in data, CV rows, or generated home and news pages', () => {
  const unqualified = /게이팅 신호|게이팅 윈도우(?![^"<]{0,40}(계획|다음 단계))|gating[- ]signal|gating[- ]window(?![^"<]{0,60}(planned|next step))|4D ?CT 정합|4D ?CT registration|계획 CT 정합|planning[- ]CT registration(?! \(planned\))/i;
  const sources = [
    ['data', JSON.stringify({ projects: data.projects, news: data.news, capabilities: data.capabilities, highlights: data.highlights })],
    ['cv rows', JSON.stringify(cvRows().map(({ row }) => row))],
    ...['index.html', 'en/index.html', 'news/index.html', 'en/news/index.html'].map(file => [file, fs.readFileSync(path.join(__dirname, '..', file), 'utf8')])
  ];
  for (const [label, source] of sources) {
    const found = unqualified.exec(source);
    assert.equal(found, null, found ? `${label}: …${source.slice(Math.max(0, found.index - 40), found.index + 60)}…` : label);
    for (const stale of stalePhrases) assert.ok(!source.includes(stale), `${label}: ${stale}`);
  }
});
test('refresh 2026-11: CV rows linked to a case share its period start, and completed cases its end', () => {
  const linked = cvRows().filter(({ row }) => row.slug !== undefined);
  assert.ok(linked.length >= 4, 'linked CV rows');
  for (const { row, label } of linked) {
    const project = by(row.slug); assert.ok(project, label);
    const [caseStart, caseEnd] = project.period.split('–').map(part => part.trim());
    const [rowStart, rowEnd] = row.period.split('–').map(part => part.trim());
    assert.match(rowStart, /^\d{4}\.\d{2}$/, `${label}: period start ${row.period}`);
    assert.equal(rowStart, caseStart, `${label}: period start`);
    if (project.lifecycleState === 'completed') assert.equal(rowEnd, caseEnd, `${label}: completed case end`);
  }
});

test('surgical-navigation: lineage title, XR status, mirror year', () => {
  const p = by('surgical-navigation');
  assert.equal(p.translations.ko.title, '구강악안면 수술 내비게이션 (SMCNavi → OprNavi → OmfsNavi)');
  assert.equal(p.translations.en.title, 'Oral and Maxillofacial Surgical Navigation (SMCNavi → OprNavi → OmfsNavi)');
  assert.ok(p.storySections.some(s => s.key === 'navigation-lineage'));
  assert.deepEqual(p.pdfSequence.middle, ['smcnavi-overview', 'smcnavi-workflows', 'registration-calibration', 'hololens-interface']);
  for (const locale of ['ko', 'en']) {
    const j = JSON.stringify(p.translations[locale]) + JSON.stringify(p.storySections) + JSON.stringify(p.web[locale]);
    assert.match(j, /OprNavi/); assert.match(j, /OmfsNavi/); assert.match(j, /Galaxy XR/);
    assert.match(j, /2024[–-]2025/);
  }
  assert.doesNotMatch(p.translations.ko.role, /2026년[^.]*미러 평면/);
  assert.doesNotMatch(p.translations.ko.limitation, /패키징은 제품화 수준으로 마무리되지 않았습니다/);
  assert.ok(['C++', 'Qt 6'].every(t => p.tech.includes(t)));
  const lineage = p.storySections.find(s => s.key === 'navigation-lineage').translations;
  assert.equal(lineage.ko.heading, '2026 — SMCNavi에서 OprNavi·OmfsNavi로');
  assert.equal(lineage.en.heading, '2026 — From SMCNavi to OprNavi and OmfsNavi');
});

test('digital-occlusion-workflow: four source STLs, hospital-provided AI model, 2026 features', () => {
  const p = by('digital-occlusion-workflow'); const j = JSON.stringify(p);
  assert.doesNotMatch(j, /8개 (3D )?모델|eight[- ](3D )?model|Eight 3D/i);
  assert.match(j, /STL 4개/); assert.match(j, /Four source STLs/i);
  assert.match(p.translations.ko.teamResult, /삼성서울병원 연구팀이 제공한/);
  assert.doesNotMatch(p.translations.ko.teamResult, /DIGITRACK 협업 팀은 특징점 알고리즘/);
  assert.match(p.translations.en.teamResult, /Samsung Medical Center research team/i);
  for (const f of ['그라인딩', 'Overjet', 'Overbite', 'Midline']) assert.ok(j.includes(f), f);
  assert.match(p.translations.ko.summary, /^원본 STL 4개로 작업 모델을 합성하고, /); assert.match(p.translations.en.summary, /^Composed working models from four source STLs and /);
  const longTerm = p.storySections.find(s => s.key === 'long-term-direction').translations;
  assert.match(longTerm.ko.body, /\(설계 단계, 미구현\)/); assert.match(longTerm.en.body, /\(design stage, not implemented\)/);
  assert.doesNotMatch(longTerm.en.body, /\(Design\)|\(OmfsNavi\)/);
  assert.match(JSON.stringify(p.web.ko.sections['long-term-direction']), /\(설계 단계, 미구현\)/);
});

test('life-careverse: preprocessing tool 2026.07 then maintenance', () => {
  const j = JSON.stringify(by('life-careverse'));
  assert.match(j, /2026\.07[^"]*(?:유지보수|maintenance)/); assert.match(j, /2026\.07[^"]*유지보수/); assert.match(j, /2026\.07[^"]*maintenance/);
  assert.match(j, /슬라이드 에디터|slide editor/i);
});
test('ai-build-lab: period from Claude Code launch, eight subcases, community line, caption date', () => {
  const p = by('ai-build-lab');
  assert.equal(p.period, '2025.05 – present');
  assert.deepEqual(p.subcases.map(s => s.key), ['llm-wiki', 'multi-cli-work', 'harness-manager', 'view-anything', 'daegu-bus', 'deck', 'bolt', 'jk-video-editor']);
  const j = JSON.stringify(p);
  assert.match(j, /Claude Code in Daegu/); assert.match(j, /약 160명|about 160 people/);
  assert.doesNotMatch(j, /네 앱의 공개 저장소|Four apps with public repos/);
  assert.match(p.translations.ko.mediaCaption, /2026\.07 촬영|v1\.24 \(2026/);
  for (const f of ['모바일 원격', 'doctor', 'LAS', '정류장 중심']) assert.ok(j.includes(f), f);
  assert.doesNotMatch(j, /github\.com\/rafaam11\/(deck|bolt|jk-video-editor)/);
  assert.match(p.translations.en.mediaCaption, /\(captured 2026\.07\)/);
  for (const k of ['deck', 'bolt', 'jk-video-editor']) { const t = p.subcases.find(s => s.key === k).translations; assert.match(t.ko.summary, /비공개/, k); assert.match(t.en.summary, /private/, k); }
});
