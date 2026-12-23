# AGENTS.md

This file provides guidance to coding agents working in this repository.

## Project overview

Jinmin Kim의 GitHub Pages 개인 포트폴리오. 순수 정적 HTML/CSS/JavaScript 기반이며 빌드 과정이 없습니다.

- **URL:** https://rafaam11.github.io
- **Positioning:** 수술 로보틱스·컴퓨터비전 R&D 엔지니어 / Robotics & Computer Vision R&D Engineer — 3D 정합 → 광학 추적 → 수술 내비게이션 → XR → 로봇·비전 통합 (see `docs/superpowers/specs/2026-09-29-positioning-design.md`)
- **Audience:** 수술 로보틱스·의료 AI·로봇 분야 연구자와 연구 협력자, 일반 방문자(리크루터·지인)
- **Structure:** Home / News / Projects / CV / Contact
- **Canonical cases:** 9 projects, paired in Korean and English
- **Capabilities:** 5 implementation-backed stacks titled "기술 영역 / Technical areas" on Home between the intro info block and selected research, without per-stack project lists; no standalone route
- **Deploy:** `main` push 후 GitHub Pages가 root를 직접 서빙
- **Preview:** `python -m http.server 8000` or direct `file://` open

## Content principles

- 팀 전체 결과를 개인 성과로 쓰지 않는다. `My Role`과 `Team Result`를 분리한다(고밀도 사례 웹은 결과 칸의 `팀` 표기로 분리, PDF는 기존 단락).
- 기여율 퍼센트 대신 소유한 문제, 결정, 구현, 검증 근거를 쓴다.
- 기관·제품 실명은 승인 목록(2026-08-21 사용자 승인, OprNavi·OmfsNavi는 2026-11-06 추가 승인)만 쓴다: 디지트랙/DIGITRACK, SKADI, SMCNavi, OprNavi, OmfsNavi, NeuroPilot, DOTORI, 삼성서울병원, 서울성모병원, AT&C, KERI, ETRI, KAIST, A4LAB, 정부과제명. 타인의 이름(교수·임원·동료), 연구비, 문서·특허 번호, 과제 목표치·타 기관 지표는 쓰지 않는다. 본인이 직접 측정한 수치만 인용한다.
- `Verified`, `Ongoing`, `Prototype`, `Expected`, `Research`, `Completed` 상태를 구분한다.
- **현재 전문성과 연구 방향을 분리한다.** 현재 전문성(수술 내비게이션·3D 정합·광학 추적·컴퓨터비전·XR/공간 컴퓨팅·로봇/비전/센서 통합)만 역량·티어·`knowsAbout`에 쓴다. 연구 방향(수술 로보틱스·Physical AI·Surgical AI·3D 비전·로봇 인지·멀티모달 인지·공간 지능)은 `data/public-cv.json` `interests`에서 나와 홈 연구 방향 줄·CV 요약·JSON-LD description에만 쓴다. 로봇 보조 수술 시스템 개발, SLAM, 센서퓨전 알고리즘 전문성, 임상시험 책임, "Physical AI 전문가"는 주장하지 않고 과거 프로젝트를 Physical AI로 소급하지 않는다.
- 공저자 이름은 예외적으로 본인 논문 JIIM 2024의 서지 정보(`publications[].authors`)에만 허용한다. 홈·사례·소식 본문에는 교수님 성함을 쓰지 않는다(CV의 지도교수 표기는 2026-08-22 승인 사항).
- AI는 정체성이 아니라 구현 증폭 수단으로 다룬다. 사람은 맥락, 요구사항, 아키텍처, 수용 기준, PR 리뷰를 소유한다.
- 검증되지 않은 생산성·유지보수·임상·운영 효과를 확정적으로 표현하지 않는다.
- 내부 원본은 Git 밖에 유지하고, 승인·비식별화·메타데이터 제거를 거친 파생본만 공개한다.
- 활동 사진(소식 탭)에는 다른 사람이 나올 수 있다(소유자 결정 2026-09-28). 다른 사람의 이름은 캡션·alt·본문에 쓰지 않는다. 환자·임상 데이터는 금지한다. 파생본은 EXIF/GPS/오디오를 제거한다. 게시 중단 요청이 오면 해당 파생본을 블러 처리하거나 삭제한다.

## Public routes

한국어는 루트, 영어는 `/en/`에 있으며 정확히 28개 HTML 페이지를 유지합니다.

