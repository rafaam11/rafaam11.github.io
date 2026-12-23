(function (root, factory) {
  var i18n = root.SiteI18n;
  if (typeof module === 'object' && module.exports) i18n = require('./site-i18n.js');
  var value = factory(i18n);
  if (typeof module === 'object' && module.exports) module.exports = value;
  root.PortfolioRender = value;
  if (root.document && root.PortfolioData) {
    if (root.document.readyState === 'loading') {
      root.document.addEventListener('DOMContentLoaded', function () {
        value.mountAll(root.document, root.PortfolioData);
      });
    } else {
      value.mountAll(root.document, root.PortfolioData);
    }
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function (i18n) {
  var evidenceStates = ['verified', 'ongoing', 'prototype'];
  var lifecycleStates = ['ongoing', 'completed', 'expected', 'research'];
  var capabilityKeys = ['medical-navigation', 'registration', 'xr-engineering', 'sensor-fusion', 'ai-product-engineering'];
  var tierKeys = ['surgical-robotics', 'spatial-computing', 'xr', 'robotics', 'ai-build-lab'];
  var projectSlugs = ['surgical-navigation', 'mandibular-fracture', 'digital-occlusion-workflow', 'life-careverse', 'rtms-navigation', 'respiratory-surface-guidance', 'skadi-tracking-software', 'unmanned-forklift', 'ai-build-lab'];
  var pdfDiagramKindsBySlug = {
    'surgical-navigation': 'system-flow',
    'mandibular-fracture': 'optimization-loop',
    'life-careverse': 'sync-topology',
    'rtms-navigation': 'navigation-loop',
    'respiratory-surface-guidance': 'surface-gating-chain',
    'skadi-tracking-software': 'tracking-sdk-stack',
    'unmanned-forklift': 'sensor-convergence',
    'ai-build-lab': 'product-loop'
  };
  var blockTypes = ['text', 'list', 'system', 'evidence', 'limitation'];
  var storyLayouts = ['wide', 'grid'];
  var storyPlacements = ['before-standard', 'after-standard'];
  var storyMediaTypes = ['image', 'video'];
  var storyDirections = ['forward', 'bidirectional'];
  var storyMediaKeys = ['callouts', 'height', 'id', 'poster', 'preload', 'publicPath', 'status', 'translations', 'type', 'videoPolicy', 'width'];
  var videoPolicyKeys = [
    'codec', 'height', 'maxBytes', 'requireFastStart', 'requireNoAudio',
    'targetDurationSeconds', 'toleranceSeconds', 'width'
  ];
  var optionalVideoPolicyKeys = ['frameRate', 'pixelFormat'];
  var mediaTypes = ['video', 'image', 'repository', 'publication'];
  var leadMediaTypes = ['video', 'image', 'repository'];
  var referenceMediaTypes = ['repository', 'publication'];
  var caseLayouts = ['standard', 'product-console'];
  var consoleModuleKeys = ['desktop-app', 'api'];
  var applicationTrackKeys = ['medical', 'industrial'];
  var applicationTrackKinds = ['primary', 'extension'];
  var publicResourceTypes = ['documentation', 'product'];
  var aiBuildLabSubcaseKeys = ['llm-wiki', 'multi-cli-work', 'harness-manager', 'view-anything', 'daegu-bus', 'deck', 'bolt', 'jk-video-editor'];
  // Web-only 3D figure: { name, poster: 'assets/3d/<name>.webp', translations: { ko: { caption, alt }, en } }.
  var scene3dKeys = ['name', 'poster', 'translations'];
  var scene3dNamePattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
  // Web-only one-minute film: { path, poster, durationSeconds, ko: { caption, alt, cues: [{ start, end, text }] }, en }.
  var filmKeys = ['path', 'poster', 'durationSeconds', 'ko', 'en'];
  var filmCopyKeys = ['caption', 'alt', 'cues'];
  var filmCueKeys = ['start', 'end', 'text'];
  var filmCueBudget = { ko: 40, en: 80 };
  var filmReconstructionNote = { ko: /3D 재현/, en: /3D reconstruction/ };
  // Web-only dense case copy (`web`): noun phrases within a per-line budget; PDFs keep the long fields.
  var webCopyKeys = ['thesis', 'tags', 'brief', 'points', 'sections', 'sceneCaption', 'leadCaption'];
  var webBriefKeys = ['problem', 'did', 'result', 'team'];
  var webSectionKeys = ['items', 'owned'];
  var webLineBudget = { ko: 38, en: 70 };
  var webHeadlineBudget = { ko: 50, en: 90 };
  var webLeadCaptionBudget = { ko: 60, en: 120 };
  var webSentenceEndingPattern = /(?:습니다|입니다|합니다|했다|한다|이다)\.?$/;
  var projectTranslationFields = [
    'title', 'shortTitle', 'eyebrow', 'thesis', 'summary', 'problem', 'role', 'teamResult',
    'evidence', 'limitation', 'collaboration', 'mediaAlt', 'mediaCaption'
  ];
  var policy = {
    prohibitedPartnerPattern: /\b(?:KAERI|ANL|SNU)\b|HD현대|Hyundai|계명대|동산병원|울산대|이화여대|Genoray|제노레이|Megagen|메가젠|Hallym|한림|Argonne|서울대학교|서울대/i,
    contributionPercentagePattern: /(?:(?:contribution|ownership|owned|responsibility|role|기여(?:도)?|역할|담당)[\s\S]{0,80}\b\d{1,3}(?:\.\d+)?\s*%|\b\d{1,3}(?:\.\d+)?\s*%[\s\S]{0,80}(?:contribution|ownership|owned|responsibility|role|기여(?:도)?|역할|담당))/i,
    privateCopyPathPattern: /(?:[a-z]:[\\/]|\\\\[^\\/\s]+[\\/]|file:\/\/|\/(?:Users|home|mnt|tmp|var\/tmp)\/|(?:^|[\\/])(?:private|raw|extracted|manifest)(?=[\\/]|$)|\.(?:dcm|dicom)\b)/i,
    privateCopyPhonePattern: /(?:\+?82[- .]?(?:0)?10|010)[- .]?\d{3,4}[- .]?\d{4}/,
    privateCopyAgePattern: /(?:\b\d{1,3}(?:\s+years?\s+old|[-\s]year[-\s]old)\b|(?:만\s*)?\d{1,3}\s*세(?![가-힣]))/i,
    privateCopyAddressPattern: /(?:서울(?:특별시|시)?|부산(?:광역시|시)?|대구(?:광역시|시)?|인천(?:광역시|시)?|광주(?:광역시|시)?|대전(?:광역시|시)?|울산(?:광역시|시)?|세종(?:특별자치시|시)?)\s+[가-힣]{1,12}(?:구|군)(?![가-힣])|[가-힣]{2,12}(?:특별자치도|도|광역시|특별시)\s+[가-힣]{1,12}(?:시|군|구)(?![가-힣])|[가-힣]{2,12}(?:시|군|구)\s+[가-힣]{1,12}(?:구|읍|면|동|로|길)(?![가-힣])|[가-힣]{2,20}(?:읍|면|동|로|길)\s*\d{1,5}(?:-\d{1,5})?(?!\d)|\b\d{1,5}(?:-\d{1,5})?\s+[A-Za-z][A-Za-z0-9.'-]*(?:\s+[A-Za-z][A-Za-z0-9.'-]*){0,3}(?:-ro|-gil|\s(?:Road|Rd\.?|Street|St\.?|Avenue|Ave\.?|Boulevard|Blvd\.?|Lane|Ln\.?|Drive|Dr\.?))\s*,\s*[A-Za-z][A-Za-z.'-]*(?:-gu|-gun|-si)\s*,\s*(?:Seoul|Busan|Daegu|Incheon|Gwangju|Daejeon|Ulsan|Sejong|[A-Za-z][A-Za-z.'-]*-do)\b/i,
    privateCopyPatientPattern: /(?:\b(?:PatientName|PatientID|StudyInstanceUID|SOPInstanceUID)\b|환자(?:명|번호|ID))\s*[:=]/i
  };

  var pageCopy = {
    ko: {
      personalRole: '내 역할', teamResult: '팀 성과', period: '기간', technology: '기술',
      evidence: '근거', problem: '문제', projectOverview: '프로젝트 개요', approach: '접근', results: '결과와 근거', limits: '한계와 팀 성과',
      components: '구성', details: '자세히', pdf: 'PDF', openPdf: '사례 PDF 열기', figure: '그림', figures: '그림 모음',
      productHistory: '제품 명칭 안내', apiFlow: 'API 연결 흐름',
      publicResources: '공개 문서와 제품 정보', ownedRole: '내 역할', teamBoundary: '팀·협력자 경계', evidenceRefs: '연결 근거',
      relatedProjects: '관련 프로젝트', brief: '요약', briefProblem: '문제', briefDid: '한 일', briefResult: '결과', team: '팀', owned: '담당',
      contact: '연락처', publications: '논문', patents: '특허', awards: '수상',
      patentSummary: function (filed, registered) { return '출원 ' + filed + '건 · 등록 ' + registered + '건'; }
    },
    en: {
      personalRole: 'My role', teamResult: 'Team result', period: 'Period', technology: 'Technology',
      evidence: 'Evidence', problem: 'Problem', projectOverview: 'Project overview', approach: 'Approach', results: 'Results and evidence', limits: 'Limits and team result',
      components: 'Components', details: 'Details', pdf: 'PDF', openPdf: 'Open case PDF', figure: 'Figure', figures: 'Figures',
      productHistory: 'Product naming note', apiFlow: 'API connection flow',
      publicResources: 'Public documentation and product information', ownedRole: 'My role', teamBoundary: 'Team and partner boundary', evidenceRefs: 'Linked evidence',
      relatedProjects: 'Related projects', brief: 'Summary', briefProblem: 'Problem', briefDid: 'What I did', briefResult: 'Result', team: 'Team', owned: 'My part',
      contact: 'Contact', publications: 'Publications', patents: 'Patents', awards: 'Awards',
      patentSummary: function (filed, registered) { return filed + ' filed · ' + registered + ' registered'; }
    }
  };

  function escapeHtml(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  function localeOf(locale) {
    return i18n.normalizeLocale(locale);
  }

  function translation(record, locale) {
    var normalized = localeOf(locale);
    if (!record || !record.translations) return {};
    return record.translations[normalized] || record.translations.en || {};
  }

  function collectStrings(value, output) {
    if (typeof value === 'string') {
      output.push(value);
      return output;
    }
    if (Array.isArray(value)) {
      value.forEach(function (item) { collectStrings(item, output); });
      return output;
    }
    if (value && typeof value === 'object') {
      Object.keys(value).forEach(function (key) { collectStrings(value[key], output); });
    }
    return output;
  }

  function decodedPublicCopy(value) {
    var result = String(value == null ? '' : value);
    for (var index = 0; index < 5; index += 1) {
      var next = result
        .replace(/&#x([0-9a-f]+);?/gi, function (_, code) { return String.fromCodePoint(parseInt(code, 16)); })
        .replace(/&#([0-9]+);?/g, function (_, code) { return String.fromCodePoint(parseInt(code, 10)); })
        .replace(/&sol;?/gi, '/')
        .replace(/&bsol;?/gi, '\\');
      try { next = decodeURIComponent(next); } catch (_) { /* keep the last safe representation */ }
      if (next === result) break;
      result = next;
    }
    return result;
  }

  function projectPublicCopy(project) {
    var surfaces = [project && project.tech, project && project.translations];
    (project && project.blocks || []).forEach(function (block) { surfaces.push(block && block.translations); });
    (project && project.subcases || []).forEach(function (subcase) { surfaces.push(subcase && subcase.translations); });
    (project && project.links || []).forEach(function (link) { surfaces.push(link && link.translations); });
    surfaces.push(project && project.productHistory && project.productHistory.translations);
    (project && project.consoleModules || []).forEach(function (module) { surfaces.push(module && module.translations); });
    surfaces.push(project && project.apiFlow && project.apiFlow.translations);
    (project && project.applicationTracks || []).forEach(function (track) { surfaces.push(track && track.translations); });
    (project && project.publicResources || []).forEach(function (resource) { surfaces.push(resource && resource.translations); });
    if (project && project.scene3d) surfaces.push(project.scene3d.translations);
    if (project && project.film) surfaces.push(project.film.ko, project.film.en);
    if (project && project.web) surfaces.push(project.web);
    (project && Array.isArray(project.storySections) ? project.storySections : []).forEach(function (section) {
      surfaces.push(section && section.translations, section && section.diagram && section.diagram.translations);
      (section && Array.isArray(section.media) ? section.media : []).forEach(function (item) {
        surfaces.push(item && item.translations, item && item.poster);
      });
      (section && section.diagram && Array.isArray(section.diagram.nodes) ? section.diagram.nodes : []).forEach(function (node) { surfaces.push(node && node.translations); });
      (section && section.diagram && Array.isArray(section.diagram.edges) ? section.diagram.edges : []).forEach(function (edge) { surfaces.push(edge && edge.translations); });
    });
    surfaces.push(project && project.pdfSequence && project.pdfSequence.diagram && project.pdfSequence.diagram.translations);
    return decodedPublicCopy(collectStrings(surfaces, []).join('\n'));
  }

  function pipelinePublicSurfaces(data) {
    var pipe = data && data.pipeline;
    if (!pipe) return [];
    return [pipe.translations].concat(
      (pipe.stages || []).map(function (stage) { return stage && stage.translations; }),
      (pipe.placements || []).concat(pipe.tools || []).map(function (entry) { return entry && entry.translations; })
    );
  }

  function portfolioPublicCopy(data) {
    var surfaces = [];
    (data && data.capabilities || []).forEach(function (capability) {
      surfaces.push(capability && capability.methods, capability && capability.translations);
    });
    (data && data.tiers || []).forEach(function (tier) { surfaces.push(tier && tier.translations); });
    surfaces.push(pipelinePublicSurfaces(data));
    (data && data.projects || []).forEach(function (project) { surfaces.push(projectPublicCopy(project)); });
    // Highlights only surface `translations` here, not `href` values: an `https://` URL matches
    // the private-path pattern's `[a-z]:[\/]` clause as a false positive. Hrefs are validated separately by `isSafeProjectLink` in `highlightsErrors`.
    var highlights = data && data.highlights;
    if (highlights) {
      (highlights.publications || []).forEach(function (item) { surfaces.push(item && item.translations); });
      (highlights.patents && highlights.patents.items || []).forEach(function (item) { surfaces.push(item && item.translations); });
      (highlights.awards || []).forEach(function (item) { surfaces.push(item && item.translations); });
    }
    return decodedPublicCopy(collectStrings(surfaces, []).join('\n'));
  }

  function publicCopySafetyErrors(data) {
    var copy = portfolioPublicCopy(data);
    var addressCopy = copy.replace(/악안면 30개/g, '악안면 특징점');
    var errors = [];
    if (policy.privateCopyPathPattern.test(copy)) errors.push('Shared public data contains a private source path.');
    if (policy.privateCopyPhonePattern.test(copy)) errors.push('Shared public data contains private phone PII.');
    if (policy.privateCopyAgePattern.test(copy)) errors.push('Shared public data contains private age PII.');
    if (policy.privateCopyAddressPattern.test(addressCopy)) errors.push('Shared public data contains private address PII.');
    if (policy.privateCopyPatientPattern.test(copy)) errors.push('Shared public data contains a private patient identifier.');
    return errors;
  }

  function translatedField(record, field, locale) {
    var copy = translation(record, locale);
    return typeof copy[field] === 'string' ? copy[field] : '';
  }

  function fullyDecoded(value) {
    var decoded = value;
    try {
      for (var index = 0; index < 5; index += 1) {
        var next = decodeURIComponent(decoded);
        if (next === decoded) return decoded;
        decoded = next;
      }
    } catch (error) {
      return null;
    }
    return /%[0-9a-f]{2}/i.test(decoded) ? null : decoded;
  }

  function isSafeHttpUrl(value) {
    if (typeof value !== 'string' || value !== value.trim() || !/^https:\/\//i.test(value) || value.includes('\\')) return false;
    try {
      var url = new URL(value);
      var hostname = String(url.hostname || '').toLowerCase().replace(/^\[|\]$/g, '').replace(/\.$/, '');
      if (url.protocol !== 'https:' || url.username || url.password || !hostname ||
          hostname === 'localhost' || hostname.endsWith('.localhost') || hostname.endsWith('.local') ||
          hostname.endsWith('.internal') || hostname.endsWith('.lan')) return false;
      var ipv4 = hostname.split('.');
      if (ipv4.length === 4 && ipv4.every(function (part) { return /^\d{1,3}$/.test(part) && Number(part) <= 255; })) {
        var first = Number(ipv4[0]);
        var second = Number(ipv4[1]);
        if (first === 0 || first === 10 || first === 127 || first >= 224 ||
            (first === 100 && second >= 64 && second <= 127) ||
            (first === 169 && second === 254) ||
            (first === 172 && second >= 16 && second <= 31) ||
            (first === 192 && second === 168)) return false;
      } else if (!hostname.includes('.') || hostname === '::' || hostname === '::1' ||
          hostname.startsWith('fc') || hostname.startsWith('fd') || /^fe[89ab]/.test(hostname)) {
        return false;
      }
      var decoded = fullyDecoded((url.pathname + url.search + url.hash).replace(/\+/g, '%20'));
      if (!decoded) return false;
      var surface = decoded.replace(/\\/g, '/');
      if (/[a-z]:\//i.test(surface) || /(?:^|[^:])\/\//.test(surface) || /file:\/\//i.test(surface) ||
          /(?:^|[/])(?:users|home|tmp|onedrive)(?:[/]|$)/i.test(surface) ||
          /(?:^|[/])private[/](?:raw|extracted|manifest)(?:[/]|$)/i.test(surface) ||
          /(?:^|[/])(?:extracted|manifest)(?:[/]|$)/i.test(surface)) return false;
      return true;
    } catch (error) {
      return false;
    }
  }

  function isSafePublicPath(value) {
    if (typeof value !== 'string' || value !== value.trim() || !value) return false;
    if (/^https?:\/\//i.test(value)) return isSafeHttpUrl(value);
    if (/^[a-z][a-z0-9+.-]*:/i.test(value) || value.startsWith('/') || value.startsWith('\\') || value.includes('\\') || /[?#]/.test(value)) return false;
    var decoded = fullyDecoded(value);
    if (!decoded || /^[a-z][a-z0-9+.-]*:/i.test(decoded) || decoded.startsWith('/') || decoded.includes('\\') || /[?#]/.test(decoded)) return false;
    var segments = decoded.split('/');
    if (!decoded.startsWith('assets/') || segments.some(function (segment) { return !segment || segment === '.' || segment === '..'; })) return false;
    if (segments.some(function (segment) { return /^(?:private|raw)(?:$|[-_.])/i.test(segment); })) return false;
    return segments.join('/') === decoded;
  }

  function isSafeProjectLink(value) {
    return typeof value === 'string' && value === value.trim() && isSafeHttpUrl(value);
  }

  function publicPathname(value) {
    if (isSafeHttpUrl(value)) {
      try { return new URL(value).pathname; } catch (error) { return ''; }
    }
    return String(value || '');
  }

  function isImagePath(value) {
    return /\.(?:avif|gif|jpe?g|png|svg|webp)$/i.test(publicPathname(value));
  }

  function isVideoPath(value) {
    return /\.(?:mp4|webm)$/i.test(publicPathname(value));
  }

  function assetHref(base, publicPath) {
    var value = String(publicPath || '');
    if (!isSafePublicPath(value)) return '';
    if (/^https?:\/\//i.test(value)) return value;
    return String(base || '') + value;
  }

  function displayPeriod(period, locale) {
    var text = String(period == null ? '' : period);
    if (locale !== 'ko') return text;
    return text.replace(/ – present$/, ' – 현재');
  }

  function localizePortfolioData(data, locale) {
    var normalized = localeOf(locale);
    var source = data && typeof data === 'object' ? data : {};
    return {
      capabilities: (source.capabilities || []).map(function (capability) {
        var copy = translation(capability, normalized);
        return {
          key: capability.key,
          title: copy.title || '',
          summary: copy.summary || '',
          validation: copy.validation || '',
          methods: Array.isArray(capability.methods) ? capability.methods.slice() : []
        };
      }),
      tiers: (source.tiers || []).map(function (tier) {
        return { key: tier.key, label: translatedField(tier, 'label', normalized), slugs: Array.isArray(tier.slugs) ? tier.slugs.slice() : null };
      }),
      projects: (source.projects || []).map(function (project) {
        var copy = translation(project, normalized);
        return {
          slug: project.slug,
          tier: project.tier,
          period: copy.periodLabel || displayPeriod(project.period, normalized),
          evidenceState: project.evidenceState,
          lifecycleState: project.lifecycleState,
          statusLabel: copy.statusLabel || '',
          route: project.route,
          caseLayout: project.caseLayout,
          capabilityKeys: Array.isArray(project.capabilityKeys) ? project.capabilityKeys.slice() : [],
          tech: Array.isArray(project.tech) ? project.tech.slice() : [],
          media: project.media || {},
          pdf: project.pdf || {},
          blocks: Array.isArray(project.blocks) ? project.blocks.slice() : [],
          storySections: Array.isArray(project.storySections) ? project.storySections.slice() : [],
          relatedProjectSlugs: Array.isArray(project.relatedProjectSlugs) ? project.relatedProjectSlugs.slice() : [],
          subcases: Array.isArray(project.subcases) ? project.subcases.slice() : [],
          links: Array.isArray(project.links) ? project.links.slice() : [],
          title: copy.title || '',
          shortTitle: copy.shortTitle || copy.title || '',
          eyebrow: copy.eyebrow || '',
          thesis: copy.thesis || '',
          summary: copy.summary || '',
          problem: copy.problem || '',
          roleLabel: copy.roleLabel || '',
          role: copy.role || '',
          teamResult: copy.teamResult || '',
          evidence: copy.evidence || '',
          limitation: copy.limitation || '',
          collaboration: copy.collaboration || '',
          mediaAlt: copy.mediaAlt || '',
          mediaCaption: copy.mediaCaption || '',
          status: copy.status || ''
        };
      })
    };
  }

  function translationErrors(record, fields, label) {
    var errors = [];
    ['ko', 'en'].forEach(function (locale) {
      fields.forEach(function (field) {
        if (!record || !record.translations || !record.translations[locale] ||
            typeof record.translations[locale][field] !== 'string' || !record.translations[locale][field].trim()) {
          errors.push(label + ': missing ' + locale + ' translation for ' + field + '.');
        }
      });
    });
    return errors;
  }

  // Web-only screenshot callouts (image items): 3-5 numbered pins, x/y as 0-1 ratios of the image, short noun-phrase labels.
  var calloutBudget = { ko: 24, en: 48 };
  function calloutErrors(item, label) {
    var errors = [];
    var list = item.callouts;
    var where = label + ' callouts';
    if (item.type !== 'image') return [where + ': allowed only on image media.'];
    if (!Array.isArray(list) || list.length < 3 || list.length > 5) return [where + ': needs 3-5 entries.'];
    list.forEach(function (callout, index) {
      var at = where + ' ' + (index + 1);
      if (!callout || typeof callout !== 'object' || Array.isArray(callout) ||
          Object.keys(callout).some(function (key) { return ['n', 'x', 'y', 'translations'].indexOf(key) === -1; })) {
        errors.push(at + ': must contain only n, x, y and translations.');
        return;
      }
      if (callout.n !== index + 1) errors.push(at + ': n must run 1..' + list.length + ' in order.');
      ['x', 'y'].forEach(function (axis) {
        if (typeof callout[axis] !== 'number' || !isFinite(callout[axis]) || callout[axis] < 0 || callout[axis] > 1) errors.push(at + ': ' + axis + ' must be a number from 0 through 1.');
      });
      ['ko', 'en'].forEach(function (locale) {
        var copy = callout.translations && callout.translations[locale];
        var text = copy && typeof copy.label === 'string' ? copy.label.trim() : '';
        if (!text) { errors.push(at + ': missing ' + locale + ' label.'); return; }
        if (Array.from(text).length > calloutBudget[locale]) errors.push(at + ' ' + locale + ': "' + text + '" exceeds ' + calloutBudget[locale] + ' characters.');
        if (/\.$/.test(text) || (locale === 'ko' && webSentenceEndingPattern.test(text))) errors.push(at + ' ' + locale + ': "' + text + '" must be a noun phrase, not a sentence.');
      });
    });
    return errors;
  }

  function mediaItemErrors(item, label, allowedTypes, isPoster) {
    var errors = [];
    if (!item || typeof item !== 'object') return [label + ': media item must be an object.'];
    if (item.callouts !== undefined) errors = errors.concat(isPoster ? [label + ': callouts are not allowed on a poster.'] : calloutErrors(item, label));
    // Web-only intrinsic pixel size of an image; lets the browser reserve the frame before a lazy image loads.
    if (item.width !== undefined || item.height !== undefined) {
      if (item.type !== 'image') errors.push(label + ': width and height are allowed only on image media.');
      else if (!Number.isInteger(item.width) || item.width <= 0 || !Number.isInteger(item.height) || item.height <= 0) errors.push(label + ': image width and height must both be positive integers.');
    }
    if (typeof item.id !== 'string' || !item.id) errors.push(label + ': media item requires a stable id.');
    if (!mediaTypes.includes(item.type)) errors.push(label + ': unknown media type.');
    else if (allowedTypes && !allowedTypes.includes(item.type)) errors.push(label + ': unsupported ' + item.type + ' media type for this slot.');
    if (!['approved', 'pending-approval'].includes(item.status)) errors.push(label + ': unknown media status.');
    var hasPublicPath = typeof item.publicPath === 'string' && item.publicPath.trim().length > 0;
    if (item.status === 'pending-approval' && hasPublicPath) errors.push(label + ': pending-approval media must not declare a public path.');
    if (item.status === 'approved' && !hasPublicPath) errors.push(label + ': approved media requires a public path.');
    if (hasPublicPath && !isSafePublicPath(item.publicPath)) errors.push(label + ': unsafe public path.');
    if (item.status === 'approved' && hasPublicPath && item.type === 'repository' && !isSafeHttpUrl(item.publicPath)) {
      errors.push(label + ': repository media requires an HTTP(S) public URL.');
    }
    if (item.status === 'approved' && hasPublicPath && item.type === 'image' && !isImagePath(item.publicPath)) {
      errors.push(label + ': image media requires an image file.');
    }
    if (item.status === 'approved' && hasPublicPath && item.type === 'video' && !isVideoPath(item.publicPath)) {
      errors.push(label + ': video media requires a video file.');
    }
    if (item.preload !== undefined && (item.type !== 'video' || !['none', 'metadata'].includes(item.preload))) {
      errors.push(label + ': preload is allowed only for video as none or metadata.');
    }
    if (item.videoPolicy !== undefined) {
      var policyKeys = item.videoPolicy && typeof item.videoPolicy === 'object' && !Array.isArray(item.videoPolicy)
        ? Object.keys(item.videoPolicy).sort() : [];
      if (item.type !== 'video') errors.push(label + ': videoPolicy is allowed only for video.');
      var missingPolicyKeys = videoPolicyKeys.some(function (key) { return !policyKeys.includes(key); });
      var unknownPolicyKeys = policyKeys.some(function (key) {
        return !videoPolicyKeys.includes(key) && !optionalVideoPolicyKeys.includes(key);
      });
      if (missingPolicyKeys || unknownPolicyKeys) {
        errors.push(label + ': videoPolicy must contain all canonical keys and only supported optional keys.');
      } else {
        var videoPolicy = item.videoPolicy;
        if (videoPolicy.codec !== 'h264') errors.push(label + ': videoPolicy codec must be h264.');
        if (!Number.isInteger(videoPolicy.maxBytes) || videoPolicy.maxBytes < 1 || videoPolicy.maxBytes > 100000000) errors.push(label + ': videoPolicy maxBytes must be an integer from 1 through 100000000.');
        if (!Number.isFinite(videoPolicy.targetDurationSeconds) || videoPolicy.targetDurationSeconds <= 0) errors.push(label + ': videoPolicy targetDurationSeconds must be a finite positive number.');
        if (!Number.isFinite(videoPolicy.toleranceSeconds) || videoPolicy.toleranceSeconds < 0 || videoPolicy.toleranceSeconds > 1) errors.push(label + ': videoPolicy toleranceSeconds must be from 0 through 1.');
        ['width', 'height'].forEach(function (dimension) {
          if (!Number.isInteger(videoPolicy[dimension]) || videoPolicy[dimension] <= 0) errors.push(label + ': videoPolicy ' + dimension + ' must be a positive integer.');
        });
        if (videoPolicy.requireFastStart !== true || videoPolicy.requireNoAudio !== true) errors.push(label + ': videoPolicy requirements must both be true.');
        if (videoPolicy.frameRate !== undefined && (!Number.isInteger(videoPolicy.frameRate) || videoPolicy.frameRate <= 0)) {
          errors.push(label + ': videoPolicy frameRate must be a positive integer.');
        }
        if (videoPolicy.pixelFormat !== undefined && videoPolicy.pixelFormat !== 'yuv420p') {
          errors.push(label + ': videoPolicy pixelFormat must equal yuv420p.');
        }
      }
    }
    return errors;
  }

  function systemFlowDiagramErrors(diagram, label) {
    var errors = [];
    if (!diagram || typeof diagram !== 'object' || Array.isArray(diagram)) return [label + ': system-flow diagram must be an object.'];
    if (JSON.stringify(Object.keys(diagram).sort()) !== JSON.stringify(['boundary', 'edges', 'kind', 'nodes', 'translations'])) {
      errors.push(label + ': system-flow diagram must contain exactly boundary, edges, kind, nodes, and translations.');
    }
    if (diagram.kind !== 'system-flow') errors.push(label + ': diagram kind must be system-flow.');
    if (!['prototype', 'research-validation', 'ownership-boundary'].includes(diagram.boundary)) {
      errors.push(label + ': diagram boundary must be prototype, research-validation, or ownership-boundary.');
    }
    errors = errors.concat(translationErrors(diagram, ['title', 'caption', 'boundaryLabel'], label + ' diagram'));
    if (!Array.isArray(diagram.nodes) || diagram.nodes.length < 2) {
      errors.push(label + ': system-flow diagram requires at least two nodes.');
    }
    var nodeKeys = Array.isArray(diagram.nodes) ? diagram.nodes.map(function (node) { return node && node.key; }) : [];
    if (nodeKeys.some(function (key) { return typeof key !== 'string' || !key; }) || new Set(nodeKeys).size !== nodeKeys.length) {
      errors.push(label + ': system-flow diagram requires uniquely keyed nodes.');
    }
    (Array.isArray(diagram.nodes) ? diagram.nodes : []).forEach(function (node, index) {
      if (!node || typeof node !== 'object' || Array.isArray(node) || JSON.stringify(Object.keys(node).sort()) !== JSON.stringify(['key', 'translations'])) {
        errors.push(label + ': node ' + index + ' must contain exactly key and translations.');
      }
      errors = errors.concat(translationErrors(node, ['label', 'detail'], label + ' node ' + index));
    });
    if (!Array.isArray(diagram.edges) || diagram.edges.length === 0) {
      errors.push(label + ': system-flow diagram requires connected edges.');
    }
    var validEdges = [];
    var seenEdges = [];
    (Array.isArray(diagram.edges) ? diagram.edges : []).forEach(function (edge, index) {
      if (!edge || typeof edge !== 'object' || Array.isArray(edge) || JSON.stringify(Object.keys(edge).sort()) !== JSON.stringify(['direction', 'from', 'to', 'translations'])) {
        errors.push(label + ': edge ' + index + ' must contain exactly direction, from, to, and translations.');
      }
      if (!edge || !nodeKeys.includes(edge.from) || !nodeKeys.includes(edge.to)) {
        errors.push(label + ': edge endpoint must reference a known node.');
      } else if (edge.from === edge.to) {
        errors.push(label + ': edge self reference is not allowed.');
      } else {
        var edgeKey = edge.from + '\u0000' + edge.to;
        if (seenEdges.includes(edgeKey)) errors.push(label + ': duplicate edge is not allowed.');
        seenEdges.push(edgeKey);
        validEdges.push(edge);
      }
      if (!edge || !storyDirections.includes(edge.direction)) errors.push(label + ': edge direction must be forward or bidirectional.');
      errors = errors.concat(translationErrors(edge, ['label'], label + ' edge ' + index));
    });
    if (nodeKeys.length >= 2 && validEdges.length) {
      var neighbours = Object.fromEntries(nodeKeys.map(function (key) { return [key, []]; }));
      var indegree = Object.fromEntries(nodeKeys.map(function (key) { return [key, 0]; }));
      validEdges.forEach(function (edge) {
        neighbours[edge.from].push(edge.to);
        neighbours[edge.to].push(edge.from);
        indegree[edge.to] += 1;
      });
      var connected = [];
      var pending = [nodeKeys[0]];
      while (pending.length) {
        var current = pending.pop();
        if (connected.includes(current)) continue;
        connected.push(current);
        neighbours[current].forEach(function (next) { if (!connected.includes(next)) pending.push(next); });
      }
      if (connected.length !== nodeKeys.length) errors.push(label + ': system-flow diagram edges must connect every node.');

      var roots = nodeKeys.filter(function (key) { return indegree[key] === 0; });
      var processed = 0;
      while (roots.length) {
        var rootKey = roots.pop();
        processed += 1;
        validEdges.filter(function (edge) { return edge.from === rootKey; }).forEach(function (edge) {
          indegree[edge.to] -= 1;
          if (indegree[edge.to] === 0) roots.push(edge.to);
        });
      }
      if (processed !== nodeKeys.length) errors.push(label + ': system-flow diagram edges must remain acyclic.');
    }
    return errors;
  }

  function storySectionsErrors(project, slug) {
    if (project.storySections === undefined) return [];
    if (!Array.isArray(project.storySections) || !project.storySections.length) return [slug + ': storySections must be a non-empty array.'];
    var errors = [];
    var seenSectionKeys = [];
    var seenMediaIds = [];
    var sourceMedia = project.media || {};
    ['lead', 'poster'].forEach(function (slot) {
      if (sourceMedia[slot] && typeof sourceMedia[slot].id === 'string') seenMediaIds.push(sourceMedia[slot].id);
    });
    (Array.isArray(sourceMedia.references) ? sourceMedia.references : []).concat(Array.isArray(sourceMedia.gallery) ? sourceMedia.gallery : []).forEach(function (item) {
      if (item && typeof item.id === 'string') seenMediaIds.push(item.id);
    });
    project.storySections.forEach(function (section, sectionIndex) {
      var label = slug + ' story section ' + sectionIndex;
      if (!section || typeof section !== 'object' || Array.isArray(section)) {
        errors.push(label + ': story section must be an object.');
        return;
      }
      if (typeof section.key !== 'string' || !section.key) errors.push(label + ': story section requires a stable key.');
      if (seenSectionKeys.includes(section.key)) errors.push(label + ': duplicate story section key.');
      seenSectionKeys.push(section.key);
      if (!storyLayouts.includes(section.layout)) errors.push(label + ': unsupported story section layout.');
      if (section.placement !== undefined && !storyPlacements.includes(section.placement)) {
        errors.push(label + ': unsupported story section placement.');
      }
      ['ko', 'en'].forEach(function (locale) {
        var copy = section.translations && section.translations[locale];
        if (!copy || typeof copy.heading !== 'string' || !copy.heading.trim()) errors.push(label + ': missing ' + locale + ' story heading.');
        if (!copy || (!(typeof copy.body === 'string' && copy.body.trim()) &&
            !(Array.isArray(copy.items) && copy.items.length && copy.items.every(function (item) { return typeof item === 'string' && item.trim(); })))) {
          errors.push(label + ': missing ' + locale + ' story body or list copy.');
        }
      });
      if (section.media !== undefined && !Array.isArray(section.media)) {
        errors.push(label + ': story media must be an array.');
      }
      (Array.isArray(section.media) ? section.media : []).forEach(function (item, mediaIndex) {
        var mediaLabel = label + ' media ' + mediaIndex;
        if (!item || typeof item !== 'object' || Array.isArray(item) || Object.keys(item).some(function (key) { return !storyMediaKeys.includes(key); })) {
          errors.push(mediaLabel + ': story media contains an undeclared field.');
        }
        errors = errors.concat(mediaItemErrors(item, mediaLabel, storyMediaTypes));
        errors = errors.concat(translationErrors(item, ['caption', 'alt'], mediaLabel));
        if (item && item.status === 'approved' && (!isSafePublicPath(item.publicPath) || !item.publicPath.startsWith('assets/projects/' + slug + '/'))) {
          errors.push(mediaLabel + ': approved story media requires a repository-relative project path.');
        }
        if (item && typeof item.id === 'string') {
          if (seenMediaIds.includes(item.id)) errors.push(mediaLabel + ': duplicate story media id.');
          seenMediaIds.push(item.id);
        }
        if (item && item.poster !== undefined) {
          var posterLabel = mediaLabel + ' poster';
          errors = errors.concat(mediaItemErrors(item.poster, posterLabel, ['image'], true));
          if (item.poster && item.poster.status === 'approved' && (!isSafePublicPath(item.poster.publicPath) || !item.poster.publicPath.startsWith('assets/projects/' + slug + '/'))) {
            errors.push(posterLabel + ': approved story poster requires a repository-relative project path.');
          }
          if (item.poster && typeof item.poster.id === 'string') {
            if (seenMediaIds.includes(item.poster.id)) errors.push(posterLabel + ': duplicate story media id.');
            seenMediaIds.push(item.poster.id);
          }
        }
        if (item && item.type === 'video' && item.status === 'approved' && !isApprovedImage(item.poster)) {
          errors.push(mediaLabel + ': approved story video requires an approved image poster.');
        }
      });
      if (section.diagram !== undefined) errors = errors.concat(systemFlowDiagramErrors(section.diagram, label));
    });
    return errors;
  }

  function blockErrors(block, projectSlug) {
    var label = projectSlug + '/' + (block && block.key ? block.key : 'unknown-block');
    var errors = [];
    if (!block || typeof block !== 'object') return [label + ': block must be an object.'];
    if (typeof block.key !== 'string' || !block.key) errors.push(label + ': block requires a stable key.');
    if (!blockTypes.includes(block.type)) errors.push(label + ': unsupported block type.');
    ['ko', 'en'].forEach(function (locale) {
      var copy = block.translations && block.translations[locale];
      if (!copy || typeof copy.heading !== 'string' || !copy.heading.trim()) {
        errors.push(label + ': missing ' + locale + ' block heading.');
      } else if (block.type === 'list') {
        if (!Array.isArray(copy.items) || copy.items.length === 0 || copy.items.some(function (item) { return typeof item !== 'string' || !item.trim(); })) {
          errors.push(label + ': missing ' + locale + ' block list copy.');
        }
      } else if (typeof copy.body !== 'string' || !copy.body.trim()) {
        errors.push(label + ': missing ' + locale + ' block body.');
      }
    });
    return errors;
  }

  var galleryMaxItems = 6;
  var patentNumberPattern = /\b10-\d{4}-\d{6,}\b/;

  function galleryErrors(project, slug) {
    var gallery = project.media && project.media.gallery;
    if (gallery === undefined) return [];
    if (!Array.isArray(gallery)) return [slug + ': media gallery must be an array.'];
    var errors = [];
    if (gallery.length > galleryMaxItems) errors.push(slug + ': media gallery allows at most six items.');
    var seen = [];
    gallery.forEach(function (item, index) {
      var label = slug + ' gallery ' + index;
      errors = errors.concat(mediaItemErrors(item, label, ['image']));
      if (item && typeof item.id === 'string') {
        if (seen.includes(item.id)) errors.push(label + ': duplicate gallery id.');
        seen.push(item.id);
      }
      if (item && item.status === 'approved') errors = errors.concat(translationErrors(item, ['caption', 'alt'], label));
    });
    return errors;
  }

  function productConsoleErrors(project, slug) {
    var errors = [];
    if (project.caseLayout !== undefined && !caseLayouts.includes(project.caseLayout)) {
      errors.push(slug + ': case layout must be standard or product-console.');
      return errors;
    }
    if (project.caseLayout !== 'product-console') return errors;

    var mediaItems = [];
    if (project.media && project.media.lead) mediaItems.push(project.media.lead);
    var gallery = project.media && project.media.gallery;
    if (Array.isArray(gallery)) mediaItems = mediaItems.concat(gallery);
    if (mediaItems.length !== 5 || mediaItems.some(function (item) { return !isApprovedImage(item); })) {
      errors.push(slug + ': product-console case requires exactly five approved image media items.');
    }
    if (project.media && (project.media.video !== undefined || project.media.poster !== undefined) ||
        mediaItems.some(function (item) { return item && item.type === 'video'; })) {
      errors.push(slug + ': product-console case must not declare video or poster media.');
    }
    var approvedMediaIds = mediaItems.filter(isApprovedImage).map(function (item) { return item.id; });

    errors = errors.concat(translationErrors(project.productHistory, ['body'], slug + ' product history'));

    var modules = project.consoleModules;
    if (!Array.isArray(modules) || modules.length !== consoleModuleKeys.length ||
        JSON.stringify(modules.map(function (module) { return module && module.key; })) !== JSON.stringify(consoleModuleKeys)) {
      errors.push(slug + ': console modules must use ordered desktop-app and api keys.');
    }
    (Array.isArray(modules) ? modules : []).forEach(function (module, index) {
      var key = consoleModuleKeys[index] || (module && module.key) || String(index);
      var label = slug + ' console module ' + key;
      var evidenceIds = module && module.evidenceIds;
      if (!Array.isArray(evidenceIds) || evidenceIds.length === 0 ||
          evidenceIds.some(function (id) { return typeof id !== 'string' || !id; })) {
        errors.push(label + ': requires evidence ids.');
      } else {
        if (new Set(evidenceIds).size !== evidenceIds.length) errors.push(label + ': duplicate evidence id.');
        if (evidenceIds.some(function (id) { return !approvedMediaIds.includes(id); })) {
          errors.push(label + ': evidence ids must reference approved SKADI media.');
        }
      }
      errors = errors.concat(translationErrors(module, ['title', 'summary', 'ownedRole', 'teamBoundary'], label));
    });

    var flow = project.apiFlow;
    if (!flow || typeof flow !== 'object' || Array.isArray(flow)) {
      errors.push(slug + ': missing API flow.');
    } else {
      if (JSON.stringify(flow.nodes) !== JSON.stringify(['Application', 'DtSkadi.dll', 'OpenEx()'])) {
        errors.push(slug + ': API flow nodes must be ordered Application, DtSkadi.dll, OpenEx().');
      }
      if (JSON.stringify(flow.outcomes) !== JSON.stringify(['Ready', 'Error handled'])) {
        errors.push(slug + ': API flow outcomes must be ordered Ready and Error handled.');
      }
      if (!isSafeProjectLink(flow.changeNoteHref)) errors.push(slug + ': API flow has an unsafe change note URL.');
      errors = errors.concat(translationErrors(flow, ['title', 'summary', 'changeNoteLabel'], slug + ' API flow'));
    }

    var tracks = project.applicationTracks;
    if (!Array.isArray(tracks) || tracks.length !== applicationTrackKeys.length ||
        JSON.stringify(tracks.map(function (track) { return track && track.key; })) !== JSON.stringify(applicationTrackKeys)) {
      errors.push(slug + ': application tracks must use ordered medical and industrial keys.');
    }
    (Array.isArray(tracks) ? tracks : []).forEach(function (track, index) {
      var key = applicationTrackKeys[index] || (track && track.key) || String(index);
      var label = slug + ' application track ' + key;
      if (!track || !applicationTrackKinds.includes(track.kind) || track.kind !== applicationTrackKinds[index]) {
        errors.push(label + ': kind must be primary or extension in canonical order.');
      }
      var evidenceIds = track && track.evidenceIds;
      if (!Array.isArray(evidenceIds) || evidenceIds.length === 0 || evidenceIds.some(function (id) { return typeof id !== 'string' || !id; })) {
        errors.push(label + ': requires evidence ids.');
      } else {
        if (new Set(evidenceIds).size !== evidenceIds.length) errors.push(label + ': duplicate evidence id.');
        if (evidenceIds.some(function (id) { return !approvedMediaIds.includes(id); })) {
          errors.push(label + ': evidence ids must reference approved SKADI media.');
        }
      }
      errors = errors.concat(translationErrors(track, ['title', 'summary', 'ownedRole', 'teamBoundary'], label));
    });

    var resources = project.publicResources;
    if (!Array.isArray(resources) || resources.length !== 4) {
      errors.push(slug + ': product-console case requires exactly four public resources.');
    }
    (Array.isArray(resources) ? resources : []).forEach(function (resource, index) {
      var label = slug + ' public resource ' + index;
      if (!resource || !publicResourceTypes.includes(resource.type)) {
        errors.push(label + ': type must be documentation or product.');
      }
      if (!resource || !isSafeProjectLink(resource.href) || /(?:^|\.)github\.com$/i.test((function () {
        try { return new URL(resource.href).hostname; } catch (_) { return ''; }
      })())) {
        errors.push(label + ': unsafe public resource URL.');
      }
      errors = errors.concat(translationErrors(resource, ['title', 'description'], label));
    });
    if (/SkadiApp/i.test(projectPublicCopy(project))) errors.push(slug + ': product-console copy must not use the unverified SkadiApp name.');
    return errors;
  }

  function yearErrors(item, label) {
    return item && typeof item.year === 'string' && /^\d{4}$/.test(item.year) ? [] : [label + ': requires a four-digit year.'];
  }

  function highlightsErrors(highlights) {
    if (highlights === undefined) return [];
    if (!highlights || typeof highlights !== 'object' || Array.isArray(highlights)) return ['Portfolio highlights must be an object.'];
    var errors = [];
    if (!Array.isArray(highlights.publications) || !highlights.publications.length) errors.push('Portfolio highlights require publications.');
    (Array.isArray(highlights.publications) ? highlights.publications : []).forEach(function (item, index) {
      var label = 'highlights publication ' + index;
      errors = errors.concat(yearErrors(item, label), translationErrors(item, ['title', 'venue'], label));
      if (item && item.href !== undefined && !isSafeProjectLink(item.href)) errors.push(label + ': unsafe link.');
    });
    var patents = highlights.patents;
    if (!patents || typeof patents !== 'object' || Array.isArray(patents)) {
      errors.push('Portfolio highlights require a patents summary.');
    } else {
      if (!Number.isInteger(patents.filed) || !Number.isInteger(patents.registered) || patents.registered > patents.filed) {
        errors.push('highlights patents: filed and registered must be integers with registered <= filed.');
      }
      if (!Array.isArray(patents.items)) errors.push('highlights patents: items must be an array.');
      (Array.isArray(patents.items) ? patents.items : []).forEach(function (item, index) {
        var label = 'highlights patent ' + index;
        errors = errors.concat(yearErrors(item, label), translationErrors(item, ['title'], label));
        if (!item || !['registered', 'filed'].includes(item.status)) errors.push(label + ': status must be registered or filed.');
      });
    }
    if (!Array.isArray(highlights.awards) || !highlights.awards.length) errors.push('Portfolio highlights require awards.');
    (Array.isArray(highlights.awards) ? highlights.awards : []).forEach(function (item, index) {
      var label = 'highlights award ' + index;
      errors = errors.concat(yearErrors(item, label), translationErrors(item, ['title'], label));
    });
    if (patentNumberPattern.test(JSON.stringify(highlights))) errors.push('Portfolio highlights must not include a patent number.');
    return errors;
  }

  function resolvedPdfDiagram(project) {
    var contract = project && project.pdfSequence && project.pdfSequence.diagram;
    if (contract && typeof contract.storySectionKey === 'string') {
      var storySections = Array.isArray(project.storySections) ? project.storySections : [];
      var section = storySections.find(function (item) {
        return item && item.key === contract.storySectionKey;
      });
      return section && section.diagram ? section.diagram : null;
    }
    return contract || null;
  }

  function scene3dErrors(scene, label) {
    if (!scene || typeof scene !== 'object' || Array.isArray(scene)) return [label + ': scene3d must be an object.'];
    var errors = [];
    if (Object.keys(scene).some(function (key) { return scene3dKeys.indexOf(key) === -1; })) {
      errors.push(label + ': scene3d allows only name, poster, and translations.');
    }
    if (typeof scene.name !== 'string' || !scene3dNamePattern.test(scene.name)) {
      errors.push(label + ': scene3d name must be a lowercase slug.');
    } else if (scene.poster !== 'assets/3d/' + scene.name + '.webp' || !isSafePublicPath(scene.poster)) {
      errors.push(label + ': scene3d poster must be assets/3d/' + scene.name + '.webp.');
    }
    return errors.concat(translationErrors(scene, ['caption', 'alt'], label + ' scene3d'));
  }

  function filmErrors(film, slug) {
    var label = slug + ' film';
    if (!film || typeof film !== 'object' || Array.isArray(film)) return [label + ': must be an object.'];
    var errors = [];
    function onlyKeys(value, allowed) { return Object.keys(value).every(function (key) { return allowed.indexOf(key) !== -1; }); }
    if (!onlyKeys(film, filmKeys)) errors.push(label + ': allows only ' + filmKeys.join(', ') + '.');
    if (film.path !== 'assets/films/' + slug + '.mp4') errors.push(label + ': path must be assets/films/' + slug + '.mp4.');
    if (film.poster !== 'assets/films/' + slug + '.webp') errors.push(label + ': poster must be assets/films/' + slug + '.webp.');
    if (!Number.isFinite(film.durationSeconds) || film.durationSeconds < 58 || film.durationSeconds > 62) errors.push(label + ': durationSeconds must be 58-62.');
    ['ko', 'en'].forEach(function (locale) {
      var copy = film[locale];
      if (!copy || typeof copy !== 'object' || !onlyKeys(copy, filmCopyKeys)) {
        errors.push(label + ' ' + locale + ': must contain only ' + filmCopyKeys.join(', ') + '.');
        return;
      }
      ['caption', 'alt'].forEach(function (key) {
        if (typeof copy[key] !== 'string' || !copy[key].trim()) errors.push(label + ' ' + locale + ': missing ' + key + '.');
      });
      if (!filmReconstructionNote[locale].test(copy.caption || '')) errors.push(label + ' ' + locale + ': caption must state that the 3D is a reconstruction.');
      if (!Array.isArray(copy.cues) || !copy.cues.length) {
        errors.push(label + ' ' + locale + ': cues must be a nonempty array.');
        return;
      }
      var previousEnd = 0;
      copy.cues.forEach(function (cue, index) {
        var name = label + ' ' + locale + ' cue ' + (index + 1);
        if (!cue || typeof cue !== 'object' || !onlyKeys(cue, filmCueKeys) || !Number.isFinite(cue.start) || !Number.isFinite(cue.end)) {
          errors.push(name + ': must be { start, end, text }.');
          return;
        }
        if (typeof cue.text !== 'string' || !cue.text.trim() || cue.text.length > filmCueBudget[locale]) errors.push(name + ': text must be 1-' + filmCueBudget[locale] + ' characters.');
        if (cue.end - cue.start < 3.5 - 1e-6) errors.push(name + ': must stay on screen for at least 3.5 seconds.');
        if (cue.start < previousEnd || cue.end > film.durationSeconds) errors.push(name + ': overlaps the previous cue or runs past the film.');
        previousEnd = cue.end;
      });
    });
    function times(locale) {
      return JSON.stringify((film[locale] && Array.isArray(film[locale].cues) ? film[locale].cues : []).map(function (cue) { return cue && [cue.start, cue.end]; }));
    }
    if (times('ko') !== times('en')) errors.push(label + ': ko and en cues must share the same times.');
    return errors;
  }

  function webErrors(project, slug) {
    var web = project.web;
    var label = slug + ' web';
    if (!web || typeof web !== 'object' || Array.isArray(web)) return [label + ': must be an object.'];
    var errors = [];
    if (JSON.stringify(Object.keys(web).sort()) !== JSON.stringify(['en', 'ko'])) errors.push(label + ': must contain exactly ko and en.');
    var isConsole = project.caseLayout === 'product-console';
    // Story layouts key sections by storySections; the product console by history, its modules, and its application tracks.
    var sectionKeys = isConsole
      ? ['history'].concat((project.consoleModules || []).concat(project.applicationTracks || []).map(function (record) { return record && record.key; }))
      : (Array.isArray(project.storySections) ? project.storySections : []).map(function (section) { return section && section.key; });
    ['ko', 'en'].forEach(function (locale) {
      var copy = web[locale];
      var where = label + ' ' + locale;
      if (!copy || typeof copy !== 'object' || Array.isArray(copy)) { errors.push(where + ': must be an object.'); return; }
      if (Object.keys(copy).some(function (key) { return webCopyKeys.indexOf(key) === -1; })) errors.push(where + ': allows only ' + webCopyKeys.join(', ') + '.');
      function line(value, name, budget) {
        if (typeof value !== 'string' || !value.trim()) { errors.push(where + ' ' + name + ': lines must be non-empty strings.'); return; }
        if (Array.from(value).length > budget) errors.push(where + ' ' + name + ': "' + value + '" exceeds ' + budget + ' characters.');
        if (/\.$/.test(value.trim()) || (locale === 'ko' && webSentenceEndingPattern.test(value.trim()))) {
          errors.push(where + ' ' + name + ': "' + value + '" must be a noun phrase, not a sentence.');
        }
      }
      function lines(value, name, min, max) {
        if (!Array.isArray(value) || value.length < min || value.length > max) { errors.push(where + ' ' + name + ': needs ' + min + '–' + max + ' lines.'); return; }
        value.forEach(function (item) { line(item, name, webLineBudget[locale]); });
      }
      if (copy.thesis !== undefined) line(copy.thesis, 'thesis', webHeadlineBudget[locale]);
      if (copy.sceneCaption !== undefined) line(copy.sceneCaption, 'sceneCaption', webHeadlineBudget[locale]);
      if (copy.leadCaption !== undefined) line(copy.leadCaption, 'leadCaption', webLeadCaptionBudget[locale]);
      lines(copy.tags, 'tags', 3, 6);
      var brief = copy.brief;
      if (!brief || typeof brief !== 'object' || Array.isArray(brief)) {
        errors.push(where + ' brief: must be an object.');
      } else {
        if (Object.keys(brief).some(function (key) { return webBriefKeys.indexOf(key) === -1; })) errors.push(where + ' brief: allows only ' + webBriefKeys.join(', ') + '.');
        ['problem', 'did', 'result'].forEach(function (key) { lines(brief[key], 'brief.' + key, 1, 3); });
        if (brief.team !== undefined) lines(brief.team, 'brief.team', 0, 3);
      }
      if (copy.points !== undefined) lines(copy.points, 'points', 3, 6);
      if (copy.sections !== undefined) {
        if (!copy.sections || typeof copy.sections !== 'object' || Array.isArray(copy.sections)) {
          errors.push(where + ' sections: must be an object.');
        } else {
          Object.keys(copy.sections).forEach(function (key) {
            if (sectionKeys.indexOf(key) === -1) errors.push(where + ' sections: unknown ' + (isConsole ? 'console' : 'story') + ' section ' + key + '.');
            var section = copy.sections[key];
            if (!section || typeof section !== 'object' || Array.isArray(section)) {
              errors.push(where + ' sections.' + key + ': must be an object.');
            } else if (section.hidden !== undefined) {
              // hidden: true drops a story section from the dense page; it carries no copy of its own.
              if (section.hidden !== true || Object.keys(section).length !== 1) errors.push(where + ' sections.' + key + ': hidden must be true and stand alone.');
              if (isConsole) errors.push(where + ' sections.' + key + ': product-console sections cannot be hidden.');
            } else if (Object.keys(section).some(function (name) { return webSectionKeys.indexOf(name) === -1; })) {
              errors.push(where + ' sections.' + key + ': allows only ' + webSectionKeys.join(', ') + '.');
            } else {
              lines(section.items, 'sections.' + key, 1, 8);
              if (section.owned !== undefined) line(section.owned, 'sections.' + key + '.owned', webHeadlineBudget[locale]);
            }
          });
        }
      }
    });
    var text = decodedPublicCopy(collectStrings(web, []).join('\n'));
    if (policy.contributionPercentagePattern.test(text)) errors.push(label + ': contains a contribution percentage.');
    if (policy.prohibitedPartnerPattern.test(text)) errors.push(label + ': contains a nonpublic partner name.');
    return errors;
  }

  var pipelineBudgets = { title: { ko: 14, en: 40 }, blurb: { ko: 38, en: 70 }, chip: { ko: 14, en: 32 }, label: { ko: 14, en: 40 }, tools: { ko: 14, en: 40 } };

  function pipelineErrors(data) {
    var errors = [];
    var pipe = data && data.pipeline;
    if (!pipe || typeof pipe !== 'object' || Array.isArray(pipe)) return ['pipeline: must be an object.'];
    function text(record, locale, key, kind, where) {
      var value = record && record.translations && record.translations[locale] && record.translations[locale][key];
      if (typeof value !== 'string' || !value.trim()) { errors.push(where + ' ' + locale + ' ' + key + ': must be a non-empty string.'); return; }
      var budget = pipelineBudgets[kind][locale];
      if (Array.from(value).length > budget) errors.push(where + ' ' + locale + ' ' + key + ': "' + value + '" exceeds ' + budget + ' characters.');
      if (/\.$/.test(value.trim()) || (locale === 'ko' && webSentenceEndingPattern.test(value.trim()))) {
        errors.push(where + ' ' + locale + ' ' + key + ': "' + value + '" must be a noun phrase, not a sentence.');
      }
    }
    ['ko', 'en'].forEach(function (locale) {
      text(pipe, locale, 'label', 'label', 'pipeline');
      text(pipe, locale, 'tools', 'tools', 'pipeline');
    });
    var stages = Array.isArray(pipe.stages) ? pipe.stages : [];
    if (stages.length !== 5) errors.push('pipeline: stages must contain exactly 5 entries.');
    var ids = [];
    stages.forEach(function (stage, index) {
      var where = 'pipeline stage ' + (index + 1);
      if (!stage || stage.n !== index + 1) errors.push(where + ': n must be ' + (index + 1) + '.');
      if (!stage) return;
      if (typeof stage.id !== 'string' || !stage.id) errors.push(where + ': id must be a non-empty string.');
      else if (ids.indexOf(stage.id) !== -1) errors.push(where + ': duplicate id ' + stage.id + '.');
      ids.push(stage.id);
      if (stage.thumb !== 'assets/pipeline/stage-' + stage.n + '.webp') errors.push(where + ': thumb must be assets/pipeline/stage-' + stage.n + '.webp.');
      ['ko', 'en'].forEach(function (locale) {
        text(stage, locale, 'title', 'title', where);
        text(stage, locale, 'blurb', 'blurb', where);
      });
    });
    var seen = {};
    function claim(slug, where) {
      if (seen[slug]) errors.push(where + ': project ' + slug + ' is placed more than once.');
      seen[slug] = true;
    }
    (Array.isArray(pipe.placements) ? pipe.placements : []).forEach(function (placement) {
      var slug = placement && placement.slug;
      var where = 'pipeline placement ' + slug;
      claim(slug, where);
      var spans = placement && placement.spans;
      var ok = Array.isArray(spans) && spans.length > 0 && spans.every(function (n, i) {
        return Number.isInteger(n) && n >= 1 && n <= 5 && (i === 0 || n > spans[i - 1]);
      });
      if (!ok) errors.push(where + ': spans must be ascending unique integers within 1..5.');
      if (!Array.isArray(spans) || spans.indexOf(placement.primary) === -1) errors.push(where + ': primary must be one of spans.');
      ['ko', 'en'].forEach(function (locale) { text(placement, locale, 'chip', 'chip', where); });
    });
    (Array.isArray(pipe.tools) ? pipe.tools : []).forEach(function (tool) {
      var where = 'pipeline tool ' + (tool && tool.slug);
      claim(tool && tool.slug, where);
      ['ko', 'en'].forEach(function (locale) { text(tool, locale, 'chip', 'chip', where); });
    });
    var projects = Array.isArray(data.projects) ? data.projects : [];
    projects.forEach(function (project) {
      if (!seen[project.slug]) errors.push('pipeline: project ' + project.slug + ' is missing from placements and tools.');
    });
    Object.keys(seen).forEach(function (slug) {
      if (!projects.some(function (project) { return project.slug === slug; })) errors.push('pipeline: unknown project ' + slug + '.');
    });
    return errors;
  }

  function validatePortfolioData(data) {
    var errors = [];
    if (!data || typeof data !== 'object') return ['Portfolio data must be an object.'];

    if (!Array.isArray(data.capabilities) || data.capabilities.length !== capabilityKeys.length) {
      errors.push('Portfolio data must contain exactly five capabilities.');
    } else {
      if (JSON.stringify(data.capabilities.map(function (capability) { return capability && capability.key; })) !== JSON.stringify(capabilityKeys)) {
        errors.push('Portfolio capabilities must use the known ordered keys.');
      }
      data.capabilities.forEach(function (capability) {
        var label = capability && capability.key ? capability.key : 'unknown-capability';
        errors = errors.concat(translationErrors(capability, ['title', 'summary', 'validation', 'cardSummary', 'cardValidation'], label));
        if (!Array.isArray(capability && capability.methods) || capability.methods.length === 0 || capability.methods.some(function (method) { return typeof method !== 'string' || !method; })) {
          errors.push(label + ': missing implementation-derived methods.');
        }
      });
    }

    if (!Array.isArray(data.tiers) || data.tiers.length !== tierKeys.length) {
      errors.push('Portfolio data must contain exactly five tiers.');
    } else {
      if (JSON.stringify(data.tiers.map(function (tier) { return tier && tier.key; })) !== JSON.stringify(tierKeys)) {
        errors.push('Portfolio tiers must use the known ordered keys.');
      }
      data.tiers.forEach(function (tier) {
        errors = errors.concat(translationErrors(tier, ['label'], tier && tier.key ? tier.key : 'unknown-tier'));
        // Optional explicit order: it must list exactly the cases that belong to the tier.
        if (tier && tier.slugs !== undefined) {
          var members = (Array.isArray(data.projects) ? data.projects : []).filter(function (project) { return project && project.tier === tier.key; }).map(function (project) { return project.slug; });
          if (!Array.isArray(tier.slugs) || JSON.stringify(tier.slugs.slice().sort()) !== JSON.stringify(members.slice().sort())) {
            errors.push(tier.key + ': tier slugs must list exactly the cases in the tier.');
          }
        }
      });
    }

    if (!Array.isArray(data.projects) || data.projects.length !== projectSlugs.length) {
      errors.push('Portfolio data must contain exactly nine projects.');
    } else {
      if (JSON.stringify(data.projects.map(function (project) { return project && project.slug; })) !== JSON.stringify(projectSlugs)) {
        errors.push('Portfolio projects must use the known ordered slugs.');
      }
      var seenSlugs = [];
      var seenPdfDiagramKinds = [];
      var seenSceneNames = [];
      data.projects.forEach(function (project) {
        var slug = project && project.slug ? project.slug : 'unknown-project';
        if (!project || typeof project !== 'object') {
          errors.push(slug + ': project record must be an object.');
          return;
        }
        if (seenSlugs.includes(slug)) errors.push(slug + ': duplicate slug.');
        seenSlugs.push(slug);
        ['slug', 'tier', 'period', 'evidenceState', 'lifecycleState', 'route'].forEach(function (field) {
          if (typeof project[field] !== 'string' || !project[field]) errors.push(slug + ': missing required string ' + field + '.');
        });
        if (!tierKeys.includes(project.tier)) errors.push(slug + ': unknown tier.');
        if (!evidenceStates.includes(project.evidenceState)) errors.push(slug + ': unknown evidence state.');
        if (!lifecycleStates.includes(project.lifecycleState)) errors.push(slug + ': unknown lifecycle state.');
        if (project.route !== 'projects/' + slug + '/') errors.push(slug + ': invalid project route.');
        if (!Array.isArray(project.capabilityKeys) || project.capabilityKeys.length === 0) {
          errors.push(slug + ': missing capability mappings.');
        } else if (project.capabilityKeys.some(function (key) { return !capabilityKeys.includes(key); })) {
          errors.push(slug + ': unknown capability mapping.');
        }
        if (!Array.isArray(project.tech) || project.tech.length === 0 || project.tech.some(function (technology) { return typeof technology !== 'string' || !technology.trim(); })) {
          errors.push(slug + ': missing technologies.');
        }
        errors = errors.concat(translationErrors(project, projectTranslationFields, slug));
        ['roleLabel', 'periodLabel', 'statusLabel'].forEach(function (field) {
          var declared = ['ko', 'en'].some(function (locale) {
            return project.translations && project.translations[locale] && project.translations[locale][field] !== undefined;
          });
          if (declared) errors = errors.concat(translationErrors(project, [field], slug));
        });
        ['ko', 'en'].forEach(function (locale) {
          var copy = project.translations && project.translations[locale];
          if (copy && copy.role === copy.teamResult) errors.push(slug + ': ' + locale + ' role and team result must remain separate.');
        });
        if (!project.pdf || typeof project.pdf !== 'object') {
          errors.push(slug + ': missing PDF paths.');
        } else {
          ['ko', 'en'].forEach(function (locale) {
            if (project.pdf[locale] !== 'assets/pdfs/' + slug + '-' + locale + '.pdf') errors.push(slug + ': invalid ' + locale + ' PDF path.');
          });
        }
        if (!project.media || !project.media.lead) {
          errors.push(slug + ': missing lead media declaration.');
        } else {
          errors = errors.concat(mediaItemErrors(project.media.lead, slug + ' lead', leadMediaTypes));
          if (project.media.video) errors = errors.concat(mediaItemErrors(project.media.video, slug + ' video', ['video']));
          if (project.media.poster) errors = errors.concat(mediaItemErrors(project.media.poster, slug + ' poster', ['image'], true));
          if (project.media.references !== undefined && !Array.isArray(project.media.references)) {
            errors.push(slug + ': media references must be an array.');
          } else {
            (project.media.references || []).forEach(function (item, index) {
              errors = errors.concat(mediaItemErrors(item, slug + ' reference ' + index, referenceMediaTypes));
            });
          }
          errors = errors.concat(galleryErrors(project, slug));
        }
        var hasStorySections = Array.isArray(project.storySections) && project.storySections.length > 0;
        var storyErrors = storySectionsErrors(project, slug);
        errors = errors.concat(storyErrors);
        errors = errors.concat(productConsoleErrors(project, slug));
        if ((!hasStorySections || storyErrors.length > 0) && (!Array.isArray(project.blocks) || project.blocks.length === 0)) {
          errors.push(slug + ': missing structural blocks.');
        } else if (Array.isArray(project.blocks)) {
          project.blocks.forEach(function (block) { errors = errors.concat(blockErrors(block, slug)); });
        }
        var sequence = project.pdfSequence;
        if (!sequence || typeof sequence !== 'object' || Array.isArray(sequence)) {
          errors.push(slug + ': missing PDF sequence contract.');
        } else {
          var mediaIds = [];
          if (project.media && typeof project.media === 'object') {
            ['lead', 'video', 'poster'].forEach(function (slot) {
              if (project.media[slot] && typeof project.media[slot].id === 'string') mediaIds.push(project.media[slot].id);
            });
            (Array.isArray(project.media.references) ? project.media.references : []).forEach(function (item) {
              if (item && typeof item.id === 'string') mediaIds.push(item.id);
            });
          }
          if (typeof sequence.evidenceId !== 'string' || !sequence.evidenceId ||
              !project.media || !project.media.lead || sequence.evidenceId !== project.media.lead.id ||
              !mediaIds.includes(sequence.evidenceId)) {
            errors.push(slug + ': PDF sequence evidenceId must reference the canonical lead media.');
          }
          var diagram = resolvedPdfDiagram(project);
          if (hasStorySections) {
            var storyKeys = project.storySections.map(function (section) { return section && section.key; });
            if (!Array.isArray(sequence.middle) || sequence.middle.length !== 4 ||
                sequence.middle.some(function (key) { return typeof key !== 'string' || !key; }) ||
                new Set(sequence.middle).size !== 4 || sequence.middle.some(function (key) { return !storyKeys.includes(key); })) {
              errors.push(slug + ': story PDF sequence must reference exactly four distinct known story sections.');
            }
            var hasSingularDiagram = sequence.diagram !== undefined;
            var hasDiagramArray = sequence.diagrams !== undefined;
            if (hasSingularDiagram && hasDiagramArray) {
              errors.push(slug + ': story PDF sequence must never declare both diagram and diagrams.');
            }
            var expectedStorySequenceKeys = hasDiagramArray && !hasSingularDiagram
              ? ['diagrams', 'evidenceId', 'figureIds', 'middle']
              : ['diagram', 'evidenceId', 'figureIds', 'middle'];
            if (JSON.stringify(Object.keys(sequence).sort()) !== JSON.stringify(expectedStorySequenceKeys)) {
              errors.push(slug + ': story PDF sequence must contain exactly middle, evidenceId, figureIds, and one of diagram or diagrams.');
            }
            if (!hasSingularDiagram && !hasDiagramArray) {
              errors.push(slug + ': story PDF sequence requires diagram or diagrams.');
            }
            if (hasDiagramArray && (!Array.isArray(sequence.diagrams) || sequence.diagrams.length === 0)) {
              errors.push(slug + ': story PDF sequence diagrams must be a non-empty array.');
            }
            var diagramContracts = hasDiagramArray && Array.isArray(sequence.diagrams)
              ? sequence.diagrams
              : (hasSingularDiagram ? [sequence.diagram] : []);
            var referencedStoryKeys = [];
            diagramContracts.forEach(function (contract, index) {
              var diagramLabel = slug + ' story PDF sequence diagram ' + index;
              if (!contract || typeof contract !== 'object' || Array.isArray(contract) ||
                  JSON.stringify(Object.keys(contract).sort()) !== JSON.stringify(['storySectionKey']) ||
                  typeof contract.storySectionKey !== 'string' || !contract.storySectionKey) {
                errors.push(diagramLabel + ': must contain exactly one storySectionKey.');
                return;
              }
              if (referencedStoryKeys.includes(contract.storySectionKey)) {
                errors.push(slug + ': story PDF sequence contains a duplicate diagram reference.');
              }
              referencedStoryKeys.push(contract.storySectionKey);
              var storySection = project.storySections.find(function (section) {
                return section && section.key === contract.storySectionKey;
              });
              if (!storySection || !storySection.diagram || storySection.diagram.kind !== 'system-flow') {
                errors.push(diagramLabel + ': does not resolve to a known story section containing a system-flow diagram.');
              }
            });
            if (hasSingularDiagram && (!diagram || diagram.kind !== 'system-flow')) {
              errors.push(slug + ': story PDF sequence diagram must resolve to the expected system-flow section.');
            }
            var approvedStoryMediaIds = [];
            project.storySections.forEach(function (section) {
              (Array.isArray(section && section.media) ? section.media : []).forEach(function (item) {
                if ((isApprovedImage(item) || isApprovedVideo(item)) && typeof item.id === 'string') approvedStoryMediaIds.push(item.id);
              });
            });
            if (!Array.isArray(sequence.figureIds) || sequence.figureIds.length < 1 || sequence.figureIds.length > 6 ||
                sequence.figureIds.some(function (id) { return typeof id !== 'string' || !id; }) || new Set(sequence.figureIds).size !== sequence.figureIds.length ||
                sequence.figureIds.some(function (id) { return !approvedStoryMediaIds.includes(id); })) {
              errors.push(slug + ': story PDF sequence figureIds must contain one through six unique approved story media ids.');
            }
          } else {
            if (JSON.stringify(Object.keys(sequence).sort()) !== JSON.stringify(['diagram', 'evidenceId', 'middle'])) {
              errors.push(slug + ': PDF sequence must contain exactly middle, evidenceId, and diagram.');
            }
            var blockKeys = Array.isArray(project.blocks) ? project.blocks.map(function (block) { return block && block.key; }) : [];
            if (!Array.isArray(sequence.middle) || sequence.middle.length !== 4 ||
                sequence.middle.some(function (key) { return typeof key !== 'string' || !key; }) ||
                new Set(sequence.middle).size !== 4 ||
                sequence.middle.some(function (key) { return !blockKeys.includes(key); })) {
              errors.push(slug + ': PDF sequence must reference exactly four distinct known middle blocks.');
            }
            if (!diagram || typeof diagram !== 'object' || Array.isArray(diagram)) {
              errors.push(slug + ': missing PDF sequence diagram contract.');
            } else {
            if (JSON.stringify(Object.keys(diagram).sort()) !== JSON.stringify(['kind', 'translations'])) {
              errors.push(slug + ': PDF sequence diagram must contain exactly kind and translations.');
            }
            var expectedLegacyKind = slug === 'surgical-navigation' ? 'coordinate-chain' : pdfDiagramKindsBySlug[slug];
            if (diagram.kind !== expectedLegacyKind) errors.push(slug + ': invalid PDF sequence diagram kind.');
            if (!diagram.translations || typeof diagram.translations !== 'object' || Array.isArray(diagram.translations) ||
                JSON.stringify(Object.keys(diagram.translations).sort()) !== JSON.stringify(['en', 'ko'])) {
              errors.push(slug + ': PDF sequence diagram translations must contain exactly ko and en.');
            } else {
              ['ko', 'en'].forEach(function (locale) {
                var diagramCopy = diagram.translations[locale];
                if (!diagramCopy || typeof diagramCopy !== 'object' || Array.isArray(diagramCopy) ||
                    JSON.stringify(Object.keys(diagramCopy).sort()) !== JSON.stringify(['nodes', 'title']) ||
                    typeof diagramCopy.title !== 'string' || !diagramCopy.title.trim() ||
                    !Array.isArray(diagramCopy.nodes) || diagramCopy.nodes.length !== 4 ||
                    diagramCopy.nodes.some(function (node) { return typeof node !== 'string' || !node.trim(); })) {
                  errors.push(slug + ': ' + locale + ' PDF sequence diagram requires a title and exactly four nodes.');
                }
              });
            }
            }
          }
          if (!hasStorySections && diagram && typeof diagram.kind === 'string') {
            if (seenPdfDiagramKinds.includes(diagram.kind)) errors.push(slug + ': PDF sequence diagram kind must be unique.');
            seenPdfDiagramKinds.push(diagram.kind);
          }
        }
        if (project.links !== undefined && !Array.isArray(project.links)) {
          errors.push(slug + ': project links must be an array.');
        } else {
          (project.links || []).forEach(function (link, index) {
            var label = slug + ' link ' + index;
            if (!link || typeof link !== 'object' || !isSafeProjectLink(link.href)) errors.push(label + ': unsafe project link.');
            errors = errors.concat(translationErrors(link, ['label'], label));
          });
        }
        if (project.scene3d !== undefined) {
          errors = errors.concat(scene3dErrors(project.scene3d, slug));
          if (project.scene3d && typeof project.scene3d.name === 'string') {
            if (seenSceneNames.includes(project.scene3d.name)) errors.push(slug + ': duplicate scene3d name.');
            seenSceneNames.push(project.scene3d.name);
          }
        }
        if (project.film !== undefined) errors = errors.concat(filmErrors(project.film, slug));
        if (project.web !== undefined) errors = errors.concat(webErrors(project, slug));
        if (slug === 'ai-build-lab') {
          if (!Array.isArray(project.subcases) || project.subcases.length !== aiBuildLabSubcaseKeys.length) {
            errors.push(slug + ': must contain exactly ' + aiBuildLabSubcaseKeys.length + ' subcases.');
          } else {
            if (JSON.stringify(project.subcases.map(function (subcase) { return subcase && subcase.key; })) !== JSON.stringify(aiBuildLabSubcaseKeys)) {
              errors.push(slug + ': subcases must use the known ordered subcase keys.');
            }
            project.subcases.forEach(function (subcase) {
              errors = errors.concat(translationErrors(subcase, ['title', 'summary'], subcase && subcase.key ? subcase.key : slug + ' unknown-subcase'));
            });
          }
        }
      });
      var canonicalSlugs = data.projects.map(function (project) { return project && project.slug; });
      data.projects.forEach(function (project) {
        if (!project || project.relatedProjectSlugs === undefined) return;
        var slug = project.slug || 'unknown-project';
        if (!Array.isArray(project.relatedProjectSlugs)) {
          errors.push(slug + ': relatedProjectSlugs must be an array.');
          return;
        }
        if (project.relatedProjectSlugs.some(function (relatedSlug) { return typeof relatedSlug !== 'string' || !relatedSlug; })) {
          errors.push(slug + ': related project slugs must be non-empty strings.');
        }
        if (new Set(project.relatedProjectSlugs).size !== project.relatedProjectSlugs.length) {
          errors.push(slug + ': duplicate related project reference.');
        }
        if (project.relatedProjectSlugs.includes(slug)) errors.push(slug + ': related project self reference is not allowed.');
        if (project.relatedProjectSlugs.some(function (relatedSlug) { return !canonicalSlugs.includes(relatedSlug); })) {
          errors.push(slug + ': unknown related project reference.');
        }
      });
    }

    errors = errors.concat(pipelineErrors(data));
    errors = errors.concat(highlightsErrors(data.highlights));
    errors = errors.concat(publicCopySafetyErrors(data));
    var serialized = JSON.stringify(data);
    if (policy.contributionPercentagePattern.test(serialized)) errors.push('Shared data contains a contribution percentage.');
    if (policy.prohibitedPartnerPattern.test(serialized)) errors.push('Shared data contains a nonpublic partner name.');
    return errors;
  }

  function validProjects(data, locale) {
    if (validatePortfolioData(data).length) return [];
    return localizePortfolioData(data, locale).projects.filter(function (project) {
      return project.slug && project.title && project.summary && project.role && project.teamResult &&
        project.evidence && project.limitation && evidenceStates.includes(project.evidenceState) &&
        lifecycleStates.includes(project.lifecycleState);
    });
  }

  function stateLabel(state, locale) {
    var normalized = localeOf(locale);
    return (i18n.ui[normalized].portfolio.evidenceStates || {})[state] || state;
  }

  function projectStateLabel(project, locale) {
    if (project && typeof project.statusLabel === 'string' && project.statusLabel.trim()) {
      return project.statusLabel.trim();
    }
    var states = [project.evidenceState, project.lifecycleState].filter(function (state, index, values) {
      return state && values.indexOf(state) === index;
    });
    return states.map(function (state) { return stateLabel(state, locale); }).join(' · ');
  }

  function isApprovedImage(item) {
    return Boolean(item && item.type === 'image' && item.status === 'approved' &&
      isSafePublicPath(item.publicPath) && isImagePath(item.publicPath));
  }

  function isApprovedVideo(item) {
    return Boolean(item && item.type === 'video' && item.status === 'approved' &&
      isSafePublicPath(item.publicPath) && isVideoPath(item.publicPath));
  }

  function thumbnailItem(project) {
    var media = project.media && project.media.lead ? project.media.lead : {};
    var posterItem = project.media && project.media.poster;
    if (isApprovedImage(media)) return media;
    if (isApprovedVideo(media) && isApprovedImage(posterItem)) return posterItem;
    return null;
  }

  function figureHtml(visual, label, caption, extraClass, extraAttributes) {
    return '<figure class="sc-figure' + (extraClass ? ' ' + extraClass : '') + '" data-media-status="approved"' + (extraAttributes || '') + '>' + visual +
      '<figcaption><span class="sc-figure__label">' + escapeHtml(label) + '</span> ' + escapeHtml(caption) + '</figcaption></figure>';
  }

  // Numbered 3D figure: the captured poster stays until js/scene3d.js mounts WebGL into .view3d.
  function scene3dFigureHtml(scene, locale, base, figureNumber, captionOverride, eager) {
    if (!scene || typeof scene !== 'object' || typeof scene.name !== 'string' || !scene3dNamePattern.test(scene.name) ||
        scene.poster !== 'assets/3d/' + scene.name + '.webp' || !isSafePublicPath(scene.poster)) return '';
    var normalized = localeOf(locale);
    var sceneCopy = translation(scene, normalized);
    if (!sceneCopy.caption || !sceneCopy.alt) return '';
    var visual = '<div class="view3d" data-scene="' + escapeHtml(scene.name) + '"><img src="' + escapeHtml(assetHref(base, scene.poster)) +
      '" alt="' + escapeHtml(sceneCopy.alt) + '" width="1600" height="1000"' + (eager ? '' : ' loading="lazy"') + ' decoding="async"></div>';
    return figureHtml(visual, pageCopy[normalized].figure + ' ' + figureNumber + '.', captionOverride || sceneCopy.caption, 'sc-figure3d', ' data-scene3d="' + escapeHtml(scene.name) + '"');
  }

  // One-minute film directly under the case header. It carries no figure number, so "Figure N" links stay valid;
  // js/film-player.js adds the captions from the same record.
  function filmFigureHtml(film, slug, locale, base) {
    if (!film || filmErrors(film, slug).length) return '';
    var copy = film[localeOf(locale)];
    return '<figure class="sc-figure sc-film"><video controls playsinline preload="none" width="1920" height="1080" data-film="' + escapeHtml(slug) +
      '" poster="' + escapeHtml(assetHref(base, film.poster)) + '" aria-label="' + escapeHtml(copy.alt) + '"><source src="' + escapeHtml(assetHref(base, film.path)) +
      '" type="video/mp4"></video><figcaption>' + escapeHtml(copy.caption) + '</figcaption></figure>';
  }

  function mediaPreload(item) {
    return item && item.type === 'video' && item.preload === 'metadata' ? 'metadata' : 'none';
  }

  // Caption of the lead figure: the web-only `leadCaption` when present (dense pages), else the PDF media caption.
  function leadCaptionOf(projectRecord, locale) {
    var normalized = localeOf(locale);
    var webCopy = projectRecord && projectRecord.web ? projectRecord.web[normalized] : null;
    if (webCopy && typeof webCopy.leadCaption === 'string' && webCopy.leadCaption) return webCopy.leadCaption;
    return translation(projectRecord, normalized).mediaCaption || (projectRecord && projectRecord.mediaCaption) || '';
  }

  function evidenceMediaHtml(projectRecord, locale, base, isFile) {
    void isFile;
    var normalized = localeOf(locale);
    var copy = pageCopy[normalized];
    var sourceCopy = translation(projectRecord, normalized);
    var media = projectRecord && projectRecord.media && projectRecord.media.lead ? projectRecord.media.lead : {};
    var posterItem = projectRecord && projectRecord.media && projectRecord.media.poster;
    var alt = sourceCopy.mediaAlt || projectRecord.mediaAlt || '';
    var caption = leadCaptionOf(projectRecord, normalized);
    var visual = '';
    if (isApprovedVideo(media) && isApprovedImage(posterItem)) {
      visual = '<video controls preload="' + escapeHtml(mediaPreload(media)) + '" tabindex="0" poster="' + escapeHtml(assetHref(base, posterItem.publicPath)) + '"' +
        ' aria-label="' + escapeHtml(alt) + '"><source src="' + escapeHtml(assetHref(base, media.publicPath)) + '"></video>';
    } else if (isApprovedImage(media)) {
      visual = calloutFigureHtml(mediaImgHtml(base, media, alt), media, normalized);
    } else {
      return '';
    }
    return figureHtml(visual, copy.figure + ' 1.', caption, '');
  }

  // <img> for an approved image; stored pixel size (web-only) gives it an intrinsic aspect ratio before it loads.
  function mediaImgHtml(base, item, alt) {
    var size = Number.isInteger(item.width) && Number.isInteger(item.height) && item.width > 0 && item.height > 0
      ? ' width="' + item.width + '" height="' + item.height + '"' : '';
    return '<img src="' + escapeHtml(assetHref(base, item.publicPath)) + '" alt="' + escapeHtml(alt) + '"' + size + ' loading="lazy" decoding="async">';
  }

  function pinPercent(ratio) {
    return String(Math.round(ratio * 1000) / 10) + '%';
  }

  // Wraps an approved image with numbered pins; the list inside the figure is the accessible version of the pins.
  function calloutFigureHtml(imgHtml, item, locale) {
    var callouts = item && Array.isArray(item.callouts) ? item.callouts : [];
    if (!callouts.length) return imgHtml;
    var normalized = localeOf(locale);
    var pins = callouts.map(function (callout) {
      return '<span class="sc-callout-pin" style="left:' + pinPercent(callout.x) + ';top:' + pinPercent(callout.y) + '" aria-hidden="true">' + escapeHtml(callout.n) + '</span>';
    }).join('');
    var labels = callouts.map(function (callout) { return '<li>' + escapeHtml(translation(callout, normalized).label || '') + '</li>'; }).join('');
    return '<div class="sc-callout-frame">' + imgHtml + pins + '</div><ol class="sc-callout-list">' + labels + '</ol>';
  }

  function storyMediaFigureHtml(item, locale, base, figureNumber) {
    var normalized = localeOf(locale);
    var itemCopy = translation(item, normalized);
    var visual = '';
    if (isApprovedImage(item)) {
      visual = calloutFigureHtml(mediaImgHtml(base, item, itemCopy.alt), item, normalized);
    } else if (isApprovedVideo(item) && isApprovedImage(item.poster)) {
      visual = '<video controls preload="' + escapeHtml(mediaPreload(item)) + '" tabindex="0" poster="' +
        escapeHtml(assetHref(base, item.poster.publicPath)) + '" aria-label="' + escapeHtml(itemCopy.alt) + '">' +
        '<source src="' + escapeHtml(assetHref(base, item.publicPath)) + '"></video>';
    } else {
      return '';
    }
    return figureHtml(visual, pageCopy[normalized].figure + ' ' + figureNumber + '.', itemCopy.caption, '');
  }

  function systemFlowLevels(diagram) {
    var nodes = Array.isArray(diagram && diagram.nodes) ? diagram.nodes : [];
    var edges = Array.isArray(diagram && diagram.edges) ? diagram.edges : [];
    var order = new Map(nodes.map(function (node, index) { return [node.key, index]; }));
    var indegree = new Map(nodes.map(function (node) { return [node.key, 0]; }));
    var outgoing = new Map(nodes.map(function (node) { return [node.key, []]; }));
    edges.forEach(function (edge) {
      if (!indegree.has(edge.from) || !indegree.has(edge.to)) return;
      indegree.set(edge.to, indegree.get(edge.to) + 1);
      outgoing.get(edge.from).push(edge.to);
    });
    var levelsByKey = new Map(nodes.map(function (node) { return [node.key, 0]; }));
    var ready = nodes.filter(function (node) { return indegree.get(node.key) === 0; }).map(function (node) { return node.key; });
    var visited = new Set();
    while (ready.length) {
      ready.sort(function (left, right) { return order.get(left) - order.get(right); });
      var key = ready.shift();
      if (visited.has(key)) continue;
      visited.add(key);
      outgoing.get(key).forEach(function (target) {
        levelsByKey.set(target, Math.max(levelsByKey.get(target), levelsByKey.get(key) + 1));
        indegree.set(target, indegree.get(target) - 1);
        if (indegree.get(target) === 0) ready.push(target);
      });
    }
    var fallbackLevel = Math.max(0, ...levelsByKey.values()) + 1;
    nodes.forEach(function (node) {
      if (!visited.has(node.key)) levelsByKey.set(node.key, fallbackLevel);
    });
    var levels = [];
    nodes.forEach(function (node) {
      var level = levelsByKey.get(node.key);
      if (!levels[level]) levels[level] = [];
      levels[level].push(node);
    });
    return levels.filter(Boolean);
  }

  // ---- Stage 3: deterministic SVG flow diagrams (pure, no DOM, no font measurement) ----
  var FLOW = {
    width: { wide: 1000, tall: 440 },
    outer: 32, pad: 12,
    label: 15, detail: 12.5, edge: 11.5,
    labelLH: 19, detailLH: 16, edgeLH: 14, textGap: 4,
    colGap: 48, colGapLabeled: 120, rowGap: 20, wrapGap: 44, wrapGapLabeled: 56, tallGap: 44,
    labelLines: 2, detailLines: 3, edgeLines: 3, tallEdgeLines: 2
  };
  var FLOW_LEGACY = {
    'optimization-loop': { levels: [[0], [1], [2], [3]], edges: [[0, 1], [1, 2], [2, 3], [3, 0]] },
    'navigation-loop': { levels: [[0], [1], [2], [3]], edges: [[0, 1], [1, 2], [2, 3], [3, 0]] },
    'product-loop': { levels: [[0], [1], [2], [3]], edges: [[0, 1], [1, 2], [2, 3], [3, 0]] },
    'surface-gating-chain': { levels: [[0], [1, 2], [3]], edges: [[0, 1], [0, 2], [1, 3], [2, 3]] },
    'sensor-convergence': { levels: [[0, 1, 2], [3]], edges: [[0, 3], [1, 3], [2, 3]] },
    'sync-topology': { levels: [[0], [1, 2, 3]], edges: [[0, 1, true], [0, 2, true], [0, 3, true]] }
  };

  function flowIsPlanned(text) {
    return /\((계획|planned)\)/i.test(String(text || ''));
  }

  // Accepts a system-flow diagram object or a legacy pdfSequence.diagram object.
  function normalizeDiagram(diagram, locale) {
    if (!diagram || typeof diagram !== 'object') return null;
    var normalized = localeOf(locale);
    var copy = translation(diagram, normalized);
    if (diagram.kind === 'system-flow') {
      var nodes = (diagram.nodes || []).map(function (node) {
        var nodeCopy = translation(node, normalized);
        return {
          key: node.key,
          label: nodeCopy.label || '',
          detail: nodeCopy.detail || '',
          planned: flowIsPlanned(nodeCopy.label) || flowIsPlanned(nodeCopy.detail)
        };
      });
      return {
        locale: normalized,
        title: copy.title || '',
        nodes: nodes,
        edges: (diagram.edges || []).map(function (edge) {
          return {
            from: edge.from,
            to: edge.to,
            direction: edge.direction === 'bidirectional' ? 'bidirectional' : 'forward',
            label: translation(edge, normalized).label || ''
          };
        }),
        levels: systemFlowLevels(diagram).map(function (level) {
          return level.map(function (node) { return node.key; });
        }),
        boundary: copy.boundaryLabel || ''
      };
    }
    var spec = FLOW_LEGACY[diagram.kind];
    if (!spec || !Array.isArray(copy.nodes) || copy.nodes.length !== 4) return null;
    return {
      locale: normalized,
      title: copy.title || '',
      nodes: copy.nodes.map(function (label, index) {
        return { key: 'n' + index, label: String(label), detail: '', planned: flowIsPlanned(label) };
      }),
      edges: spec.edges.map(function (pair) {
        return { from: 'n' + pair[0], to: 'n' + pair[1], direction: pair[2] ? 'bidirectional' : 'forward', label: '' };
      }),
      levels: spec.levels.map(function (level) {
        return level.map(function (index) { return 'n' + index; });
      }),
      boundary: ''
    };
  }

  function flowNum(value) {
    return String(Math.round(value * 10) / 10);
  }

  function flowTextWidth(text, size) {
    var width = 0;
    for (var index = 0; index < text.length; index += 1) {
      width += text.charCodeAt(index) >= 0x1100 ? size : size * 0.55;
    }
    return width;
  }

  // Budget wrap: ko counts characters (1.0 em each), en counts characters at 0.55 em; words stay whole when they fit.
  function flowWrap(text, size, innerWidth, locale, maxLines) {
    var perLine = Math.max(1, Math.floor(innerWidth / (size * (locale === 'ko' ? 1 : 0.55))));
    var lines = [];
    var current = '';
    String(text || '').split(/\s+/).filter(Boolean).forEach(function (word) {
      while (word.length > perLine) {
        if (current) { lines.push(current); current = ''; }
        lines.push(word.slice(0, perLine));
        word = word.slice(perLine);
      }
      if (!current) current = word;
      else if ((current + ' ' + word).length <= perLine) current += ' ' + word;
      else { lines.push(current); current = word; }
    });
    if (current) lines.push(current);
    var clipped = lines.length > maxLines;
    if (clipped) {
      lines = lines.slice(0, maxLines);
      var last = lines[maxLines - 1];
      if (last.length >= perLine) last = last.slice(0, perLine - 1);
      lines[maxLines - 1] = last.replace(/\s+$/, '') + '…';
    }
    return { lines: lines, clipped: clipped };
  }

  function flowMeasure(model, boxWidth) {
    var inner = boxWidth - 2 * FLOW.pad;
    var info = {};
    var height = 0;
    var clipped = false;
    model.nodes.forEach(function (node) {
      var label = flowWrap(node.label, FLOW.label, inner, model.locale, node.detail ? FLOW.labelLines : FLOW.labelLines + 1);
      var detail = node.detail ? flowWrap(node.detail, FLOW.detail, inner, model.locale, FLOW.detailLines) : { lines: [], clipped: false };
      info[node.key] = { label: label.lines, detail: detail.lines };
      clipped = clipped || label.clipped || detail.clipped;
      height = Math.max(height, 2 * FLOW.pad + label.lines.length * FLOW.labelLH + (detail.lines.length ? FLOW.textGap + detail.lines.length * FLOW.detailLH : 0));
    });
    return { info: info, height: height, clipped: clipped };
  }

  function flowEdgeLabel(text, budget, locale, maxLines) {
    if (!text) return null;
    var wrapped = flowWrap(text, FLOW.edge, budget, locale, maxLines);
    var width = 0;
    wrapped.lines.forEach(function (line) { width = Math.max(width, flowTextWidth(line, FLOW.edge)); });
    return { lines: wrapped.lines, width: width, height: wrapped.lines.length * FLOW.edgeLH, anchor: 'middle', x: 0, y: 0 };
  }

  // Wide: each level is a column; columns wrap into rows when the labelled gaps would starve the boxes.
  function flowLayoutWide(model, requestedCols) {
    var levelCount = model.levels.length;
    var rows = Math.ceil(levelCount / requestedCols);
    var cols = Math.ceil(levelCount / rows);
    var labeled = model.edges.some(function (edge) { return edge.label; });
    var gap = labeled ? FLOW.colGapLabeled : FLOW.colGap;
    var wrapGap = labeled ? FLOW.wrapGapLabeled : FLOW.wrapGap;
    var boxW = (FLOW.width.wide - 2 * FLOW.outer - (cols - 1) * gap) / cols;
    var measure = flowMeasure(model, boxW);
    var boxH = measure.height;
    var place = {};
    var rowTop = model.boundary ? 34 : 20;
    var rowBottoms = [];
    for (var row = 0; row < rows; row += 1) {
      var rowLevels = model.levels.slice(row * cols, row * cols + cols);
      var stack = Math.max.apply(null, rowLevels.map(function (level) { return level.length; }));
      var band = stack * boxH + (stack - 1) * FLOW.rowGap;
      rowLevels.forEach(function (level, col) {
        var levelH = level.length * boxH + (level.length - 1) * FLOW.rowGap;
        level.forEach(function (key, index) {
          place[key] = {
            x: FLOW.outer + col * (boxW + gap),
            y: rowTop + (band - levelH) / 2 + index * (boxH + FLOW.rowGap),
            w: boxW, h: boxH, row: row, col: col, level: row * cols + col, stacked: level.length > 1
          };
        });
      });
      rowBottoms.push(rowTop + band);
      rowTop += band + wrapGap;
    }
    var bad = false;
    var bottomRoute = false;
    var bottomY = rowBottoms[rows - 1] + 22;
    var edges = model.edges.map(function (edge) {
      var s = place[edge.from];
      var t = place[edge.to];
      var d;
      var label = null;
      if (s.row === t.row && t.col === s.col + 1) {
        var x1 = s.x + s.w;
        var y1 = s.y + s.h / 2;
        var x2 = t.x;
        var y2 = t.y + t.h / 2;
        var xm = labeled ? x1 + 12 : (x1 + x2) / 2;
        d = y1 === y2 ? 'M ' + flowNum(x1) + ' ' + flowNum(y1) + ' H ' + flowNum(x2)
          : 'M ' + flowNum(x1) + ' ' + flowNum(y1) + ' H ' + flowNum(xm) + ' V ' + flowNum(y2) + ' H ' + flowNum(x2);
        label = flowEdgeLabel(edge.label, x2 - xm - 20, model.locale, FLOW.edgeLines);
        if (label) { label.x = (xm + x2) / 2 - 3; label.y = y2; }
      } else if (t.row === s.row + 1 && t.col === 0 && t.level > s.level) {
        var sx = s.x + s.w / 2;
        var tx = t.x + t.w / 2;
        var ym = s.y + s.h + wrapGap / 2;
        if (s.stacked || t.stacked) bad = true;
        d = 'M ' + flowNum(sx) + ' ' + flowNum(s.y + s.h) + ' V ' + flowNum(ym) + ' H ' + flowNum(tx) + ' V ' + flowNum(t.y);
        label = flowEdgeLabel(edge.label, 300, model.locale, FLOW.edgeLines);
        if (label) { label.x = (sx + tx) / 2; label.y = ym; }
      } else {
        var bx1 = s.x + s.w / 2;
        var bx2 = t.x + t.w / 2;
        bottomRoute = true;
        d = 'M ' + flowNum(bx1) + ' ' + flowNum(s.y + s.h) + ' V ' + flowNum(bottomY) + ' H ' + flowNum(bx2) + ' V ' + flowNum(t.y + t.h);
        label = flowEdgeLabel(edge.label, 300, model.locale, FLOW.edgeLines);
        if (label) { label.x = (bx1 + bx2) / 2; label.y = bottomY; }
      }
      return { edge: edge, d: d, label: label };
    });
    return {
      place: place, edges: edges, measure: measure, boxH: boxH,
      clipped: measure.clipped, bad: bad,
      height: rowBottoms[rows - 1] + (bottomRoute ? 22 : 0) + 20
    };
  }

  // Tall: nodes read top to bottom in level order; adjacent edges are straight, others run on right-hand rails.
  function flowLayoutTall(model) {
    var order = [];
    model.levels.forEach(function (level) { level.forEach(function (key) { order.push(key); }); });
    var index = {};
    order.forEach(function (key, position) { index[key] = position; });
    var rails = [];
    model.edges.forEach(function (edge, position) {
      var from = index[edge.from];
      var to = index[edge.to];
      if (to !== from + 1) rails.push({ position: position, lo: Math.min(from, to), hi: Math.max(from, to), lane: -1 });
    });
    // Every rail edge gets its own lane so vertical segments never share an x.
    rails.slice().sort(function (a, b) { return (a.hi - a.lo) - (b.hi - b.lo) || a.position - b.position; }).forEach(function (rail, at) { rail.lane = at; });
    var laneCount = rails.length;
    var boxW = FLOW.width.tall - 2 * FLOW.outer - (laneCount ? laneCount * 16 + 16 : 0);
    var boxX = laneCount ? FLOW.outer : (FLOW.width.tall - boxW) / 2;
    var measure = flowMeasure(model, boxW);
    var boxH = measure.height;
    var top = model.boundary ? 34 : 20;
    var place = {};
    order.forEach(function (key, position) {
      place[key] = { x: boxX, y: top + position * (boxH + FLOW.tallGap), w: boxW, h: boxH };
    });
    var cx = boxX + boxW / 2;
    var edges = model.edges.map(function (edge, position) {
      var s = place[edge.from];
      var t = place[edge.to];
      var rail = rails.filter(function (item) { return item.position === position; })[0];
      var d;
      var label;
      if (!rail) {
        d = 'M ' + flowNum(cx) + ' ' + flowNum(s.y + s.h) + ' V ' + flowNum(t.y);
        label = flowEdgeLabel(edge.label, boxW / 2 - 16, model.locale, FLOW.tallEdgeLines);
        if (label) { label.anchor = 'start'; label.x = cx + 8; label.y = s.y + s.h + FLOW.tallGap / 2; }
      } else {
        var rx = boxX + boxW + 16 * (rail.lane + 1);
        d = 'M ' + flowNum(boxX + boxW) + ' ' + flowNum(s.y + s.h / 2) + ' H ' + flowNum(rx) + ' V ' + flowNum(t.y + t.h / 2) + ' H ' + flowNum(boxX + boxW);
        label = flowEdgeLabel(edge.label, boxW - 40, model.locale, FLOW.tallEdgeLines);
        if (label) { label.anchor = 'end'; label.x = boxX + boxW - 6; label.y = t.y - FLOW.tallGap / 2; }
      }
      return { edge: edge, d: d, label: label };
    });
    return {
      place: place, edges: edges, measure: measure, boxH: boxH, clipped: measure.clipped, bad: false,
      height: top + order.length * boxH + (order.length - 1) * FLOW.tallGap + 20
    };
  }

  function flowTspans(lines, x, firstBaseline, lineHeight) {
    return lines.map(function (line, at) {
      return '<tspan x="' + flowNum(x) + '" y="' + flowNum(firstBaseline + at * lineHeight) + '">' + escapeHtml(line) + '</tspan>';
    }).join('');
  }

  function flowEdgeLabelHtml(label) {
    if (!label) return '';
    var w = label.width + 8;
    var h = label.height + 4;
    var left = label.anchor === 'middle' ? label.x - w / 2 : label.anchor === 'start' ? label.x - 4 : label.x - w + 4;
    var top = label.y - h / 2;
    return '<rect class="sc-flow-svg__edge-label-bg" x="' + flowNum(left) + '" y="' + flowNum(top) + '" width="' + flowNum(w) + '" height="' + flowNum(h) + '"/>' +
      '<text class="sc-flow-svg__edge-label" text-anchor="' + label.anchor + '">' +
      flowTspans(label.lines, label.x, top + 2 + (FLOW.edgeLH - FLOW.edge) / 2 + FLOW.edge * 0.85, FLOW.edgeLH) + '</text>';
  }

  function diagramSvg(model, options) {
    if (!model || !Array.isArray(model.nodes) || !model.nodes.length) return '';
    var orientation = options && options.orientation === 'tall' ? 'tall' : 'wide';
    var prefix = String((options && options.idPrefix) || 'flow').replace(/[^A-Za-z0-9_-]/g, '-');
    var layout;
    if (orientation === 'tall') {
      layout = flowLayoutTall(model);
    } else {
      var best = null;
      for (var cols = Math.min(model.levels.length, 5); cols >= 1 && !best; cols -= 1) {
        var candidate = flowLayoutWide(model, cols);
        if (!candidate.clipped && !candidate.bad) best = candidate;
      }
      layout = best || flowLayoutWide(model, 1);
    }
    var width = FLOW.width[orientation];
    var markerId = prefix + '-' + orientation + '-arrow';
    var boundary = '';
    if (model.boundary) {
      var textW = flowTextWidth(model.boundary, FLOW.edge) + 12;
      boundary = '<g class="sc-flow-svg__boundary"><rect class="sc-flow-svg__boundary-box" x="10" y="18" width="' + (width - 20) + '" height="' +
        flowNum(layout.height - 28) + '"/><rect class="sc-flow-svg__edge-label-bg" x="20" y="10" width="' + flowNum(textW) + '" height="16"/>' +
        '<text class="sc-flow-svg__boundary-label" x="26" y="22">' + escapeHtml(model.boundary) + '</text></g>';
    }
    var edgeHtml = layout.edges.map(function (item) {
      var both = item.edge.direction === 'bidirectional';
      return '<g class="sc-flow-svg__edge" data-from="' + escapeHtml(item.edge.from) + '" data-to="' + escapeHtml(item.edge.to) +
        '" data-direction="' + escapeHtml(item.edge.direction) + '"><path class="sc-flow-svg__edge-line" d="' + item.d + '" fill="none" marker-end="url(#' + markerId + ')"' +
        (both ? ' marker-start="url(#' + markerId + ')"' : '') + '/>' + flowEdgeLabelHtml(item.label) + '</g>';
    }).join('');
    var nodeHtml = model.nodes.map(function (node) {
      var box = layout.place[node.key];
      var info = layout.measure.info[node.key];
      var labelBase = box.y + FLOW.pad + (FLOW.labelLH - FLOW.label) / 2 + FLOW.label * 0.85;
      var detailTop = box.y + FLOW.pad + info.label.length * FLOW.labelLH + FLOW.textGap;
      var detailBase = detailTop + (FLOW.detailLH - FLOW.detail) / 2 + FLOW.detail * 0.85;
      var textX = box.x + FLOW.pad;
      return '<g class="sc-flow-svg__node' + (node.planned ? ' is-planned' : '') + '" data-node-key="' + escapeHtml(node.key) + '">' +
        '<rect class="sc-flow-svg__box" x="' + flowNum(box.x) + '" y="' + flowNum(box.y) + '" width="' + flowNum(box.w) + '" height="' + flowNum(layout.boxH) + '" rx="3"/>' +
        '<text class="sc-flow-svg__label">' + flowTspans(info.label, textX, labelBase, FLOW.labelLH) + '</text>' +
        (info.detail.length ? '<text class="sc-flow-svg__detail">' + flowTspans(info.detail, textX, detailBase, FLOW.detailLH) + '</text>' : '') + '</g>';
    }).join('');
    return '<svg class="sc-flow-svg sc-flow-svg--' + orientation + '" viewBox="0 0 ' + width + ' ' + flowNum(layout.height) +
      '" role="presentation" aria-hidden="true" focusable="false"><defs><marker id="' + markerId +
      '" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="sc-flow-svg__arrow" d="M 0 0 L 10 5 L 0 10 z"/></marker></defs>' +
      boundary + edgeHtml + nodeHtml + '</svg>';
  }

  // Screen-reader sentence for a flow diagram: title, "label (detail)" per node, one clause per edge (in words), boundary.
  function flowReadableText(model) {
    var ko = model.locale === 'ko';
    var labelByKey = new Map(model.nodes.map(function (node) { return [node.key, node.label]; }));
    var parts = [model.title];
    model.nodes.forEach(function (node) { parts.push(node.detail ? node.label + ' (' + node.detail + ')' : node.label); });
    model.edges.forEach(function (edge) {
      var from = labelByKey.get(edge.from);
      var to = labelByKey.get(edge.to);
      if (edge.label) parts.push(from + ' ' + edge.label + ' ' + to);
      else if (edge.direction === 'bidirectional') parts.push(ko ? from + '와 ' + to + ' 양방향' : from + ' and ' + to + ', both ways');
      else parts.push(ko ? from + '에서 ' + to + '로' : from + ' to ' + to);
    });
    if (model.boundary) parts.push(model.boundary);
    return parts.join(', ');
  }

  function flowFigureHtml(model, caption, locale, figureNumber, idPrefix) {
    if (!model) return '';
    var normalized = localeOf(locale);
    var figureLabel = Number.isInteger(figureNumber)
      ? '<span class="sc-figure__label">' + escapeHtml(pageCopy[normalized].figure + ' ' + figureNumber + '.') + '</span> '
      : '';
    return '<figure class="sc-figure sc-flow sc-flow-figure"><figcaption>' + figureLabel + '<strong>' + escapeHtml(model.title) + '</strong>' +
      (caption ? ' ' + escapeHtml(caption) : '') + '</figcaption>' +
      diagramSvg(model, { orientation: 'wide', idPrefix: idPrefix }) + diagramSvg(model, { orientation: 'tall', idPrefix: idPrefix }) +
      '<p class="sc-visually-hidden">' + escapeHtml(flowReadableText(model)) + '</p></figure>';
  }

  function systemFlowDiagramHtml(diagram, locale, figureNumber, idPrefix) {
    if (!diagram || diagram.kind !== 'system-flow') return '';
    var normalized = localeOf(locale);
    return flowFigureHtml(normalizeDiagram(diagram, normalized), translation(diagram, normalized).caption, normalized, figureNumber, idPrefix || 'flow');
  }

  // Legacy pdfSequence.diagram as a web figure (title only); '' for kinds without a synthesis rule.
  function legacyFlowFigureHtml(project, locale, figureNumber) {
    var diagram = project && project.pdfSequence && project.pdfSequence.diagram;
    return flowFigureHtml(normalizeDiagram(diagram, locale), '', locale, figureNumber, 'flow-' + (project && project.slug));
  }

  function pointsHtml(items) {
    return Array.isArray(items) && items.length
      ? '<ul class="sc-points">' + items.map(function (item) { return '<li>' + escapeHtml(item) + '</li>'; }).join('') + '</ul>'
      : '';
  }

  function webTagsHtml(tags) {
    return Array.isArray(tags) && tags.length
      ? '<ul class="sc-tags">' + tags.map(function (tag) { return '<li class="sc-tag">' + escapeHtml(tag) + '</li>'; }).join('') + '</ul>'
      : '';
  }

  // Problem / What I did / Result grid; team lines close the result cell behind a small Team tag.
  function webBriefHtml(webCopy, locale) {
    var copy = pageCopy[localeOf(locale)];
    var brief = webCopy.brief || {};
    function cell(label, items, team) {
      var rows = (items || []).map(function (item) { return '<li>' + escapeHtml(item) + '</li>'; }).concat((team || []).map(function (item) {
        return '<li><span class="sc-tag sc-tag--team">' + escapeHtml(copy.team) + '</span> ' + escapeHtml(item) + '</li>';
      }));
      return '<div class="sc-brief__cell"><p class="sc-brief__label">' + escapeHtml(label) + '</p><ul>' + rows.join('') + '</ul></div>';
    }
    return '<section class="sc-brief" aria-label="' + escapeHtml(copy.brief) + '">' + cell(copy.briefProblem, brief.problem) +
      cell(copy.briefDid, brief.did) + cell(copy.briefResult, brief.result, brief.team) + '</section>';
  }

  function storyPlacement(section) {
    return section && section.placement ? section.placement : 'before-standard';
  }

  // One "담당 / My part" line (dense pages): replaces the role boundary panel with the web `owned` line.
  function webOwnedHtml(owned, locale) {
    return typeof owned === 'string' && owned
      ? '<p class="sc-owned"><span class="sc-tag">' + escapeHtml(pageCopy[localeOf(locale)].owned) + '</span> ' + escapeHtml(owned) + '</p>'
      : '';
  }

  // webSections (dense case pages): drop each section body and use its web one-line items when provided.
  // A `hidden: true` section is not rendered; its figures, if any, join the previous visible section (or the next one)
  // so figure numbers stay consecutive.
  function storySectionsHtml(project, locale, base, firstFigureNumber, placement, webSections) {
    var normalized = localeOf(locale);
    var figureNumber = firstFigureNumber;
    var requestedPlacement = storyPlacements.includes(placement) ? placement : 'before-standard';
    var matchingSections = (project.storySections || []).filter(function (section) {
      return storyPlacement(section) === requestedPlacement;
    });
    if (!matchingSections.length) return '';
    var rendered = matchingSections.map(function (section) {
      var sectionCopy = translation(section, normalized);
      var webSection = webSections && webSections[section.key];
      var copyHtml = '<div class="sc-story__copy"><h2>' + escapeHtml(sectionCopy.heading) + '</h2>';
      var webItems = webSection && webSection.items;
      if (webItems) {
        copyHtml += pointsHtml(webItems) + webOwnedHtml(webSection.owned, normalized);
      } else if (!webSections && typeof sectionCopy.body === 'string' && sectionCopy.body) {
        copyHtml += '<p>' + escapeHtml(sectionCopy.body) + '</p>';
      }
      if (!webItems && Array.isArray(sectionCopy.items) && sectionCopy.items.length) {
        copyHtml += '<ul class="sc-story__list">' + sectionCopy.items.map(function (item) { return '<li>' + escapeHtml(item) + '</li>'; }).join('') + '</ul>';
      }
      copyHtml += '</div>';
      var mediaHtml = (section.media || []).map(function (item) {
        var html = storyMediaFigureHtml(item, normalized, base, figureNumber);
        if (html) figureNumber += 1;
        return html;
      }).join('');
      var diagramHtml = systemFlowDiagramHtml(section.diagram, normalized, figureNumber, 'flow-' + section.key);
      if (diagramHtml) figureNumber += 1;
      mediaHtml += diagramHtml;
      return { section: section, copyHtml: copyHtml, mediaHtml: mediaHtml, hidden: Boolean(webSection && webSection.hidden === true) };
    });
    var lastVisible = null;
    var pendingMedia = '';
    rendered.forEach(function (entry) {
      if (entry.hidden) {
        if (lastVisible) lastVisible.mediaHtml += entry.mediaHtml;
        else pendingMedia += entry.mediaHtml;
        return;
      }
      entry.mediaHtml = pendingMedia + entry.mediaHtml;
      pendingMedia = '';
      lastVisible = entry;
    });
    var sections = rendered.filter(function (entry) { return !entry.hidden; }).map(function (entry) {
      var section = entry.section;
      return '<section class="sc-story__section sc-story__section--' + escapeHtml(section.layout) + '" data-story-section="' +
        escapeHtml(section.key) + '">' + entry.copyHtml + '<div class="sc-story__media sc-story__media--' + escapeHtml(section.layout) + '">' + entry.mediaHtml + '</div></section>';
    }).join('');
    // Every section of this placement hidden: keep any figures in a headingless media block.
    if (pendingMedia) sections += '<div class="sc-story__media">' + pendingMedia + '</div>';
    return sections ? '<div class="sc-story">' + sections + '</div>' : '';
  }

  function storyFigureCount(projectRecord, placement) {
    var requestedPlacement = storyPlacements.includes(placement) ? placement : 'before-standard';
    return (projectRecord && Array.isArray(projectRecord.storySections) ? projectRecord.storySections : [])
      .filter(function (section) { return storyPlacement(section) === requestedPlacement; })
      .reduce(function (total, section) {
        var mediaCount = (Array.isArray(section && section.media) ? section.media : []).filter(function (item) {
          return isApprovedImage(item) || isApprovedVideo(item);
        }).length;
        var diagramCount = section && section.diagram && section.diagram.kind === 'system-flow' ? 1 : 0;
        return total + mediaCount + diagramCount;
      }, 0);
  }

  function relatedProjectsHtml(data, project, locale, base, isFile) {
    var normalized = localeOf(locale);
    var relatedSlugs = project && Array.isArray(project.relatedProjectSlugs) ? project.relatedProjectSlugs : [];
    var links = relatedSlugs.map(function (slug) {
      var target = (data && Array.isArray(data.projects) ? data.projects : []).find(function (item) {
        return item && item.slug === slug;
      });
      if (!target) return '';
      var title = translatedField(target, 'title', normalized);
      var href = i18n.routeHref(base, normalized, target.route, Boolean(isFile));
      return '<li><a href="' + escapeHtml(href) + '">' + escapeHtml(title) + '</a></li>';
    }).filter(Boolean).join('');
    if (!links) return '';
    return '<section class="sc-case__section sc-related-projects"><h2>' + escapeHtml(pageCopy[normalized].relatedProjects) +
      '</h2><ul>' + links + '</ul></section>';
  }

  function caseGalleryHtml(project, locale, base, firstFigureNumber, settings) {
    var normalized = localeOf(locale);
    var copy = pageCopy[normalized];
    var items = (project.media && Array.isArray(project.media.gallery) ? project.media.gallery : []).filter(isApprovedImage);
    var leadItem = settings && settings.lead && isApprovedImage(settings.lead.item) ? settings.lead : null;
    if (!items.length && !leadItem) return '';
    var entries = (leadItem ? [{ item: leadItem.item, alt: leadItem.alt, caption: leadItem.caption }] : []).concat(items.map(function (item) {
      var itemCopy = translation(item, normalized);
      return { item: item, alt: itemCopy.alt || project.mediaAlt || '', caption: itemCopy.caption || '' };
    }));
    var figures = entries.map(function (entry, offset) {
      var visual = calloutFigureHtml(mediaImgHtml(base, entry.item, entry.alt), entry.item, normalized);
      return figureHtml(visual, copy.figure + ' ' + (firstFigureNumber + offset) + '.', entry.caption, 'sc-figure--gallery', '');
    }).join('');
    return '<section class="sc-gallery" aria-label="' + escapeHtml(copy.figures) + '"><div class="sc-gallery__grid">' + figures + '</div></section>';
  }

  function capabilityIndexHtml(data, locale) {
    var localized = localizePortfolioData(data, locale);
    return '<dl class="sc-capabilities">' + localized.capabilities.map(function (capability) {
      return '<div><dt>' + escapeHtml(capability.title) + '</dt><dd>' + capability.methods.map(escapeHtml).join(', ') + '</dd></div>';
    }).join('') + '</dl>';
  }

  function projectLinksInline(project, locale) {
    return (project.links || []).filter(function (link) { return link && isSafeProjectLink(link.href); }).map(function (link) {
      return ' · <a href="' + escapeHtml(link.href) + '" target="_blank" rel="noopener">' + escapeHtml(translatedField(link, 'label', locale)) + '</a>';
    }).join('');
  }

  function pipelineMapHtml(data, base, isFile, locale) {
    if (pipelineErrors(data).length) return '';
    var normalized = localeOf(locale);
    var pipe = data.pipeline;
    var projects = data.projects || [];
    function chip(entry, attrs, spans) {
      var project = projects.filter(function (item) { return item.slug === entry.slug; })[0];
      if (!project) return '';
      var href = i18n.routeHref(base, normalized, project.route, Boolean(isFile));
      var stagesNote = spans && spans.length
        ? '<span class="sc-visually-hidden"> ' + (normalized === 'ko' ? '(' + spans.join('·') + '단계)' : '(stages ' + spans.join(', ') + ')') + '</span>'
        : '';
      return '<a class="sc-map__chip" href="' + escapeHtml(href) + '"' + attrs + '>' + escapeHtml(translation(entry, normalized).chip) + stagesNote + '</a>';
    }
    var band = '';
    var arrows = '';
    var dots = '';
    for (var i = 0; i < 5; i++) {
      var x = i * 200 + 4;
      band += '<rect class="sc-map__track" x="' + x + '" y="18" width="184" height="36" rx="3"/>';
      dots += '<circle class="sc-map__dot" cx="' + (x + 92) + '" cy="36" r="13"/><text class="sc-map__digit" x="' + (x + 92) + '" y="41" text-anchor="middle">' + (i + 1) + '</text>';
      if (i < 4) arrows += '<path class="sc-map__arrow" d="M' + (x + 188) + ' 36h20m-6-5l6 5l-6 5"/>';
    }
    var svg = '<svg class="sc-map__band" viewBox="0 0 1000 72" aria-hidden="true" focusable="false">' + band + arrows + dots + '</svg>';
    var stages = pipe.stages.map(function (stage) {
      var copy = translation(stage, normalized);
      var chips = pipe.placements.filter(function (placement) { return placement.primary === stage.n; }).map(function (placement) {
        var html = chip(placement, ' data-primary="' + placement.primary + '" data-spans="' + placement.spans.join(' ') + '"', placement.spans);
        return html ? '<li>' + html + '</li>' : '';
      }).join('');
      return '<li class="sc-map__stage" data-n="' + stage.n + '"><img class="sc-map__thumb" src="' + escapeHtml(assetHref(base, stage.thumb)) + '" alt="" width="640" height="360" decoding="async">' +
        '<h3 class="sc-map__title"><span class="sc-map__n">' + stage.n + '</span> ' + escapeHtml(copy.title) + '</h3>' +
        '<p class="sc-map__blurb">' + escapeHtml(copy.blurb) + '</p>' +
        '<ul class="sc-map__chips">' + chips + '</ul></li>';
    }).join('');
    var tools = pipe.tools.map(function (tool) { return chip(tool, ' data-spans=""'); }).join(' ');
    var label = translation(pipe, normalized);
    return '<section class="sc-map" aria-labelledby="pipeline-title"><h2 id="pipeline-title" class="sc-visually-hidden">' + escapeHtml(label.label) + '</h2>' + svg +
      '<ol class="sc-map__stages">' + stages + '</ol>' +
      '<p class="sc-map__tools"><span>' + escapeHtml(label.tools) + '</span> ' + tools + '</p></section>';
  }

  function projectItemHtml(project, base, isFile, locale, settings) {
    var normalized = localeOf(locale);
    var copy = pageCopy[normalized];
    var href = i18n.routeHref(base, normalized, project.route, Boolean(isFile));
    var thumb = thumbnailItem(project);
    var visual = thumb
      ? '<a class="sc-project__thumb" href="' + escapeHtml(href) + '" tabindex="-1" aria-hidden="true"><img src="' + escapeHtml(assetHref(base, thumb.publicPath)) + '" alt="" loading="lazy" decoding="async"></a>'
      : '';
    var facts = settings.detailed
      ? '<dl class="sc-project__facts">' +
          '<div><dt>' + escapeHtml(copy.problem) + '</dt><dd>' + escapeHtml(project.problem) + '</dd></div>' +
          '<div><dt>' + escapeHtml(copy.personalRole) + '</dt><dd>' + escapeHtml(project.role) + '</dd></div>' +
          '<div><dt>' + escapeHtml(copy.evidence) + '</dt><dd>' + escapeHtml(project.evidence) + '</dd></div>' +
        '</dl>'
      : '';
    var tag = settings.headingTag;
    return '<li class="sc-project' + (thumb ? '' : ' sc-project--text') + '" data-project="' + escapeHtml(project.slug) + '">' + visual +
      '<div class="sc-project__body">' +
        '<' + tag + ' class="sc-project__title"><a href="' + escapeHtml(href) + '">' + escapeHtml(project.title) + '</a></' + tag + '>' +
        '<p class="sc-project__meta">' + escapeHtml(project.period) + ' · ' + escapeHtml(projectStateLabel(project, normalized)) + '</p>' +
        '<p class="sc-project__summary">' + escapeHtml(project.summary) + '</p>' + facts +
        (settings.tech && project.tech.length ? '<p class="sc-project__tech">' + project.tech.map(escapeHtml).join(', ') + '</p>' : '') +
        '<p class="sc-project__links"><a href="' + escapeHtml(href) + '">' + escapeHtml(copy.details) + '</a> · <a href="' + escapeHtml(assetHref(base, project.pdf[normalized])) + '">' + escapeHtml(copy.pdf) + '</a>' + projectLinksInline(project, normalized) + '</p>' +
      '</div></li>';
  }

  function projectListHtml(data, base, isFile, locale, settings) {
    var normalized = localeOf(locale);
    var localized = localizePortfolioData(data, normalized);
    var projects = validProjects(data, normalized);
    return localized.tiers.map(function (tier) {
      var tierProjects = projects.filter(function (project) { return project.tier === tier.key; });
      if (tier.slugs) {
        tierProjects.sort(function (left, right) { return tier.slugs.indexOf(left.slug) - tier.slugs.indexOf(right.slug); });
      }
      if (!tierProjects.length) return '';
      return '<section class="sc-group" data-tier="' + escapeHtml(tier.key) + '">' +
        '<' + settings.groupHeadingTag + ' class="sc-group__title">' + escapeHtml(tier.label) + '</' + settings.groupHeadingTag + '>' +
        '<ol class="sc-project-list">' + tierProjects.map(function (project) { return projectItemHtml(project, base, isFile, normalized, settings); }).join('') + '</ol>' +
      '</section>';
    }).join('');
  }

  function projectTileHtml(project, rawProject, base, isFile, locale) {
    var href = i18n.routeHref(base, locale, project.route, Boolean(isFile));
    var thumb = thumbnailItem(project);
    var webCopy = rawProject && rawProject.web && rawProject.web[locale] ? rawProject.web[locale] : {};
    var visual = thumb
      ? '<a class="sc-project__thumb" href="' + escapeHtml(href) + '" tabindex="-1" aria-hidden="true"><img src="' + escapeHtml(assetHref(base, thumb.publicPath)) + '" alt="" loading="lazy" decoding="async"></a>'
      : '';
    return '<li class="sc-project sc-project--tile" data-project="' + escapeHtml(project.slug) + '">' + visual +
      '<h3 class="sc-project__title"><a href="' + escapeHtml(href) + '">' + escapeHtml(project.title) + '</a></h3>' +
      '<p class="sc-project__meta">' + escapeHtml(project.period) + ' · ' + escapeHtml(projectStateLabel(project, locale)) + '</p>' +
      '<p class="sc-project__summary">' + escapeHtml(webCopy.thesis || project.thesis || project.summary) + '</p></li>';
  }

  function homeProjectGalleryHtml(data, base, isFile, locale, options) {
    var projects = validProjects(data, locale);
    if (!projects.length) return '';
    var selected = (data.homeProjectSlugs || []).map(function (slug) {
      return projects.find(function (project) { return project.slug === slug; });
    }).filter(Boolean);
    if (!selected.length) return '';
    if (options && options.tile) {
      return '<ol class="sc-project-list sc-project-list--tiles">' + selected.map(function (project) {
        var raw = (data.projects || []).filter(function (item) { return item.slug === project.slug; })[0];
        return projectTileHtml(project, raw, base, isFile, locale);
      }).join('') + '</ol>';
    }
    return '<ol class="sc-project-list">' + selected.map(function (project) {
      return projectItemHtml(project, base, isFile, locale, { detailed: false, headingTag: 'h3' });
    }).join('') + '</ol>';
  }

  function projectGroupsHtml(data, base, isFile, locale) {
    return projectListHtml(data, base, isFile, locale, { detailed: false, tech: true, groupHeadingTag: 'h2', headingTag: 'h3' });
  }

  function highlightsHtml(data, locale) {
    var normalized = localeOf(locale);
    var copy = pageCopy[normalized];
    var highlights = data && data.highlights;
    if (!highlights || highlightsErrors(highlights).length) return '';
    function item(entry, withVenue) {
      var entryCopy = translation(entry, normalized);
      var title = escapeHtml(entryCopy.title || '');
      if (entry.href && isSafeProjectLink(entry.href)) title = '<a href="' + escapeHtml(entry.href) + '" target="_blank" rel="noopener">' + title + '</a>';
      var venue = withVenue && entryCopy.venue ? ' <span class="sc-list__venue">' + escapeHtml(entryCopy.venue) + '</span>' : '';
      return '<li><span class="sc-list__year">' + escapeHtml(entry.year) + '</span> ' + title + venue + '</li>';
    }
    function group(title, note, entries, withVenue) {
      return '<section class="sc-highlights__group"><h3>' + escapeHtml(title) + '</h3>' + (note ? '<p class="sc-highlights__note">' + escapeHtml(note) + '</p>' : '') +
        '<ol class="sc-list">' + entries.map(function (entry) { return item(entry, withVenue); }).join('') + '</ol></section>';
    }
    return '<div class="sc-highlights">' +
      group(copy.publications, '', highlights.publications, true) +
      group(copy.patents, copy.patentSummary(highlights.patents.filed, highlights.patents.registered), highlights.patents.items, false) +
      group(copy.awards, '', highlights.awards, false) +
    '</div>';
  }

  function blockHtml(block, locale) {
    var copy = translation(block, locale);
    var heading = escapeHtml(copy.heading || '');
    if (block.type === 'list') {
      return '<div class="sc-block" data-block-type="list"><h3>' + heading + '</h3><ul>' +
        (copy.items || []).map(function (item) { return '<li>' + escapeHtml(item) + '</li>'; }).join('') + '</ul></div>';
    }
    return '<div class="sc-block" data-block-type="' + escapeHtml(block.type) + '"><h3>' + heading + '</h3><p>' + escapeHtml(copy.body || '') + '</p></div>';
  }

  function subcasesHtml(project, locale) {
    if (!project.subcases || !project.subcases.length) return '';
    var copy = pageCopy[localeOf(locale)];
    return '<section class="sc-case__section" aria-label="' + escapeHtml(copy.components) + '"><h2>' + escapeHtml(copy.components) + '</h2><ul class="sc-subcases">' + project.subcases.map(function (subcase) {
      var subcaseCopy = translation(subcase, locale);
      return '<li><strong>' + escapeHtml(subcaseCopy.title || '') + '</strong> — ' + escapeHtml(subcaseCopy.summary || '') + '</li>';
    }).join('') + '</ul></section>';
  }

  function productConsoleMediaItems(sourceProject) {
    var items = [];
    if (sourceProject.media && sourceProject.media.lead) items.push(sourceProject.media.lead);
    return items.concat(sourceProject.media && Array.isArray(sourceProject.media.gallery) ? sourceProject.media.gallery : []);
  }

  // figureOffset: figures placed before the media figures (the 3D figure) shift every media number.
  function productConsoleFigureHtml(sourceProject, identifier, locale, base, modifier, figureOffset) {
    var normalized = localeOf(locale);
    var copy = pageCopy[normalized];
    var items = productConsoleMediaItems(sourceProject);
    var item = items.find(function (candidate) { return candidate.id === identifier; });
    if (!isApprovedImage(item)) return '';
    var itemCopy = translation(item, normalized);
    var number = items.findIndex(function (candidate) { return candidate.id === identifier; }) + 1 + (figureOffset || 0);
    return '<figure class="sc-product-figure sc-product-figure--' + escapeHtml(modifier || 'default') + '" id="evidence-' +
      escapeHtml(item.id) + '" data-media-status="approved" data-evidence-id="' + escapeHtml(item.id) + '">' +
      calloutFigureHtml(mediaImgHtml(base, item, itemCopy.alt || ''), item, normalized) +
      '<figcaption><span class="sc-figure__label">' + escapeHtml(copy.figure + ' ' + number + '.') + '</span> ' +
      escapeHtml(itemCopy.caption || '') + '</figcaption></figure>';
  }

  function productConsoleBoundaryHtml(record, locale) {
    var normalized = localeOf(locale);
    var copy = pageCopy[normalized];
    var recordCopy = translation(record, normalized);
    return '<dl class="sc-boundary-panel"><div><dt>' + escapeHtml(copy.ownedRole) + '</dt><dd>' + escapeHtml(recordCopy.ownedRole || '') +
      '</dd></div><div><dt>' + escapeHtml(copy.teamBoundary) + '</dt><dd>' + escapeHtml(recordCopy.teamBoundary || '') + '</dd></div></dl>';
  }

  function productConsoleEvidenceLinksHtml(sourceProject, evidenceIds, locale, figureOffset) {
    var normalized = localeOf(locale);
    var copy = pageCopy[normalized];
    var items = productConsoleMediaItems(sourceProject);
    var links = (evidenceIds || []).map(function (id) {
      var index = items.findIndex(function (item) { return item.id === id; });
      if (index < 0) return '';
      return '<a href="#evidence-' + escapeHtml(id) + '">' + escapeHtml(copy.figure + ' ' + (index + 1 + (figureOffset || 0))) + '</a>';
    }).filter(Boolean).join(', ');
    return links ? '<p class="sc-product-evidence"><span>' + escapeHtml(copy.evidenceRefs) + ':</span> ' + links + '</p>' : '';
  }

  // Dense product console (webSections set): web items replace the summary paragraph and one owned line replaces
  // the role boundary panel. Without webSections the legacy paragraph and panel render.
  function productConsoleCopyHtml(text, webSections, key) {
    var webSection = webSections && webSections[key];
    return webSection && webSection.items ? pointsHtml(webSection.items) : '<p>' + escapeHtml(text || '') + '</p>';
  }

  function productConsoleRoleHtml(record, locale, webSections) {
    if (!webSections) return productConsoleBoundaryHtml(record, locale);
    var webSection = webSections[record.key];
    return webOwnedHtml(webSection && webSection.owned, locale);
  }

  function productConsoleHistoryHtml(sourceProject, locale, webSections) {
    var normalized = localeOf(locale);
    var copy = pageCopy[normalized];
    var historyCopy = translation(sourceProject.productHistory, normalized);
    return '<section class="sc-product-history" data-product-console-section="history"><h2>' + escapeHtml(copy.productHistory) +
      '</h2>' + productConsoleCopyHtml(historyCopy.body, webSections, 'history') + '</section>';
  }

  function productConsoleDesktopHtml(sourceProject, module, locale, base, figureOffset, webSections) {
    var moduleCopy = translation(module, locale);
    var figures = (module.evidenceIds || []).map(function (id) {
      return productConsoleFigureHtml(sourceProject, id, locale, base, 'console', figureOffset);
    }).join('');
    return '<section class="sc-product-console" data-product-console-section="desktop-app"><div class="sc-product-console__heading">' +
      '<span class="sc-product-console__signal" aria-hidden="true"></span><div><p class="sc-product-console__kicker">Desktop product / live state</p>' +
      '<h2>' + escapeHtml(moduleCopy.title || '') + '</h2>' + productConsoleCopyHtml(moduleCopy.summary, webSections, module.key) + '</div></div>' +
      '<div class="sc-product-console__screens">' + figures + '</div>' + productConsoleRoleHtml(module, locale, webSections) + '</section>';
  }

  function productConsoleApiHtml(sourceProject, module, locale, figureOffset, webSections) {
    var normalized = localeOf(locale);
    var moduleCopy = translation(module, normalized);
    var flow = sourceProject.apiFlow;
    var flowCopy = translation(flow, normalized);
    var nodeKeys = ['application', 'library', 'entry'];
    var outcomeKeys = ['ready', 'error-handled'];
    var nodes = flow.nodes.map(function (node, index) {
      return '<li data-api-node="' + nodeKeys[index] + '"><code>' + escapeHtml(node) + '</code></li>';
    }).join('');
    var outcomes = flow.outcomes.map(function (outcome, index) {
      return '<li data-api-outcome="' + outcomeKeys[index] + '"><code>' + escapeHtml(outcome) + '</code></li>';
    }).join('');
    var titleId = 'sc-api-flow-title-' + normalized;
    return '<section class="sc-case__section sc-product-api" data-product-console-section="api"><h2>' + escapeHtml(moduleCopy.title || '') +
      '</h2>' + productConsoleCopyHtml(moduleCopy.summary, webSections, module.key) + '<div class="sc-api-flow" role="group" aria-labelledby="' + titleId + '">' +
      '<div class="sc-api-flow__heading"><h3 id="' + titleId + '">' + escapeHtml(flowCopy.title || pageCopy[normalized].apiFlow) + '</h3><p>' +
      escapeHtml(flowCopy.summary || '') + '</p></div><ol class="sc-api-flow__nodes">' + nodes + '</ol><div class="sc-api-flow__outcomes"><span aria-hidden="true">↳</span>' +
      '<ul>' + outcomes + '</ul></div><p class="sc-change-note"><a href="' + escapeHtml(flow.changeNoteHref) + '" target="_blank" rel="noopener">' +
      escapeHtml(flowCopy.changeNoteLabel || '') + '</a></p></div>' + productConsoleRoleHtml(module, normalized, webSections) +
      productConsoleEvidenceLinksHtml(sourceProject, module.evidenceIds, normalized, figureOffset) + '</section>';
  }

  function productConsoleTrackHtml(sourceProject, track, locale, base, figureOffset, webSections) {
    var trackCopy = translation(track, locale);
    var figures = (track.evidenceIds || []).map(function (id) {
      return productConsoleFigureHtml(sourceProject, id, locale, base, track.key, figureOffset);
    }).join('');
    return '<section class="sc-case__section sc-product-application" data-product-console-section="' + escapeHtml(track.key) + '" data-track="' +
      escapeHtml(track.key) + '" data-track-kind="' + escapeHtml(track.kind) + '"><p class="sc-product-application__kind">' +
      escapeHtml(track.kind) + '</p><h2>' + escapeHtml(trackCopy.title || '') + '</h2>' + productConsoleCopyHtml(trackCopy.summary, webSections, track.key) +
      '<div class="sc-product-application__screens">' + figures + '</div>' + productConsoleRoleHtml(track, locale, webSections) + '</section>';
  }

  function productConsoleResourcesHtml(sourceProject, locale) {
    var copy = pageCopy[localeOf(locale)];
    var resources = (sourceProject.publicResources || []).map(function (resource) {
      var resourceCopy = translation(resource, locale);
      return '<li class="sc-resource-card" data-resource-type="' + escapeHtml(resource.type) + '"><a href="' + escapeHtml(resource.href) +
        '" target="_blank" rel="noopener"><span class="sc-resource-card__type">' + escapeHtml(resource.type) + '</span><strong>' +
        escapeHtml(resourceCopy.title || '') + '</strong><span>' + escapeHtml(resourceCopy.description || '') + '</span></a></li>';
    }).join('');
    return '<section class="sc-case__section" data-product-console-section="resources"><h2>' + escapeHtml(copy.publicResources) +
      '</h2><ul class="sc-resource-list">' + resources + '</ul></section>';
  }

  function caseStudyHtml(data, slug, base, isFile, locale) {
    var normalized = localeOf(locale);
    var copy = pageCopy[normalized];
    var project = validProjects(data, normalized).find(function (item) { return item.slug === slug; });
    if (!project) return '';
    var sourceProject = (data.projects || []).find(function (item) { return item.slug === slug; });
    var englishTitle = sourceProject ? translatedField(sourceProject, 'title', 'en') : '';
    var title = '<span>' + escapeHtml(project.title) + '</span>';
    if (normalized === 'ko' && englishTitle) title += '<small lang="en">' + escapeHtml(englishTitle) + '</small>';
    var pdfHref = assetHref(base, project.pdf[normalized]);
    var contactHref = i18n.routeHref(base, normalized, 'contact/', Boolean(isFile));
    var lead = evidenceMediaHtml(sourceProject, normalized, base, isFile);
    // Dense pages put the first visual (lead video/image or the 3D poster) between the header and the brief; js/local-projects.js only renumbers the figures.
    // Product-console cases have no lead: the 3D figure is Figure 1 after the product history and the media figures
    // (and their "Figure N" evidence links) shift by one.
    var isConsole = Boolean(sourceProject && sourceProject.caseLayout === 'product-console');
    // Dense layout: cases with web-only condensed copy (`web`) replace the long prose sections.
    var webCopy = sourceProject && sourceProject.web ? sourceProject.web[normalized] : null;
    var hasStory = Boolean(sourceProject && Array.isArray(sourceProject.storySections) && sourceProject.storySections.length);
    // Dense default layout with an image lead and a 3D scene: the 3D figure is Figure 1 above the brief and the lead image joins the gallery.
    var sceneFirst = Boolean(webCopy && !isConsole && !hasStory && lead && sourceProject.media && isApprovedImage(sourceProject.media.lead));
    var film = sourceProject ? filmFigureHtml(sourceProject.film, slug, normalized, base) : '';
    // Eager only when the 3D poster is the first visual.
    var sceneFigure = sourceProject ? scene3dFigureHtml(sourceProject.scene3d, normalized, base, isConsole || sceneFirst ? 1 : (lead ? 2 : 1), webCopy && webCopy.sceneCaption, !film && (sceneFirst || (!lead && !isConsole))) : '';
    if (sceneFirst && !sceneFigure) sceneFirst = false;
    var afterSceneFigure = sceneFirst ? 2 : (lead ? 2 : 1) + (sceneFigure ? 1 : 0);
    var header = '<header class="sc-case__header"><h1>' + title + '</h1>' +
      '<p class="sc-case__meta"><span>' + escapeHtml(project.period) + '</span> · <span>' + escapeHtml(projectStateLabel(project, normalized)) + '</span> · <span>' + project.tech.map(escapeHtml).join(', ') + '</span></p>' +
      '<p class="sc-case__thesis">' + escapeHtml(project.thesis) + '</p></header>';
    var links = '<p class="sc-case__links"><a href="' + escapeHtml(pdfHref) + '">' + escapeHtml(copy.openPdf) + '</a>' + projectLinksInline(project, normalized) +
      ' · <a href="' + escapeHtml(contactHref) + '">' + escapeHtml(copy.contact) + '</a></p>';
    var denseHeader = webCopy ? '<header class="sc-case__header"><h1>' + title + '</h1>' +
      '<p class="sc-case__meta"><span>' + escapeHtml(project.period) + '</span> · <span>' + escapeHtml(projectStateLabel(project, normalized)) + '</span></p>' +
      webTagsHtml(webCopy.tags) + '<p class="sc-case__thesis">' + escapeHtml(webCopy.thesis || project.thesis) + '</p></header>' : '';
    if (isConsole) {
      // Dense console: brief after the header, web items and one owned line per section, no limits section.
      var consoleWebSections = webCopy ? webCopy.sections || {} : null;
      var modules = sourceProject.consoleModules || [];
      var mediaOffset = sceneFigure ? 1 : 0;
      var tracks = (sourceProject.applicationTracks || []).map(function (track) {
        return productConsoleTrackHtml(sourceProject, track, normalized, base, mediaOffset, consoleWebSections);
      }).join('');
      var consoleScene = sceneFigure ? '<section class="sc-product-figure3d" data-product-console-section="figure3d">' + sceneFigure + '</section>' : '';
      var consoleLimits = webCopy ? '' : '<section class="sc-case__section sc-product-limits" data-product-console-section="limits"><h2>' + escapeHtml(copy.limits) + '</h2><p>' +
        escapeHtml(project.limitation) + '</p><p>' + escapeHtml(project.teamResult) + '</p></section>';
      return '<article class="sc-case sc-case--product-console" data-case="' + escapeHtml(project.slug) + '" data-case-layout="product-console">' +
        (webCopy ? denseHeader + film + webBriefHtml(webCopy, normalized) : header + film) +
        productConsoleHistoryHtml(sourceProject, normalized, consoleWebSections) + consoleScene +
        productConsoleDesktopHtml(sourceProject, modules[0], normalized, base, mediaOffset, consoleWebSections) +
        productConsoleApiHtml(sourceProject, modules[1], normalized, mediaOffset, consoleWebSections) + tracks +
        productConsoleResourcesHtml(sourceProject, normalized) + consoleLimits +
        '<p class="sc-case__links"><a href="' + escapeHtml(pdfHref) + '">' + escapeHtml(copy.openPdf) + '</a>' +
          ' · <a href="' + escapeHtml(contactHref) + '">' + escapeHtml(copy.contact) + '</a></p></article>';
    }
    if (webCopy) {
      var denseOpen = '<article class="sc-case" data-case="' + escapeHtml(project.slug) + '">' + denseHeader +
        (film ? film + webBriefHtml(webCopy, normalized) + (sceneFirst ? sceneFigure : lead) : (sceneFirst ? sceneFigure : lead) + webBriefHtml(webCopy, normalized));
      var denseClose = relatedProjectsHtml(data, sourceProject, normalized, base, isFile) + links + '</article>';
      if (hasStory) {
        var webSections = webCopy.sections || {};
        var overview = sceneFigure ? '<section class="sc-case__section"><h2>' + escapeHtml(copy.projectOverview) + '</h2>' + sceneFigure + '</section>' : '';
        return denseOpen + overview +
          storySectionsHtml(sourceProject, normalized, base, afterSceneFigure, 'before-standard', webSections) +
          storySectionsHtml(sourceProject, normalized, base, afterSceneFigure + storyFigureCount(sourceProject, 'before-standard'), 'after-standard', webSections) +
          denseClose;
      }
      var legacyFlow = legacyFlowFigureHtml(sourceProject, normalized, afterSceneFigure);
      return denseOpen + '<section class="sc-case__section"><h2>' + escapeHtml(copy.approach) + '</h2>' + (sceneFirst ? '' : sceneFigure) + pointsHtml(webCopy.points) + legacyFlow + '</section>' +
        caseGalleryHtml(project, normalized, base, afterSceneFigure + (legacyFlow ? 1 : 0), sceneFirst ? { lead: { item: sourceProject.media.lead, alt: translation(sourceProject, normalized).mediaAlt || sourceProject.mediaAlt || '', caption: leadCaptionOf(sourceProject, normalized) } } : null) + subcasesHtml(project, normalized) + denseClose;
    }
    var redundantLimitBlockKeys = {
      'mandibular-fracture': 'research-boundary',
      'rtms-navigation': 'clinical-product-boundary',
      'respiratory-surface-guidance': 'research-boundary',
      'unmanned-forklift': 'field-boundary',
      'ai-build-lab': 'privacy-metric-boundary'
    };
    function blocksOfType(types) {
      return types.reduce(function (ordered, type) {
        // Only these reviewed PDF boundary blocks repeat their case-level paragraph.
        // New limitations and the distinct OMFS validation status remain visible.
        return ordered.concat(project.blocks.filter(function (block) {
          return block.type === type && !(type === 'limitation' && block.key === redundantLimitBlockKeys[project.slug]);
        }));
      }, []).map(function (block) { return blockHtml(block, normalized); }).join('');
    }
    var approach = '<section class="sc-case__section"><h2>' + escapeHtml(copy.approach) + '</h2><p>' +
      escapeHtml(project.summary) + '</p>' + sceneFigure + blocksOfType(['system', 'text', 'list']) + '</section>';
    var roleLabel = project.roleLabel
      ? '<p class="sc-case__role-label">' + escapeHtml(project.roleLabel) + '</p>'
      : '';
    var problemSection = '<section class="sc-case__section"><h2>' + escapeHtml(copy.problem) + '</h2><p>' + escapeHtml(project.problem) + '</p></section>';
    var roleSection = '<section class="sc-case__section"><h2>' + escapeHtml(copy.personalRole) + '</h2>' + roleLabel + '<p>' + escapeHtml(project.role) + '</p></section>';
    var evidenceSection = '<section class="sc-case__section"><h2>' + escapeHtml(copy.results) + '</h2><p>' + escapeHtml(project.evidence) + '</p>' + blocksOfType(['evidence']) + '</section>';
    var limitSection = '<section class="sc-case__section"><h2>' + escapeHtml(copy.limits) + '</h2><p>' + escapeHtml(project.limitation) + '</p><p>' + escapeHtml(project.teamResult) + '</p>' + blocksOfType(['limitation']) + '</section>';
    if (hasStory) {
      var firstStoryFigure = afterSceneFigure;
      var projectOverviewSection = '<section class="sc-case__section"><h2>' + escapeHtml(copy.projectOverview) + '</h2><p>' +
        escapeHtml(project.summary) + '</p>' + sceneFigure + '</section>';
      return '<article class="sc-case" data-case="' + escapeHtml(project.slug) + '">' + header + film + lead + problemSection +
        projectOverviewSection + storySectionsHtml(sourceProject, normalized, base, firstStoryFigure, 'before-standard') +
        roleSection + evidenceSection + limitSection +
        storySectionsHtml(sourceProject, normalized, base,
          firstStoryFigure + storyFigureCount(sourceProject, 'before-standard'), 'after-standard') +
        relatedProjectsHtml(data, sourceProject, normalized, base, isFile) + links + '</article>';
    }
    return '<article class="sc-case" data-case="' + escapeHtml(project.slug) + '">' + header + film + lead + problemSection + approach +
      roleSection + evidenceSection + limitSection +
      caseGalleryHtml(project, normalized, base, afterSceneFigure) +
      subcasesHtml(project, normalized) +
      relatedProjectsHtml(data, sourceProject, normalized, base, isFile) + links + '</article>';
  }

  function mountAll(doc, data) {
    if (!doc || typeof doc.querySelectorAll !== 'function') return;
    var body = doc.body;
    var base = body && body.getAttribute ? (body.getAttribute('data-base') || '') : '';
    var locale = localeOf(body && body.getAttribute ? body.getAttribute('data-lang') : 'ko');
    var isFile = Boolean(doc.location && doc.location.protocol === 'file:');
    var mountedSlugs = validProjects(data, locale).map(function (project) { return project.slug; });

    function fill(selector, renderer) {
      Array.prototype.forEach.call(doc.querySelectorAll(selector), function (node) {
        var html = renderer(node);
        if (typeof html === 'string' && html) node.innerHTML = html;
      });
    }

    fill('[data-portfolio="home-projects"]', function (node) { return homeProjectGalleryHtml(data, base, isFile, locale, { tile: node && node.getAttribute && node.getAttribute('data-tile') === 'true' }); });
    fill('[data-portfolio="capability-index"]', function () { return capabilityIndexHtml(data, locale); });
    // Home achievements are generated from public-cv.json and remain accessible without JavaScript.
    fill('[data-portfolio="project-groups"]', function () { return projectGroupsHtml(data, base, isFile, locale); });
    fill('[data-portfolio="case-study"]', function (node) {
      var slug = node && node.getAttribute ? node.getAttribute('data-project') : '';
      return mountedSlugs.indexOf(slug) === -1 ? '' : caseStudyHtml(data, slug, base, isFile, locale);
    });
  }

  return {
    policy: policy,
    dataErrors: validatePortfolioData,
    isSafePublicPath: isSafePublicPath,
    displayPeriod: displayPeriod,
    localizePortfolioData: localizePortfolioData,
    validatePortfolioData: validatePortfolioData,
    pipelineErrors: pipelineErrors,
    pipelineMapHtml: pipelineMapHtml,
    homeProjectGalleryHtml: homeProjectGalleryHtml,
    capabilityIndexHtml: capabilityIndexHtml,
    highlightsHtml: highlightsHtml,
    projectGroupsHtml: projectGroupsHtml,
    mediaPreload: mediaPreload,
    evidenceMediaHtml: evidenceMediaHtml,
    caseGalleryHtml: caseGalleryHtml,
    storySectionsErrors: storySectionsErrors,
    storySectionsHtml: storySectionsHtml,
    systemFlowDiagramHtml: systemFlowDiagramHtml,
    systemFlowLevels: systemFlowLevels,
    calloutFigureHtml: calloutFigureHtml,
    flowReadableText: flowReadableText,
    normalizeDiagram: normalizeDiagram,
    diagramSvg: diagramSvg,
    storyFigureCount: storyFigureCount,
    relatedProjectsHtml: relatedProjectsHtml,
    caseStudyHtml: caseStudyHtml,
    scene3dFigureHtml: scene3dFigureHtml,
    filmFigureHtml: filmFigureHtml,
    mountAll: mountAll
  };
});