- `index.html`, `news/index.html`, `projects/index.html`, `cv/index.html`, `contact/index.html`
- `en/index.html`, `en/news/index.html`, `en/projects/index.html`, `en/cv/index.html`, `en/contact/index.html`
- 두 언어의 아홉 사례: `surgical-navigation`, `mandibular-fracture`, `digital-occlusion-workflow`, `life-careverse`, `rtms-navigation`, `respiratory-surface-guidance`, `skadi-tracking-software`, `unmanned-forklift`, `ai-build-lab`

## File structure

```text
index.html                         # Home: intro (name, role, keywords, one-sentence lede), technical pipeline map, info block (affiliation, collaboration sentence, contacts, research direction; Person JSON-LD in head), technical-areas list, selected research tiles (3), publications + patents/awards line, News (3, curated), contact line with a small profile photo
projects/index.html                # Projects groups: Surgical Robotics & Navigation (4), Computer Vision & 3D Spatial Computing (2), XR & Spatial Visualization (1), Robotics & Automation (1), AI Build Lab (1); tier `slugs` set the order
projects/<slug>/index.html         # 9 shared-renderer case summaries
en/                               # English counterparts for all 13 Korean routes
cv/index.html                      # Full public CV in semantic HTML plus PDF and raster fallbacks
contact/index.html                 # Joint-development enquiry guidance
js/portfolio-data.js               # Canonical 9 projects, 5 capability stacks and the home pipeline map (`pipeline`)
js/portfolio-render.js             # Home, Projects, and case renderer
js/site-i18n.js                    # Canonical route descriptors and localized UI copy
js/nav.js                          # Shared nav/footer; file:// and HTTP compatible
css/site.css                       # Shared portfolio components
css/scholar.css                    # Researcher-style visual system (2026-08-21; type scale and meta tone revised 2026-09-28, see docs/superpowers/specs/2026-09-28-scholar-readability-design.md)
css/cv-pdf.css                     # CV viewer and page-preview layout
assets/projects/EVIDENCE_REGISTER.md # Public evidence identifier and approval SSOT
assets/projects/<slug>/            # Approved derivatives or public-safe boundary README
assets/pipeline/                   # Five 640x360 WebP stage thumbnails for the home pipeline map
scripts/pipeline-thumbs.cjs        # Regenerates assets/pipeline/ (`node scripts/pipeline-thumbs.cjs`)
assets/pdfs/                       # 18 public project PDFs
assets/cv/                         # 2 tracked CV PDFs (the author's Word document, ko and en)
scripts/export-portfolio-data.cjs  # Deterministic PDF input exporter
scripts/activity-media.cjs         # Private catalog/sheet/derive, explicit promote, public/source checks (ffmpeg)
data/activity-media.json           # Public-only schema 2; js/local-media-data.js is generated from it
assets/local-review/               # Public activity derivatives (WEBP/MP4, ≤16 MiB total)
PORTFOLIO_PRIVATE_ROOT/originals/  # Private originals outside the repository and HTTP root
scripts/generate-portfolio-pdfs.py # ReportLab PDF generator and artifact publisher
scripts/validate-portfolio.cjs     # Privacy, route, link, dependency, evidence, and PDF validator
tests/portfolio.test.cjs           # Content, rendering, artifact, and inventory contracts
output/pdf/                        # Canonical generated PDF output and manifest
public/                            # Generated blog output; never edit for portfolio work
.nojekyll                          # Required for GitHub Pages; do not delete
```

## Architecture notes

- `js/nav.js` renders `<header id="site-nav">` and `<footer id="site-footer">` without `fetch`, so `file://` preview works.
- Each page declares `data-base`, `data-page`, `data-lang`, and `data-route`. Valid page keys are `home`, `news`, `projects`, `cv`, and `contact`.
- Home, Projects, and case pages load `site-i18n.js`, `portfolio-data.js`, `portfolio-render.js`, then `nav.js` with file-depth-correct relative paths.
- `portfolio-data.js` is the summary-content SSOT. Update it when a title, period, evidence state, role, team result, media declaration, PDF pair, or capability mapping changes.
- Pipeline thumbnails: regenerate with `node scripts/pipeline-thumbs.cjs`; five 640×360 WebP, ≤90 KB each, ≤300 KB total, sources are approved case images.
- Evidence IDs and publication state must match `assets/projects/EVIDENCE_REGISTER.md`. Pending internal media has no public path.
- Project and CV PDFs are generated artifacts. Use the exporter/generator pipeline; do not hand-edit PDFs.
- The CV page body is generated from `data/public-cv.json` (version 2026-08-22): `node scripts/public-cv-summary.cjs --write` rewrites the marked block on both CV pages.
- Dense CV (2026-10-31): web-only `identity.translations.<locale>.brief` (1–2 lines, ko ≤70/en ≤160 characters) replaces the summary prose on the page, with `interests` on its own 연구 방향/Research direction line; each experience area's `rows` (`project`, optional case `slug`, `period`, `did[]`, `result`) and optional `keywords` render a project table with tags instead of `items` (ko ≤38/en ≤70 per line). `items` and `summary` stay for the PDF synchronization review, and `scripts/portfolio-pdf-source.cjs` strips the web-only fields from the PDF digest. Web lines only compress facts already in the CV items or the public cases.
- The two PDFs in `assets/cv/` are **not** generated here. They are the author's own Word CV, localized and sanitized by `tools/cv-media/` in the LLMwiki workspace and committed as source; the generator never writes to `assets/cv/`. Keep `data/public-cv.json` in step with whatever those PDFs say. Approved as public on 2026-08-22: KIPO patent application numbers and the thesis advisor's name. Other people's names, phone numbers, addresses, and patient data stay out.
- Do not restore the removed Research/Capabilities route, excluded project routes, decorative SVG fallbacks, Bootstrap/StartBootstrap, or the old sidebar layout. The home pipeline map's inline SVG band (lines, arrows, numbered circles; text lives in HTML) is generated from data and is not a decorative fallback. The case-page flow diagrams (SVG boxes and orthogonal arrows from `systemFlowDiagramHtml` and the legacy `pdfSequence.diagram`, with a visually hidden sentence carrying the same content) are likewise generated from data, not decorative fallbacks.
- Home uses generated introduction, pipeline map, info block, technical-areas list, selected research tiles, achievements and curated News; home-projects can also render at runtime. The home-highlights block closes the publications section, is generated from CV data and is not replaced by JavaScript. `js/local-feed.js` mounts only on the News page. Projects mounts project-groups; case shells mount case-study. The hero mosaic and media ledger are removed; do not restore them.

## Dense case pages

Spec: `docs/superpowers/specs/2026-10-31-dense-pages-design.md`.

- A case with a `web` record in `js/portfolio-data.js` renders the dense layout: meta line (period · state), 1px-border keyword tags, thesis, a 문제/한 일/결과 brief grid whose team lines carry a small `팀`/`Team` tag, then one-line points (default layout) or one-line items per story section (story layout). All nine cases carry `web`; the legacy sections remain only for fixtures without it.
- `web` is web-only and excluded from the PDF source digest, like `scene3d`. Limitation, team-result and research-boundary prose stays in the data for the PDFs and is not rendered on dense pages.
- `web.sections[key]` holds `items` (1–8 lines) and an optional `owned` line (headline budget), or `{ hidden: true }` alone. Story keys are storySections keys; a hidden story section is not rendered and its figures, if any, join the previous visible section so numbering stays consecutive.
- Product-console dense variant (SKADI): keys are `history`, the `consoleModules` keys and the `applicationTracks` keys (no `hidden`). Header and brief, then history items, the 3D figure, modules and tracks with their titles, figures, API flow and evidence links; items replace each summary and one `담당`/`My part` line (`.sc-owned`) replaces the role boundary panel. The limits section is not rendered; public resources stay.
- First visual: a case with a `film` record puts the film directly under the header, then the brief, then the numbered figures. Without a film, the lead (video, or the image for sceneFirst cases) or the 3D poster sits directly under the header, above the brief. Video-lead cases: video is Figure 1, 3D Figure 2. Image lead + 3D (default layout): 3D is Figure 1 (eager) and the lead image is the first gallery item. `js/local-projects.js` only renumbers; it no longer moves figures.
- Lead caption: `web.<locale>.leadCaption` (optional, noun phrase, ko ≤60 / en ≤120) replaces `mediaCaption` for the lead figure on the web page only (used to keep context such as dates when the lead sits under the header). `mediaCaption` itself feeds the PDF digest and is never edited for web needs.
- Flow diagrams: the default layout's Approach section ends with a flow figure built from `pdfSequence.diagram` (`legacyFlowFigureHtml`; kinds are synthesised into a node/edge graph), and story layouts render `system-flow` diagrams the same way. Each figure emits a wide and a tall SVG (tall shows at ≤760px, both `aria-hidden`) plus a `sc-visually-hidden` sentence: title, `label (detail)` per node, edges in words, boundary. Layout is deterministic and budget-based (no font measurement). Skadi keeps its API flow and has no synthesised diagram.
- Screenshot callouts: a web-only `callouts` array on an image media item (lead, gallery, story media, product-console media; never a poster or video): 3–5 entries `{ n, x, y, translations: { ko: { label }, en: { label } } }` with `n` running 1.. in order, `x`/`y` as 0–1 ratios of the image, noun-phrase labels ko ≤24 / en ≤48. The item may also carry web-only `width`/`height` (intrinsic pixels, both or neither) so the frame reserves its size before a lazy image loads. `callouts`, and `width`/`height` on image items, are stripped from the PDF source digest (`scripts/portfolio-pdf-source.cjs`); add any new web-only media field there with a test. Labels use only facts already in the case; no new numbers.
- Web copy only compresses facts already in the case fields (role, evidence, story sections): no new claims or numbers, noun phrases rather than sentences, ko ≤38 and en ≤70 characters per line (`validatePortfolioData` enforces budgets, endings and section keys).

## 3D figures

Spec: `docs/superpowers/specs/2026-10-30-3d-figures-design.md`.

- Home has no 3D figure; each case except `ai-build-lab` has one, declared as `scene3d` in `js/portfolio-data.js`. Projects cards keep their approved real images.
- `js/scene3d.js` is the shared engine (three.js r128, ported from the 2026-10 presentation decks). It injects `js/vendor/three-r128.min.js` on demand when a figure nears the viewport, keeps at most two live WebGL contexts, disables wheel zoom, lets one-finger touch scroll the page and honours `prefers-reduced-motion`. While live it shows one quiet "드래그로 회전 / Drag to rotate" hint; captions do not repeat it.
- Scenes live in `js/scenes/<name>.js`, are procedural and carry ko/en labels. The spec permits public-licence glTF, but no loader, validator rules, LICENSES.md, or models exist yet; adding one requires the spec §② glTF work. Every visible element and label must match a sentence in the case's public role, summary or evidence; do not depict robot-assisted surgery, design-stage features as finished, customer hardware CAD, partner names or internal document sources.
- Each figure shows a captured WebP poster (`assets/3d/<name>.webp`) until WebGL mounts; the poster is also the no-JS, no-WebGL and print image. These real scene captures are not the forbidden decorative SVG fallbacks.
- Steps: a scene may register `loop` and `steps` (2-6, ko/en labels, optional `planned`). Live figures show a step bar; the default is the last step held with a slow sway, a click replays that step from its `t0`, reduced-motion jumps to the step's `t1` without playback, and `capture-3d.mjs` hides the bar and shoots the last step `t1` (`--step N` for another; scenes without steps use `stillTime`). Posters therefore show the finished state.
- Look: the engine owns lighting and exposure (`LOOK`), a floor plate with contact shadow (`ground: false` for floating scenes) and the shared material library `matLib`; scenes add no lights. Step labels and scene `.lb` text share one budget: ko up to 14 characters, en up to 28, noun phrases, circled numbers on the buttons only.
- `scene3d` is web-only and excluded from the PDF source digest. Capture posters and README images with `scripts/capture-3d.mjs` (it writes its own temporary stage page; set `SCENE3D_PUPPETEER_DIR` to a node_modules folder containing puppeteer-core).

## Films

Spec: `docs/superpowers/specs/2026-12-22-project-films-design.md` (local file).

- `film` in `js/portfolio-data.js` is web-only: `path`, `poster`, `durationSeconds` (58-62) and ko/en `caption`, `alt` and `cues`. It is excluded from the PDF source digest. The case shell of a film page loads `js/film-player.js` right after `js/nav.js`.
- Files live in `assets/films/<slug>.mp4` and `<slug>.webp`: 1920×1080, H.264 with a music track, fast-start, no metadata, at most 14 MiB; the poster at most 400 KiB. Sources and licences are recorded in `assets/films/LICENSES.md`, not in `EVIDENCE_REGISTER.md`.
- Captions are never burned in. ko and en cues share the same times, stay at least 3.5 seconds and use only facts already in the case. The figure caption states that the 3D is a reconstruction with synthetic geometry.
- The film has no figure number and never autoplays; `js/local-projects.js` mutes other videos but not `[data-film]`.
- Real screens inside a film come only from approved media in `assets/projects/`, are never enlarged and keep their redactions. The factual limits of the 3D figures also apply to films.
- Production: `scripts/film/films/<slug>.py` renders frames in headless Blender, `scripts/film/music.py` synthesises the score and `scripts/film/assemble.py` writes the public files. Downloaded assets, `.blend` files and frames stay outside the repository in `D:\dev\portfolio-films\`.

## Required verification

Run all three commands after portfolio changes:

```powershell
node --test
node scripts/validate-portfolio.cjs
git diff --check
```

For layout or link changes, also run the local HTTP preview and inspect Home, News, Projects, CV, Contact, one Korean case, and one English case at wide and narrow widths. Run `node scripts/check-local-preview.cjs` against the local server to check HTTP resources and direct `file://` resolution for all localized pages and artifact links. This smoke check does not inspect layout. If the in-app browser is unavailable, record that limitation and do not silently substitute a different browser-control backend.

## Deployment

Commit and push to `main` only when deployment is intended. GitHub Pages must remain configured as **Deploy from a branch → main → / (root)**.

## Research profile maintenance

- Home selects digital-occlusion-workflow, mandibular-fracture, and surgical-navigation; Projects retains all nine cases.
- News is maintained bilingually in `js/portfolio-data.js`; preserve event-date precision and public evidence. Home shows three items chosen by `homeNews()` in `scripts/profile-home.cjs`: the newest software release (evidence path `data/news-software-sources.json`) at most once, then the newest remaining items. News groups the full list by year.
- News covers research, conferences, awards, career, activities (clubs, camps, exhibitions, overseas programmes), patent applications, and the first public release of each personal app (not every version) or public repositories. Combine an award with its corresponding presentation. Filing dates are not grant dates. Selected release and repository timestamps are recorded in `data/news-software-sources.json` and `data/news-repository-sources.json`, displayed in Asia/Seoul time.
- `node scripts/public-cv-summary.cjs --write` refreshes CV and generated Home/News content, including the Home Person JSON-LD block between the `PERSON JSON-LD` markers. Home publications/patents/awards derive from `data/public-cv.json`.
- Adding an activity event: set `PORTFOLIO_PRIVATE_ROOT` outside the repository → `node scripts/activity-media.cjs catalog` → `sheet <folder>` for owner review → `derive M###` → fill ko/en caption/alt, `eventIds`, `takenAt`, `order` and `approval: approved-public` in the private `activity-media.private.json` → add the news record (photo-only facts cite `{ path: 'data/activity-media.json', locator: 'M###' }`) and its `labels` entry in `js/local-feed.js` → `promote M###` → `node scripts/public-cv-summary.cjs --write` → `node --test`, `node scripts/validate-portfolio.cjs --private`, and `node scripts/activity-media.cjs check --sources`. M-ids are frozen by source SHA-256 in the private ledger; never renumber. Only `promote` publishes; tools never commit or push. Public schema 2 excludes original paths/hashes, capture provenance and editing parameters. Public checks work without private storage; explicit private/source checks fail when required inputs are missing. The News page is one chronological timeline grouped by year. Each record may carry a longer ko/en `post` (at most two paragraphs, News page only; `body` stays the one-line summary for Home, the static HTML and the timeline row). `js/local-feed.js` renders one compact row per event (date, 1px-border category tags, title and body clamped to two lines, links, a 56px thumbnail when the event has activity media); rows with a `post` or media are native `<details>` that open to the post and the media grid with its lightbox, and a `#news-<id>` fragment opens and scrolls to its row. There are no avatars, clamp toggles or link-preview cards.
- `sourcePdfs` pins each reviewed CV PDF SHA-256. A changed edition requires explicit content synchronization review; do not blindly update the hashes.
- `python scripts/check-cv-pdf-sync.py` compares selected PDF terms, periods, publication titles, and patent states/dates; arbitrary prose equivalence is a manual review. The validator CLI runs it (PyMuPDF required, as for PDF generation).
- Content refresh 2026-11-06: case bodies follow the 2026-11 source state (spec `docs/superpowers/specs/2026-11-06-readability-redesign-design.md` §④); project PDFs were regenerated as a set.
- The authored CV PDFs in `assets/cv/` predate this refresh; web CV `rows` may be newer than the PDFs until the next CV edition (owner decision 2026-11-06).
