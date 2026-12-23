const fs = require('node:fs');
const path = require('node:path');
const zlib = require('node:zlib');
const crypto = require('node:crypto');
const { publicScopeErrors, privateValidationErrors } = require('./public-scope.cjs');

const data = require('../js/portfolio-data.js');
const render = require('../js/portfolio-render.js');
const i18n = require('../js/site-i18n.js');
const {
  canonicalPdfSource,
  pdfSourceDigest
} = require('./portfolio-pdf-source.cjs');
const {
  extractPublicCvSummary,
  publicPiiFindings,
  renderPublicCvSummary
} = require('./public-cv-summary.cjs');

const contributionPattern = render.policy.contributionPercentagePattern;
const privatePartnerPattern = render.policy.prohibitedPartnerPattern;
const isSafePublicPath = render.isSafePublicPath;
const siteUrl = 'https://rafaam11.github.io/';
const pdfGeneratorRelativePath = path.join('scripts', 'generate-portfolio-pdfs.py');
const pdfGeneratorVersion = '3.3';
const pageMountContracts = [
  { tag: 'header', id: 'site-nav', label: 'shared navigation mount' },
  { tag: 'main', id: 'main-content', label: 'main-content landmark' },
  { tag: 'footer', id: 'site-footer', label: 'shared footer mount' }
];
const excludedProjectSlugs = [
  'ar-distance-meter',
  'c-arm-navigation',
  'llm-wiki',
  'oral-facial-ar',
  'orthognathic-ar',
  'quadruped-robot',
  'radioactive-digital-twin',
  'surgical-twin'
];
const standaloneLegacyFiles = [
  'js/scripts.js',
  'js/spatial-signal.js',
  'css/styles.css',
  'css/cv-theme.css',
  'css/spatial-signal.css'
];
const ignoredHtmlInventoryRoots = new Set(['.git', '.superpowers', 'docs', 'node_modules', 'public']);
const evidenceRegisterRelativePath = path.join('assets', 'projects', 'EVIDENCE_REGISTER.md');
const evidenceRegisterStates = new Set(['pending-review', 'approved-public', 'excluded']);
// The two CV PDFs are the author's own Word document (ko as written, en translated), tracked in
// assets/cv rather than generated. Their page count follows whatever the author's document runs to.
const cvPdfNames = ['jinmin-kim-cv-ko.pdf', 'jinmin-kim-cv-en.pdf'];
const evidenceMediaTypes = new Set(['image', 'video', 'repository', 'publication']);
const evidenceRegisterHeader = '| Evidence ID | Project | Media type | State | Public source | Provenance / usage |';
const evidenceRegisterSeparator = '| --- | --- | --- | --- | --- | --- |';
const localEvidenceExtensions = {
  image: new Set(['.png']),
  video: new Set(['.mp4'])
};
const maxRasterBytes = 50 * 1024 * 1024;
const maxDecodedRasterBytes = 100 * 1024 * 1024;
const maxVideoBytes = 20 * 1024 * 1024;
const prohibitedPngMetadataChunks = new Set(['tEXt', 'zTXt', 'iTXt', 'eXIf', 'tIME']);
const prohibitedMp4MetadataBoxes = new Set(['udta', 'meta', 'ilst', 'uuid']);
const mp4ContainerBoxes = new Set(['moov', 'trak', 'mdia', 'minf', 'stbl', 'dinf', 'edts', 'mvex', 'moof', 'traf', 'mfra']);
// 3D figures (docs/superpowers/specs/2026-10-30-3d-figures-design.md): engine, scenes, vendor three.js, posters.
const scene3dEngineRelativePath = 'js/scene3d.js';
const scene3dVendorFiles = ['three-r128.min.js'];
const maxScene3dScriptBytes = 400 * 1024;
const maxScene3dPosterBytes = 3 * 1024 * 1024;
const filmPlayerRelativePath = 'js/film-player.js';
const filmPolicy = Object.freeze({
  maxBytes: 14 * 1024 * 1024, targetDurationSeconds: 60, toleranceSeconds: 2, width: 1920, height: 1080, requireNoAudio: false, requireFastStart: true
});
const maxFilmPosterBytes = 400 * 1024;
const proseLocalPathPatterns = [
  /[a-z]:[\\/][^\s|]*/i,
  /\\\\[^\\/\s|]+[\\/][^\s|]*/i,
  /file:\/\/[^\s|]*/i,
  /(?:^|[\s"'`(=:])\/(?!\/)[a-z0-9._~-]+(?:\/[a-z0-9._~%+-]+)*/im,
  /(?:^|[\s"'`(=:])\.\.[\\/][^\s|]*/im,
  /\bpath\s*=\s*(?:"[^"]+"|'[^']+'|[^\s|]+)/i,
  /(?:^|[\\/])(?:private|raw|extracted|manifest)(?=[\\/]|$)/im,
  /(?:^|[\s"'`(=:])(?:[a-z0-9._-]+[\\/])+(?:[a-z0-9._-]+\.[a-z0-9._-]+)(?=$|[\s|),.;])/im
];

function portfolioRoutes() {
  return i18n.routeDescriptors;
}

function publicPortfolioFiles(rootDir) {
  return portfolioRoutes().flatMap((page) => [
    {
      relativePath: page.file,
      absolutePath: path.join(rootDir, page.file),
      route: page.route,
      page: page.page,
      locale: 'ko',
      allowsNamedEmployer: Boolean(page.allowsNamedEmployer)
    },
    {
      relativePath: path.join('en', page.file),
      absolutePath: path.join(rootDir, 'en', page.file),
      route: page.route,
      page: page.page,
      locale: 'en',
      allowsNamedEmployer: Boolean(page.allowsNamedEmployer)
    }
  ]);
}

function isPathInsideRoot(rootDir, candidatePath) {
  const relativePath = path.relative(path.resolve(rootDir), path.resolve(candidatePath));
  return Boolean(relativePath) &&
    relativePath !== '..' &&
    !relativePath.startsWith(`..${path.sep}`) &&
    !path.isAbsolute(relativePath);
}

function parseEvidenceRegister(content) {
  const entries = [];
  const errors = [];
  const seen = new Set();
  const lines = String(content || '').split(/\r?\n/);
  const nonTableLines = [];
  const skippedNonEntryLines = [];
  const headerIndexes = [];
  const separatorIndexes = [];
  const entryIndexes = [];

  for (let index = 0; index < lines.length; index++) {
    const line = lines[index].trim();
    if (!line.startsWith('|')) {
      nonTableLines.push(lines[index]);
      continue;
    }
    const cells = line.split('|').slice(1, -1).map((cell) => cell.trim());
    if (line === evidenceRegisterHeader) {
      headerIndexes.push(index);
      continue;
    }
    if (cells[0] === 'Evidence ID') {
      errors.push(`Evidence register line ${index + 1}: expected the exact evidence register schema header.`);
      skippedNonEntryLines.push(lines[index]);
      continue;
    }
    if (line === evidenceRegisterSeparator) {
      separatorIndexes.push(index);
      continue;
    }
    if (cells.length > 0 && cells.every((cell) => /^:?-+:?$/.test(cell))) {
      errors.push(`Evidence register line ${index + 1}: expected the exact six-cell evidence register separator.`);
      skippedNonEntryLines.push(lines[index]);
      continue;
    }
    if (cells.length !== 6) {
      errors.push(`Evidence register line ${index + 1}: expected six table columns.`);
      skippedNonEntryLines.push(lines[index]);
      continue;
    }
    entryIndexes.push(index);
    const [id, project, type, state, source, note] = cells;
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id)) errors.push(`${id || `line ${index + 1}`}: invalid stable evidence id.`);
    if (seen.has(id)) errors.push(`${id}: duplicate evidence id.`);
    seen.add(id);
    if (!evidenceMediaTypes.has(type)) errors.push(`${id}: unknown registered media type.`);
    if (!evidenceRegisterStates.has(state)) errors.push(`${id}: unknown evidence register state.`);
    if (!note) errors.push(`${id}: missing provenance or usage note.`);
    entries.push({ id, project, type, state, source, note });
  }

  if (headerIndexes.length === 0) errors.push('Evidence register is missing exact evidence register schema header.');
  if (headerIndexes.length > 1) errors.push('Evidence register contains a duplicate exact evidence register schema header.');
  if (separatorIndexes.length === 0) errors.push('Evidence register is missing exact evidence register separator.');
  if (separatorIndexes.length > 1) errors.push('Evidence register contains a duplicate exact evidence register separator.');
  if (headerIndexes.length === 1 && separatorIndexes.length === 1 && separatorIndexes[0] !== headerIndexes[0] + 1) {
    errors.push('The exact evidence register separator must immediately follow the schema header.');
  }
  if (separatorIndexes.length === 1 && entryIndexes.some((index) => index < separatorIndexes[0])) {
    errors.push('Evidence register entries must follow the exact header and separator.');
  }
  if (entries.length === 0) errors.push('Evidence register contains no entries.');
  return {
    entries,
    errors,
    nonTableProse: nonTableLines.join('\n'),
    skippedNonEntryProse: skippedNonEntryLines.join('\n')
  };
}

function proseContainsLocalPath(value) {
  const withoutHttpsUrls = String(value || '').replace(/https:\/\/[^\s|<>"']+/gi, (token) => (
    isSafeHttpsUrl(token) ? ' HTTPS_URL ' : token
  ));
  return proseLocalPathPatterns.some((pattern) => pattern.test(withoutHttpsUrls));
}

function readEvidenceRegister(rootDir) {
  const registerPath = path.join(rootDir, evidenceRegisterRelativePath);
  const inspection = inspectExactLocalPath(rootDir, evidenceRegisterRelativePath.replace(/\\/g, '/'));
  if (inspection.errors.length || !inspection.filePath || !fs.lstatSync(inspection.filePath).isFile()) {
    return {
      path: registerPath,
      entries: [],
      errors: [`${evidenceRegisterRelativePath.replace(/\\/g, '/')}: missing or unsafe public evidence register (${inspection.errors.join(' ')}).`]
    };
  }
  const content = fs.readFileSync(inspection.filePath, 'utf8');
  const parsed = parseEvidenceRegister(content);
  if (proseContainsLocalPath(parsed.nonTableProse)) {
    parsed.errors.push('Evidence register non-table prose contains a private source path or restricted source label.');
  }
  if (proseContainsLocalPath(parsed.skippedNonEntryProse)) {
    parsed.errors.push('Evidence register skipped non-entry line contains a private source path or restricted source label.');
  }
  for (const entry of parsed.entries) {
    if (proseContainsLocalPath(entry.note)) {
      parsed.errors.push(`${entry.id}: provenance or usage contains a private source path or restricted source label.`);
    }
  }
  const prohibitedPartner = content.match(privatePartnerPattern)?.[0];
  if (prohibitedPartner) parsed.errors.push(`Evidence register contains a nonpublic partner or company-project name: ${prohibitedPartner}.`);
  return { path: registerPath, entries: parsed.entries, errors: parsed.errors };
}

function isSafeHttpsUrl(value) {
  const authority = typeof value === 'string' && value.match(/^https:\/\/([^/?#\s]+)(?:[/?#]|$)/i)?.[1];
  if (!authority || value !== value.trim() || value.includes('\\') || authority.endsWith(':')) return false;
  try {
    const parsed = new URL(value);
    return parsed.protocol === 'https:' && !parsed.username && !parsed.password && Boolean(parsed.hostname);
  } catch {
    return false;
  }
}

function repeatedlyDecodeUrlComponent(value) {
  let decoded = String(value || '');
  for (let index = 0; index < 6; index += 1) {
    let next;
    try {
      next = decodeURIComponent(decoded.replace(/\+/g, '%20'));
    } catch {
      return { value: decoded, malformed: true };
    }
    if (next === decoded) return { value: decoded, malformed: false };
    decoded = next;
  }
  return { value: decoded, malformed: /%[a-f0-9]{2}/i.test(decoded) };
}

function isPrivateNetworkHostname(hostname) {
  const normalized = String(hostname || '').toLowerCase().replace(/^\[|\]$/g, '').replace(/\.$/, '');
  if (!normalized || normalized === 'localhost' || normalized.endsWith('.localhost') ||
      normalized.endsWith('.local') || normalized.endsWith('.internal') || normalized.endsWith('.lan')) return true;
  const ipv4 = normalized.split('.');
  if (ipv4.length === 4 && ipv4.every((part) => /^\d{1,3}$/.test(part) && Number(part) <= 255)) {
    const [first, second] = ipv4.map(Number);
    return first === 0 || first === 10 || first === 127 || first >= 224 ||
      (first === 100 && second >= 64 && second <= 127) ||
      (first === 169 && second === 254) ||
      (first === 172 && second >= 16 && second <= 31) ||
      (first === 192 && second === 168);
  }
  if (normalized.includes(':')) {
    if (normalized === '::' || normalized === '::1' || normalized.startsWith('fc') || normalized.startsWith('fd') ||
        /^fe[89ab]/.test(normalized)) return true;
    const mapped = normalized.match(/::ffff:(\d+\.\d+\.\d+\.\d+)$/)?.[1];
    if (mapped) return isPrivateNetworkHostname(mapped);
  }
  return !normalized.includes('.');
}

function publicEvidenceUrlErrors(value) {
  if (!isSafeHttpsUrl(value)) return ['external evidence requires a public HTTPS URL.'];
  const parsed = new URL(value);
  if (isPrivateNetworkHostname(parsed.hostname)) return ['external evidence must not use a private-network or loopback host.'];
  const decoded = repeatedlyDecodeUrlComponent(`${parsed.pathname}${parsed.search}${parsed.hash}`);
  if (decoded.malformed) return ['external evidence URL contains malformed or excessively encoded path data.'];
  const surface = decoded.value.replace(/\\/g, '/');
  if (/[a-z]:\//i.test(surface) || /(?:^|[^:])\/\//.test(surface) || /file:\/\//i.test(surface) ||
      /(?:^|[/])(?:users|home|tmp|onedrive)(?:[/]|$)/i.test(surface) ||
      /(?:^|[/])private[/](?:raw|extracted|manifest)(?:[/]|$)/i.test(surface) ||
      /(?:^|[/])(?:extracted|manifest)(?:[/]|$)/i.test(surface)) {
    return ['external evidence URL exposes an encoded local source path.'];
  }
  return [];
}

function canonicalMediaEntries(candidate) {
  const entries = [];
  for (const project of Array.isArray(candidate && candidate.projects) ? candidate.projects : []) {
    const media = project && project.media;
    if (!project) continue;
    if (media && typeof media === 'object') {
      for (const slot of ['lead', 'video', 'poster']) {
        if (media[slot]) entries.push({ project, item: media[slot], slot });
      }
      for (const [index, item] of (Array.isArray(media.references) ? media.references : []).entries()) {
        entries.push({ project, item, slot: `reference ${index}` });
      }
      for (const [index, item] of (Array.isArray(media.gallery) ? media.gallery : []).entries()) {
        entries.push({ project, item, slot: `gallery ${index}` });
      }
    }
    for (const section of (Array.isArray(project.storySections) ? project.storySections : [])) {
      for (const [index, item] of (Array.isArray(section && section.media) ? section.media : []).entries()) {
        const slot = `story ${section.key} media ${index}`;
        entries.push({ project, item, slot });
        if (item && item.poster) entries.push({ project, item: item.poster, slot: `${slot} poster` });
      }
    }
  }
  return entries;
}

let crcTable;

function crc32(buffer) {
  if (!crcTable) {
    crcTable = Array.from({ length: 256 }, (_, value) => {
      let current = value;
      for (let bit = 0; bit < 8; bit++) current = (current & 1) ? (0xedb88320 ^ (current >>> 1)) : (current >>> 1);
      return current >>> 0;
    });
  }
  let crc = 0xffffffff;
  for (const byte of buffer) crc = crcTable[(crc ^ byte) & 0xff] ^ (crc >>> 8);
  return (crc ^ 0xffffffff) >>> 0;
}

function pngDimensions(buffer) {
  const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  if (buffer.length < 57 || buffer.length > maxRasterBytes || !buffer.subarray(0, 8).equals(signature)) return null;

  let offset = 8;
  let header;
  let sawHeader = false;
  let sawPalette = false;
  let sawImageData = false;
  let imageDataEnded = false;
  let sawEnd = false;
  const imageData = [];

  while (offset < buffer.length) {
    if (offset + 12 > buffer.length) return null;
    const length = buffer.readUInt32BE(offset);
    if (length > maxRasterBytes || offset + 12 + length > buffer.length) return null;
    const typeStart = offset + 4;
    const dataStart = typeStart + 4;
    const dataEnd = dataStart + length;
    const type = buffer.toString('ascii', typeStart, dataStart);
    const chunkData = buffer.subarray(dataStart, dataEnd);
    const declaredCrc = buffer.readUInt32BE(dataEnd);
    if (crc32(buffer.subarray(typeStart, dataEnd)) !== declaredCrc) return null;
    offset = dataEnd + 4;

    if (!sawHeader && type !== 'IHDR') return null;
    if (type === 'IHDR') {
      if (sawHeader || length !== 13) return null;
      sawHeader = true;
      header = {
        width: chunkData.readUInt32BE(0),
        height: chunkData.readUInt32BE(4),
        bitDepth: chunkData[8],
        colorType: chunkData[9],
        compression: chunkData[10],
        filter: chunkData[11],
        interlace: chunkData[12]
      };
    } else if (type === 'PLTE') {
      if (sawPalette || sawImageData || length === 0 || length % 3 !== 0 || length > 768) return null;
      sawPalette = true;
    } else if (type === 'IDAT') {
      if (imageDataEnded || length === 0) return null;
      sawImageData = true;
      imageData.push(chunkData);
    } else if (type === 'IEND') {
      if (!sawImageData || length !== 0 || offset !== buffer.length) return null;
      sawEnd = true;
      break;
    } else {
      if (sawImageData) imageDataEnded = true;
      if ((buffer[typeStart] & 0x20) === 0) return null;
    }
    if (type !== 'IDAT' && sawImageData && type !== 'IEND') imageDataEnded = true;
  }

  if (!sawHeader || !sawImageData || !sawEnd || !header) return null;
  const validDepths = {
    0: new Set([1, 2, 4, 8, 16]),
    2: new Set([8, 16]),
    3: new Set([1, 2, 4, 8]),
    4: new Set([8, 16]),
    6: new Set([8, 16])
  };
  const channels = { 0: 1, 2: 3, 3: 1, 4: 2, 6: 4 };
  if (!validDepths[header.colorType] || !validDepths[header.colorType].has(header.bitDepth) ||
      header.width <= 0 || header.height <= 0 || header.width > 32768 || header.height > 32768 ||
      header.compression !== 0 || header.filter !== 0 || header.interlace !== 0 ||
      (header.colorType === 3 && !sawPalette) || ([0, 4].includes(header.colorType) && sawPalette)) return null;

  const rowBytes = Math.ceil((header.width * channels[header.colorType] * header.bitDepth) / 8);
  const expectedBytes = (rowBytes + 1) * header.height;
  if (!Number.isSafeInteger(expectedBytes) || expectedBytes <= 0 || expectedBytes > maxDecodedRasterBytes) return null;
  let decoded;
  try {
    decoded = zlib.inflateSync(Buffer.concat(imageData), { maxOutputLength: expectedBytes });
  } catch {
    return null;
  }
  if (decoded.length !== expectedBytes) return null;
  for (let row = 0; row < header.height; row++) {
    if (decoded[row * (rowBytes + 1)] > 4) return null;
  }
  return { width: header.width, height: header.height };
}

function imageDimensions(filePath, extension) {
  if (extension !== '.png') return null;
  const buffer = fs.readFileSync(filePath);
  return pngDimensions(buffer);
}

function pngChunkTypes(buffer) {
  const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  if (buffer.length < 20 || !buffer.subarray(0, 8).equals(signature)) return null;
  const types = [];
  let offset = 8;
  while (offset < buffer.length) {
    if (offset + 12 > buffer.length) return null;
    const length = buffer.readUInt32BE(offset);
    const end = offset + 12 + length;
    if (length > maxRasterBytes || end > buffer.length) return null;
    const type = buffer.toString('ascii', offset + 4, offset + 8);
    types.push(type);
    offset = end;
    if (type === 'IEND') return offset === buffer.length ? types : null;
  }
  return null;
}

function mp4Boxes(buffer, start = 0, end = buffer.length) {
  const boxes = [];
  let offset = start;
  while (offset < end) {
    if (offset + 8 > end) return null;
    const size32 = buffer.readUInt32BE(offset);
    const type = buffer.toString('latin1', offset + 4, offset + 8);
    let headerSize = 8;
    let size = size32;
    if (size32 === 1) {
      if (offset + 16 > end) return null;
      const extended = buffer.readBigUInt64BE(offset + 8);
      if (extended > BigInt(Number.MAX_SAFE_INTEGER)) return null;
      size = Number(extended);
      headerSize = 16;
    } else if (size32 === 0) {
      size = end - offset;
    }
    if (size < headerSize || offset + size > end) return null;
    boxes.push({ type, start: offset, dataStart: offset + headerSize, end: offset + size });
    offset += size;
    if (size32 === 0 && offset !== end) return null;
  }
  return offset === end ? boxes : null;
}

function isEmptyMp4MetadataWrapper(buffer, box) {
  if (!box || box.type !== 'udta') return false;
  const userDataChildren = mp4Boxes(buffer, box.dataStart, box.end);
  if (!userDataChildren || userDataChildren.length !== 1 || userDataChildren[0].type !== 'meta') return false;
  const metadata = userDataChildren[0];
  if (metadata.end - metadata.dataStart < 4 || !buffer.subarray(metadata.dataStart, metadata.dataStart + 4).equals(Buffer.alloc(4))) return false;
  const metadataChildren = mp4Boxes(buffer, metadata.dataStart + 4, metadata.end);
  if (!metadataChildren || metadataChildren.length !== 2 || metadataChildren[0].type !== 'hdlr' || metadataChildren[1].type !== 'ilst') return false;
  const handler = metadataChildren[0];
  const itemList = metadataChildren[1];
  if (handler.end - handler.dataStart !== 25 || itemList.end !== itemList.dataStart) return false;
  const expectedHandler = Buffer.alloc(25);
  expectedHandler.write('mdir', 8, 'ascii');
  expectedHandler.write('appl', 12, 'ascii');
  return buffer.subarray(handler.dataStart, handler.end).equals(expectedHandler);
}

function findMp4MetadataBox(buffer, boxes, depth = 0) {
  if (depth > 12) return 'excessive nesting';
  for (const box of boxes) {
    if (isEmptyMp4MetadataWrapper(buffer, box)) continue;
    if (prohibitedMp4MetadataBoxes.has(box.type)) return box.type;
    if (!mp4ContainerBoxes.has(box.type)) continue;
    const children = mp4Boxes(buffer, box.dataStart, box.end);
    if (!children) return 'malformed nested container';
    const nested = findMp4MetadataBox(buffer, children, depth + 1);
    if (nested) return nested;
  }
  return '';
}

function mp4DurationSeconds(buffer, movieHeader) {
  const length = movieHeader.end - movieHeader.dataStart;
  if (length < 20) return null;
  const version = buffer[movieHeader.dataStart];
  if (version === 0) {
    const timescale = buffer.readUInt32BE(movieHeader.dataStart + 12);
    const duration = buffer.readUInt32BE(movieHeader.dataStart + 16);
    return timescale > 0 ? duration / timescale : null;
  }
  if (version === 1 && length >= 32) {
    const timescale = buffer.readUInt32BE(movieHeader.dataStart + 20);
    const duration = buffer.readBigUInt64BE(movieHeader.dataStart + 24);
    if (timescale <= 0 || duration > BigInt(Number.MAX_SAFE_INTEGER)) return null;
    return Number(duration) / timescale;
  }
  return null;
}

function mp4TrackInfo(buffer, moovChildren) {
  const handlerTypes = [];
  let video = null;
  for (const track of moovChildren.filter((box) => box.type === 'trak')) {
    const trackChildren = mp4Boxes(buffer, track.dataStart, track.end);
    if (!trackChildren) continue;
    const trackHeader = trackChildren.find((box) => box.type === 'tkhd');
    let width = null;
    let height = null;
    if (trackHeader && trackHeader.end - trackHeader.dataStart >= 8) {
      width = buffer.readUInt32BE(trackHeader.end - 8) / 65536;
      height = buffer.readUInt32BE(trackHeader.end - 4) / 65536;
    }
    for (const media of trackChildren.filter((box) => box.type === 'mdia')) {
      const mediaChildren = mp4Boxes(buffer, media.dataStart, media.end);
      if (!mediaChildren) continue;
      let handlerType = '';
      for (const handler of mediaChildren.filter((box) => box.type === 'hdlr')) {
        if (handler.end - handler.dataStart >= 12) {
          handlerType = buffer.toString('ascii', handler.dataStart + 8, handler.dataStart + 12);
          handlerTypes.push(handlerType);
          break;
        }
      }
      if (handlerType !== 'vide' || video) continue;
      let sampleEntry = '';
      let codedWidth = null;
      let codedHeight = null;
      for (const mediaInfo of mediaChildren.filter((box) => box.type === 'minf')) {
        const mediaInfoChildren = mp4Boxes(buffer, mediaInfo.dataStart, mediaInfo.end);
        if (!mediaInfoChildren) continue;
        for (const sampleTable of mediaInfoChildren.filter((box) => box.type === 'stbl')) {
          const sampleTableChildren = mp4Boxes(buffer, sampleTable.dataStart, sampleTable.end);
          if (!sampleTableChildren) continue;
          const sampleDescription = sampleTableChildren.find((box) => box.type === 'stsd');
          if (!sampleDescription || sampleDescription.end - sampleDescription.dataStart < 16) continue;
          const entryCount = buffer.readUInt32BE(sampleDescription.dataStart + 4);
          if (entryCount > 0) {
            sampleEntry = buffer.toString('latin1', sampleDescription.dataStart + 12, sampleDescription.dataStart + 16);
            const entryStart = sampleDescription.dataStart + 8;
            const entrySize = buffer.readUInt32BE(entryStart);
            if (entrySize >= 36 && entryStart + entrySize <= sampleDescription.end) {
              codedWidth = buffer.readUInt16BE(entryStart + 32);
              codedHeight = buffer.readUInt16BE(entryStart + 34);
            }
          }
        }
      }
      video = {
        sampleEntry,
        width: codedWidth > 0 ? codedWidth : width,
        height: codedHeight > 0 ? codedHeight : height
      };
    }
  }
  return { handlerTypes, video };
}

function approvedMp4Errors(filePath, videoPolicy) {
  const errors = [];
  const policy = videoPolicy || {
    maxBytes: maxVideoBytes,
    minDurationSeconds: 15,
    maxDurationSeconds: 30
  };
  const usesLegacyPolicy = !videoPolicy;
  const size = fs.statSync(filePath).size;
  if (size > policy.maxBytes) {
    return [usesLegacyPolicy
      ? 'approved video must be 20 MB or less.'
      : `approved video must be ${policy.maxBytes} bytes or less.`];
  }
  const buffer = fs.readFileSync(filePath);
  const boxes = mp4Boxes(buffer);
  if (!boxes || boxes.length < 3 || boxes[0].type !== 'ftyp') return ['approved video must be a structurally valid MP4 container.'];
  const fileType = boxes[0];
  if (fileType.end - fileType.dataStart < 8 || !/^[\x20-\x7e]{4}$/.test(buffer.toString('ascii', fileType.dataStart, fileType.dataStart + 4))) {
    return ['approved video must contain a valid MP4 file-type box.'];
  }
  const movieBoxes = boxes.filter((box) => box.type === 'moov');
  const mediaBoxes = boxes.filter((box) => box.type === 'mdat' && box.end > box.dataStart);
  const firstMediaBox = boxes.find((box) => box.type === 'mdat');
  if (movieBoxes.length !== 1 || mediaBoxes.length === 0) return ['approved video must contain one movie box and non-empty media data.'];
  const movieChildren = mp4Boxes(buffer, movieBoxes[0].dataStart, movieBoxes[0].end);
  if (!movieChildren) return ['approved video contains a malformed MP4 movie box.'];
  const movieHeaders = movieChildren.filter((box) => box.type === 'mvhd');
  const duration = movieHeaders.length === 1 ? mp4DurationSeconds(buffer, movieHeaders[0]) : null;
  if (usesLegacyPolicy) {
    if (!Number.isFinite(duration) || duration < policy.minDurationSeconds || duration > policy.maxDurationSeconds) {
      errors.push('approved video duration must be within the public 15-30 seconds target.');
    }
  } else if (!Number.isFinite(duration) || Math.abs(duration - policy.targetDurationSeconds) > policy.toleranceSeconds) {
    errors.push(`approved video duration must be within ${policy.toleranceSeconds} seconds of ${policy.targetDurationSeconds} seconds.`);
  }
  const trackInfo = mp4TrackInfo(buffer, movieChildren);
  if (!trackInfo.video) {
    errors.push('approved MP4 must contain a video track.');
  } else if (!usesLegacyPolicy) {
    if (!['avc1', 'avc3'].includes(trackInfo.video.sampleEntry)) errors.push('approved video codec must be H.264 (avc1 or avc3).');
    if (trackInfo.video.width !== policy.width || trackInfo.video.height !== policy.height) {
      errors.push(`approved video dimensions must be ${policy.width} x ${policy.height}.`);
    }
  }
  if (!usesLegacyPolicy && policy.requireNoAudio && trackInfo.handlerTypes.includes('soun')) {
    errors.push('approved video must not contain an audio track.');
  }
  if (!usesLegacyPolicy && policy.requireFastStart && movieBoxes[0].start >= firstMediaBox.start) {
    errors.push('approved video must use fast-start MP4 layout.');
  }
  const metadataBox = findMp4MetadataBox(buffer, boxes);
  if (metadataBox) errors.push(`approved MP4 must be metadata-stripped; prohibited metadata box: ${metadataBox}.`);
  // Compressed sample data inside mdat is random enough to spell short path- or name-like fragments,
  // so names and PII are scanned only in container/metadata boxes, while the whole file is scanned
  // for a structural local path (drive letter or UNC prefix followed by at least one directory segment).
  const metadataBytes = Buffer.concat(boxes.filter((box) => box.type !== 'mdat').map((box) => buffer.subarray(box.start, box.end)));
  const printable = (metadataBytes.toString('latin1').match(/[\x20-\x7e]{6,}/g) || []).join('\n');
  const printableAll = (buffer.toString('latin1').match(/[\x20-\x7e]{6,}/g) || []).join('\n');
  const structuralLocalPath = /(?:^|[\s"'(])(?:[A-Za-z]:[\\/]|\\\\[A-Za-z0-9_.-]{1,64}[\\/])[A-Za-z0-9_.-]{1,64}[\\/][A-Za-z0-9_.-]{1,64}(?:[\\/]|\b)|file:\/\/|OneDrive|private[\\/]raw/im;
  const pii = publicPiiFindings(printable);
  if (proseContainsLocalPath(printable) || structuralLocalPath.test(printableAll)) errors.push('approved MP4 exposes a private path.');
  if (pii.length || /(?:PatientName|PatientID|DICOM|OneDrive|GPSLatitude|GPSLongitude)/i.test(printable)) {
    errors.push('approved MP4 exposes private PII or source metadata.');
  }
  const prohibitedPartner = printable.match(privatePartnerPattern)?.[0];
  if (prohibitedPartner) errors.push(`approved MP4 contains a nonpublic partner or company-project name: ${prohibitedPartner}.`);
  return errors;
}

function isRelativePathInside(relativePath) {
  return Boolean(relativePath) && relativePath !== '..' &&
    !relativePath.startsWith(`..${path.sep}`) && !path.isAbsolute(relativePath);
}

function inspectExactLocalPath(rootDir, relativeSource) {
  const errors = [];
  const segments = String(relativeSource || '').replace(/\\/g, '/').split('/').filter(Boolean);
  let current = path.resolve(rootDir);
  let rootRealPath;
  try {
    rootRealPath = fs.realpathSync.native(current);
  } catch {
    return { errors: ['Evidence root cannot be resolved.'], filePath: null };
  }

  for (const segment of segments) {
    let names;
    try {
      names = fs.readdirSync(current);
    } catch {
      errors.push(`${relativeSource}: missing approved local asset.`);
      return { errors, filePath: null };
    }
    const exactName = names.find((name) => name === segment);
    if (!exactName) {
      if (names.some((name) => name.toLowerCase() === segment.toLowerCase())) {
        errors.push(`${relativeSource}: declaration must match exact filesystem case.`);
      } else {
        errors.push(`${relativeSource}: missing approved local asset.`);
      }
      return { errors, filePath: null };
    }

    current = path.join(current, exactName);
    let stats;
    try {
      stats = fs.lstatSync(current);
    } catch {
      errors.push(`${relativeSource}: missing approved local asset.`);
      return { errors, filePath: null };
    }
    if (stats.isSymbolicLink()) {
      errors.push(`${relativeSource}: symbolic link or reparse point is not allowed for public evidence.`);
      return { errors, filePath: null };
    }
    let realPath;
    try {
      realPath = fs.realpathSync.native(current);
    } catch {
      errors.push(`${relativeSource}: approved local asset realpath cannot be resolved.`);
      return { errors, filePath: null };
    }
    if (!isRelativePathInside(path.relative(rootRealPath, realPath))) {
      errors.push(`${relativeSource}: public evidence realpath escapes the repository root.`);
      return { errors, filePath: null };
    }
  }
  return { errors, filePath: current };
}

function approvedLocalEvidenceErrors(entry, rootDir, item) {
  const errors = [];
  const source = entry.source;
  const normalizedSource = typeof source === 'string' ? source.replace(/\\/g, '/') : '';
  const expectedPrefix = `assets/projects/${entry.project}/`;
  if (!isSafePublicPath(source) || isSafeHttpsUrl(source)) {
    return [`${entry.id}: approved ${entry.type} requires a safe repository-relative source.`];
  }
  if (normalizedSource.split('/').some((segment) => /^(?:private|raw|extracted|manifest)$/i.test(segment))) {
    errors.push(`${entry.id}: approved local asset path contains a restricted source directory segment.`);
  }
  if (!normalizedSource.startsWith(expectedPrefix)) {
    errors.push(`${entry.id}: approved local asset must resolve below its project directory.`);
  }
  const relativeName = normalizedSource.slice(expectedPrefix.length);
  const nameSegments = relativeName.split('/');
  if (!relativeName || normalizedSource !== normalizedSource.toLowerCase() ||
      nameSegments.some((segment) => !/^[a-z0-9][a-z0-9._-]*$/.test(segment))) {
    errors.push(`${entry.id}: approved local asset requires a lower-case safe file name.`);
  }
  const extension = path.posix.extname(normalizedSource);
  if (!localEvidenceExtensions[entry.type].has(extension) || extension !== extension.toLowerCase()) {
    errors.push(`${entry.id}: approved ${entry.type} requires an allowlisted lower-case extension.`);
  }
  const absolutePath = path.resolve(rootDir, normalizedSource.replace(/\//g, path.sep));
  const projectRoot = path.resolve(rootDir, 'assets', 'projects', entry.project);
  const relativeToProject = path.relative(projectRoot, absolutePath);
  if (!isRelativePathInside(relativeToProject)) {
    if (!errors.some((error) => /below its project directory/.test(error))) {
      errors.push(`${entry.id}: approved local asset must resolve below its project directory.`);
    }
  } else {
    const inspection = inspectExactLocalPath(rootDir, normalizedSource);
    errors.push(...inspection.errors.map((error) => `${entry.id}: ${error}`));
    if (inspection.filePath && !fs.lstatSync(inspection.filePath).isFile()) {
      errors.push(`${entry.id}: approved local source must be a regular file.`);
    } else if (inspection.filePath && entry.type === 'image') {
      const buffer = fs.readFileSync(inspection.filePath);
      if (!pngDimensions(buffer)) {
        errors.push(`${entry.id}: approved raster image must be structurally complete and decodable with valid intrinsic dimensions.`);
      } else {
        const metadataChunks = (pngChunkTypes(buffer) || []).filter((type) => prohibitedPngMetadataChunks.has(type));
        if (metadataChunks.length) {
          errors.push(`${entry.id}: approved PNG must be metadata-stripped; prohibited metadata chunk(s): ${metadataChunks.join(', ')}.`);
        }
      }
    } else if (inspection.filePath && entry.type === 'video' && extension === '.mp4') {
      errors.push(...approvedMp4Errors(inspection.filePath, item && item.videoPolicy).map((error) => `${entry.id}: ${error}`));
    }
  }
  return errors;
}

function evidenceRegistryErrors(candidate, rootDir) {
  const register = readEvidenceRegister(rootDir);
  const errors = register.errors.slice();
  const entriesById = new Map();
  const canonicalEntries = canonicalMediaEntries(candidate);
  const canonicalEntriesById = new Map();
  const videoPoliciesById = new Map();
  for (const canonicalEntry of canonicalEntries) {
    const item = canonicalEntry.item;
    if (!item || typeof item.id !== 'string') continue;
    if (!canonicalEntriesById.has(item.id)) canonicalEntriesById.set(item.id, canonicalEntry);
    if (!item.videoPolicy || typeof item.videoPolicy !== 'object' || Array.isArray(item.videoPolicy)) continue;
    const signature = JSON.stringify(Object.fromEntries(
      Object.keys(item.videoPolicy).sort().map((key) => [key, item.videoPolicy[key]])
    ));
    const previousPolicy = videoPoliciesById.get(item.id);
    if (previousPolicy && previousPolicy.signature !== signature) {
      errors.push(`${item.id}: conflicting video policies are declared for the same canonical media id.`);
    } else if (!previousPolicy) {
      videoPoliciesById.set(item.id, { signature, canonicalEntry });
      canonicalEntriesById.set(item.id, canonicalEntry);
    }
  }
  for (const entry of register.entries) {
    if (!entriesById.has(entry.id)) entriesById.set(entry.id, entry);
    if (!i18n.canonicalCaseSlugs.includes(entry.project)) errors.push(`${entry.id}: unknown registered project.`);
    const hasSource = entry.source && entry.source !== '-';
    if ((entry.state === 'pending-review' || entry.state === 'excluded') && entry.source !== '-') {
      errors.push(`${entry.id}: ${entry.state} evidence source must be exactly "-" and must not declare a public source.`);
    }
    if (entry.state === 'approved-public' && !hasSource) errors.push(`${entry.id}: approved-public evidence requires a public source.`);
    if (entry.state === 'approved-public' && ['repository', 'publication'].includes(entry.type)) {
      errors.push(...publicEvidenceUrlErrors(entry.source).map((error) => `${entry.id}: unsafe external evidence source: ${error}`));
    }
    if (entry.state === 'approved-public' && ['image', 'video'].includes(entry.type)) {
      errors.push(...approvedLocalEvidenceErrors(entry, rootDir, canonicalEntriesById.get(entry.id)?.item));
    }
  }

  const declaredIds = new Set();
  for (const { project, item, slot } of canonicalEntries) {
    if (!item || typeof item.id !== 'string' || !item.id) continue;
    declaredIds.add(item.id);
    const entry = entriesById.get(item.id);
    if (!entry) {
      errors.push(`${project.slug} ${slot} ${item.id}: canonical media id is not registered.`);
      continue;
    }
    if (entry.project !== project.slug) errors.push(`${item.id}: registered project mismatch; expected ${project.slug}.`);
    if (entry.type !== item.type) errors.push(`${item.id}: registered media type mismatch; expected ${item.type}.`);
    const expectedState = item.status === 'approved' ? 'approved-public' : item.status === 'pending-approval' ? 'pending-review' : '';
    if (expectedState && entry.state !== expectedState) errors.push(`${item.id}: registered state mismatch; expected ${expectedState}.`);
    if (item.status === 'approved' && entry.source !== item.publicPath) errors.push(`${item.id}: registered public source does not match canonical media.`);
  }
  for (const entry of register.entries) {
    if (entry.state !== 'excluded' && !declaredIds.has(entry.id)) errors.push(`${entry.id}: registered evidence is not declared by canonical media.`);
  }

  for (const project of Array.isArray(candidate && candidate.projects) ? candidate.projects : []) {
    const lead = project.media && project.media.lead;
    const video = project.media && project.media.video;
    const approvedLeadVideo = Boolean(lead && lead.type === 'video' && lead.status === 'approved');
    const approvedSecondaryVideo = Boolean(video && video.type === 'video' && video.status === 'approved');
    if (!approvedLeadVideo && !approvedSecondaryVideo) continue;
    const sameApprovedVideo = approvedLeadVideo && approvedSecondaryVideo &&
      lead.id === video.id && lead.publicPath === video.publicPath;
    if (!sameApprovedVideo) {
      errors.push(`${project.slug}: approved media.video must equal the approved video lead.`);
      continue;
    }
    const poster = project.media && project.media.poster;
    const posterEntry = poster && entriesById.get(poster.id);
    if (!poster || poster.type !== 'image' || poster.status !== 'approved' ||
        !posterEntry || posterEntry.state !== 'approved-public' || posterEntry.type !== 'image') {
      errors.push(`${project.slug}: approved video requires an approved image poster registered as approved-public.`);
      continue;
    }
    const html = render.evidenceMediaHtml(project, 'en', '', false);
    if (!new RegExp(`<video\\b(?=[^>]*\\bcontrols\\b)(?=[^>]*\\bpreload="${render.mediaPreload(lead)}")`, 'i').test(html) ||
        !html.includes(`<source src="${lead.publicPath}"`) || /\bautoplay\b/i.test(html)) {
      errors.push(`${project.slug}: approved video renderer must retain controls, preload="${render.mediaPreload(lead)}", a source, and no autoplay.`);
    }
  }

  for (const project of Array.isArray(candidate && candidate.projects) ? candidate.projects : []) {
    const storySections = Array.isArray(project.storySections) ? project.storySections : [];
    let unsafeStoryShape = false;
    for (const [sectionIndex, section] of storySections.entries()) {
      if (!section || typeof section !== 'object' || Array.isArray(section)) {
        errors.push(`${project.slug} story section ${sectionIndex}: story section must be an object before renderer evidence checks.`);
        unsafeStoryShape = true;
      } else if (section.media !== undefined && !Array.isArray(section.media)) {
        errors.push(`${project.slug} story section ${sectionIndex}: story media must be an array before renderer evidence checks.`);
        unsafeStoryShape = true;
      } else if (section.diagram && section.diagram.kind === 'system-flow' && !Array.isArray(section.diagram.nodes)) {
        errors.push(`${project.slug} story section ${sectionIndex}: diagram nodes must be an array before renderer evidence checks.`);
        unsafeStoryShape = true;
      }
    }
    const storyVideos = storySections
      .flatMap((section) => Array.isArray(section && section.media) ? section.media : [])
      .filter((item) => item && item.type === 'video' && item.status === 'approved');
    if (!storyVideos.length || unsafeStoryShape) continue;
    const html = render.storySectionsHtml(project, 'en', '', 1);
    const renderedVideos = html.match(/<video\b[^>]*>[\s\S]*?<\/video>/gi) || [];
    for (const item of storyVideos) {
      const videoRecord = renderedVideos.map((videoHtml) => {
        const tags = htmlStartTags(videoHtml);
        return {
          videoHtml,
          videoTag: tags.find((tag) => tag.name === 'video'),
          sourceTags: tags.filter((tag) => tag.name === 'source')
        };
      }).find((record) => record.sourceTags.some((sourceTag) => {
        const sources = sourceTag.attributes.filter((attribute) => attribute.name === 'src');
        return sources.length === 1 && sources[0].hasValue && sources[0].value === item.publicPath;
      }));
      const expectedPreload = render.mediaPreload(item);
      const attributes = videoRecord && videoRecord.videoTag ? videoRecord.videoTag.attributes : [];
      const controls = attributes.filter((attribute) => attribute.name === 'controls');
      const preloads = attributes.filter((attribute) => attribute.name === 'preload');
      const posters = attributes.filter((attribute) => attribute.name === 'poster');
      const hasProhibitedPlaybackAttribute = attributes.some((attribute) => ['autoplay', 'loop'].includes(attribute.name));
      if (!videoRecord || controls.length !== 1 || controls[0].hasValue ||
          preloads.length !== 1 || !preloads[0].hasValue || preloads[0].value !== expectedPreload ||
          posters.length !== 1 || !posters[0].hasValue || posters[0].value !== (item.poster && item.poster.publicPath) ||
          hasProhibitedPlaybackAttribute) {
        errors.push(`${project.slug} ${item.id}: approved story video renderer must retain controls, preload="${expectedPreload}", exact source and poster, and no autoplay or loop.`);
      }
    }
  }
  return errors;
}

function evidenceRootInventoryErrors(rootDir) {
  const errors = [];
  const relativeEvidenceRoot = path.posix.join('assets', 'projects');
  const inspection = inspectExactLocalPath(rootDir, relativeEvidenceRoot);
  if (inspection.errors.length || !inspection.filePath) {
    return [`assets/projects: missing or unsafe evidence root (${inspection.errors.join(' ')}).`];
  }
  const evidenceRoot = inspection.filePath;
  if (!fs.lstatSync(evidenceRoot).isDirectory()) return ['assets/projects: evidence root must be a directory.'];

  const expectedDirectories = new Set(i18n.canonicalCaseSlugs);
  const expectedItems = new Set(['EVIDENCE_REGISTER.md', ...expectedDirectories]);
  const actualItems = fs.readdirSync(evidenceRoot, { withFileTypes: true });
  const actualNames = new Set(actualItems.map((item) => item.name));
  const repositoryRealPath = fs.realpathSync.native(path.resolve(rootDir));

  for (const item of actualItems) {
    const absoluteItem = path.join(evidenceRoot, item.name);
    const stats = fs.lstatSync(absoluteItem);
    if (!expectedItems.has(item.name)) {
      const kind = item.isDirectory() ? 'directory' : item.isFile() ? 'file' : 'item';
      errors.push(`${item.name}: unexpected evidence root ${kind}.`);
      if (stats.isSymbolicLink()) errors.push(`${item.name}: unexpected evidence root item is a symbolic link or reparse point.`);
      continue;
    }
    if (stats.isSymbolicLink()) {
      errors.push(`${item.name}: symbolic link or reparse point is not allowed at the evidence root.`);
      continue;
    }
    const realPath = fs.realpathSync.native(absoluteItem);
    if (!isRelativePathInside(path.relative(repositoryRealPath, realPath))) {
      errors.push(`${item.name}: evidence root item realpath escapes the repository.`);
      continue;
    }
    if (item.name === 'EVIDENCE_REGISTER.md' && !item.isFile()) {
      errors.push('EVIDENCE_REGISTER.md: evidence register must be a regular file.');
    }
    if (expectedDirectories.has(item.name) && !item.isDirectory()) {
      errors.push(`${item.name}: canonical evidence root item must be a directory.`);
    }
  }

  for (const expected of expectedItems) {
    if (!actualNames.has(expected)) errors.push(`${expected}: missing required evidence root item.`);
  }
  return errors;
}

function evidenceDirectoryErrors(rootDir) {
  const errors = evidenceRootInventoryErrors(rootDir);
  const register = readEvidenceRegister(rootDir);
  for (const slug of i18n.canonicalCaseSlugs) {
    const relativeProjectDirectory = path.posix.join('assets', 'projects', slug);
    const projectDirectory = path.join(rootDir, ...relativeProjectDirectory.split('/'));
    const directoryInspection = inspectExactLocalPath(rootDir, relativeProjectDirectory);
    if (directoryInspection.errors.length) {
      errors.push(`${slug}: missing or unsafe public evidence directory (${directoryInspection.errors.join(' ')}).`);
      continue;
    }
    if (!fs.lstatSync(projectDirectory).isDirectory()) {
      errors.push(`${slug}: public evidence root must be a directory.`);
      continue;
    }

    const allowedFiles = new Set(['README.md']);
    const allowedDirectories = new Set();
    for (const entry of register.entries) {
      if (entry.project !== slug || entry.state !== 'approved-public' || !['image', 'video'].includes(entry.type) ||
          isSafeHttpsUrl(entry.source)) continue;
      const prefix = `${relativeProjectDirectory}/`;
      if (!entry.source.startsWith(prefix)) continue;
      const localName = entry.source.slice(prefix.length);
      allowedFiles.add(localName);
      const parts = localName.split('/');
      for (let index = 1; index < parts.length; index++) allowedDirectories.add(parts.slice(0, index).join('/'));
    }

    function inspectDirectory(directory, relativeDirectory) {
      for (const item of fs.readdirSync(directory, { withFileTypes: true })) {
        const relativeName = relativeDirectory ? `${relativeDirectory}/${item.name}` : item.name;
        const absoluteName = path.join(directory, item.name);
        const stats = fs.lstatSync(absoluteName);
        if (stats.isSymbolicLink()) {
          errors.push(`${slug}/${relativeName}: symbolic link or reparse point is not allowed in public evidence.`);
          continue;
        }
        let realPath;
        try {
          realPath = fs.realpathSync.native(absoluteName);
        } catch {
          errors.push(`${slug}/${relativeName}: evidence realpath cannot be resolved.`);
          continue;
        }
        const rootRealPath = fs.realpathSync.native(path.resolve(rootDir));
        if (!isRelativePathInside(path.relative(rootRealPath, realPath))) {
          errors.push(`${slug}/${relativeName}: evidence realpath escapes the repository root.`);
          continue;
        }
        if (item.isDirectory()) {
          if (!allowedDirectories.has(relativeName)) errors.push(`${slug}/${relativeName}: unregistered evidence directory.`);
          inspectDirectory(absoluteName, relativeName);
        } else if (!item.isFile() || !allowedFiles.has(relativeName)) {
          errors.push(`${slug}/${relativeName}: unregistered evidence file.`);
        }
      }
    }
    inspectDirectory(projectDirectory, '');

    const readme = path.join(projectDirectory, 'README.md');
    if (!fs.existsSync(readme) || !fs.lstatSync(readme).isFile()) {
      errors.push(`${slug}: missing public-safe evidence directory README.`);
      continue;
    }
    const readmeContent = fs.readFileSync(readme, 'utf8');
    if (proseContainsLocalPath(readmeContent)) {
      errors.push(`${slug}/README.md: contains a private source path or restricted source label.`);
    }
    const prohibitedPartner = readmeContent.match(privatePartnerPattern)?.[0];
    if (prohibitedPartner) {
      errors.push(`${slug}/README.md: contains a nonpublic partner or company-project name: ${prohibitedPartner}.`);
    }
  }
  return errors;
}

function publicPortfolioVisualFiles(rootDir, candidate = data) {
  const declaredFiles = canonicalMediaEntries(candidate)
    .map(({ item }) => item)
    .filter(Boolean)
    .filter((item) => item.status === 'approved' && isSafePublicPath(item.publicPath) && !/^https?:\/\//i.test(item.publicPath))
    .map((item) => ({
      relativePath: path.normalize(item.publicPath),
      absolutePath: path.join(rootDir, item.publicPath),
      evidenceId: item.id
    }));
  const unique = new Map();
  for (const file of declaredFiles) {
    if (!isPathInsideRoot(rootDir, file.absolutePath)) continue;
    const key = file.relativePath.replace(/\\/g, '/').toLowerCase();
    if (!unique.has(key)) unique.set(key, file);
  }
  return [...unique.values()];
}

function collectPublicStrings(value, output = []) {
  if (typeof value === 'string') {
    output.push(value);
  } else if (Array.isArray(value)) {
    for (const item of value) collectPublicStrings(item, output);
  } else if (value && typeof value === 'object') {
    for (const nested of Object.values(value)) collectPublicStrings(nested, output);
  }
  return output;
}

function projectPublicText(project) {
  const surfaces = [project?.tech, project?.translations];
  for (const block of project?.blocks || []) surfaces.push(block?.translations);
  for (const subcase of project?.subcases || []) surfaces.push(subcase?.translations);
  for (const link of project?.links || []) surfaces.push(link?.translations);
  for (const section of (Array.isArray(project?.storySections) ? project.storySections : [])) {
    surfaces.push(section?.translations, section?.diagram?.translations);
    for (const item of (Array.isArray(section?.media) ? section.media : [])) surfaces.push(item?.translations, item?.poster?.translations);
    for (const node of (Array.isArray(section?.diagram?.nodes) ? section.diagram.nodes : [])) surfaces.push(node?.translations);
    for (const edge of (Array.isArray(section?.diagram?.edges) ? section.diagram.edges : [])) surfaces.push(edge?.translations);
  }
  surfaces.push(project?.pdfSequence?.diagram?.translations);
  surfaces.push(project?.scene3d?.translations);
  surfaces.push(project?.film?.ko, project?.film?.en);
  surfaces.push(project?.web);
  let text = collectPublicStrings(surfaces).join('\n');
  for (let index = 0; index < 6; index += 1) {
    const next = decodeHtmlReferenceEntities(text);
    if (next === text) break;
    text = next;
  }
  return text;
}

function portfolioPublicText(candidate) {
  const surfaces = [];
  for (const capability of candidate?.capabilities || []) surfaces.push(capability?.methods, capability?.translations);
  for (const tier of candidate?.tiers || []) surfaces.push(tier?.translations);
  surfaces.push(candidate?.pipeline?.translations);
  for (const stage of candidate?.pipeline?.stages || []) surfaces.push(stage?.translations);
  for (const entry of [...(candidate?.pipeline?.placements || []), ...(candidate?.pipeline?.tools || [])]) surfaces.push(entry?.translations);
  for (const project of candidate?.projects || []) surfaces.push(projectPublicText(project));
  let text = collectPublicStrings(surfaces).join('\n');
  for (let index = 0; index < 6; index += 1) {
    const next = decodeHtmlReferenceEntities(text);
    if (next === text) break;
    text = next;
  }
  return text;
}

function portfolioPiiFindings(value) {
  const publicText = typeof value === 'string' ? value : String(value ?? '');
  const withApprovedAnatomyProtected = publicText.replace(/악안면 30개/g, '악안면 특징점');
  return publicPiiFindings(withApprovedAnatomyProtected);
}

function portfolioPublicTextErrors(candidate) {
  const text = portfolioPublicText(candidate);
  const errors = [];
  if (proseContainsLocalPath(text)) errors.push('Canonical public data contains a private source path.');
  for (const finding of portfolioPiiFindings(text)) {
    errors.push(`Canonical public data contains prohibited private PII (${finding}).`);
  }
  if (/(?:\b(?:PatientName|PatientID|StudyInstanceUID|SOPInstanceUID)\b|환자(?:명|번호|ID))\s*[:=]/i.test(text)) {
    errors.push('Canonical public data contains a private patient identifier.');
  }
  return errors;
}

function portfolioDataErrors(candidate) {
  const errors = render.validatePortfolioData(candidate).slice();
  errors.push(...portfolioPublicTextErrors(candidate));
  for (const project of candidate?.projects || []) {
    // Web-only dense copy gets the same contribution and partner scans as the rendered pages.
    if (project?.web) {
      let webText = collectPublicStrings([project.web]).join('\n');
      for (let index = 0; index < 6; index += 1) {
        const next = decodeHtmlReferenceEntities(webText);
        if (next === webText) break;
        webText = next;
      }
      if (contributionPattern.test(webText)) errors.push(`${project.slug || 'unknown-project'} web: contains a contribution percentage.`);
      if (privatePartnerPattern.test(webText)) errors.push(`${project.slug || 'unknown-project'} web: contains a nonpublic partner or company-project name.`);
    }
    for (const [index, link] of (Array.isArray(project?.links) ? project.links : []).entries()) {
      if (!link || typeof link.href !== 'string') continue;
      for (const error of publicEvidenceUrlErrors(link.href)) {
        errors.push(`${project.slug || 'unknown-project'} link ${index}: unsafe project link (${error})`);
      }
    }
  }
  return errors;
}

function publicCvDataErrors(candidate) {
  const errors = [];
  const isRecord = (value) => Boolean(value) && typeof value === 'object' && !Array.isArray(value);
  const isText = (value) => typeof value === 'string' && value.trim().length > 0;
  const requireKeys = (value, required, label, optional = []) => {
    if (!isRecord(value)) {
      errors.push(`${label} must be an object.`);
      return false;
    }
    const allowed = new Set(required.concat(optional));
    for (const key of required) {
      if (!Object.prototype.hasOwnProperty.call(value, key)) errors.push(`${label} is missing ${key}.`);
    }
    for (const key of Object.keys(value)) {
      if (!allowed.has(key)) errors.push(`${label} contains unexpected field ${key}.`);
    }
    return true;
  };
  const requireTranslations = (value, fields, label, optional = []) => {
    if (!requireKeys(value, ['ko', 'en'], `${label} translations`)) return;
    for (const locale of ['ko', 'en']) {
      const copy = value[locale];
      if (!requireKeys(copy, fields, `${label} ${locale} translation`, optional)) continue;
      for (const field of fields) {
        if (!isText(copy[field])) errors.push(`${label} ${locale} ${field} must be a non-empty string.`);
      }
    }
  };
  const requireLocalizedStrings = (value, label) => {
    if (!requireKeys(value, ['ko', 'en'], `${label} translations`)) return;
    for (const locale of ['ko', 'en']) {
      if (!isText(value[locale])) errors.push(`${label} ${locale} must be a non-empty string.`);
    }
  };

  if (!isRecord(candidate)) {
    return ['Public CV data must be an object.'];
  }
  let serialized = '';
  try {
    const json = JSON.stringify(candidate);
    serialized = typeof json === 'string' ? json : '';
  } catch {
    errors.push('Public CV data must be JSON serializable.');
  }
  for (const finding of publicPiiFindings(candidate)) {
    errors.push(`Public CV data contains prohibited private PII (${finding}).`);
  }
  // 2026-08-22 policy: patent application numbers and the thesis advisor's name are approved for
  // the public CV (both are public record). Other people's names, patient data, and private
  // contact facts remain prohibited.
  const prohibitedPatterns = [
    /\b(?:age|salary|customer|street address|home address)\b/i,
    /(?:patient|환자)\s*(?:data|record|id|name|정보|데이터|기록|이름)/i,
    /나이|연봉|고객|자택|거주지|주소/,
    /\b(?:JPT|OPIc)\b/i,
    /3\s*[-–]\s*4\s*(?:months|개월)|1\s*[-–]\s*2\s*(?:weeks|주)|주\s*단위|월\s*단위/i,
    /동산병원|계명대|HD현대|Hyundai|KAERI|ANL/i,
    /(?:^|[\s"'(])(?:[A-Za-z]:[\\/]|\\\\)|file:\/\/|OneDrive|private[\\/]raw/i
  ];
  for (const pattern of prohibitedPatterns) {
    const match = serialized.match(pattern);
    if (match) errors.push(`Public CV data contains a prohibited private or unverified claim: ${match[0]}.`);
  }
  requireKeys(candidate, ['version', 'identity', 'contacts', 'education', 'experience', 'publications', 'patents', 'awards', 'skills', 'languages', 'sourcePdfs'], 'Public CV data', ['interests']);
  // Research interests are a direction, not claimed expertise; both locales list the same seven terms.
  if (candidate.interests !== undefined && requireKeys(candidate.interests, ['ko', 'en'], 'Public CV interests')) {
    for (const locale of ['ko', 'en']) {
      const list = candidate.interests[locale];
      if (!Array.isArray(list) || list.length !== 7 || !list.every(isText)) errors.push(`Public CV interests ${locale} must list exactly 7 terms.`);
    }
  }
  if (/4D\s*CBCT/i.test(serialized)) errors.push('Public CV must use the PDF term 4D CT.');
  if (/\?{2,}|\ufffd/.test(serialized)) errors.push('Public CV contains damaged text encoding.');
  const reviewedPatentStates = {'10-2024-0186869':'granted','10-2024-0186864':'granted','10-2024-0127937':'filed','10-2021-0008332':'filed','10-2019-0100328':'granted','10-2019-0010185':'filed','10-2015-0122661':'filed'};
  if (JSON.stringify((Array.isArray(candidate.patents) ? candidate.patents : []).map(p => p?.number).sort()) !== JSON.stringify(Object.keys(reviewedPatentStates).sort())) errors.push('Public CV patent inventory differs from the reviewed PDF.');
  for (const patent of Array.isArray(candidate.patents) ? candidate.patents : []) { if (!patent || reviewedPatentStates[patent.number] !== patent.status) errors.push('Public CV patent status differs from the reviewed PDF.'); }
  for (const locale of ['ko', 'en']) { if (!/^[a-f0-9]{64}$/.test(candidate.sourcePdfs?.[locale]?.sha256 || '')) errors.push('Public CV requires reviewed source PDF SHA-256 for ' + locale); }
  if (candidate.version !== '2026-08-22') errors.push('Public CV data requires the approved 2026-08-22 version.');
  if (requireKeys(candidate.identity, ['name', 'location', 'translations'], 'Public CV identity')) {
    if (candidate.identity.name !== 'Jinmin Kim') errors.push('Public CV identity must be Jinmin Kim.');
    requireLocalizedStrings(candidate.identity.location, 'Public CV identity location');
    requireTranslations(candidate.identity.translations, ['displayName', 'headline', 'summary'], 'Public CV identity', ['brief']);
    // Web-only brief: one or two noun-phrase lines that compress the summary (ko ≤70, en ≤160 characters).
    for (const locale of ['ko', 'en']) {
      const brief = candidate.identity.translations?.[locale]?.brief;
      if (brief === undefined) continue;
      if (!Array.isArray(brief) || brief.length < 1 || brief.length > 2 || !brief.every(isText)) {
        errors.push(`Public CV identity ${locale} brief must list one or two lines.`);
        continue;
      }
      for (const line of brief) {
        if (line.length > (locale === 'ko' ? 70 : 160)) errors.push(`Public CV identity ${locale} brief line exceeds the web budget: ${line}`);
        if (/[.。]$|(?:습니다|입니다)$/.test(line)) errors.push(`Public CV identity ${locale} brief line must be a noun phrase: ${line}`);
      }
    }
  }
  if (!Array.isArray(candidate.contacts) || candidate.contacts.length !== 3) {
    errors.push('Public CV must declare exactly three public contact links.');
  } else {
    const allowedContacts = new Map([
      ['Email', { value: 'uiop3847@naver.com', href: 'mailto:uiop3847@naver.com' }],
      ['GitHub', { value: 'github.com/rafaam11', href: 'https://github.com/rafaam11' }],
      ['LinkedIn', { value: 'linkedin.com/in/rlawlsals', href: 'https://www.linkedin.com/in/rlawlsals' }]
    ]);
    const labels = new Set();
    for (const [index, contact] of candidate.contacts.entries()) {
      if (!requireKeys(contact, ['label', 'value', 'href'], `Public CV contact ${index + 1}`)) continue;
      const expected = allowedContacts.get(contact.label);
      if (!expected || labels.has(contact.label) || contact.value !== expected.value || contact.href !== expected.href) {
        errors.push(`Public CV contact ${index + 1} is not an approved public contact.`);
      }
      labels.add(contact.label);
    }
    if (labels.size !== allowedContacts.size) errors.push('Public CV contacts must contain Email, GitHub, and LinkedIn exactly once.');
  }

  const requireLocalizedList = (value, field, label) => {
    if (!requireKeys(value, ['ko', 'en'], `${label} translations`)) return;
    for (const locale of ['ko', 'en']) {
      const copy = value[locale];
      if (!isRecord(copy)) {
        errors.push(`${label} ${locale} translation must be an object.`);
        continue;
      }
      if (!Array.isArray(copy[field]) || copy[field].length === 0) {
        errors.push(`${label} ${locale} ${field} must be a non-empty array.`);
        continue;
      }
      for (const item of copy[field]) if (!isText(item)) errors.push(`${label} ${locale} ${field} entries must be non-empty strings.`);
    }
  };

  if (!Array.isArray(candidate.education) || candidate.education.length !== 2) {
    errors.push('Public CV education must contain exactly 2 entries.');
  } else {
    for (const [index, entry] of candidate.education.entries()) {
      if (!requireKeys(entry, ['period', 'organization', 'translations'], `Public CV education entry ${index + 1}`)) continue;
      for (const field of ['period', 'organization']) if (!isText(entry[field])) errors.push(`Public CV education entry ${index + 1} ${field} must be a non-empty string.`);
      requireTranslations(entry.translations, ['degree'], `Public CV education entry ${index + 1}`, ['notes']);
      requireLocalizedList(entry.translations, 'notes', `Public CV education entry ${index + 1}`);
    }
  }
  // Web-only project rows and keywords (CV page only; `items` stay for the PDF review).
  // Lines follow the dense-page budget: ko ≤38, en ≤70 characters, noun phrases.
  const cvAreaWebErrors = (copy, label) => {
    if (!isRecord(copy)) return;
    const lineBudget = label.endsWith(' ko') ? 38 : 70;
    const checkLine = (value, field) => {
      if (!isText(value)) {
        errors.push(`${label} ${field} must be a non-empty string.`);
        return;
      }
      if (value.length > lineBudget) errors.push(`${label} ${field} exceeds the ${lineBudget}-character web budget: ${value}`);
      if (/[.。]$|(?:습니다|입니다)$/.test(value)) errors.push(`${label} ${field} must be a noun phrase: ${value}`);
      if (contributionPattern.test(value)) errors.push(`${label} ${field} contains a contribution percentage.`);
      if (privatePartnerPattern.test(value)) errors.push(`${label} ${field} contains a nonpublic partner or company-project name.`);
    };
    if (copy.keywords !== undefined) {
      if (!Array.isArray(copy.keywords) || copy.keywords.length < 1 || copy.keywords.length > 6) errors.push(`${label} keywords must list one to six entries.`);
      else copy.keywords.forEach((keyword, index) => checkLine(keyword, `keyword ${index + 1}`));
    }
    if (copy.rows === undefined) {
      if (copy.keywords !== undefined) errors.push(`${label} keywords require project rows.`);
      return;
    }
    if (!Array.isArray(copy.rows) || copy.rows.length < 1 || copy.rows.length > 8) {
      errors.push(`${label} rows must list one to eight projects.`);
      return;
    }
    for (const [index, row] of copy.rows.entries()) {
      const rowLabel = `row ${index + 1}`;
      if (!requireKeys(row, ['project', 'period', 'did', 'result'], `${label} ${rowLabel}`, ['slug'])) continue;
      checkLine(row.project, `${rowLabel} project`);
      checkLine(row.result, `${rowLabel} result`);
      if (typeof row.period !== 'string' || !/^(?:|\d{4}(?:\.\d{2})?–(?:\d{4}(?:\.\d{2})?)?)$/.test(row.period)) errors.push(`${label} ${rowLabel} period must be empty or YYYY[.MM]–[YYYY[.MM]].`);
      if (!Array.isArray(row.did) || row.did.length < 1 || row.did.length > 4) errors.push(`${label} ${rowLabel} did must list one to four lines.`);
      else row.did.forEach((line, lineIndex) => checkLine(line, `${rowLabel} did ${lineIndex + 1}`));
      if (row.slug !== undefined && !(data.projects || []).some((project) => project.slug === row.slug)) errors.push(`${label} ${rowLabel} slug must name a public case.`);
    }
  };
  if (!Array.isArray(candidate.experience) || candidate.experience.length !== 1) {
    errors.push('Public CV experience must contain exactly 1 entry.');
  } else {
    for (const [index, entry] of candidate.experience.entries()) {
      if (!requireKeys(entry, ['period', 'organization', 'translations', 'areas'], `Public CV experience entry ${index + 1}`)) continue;
      for (const field of ['period', 'organization']) if (!isText(entry[field])) errors.push(`Public CV experience entry ${index + 1} ${field} must be a non-empty string.`);
      requireTranslations(entry.translations, ['role', 'context'], `Public CV experience entry ${index + 1}`);
      if (!Array.isArray(entry.areas) || entry.areas.length !== 4) {
        errors.push(`Public CV experience entry ${index + 1} must contain exactly 4 areas.`);
        continue;
      }
      for (const [areaIndex, area] of entry.areas.entries()) {
        const label = `Public CV experience area ${areaIndex + 1}`;
        if (!requireKeys(area, ['translations'], label)) continue;
        requireTranslations(area.translations, ['title'], label, ['items', 'rows', 'keywords']);
        requireLocalizedList(area.translations, 'items', label);
        for (const locale of ['ko', 'en']) cvAreaWebErrors(area.translations?.[locale], `${label} ${locale}`);
      }
    }
  }
  if (!Array.isArray(candidate.publications) || candidate.publications.length !== 7) {
    errors.push('Public CV publications must contain exactly 7 entries.');
  } else {
    for (const [index, entry] of candidate.publications.entries()) {
      const label = `Public CV publication ${index + 1}`;
      if (!requireKeys(entry, ['year', 'translations'], label, ['href', 'authors', 'projectSlug'])) continue;
      if (!isText(entry.year)) errors.push(`${label} year must be a non-empty string.`);
      requireTranslations(entry.translations, ['title', 'venue', 'role'], label);
      if (entry.href !== undefined && !isSafeHttpsUrl(entry.href)) errors.push(`${label} has an invalid public link.`);
      // Co-author names are an approved exception for the author's own JIIM 2024 citation only.
      if (entry.authors !== undefined && (!/s10278-024-01014-z/.test(entry.href || '') || JSON.stringify(entry.authors) !== JSON.stringify(['Jinmin Kim', 'Deokgi Jeung', 'Ranyeong Cho', 'Byoungeun Yang', 'Jaesung Hong']))) {
        errors.push(`${label} authors are approved only for the JIIM 2024 citation.`);
      }
      if (entry.projectSlug !== undefined && !(data.projects || []).some((project) => project.slug === entry.projectSlug)) {
        errors.push(`${label} projectSlug must name a public case.`);
      }
    }
  }
  if (!Array.isArray(candidate.patents) || candidate.patents.length !== 7) {
    errors.push('Public CV patents must contain exactly 7 entries.');
  } else {
    let granted = 0;
    for (const [index, entry] of candidate.patents.entries()) {
      const label = `Public CV patent ${index + 1}`;
      if (!requireKeys(entry, ['status', 'group', 'number', 'filed', 'translations'], label)) continue;
      if (!['filed', 'granted'].includes(entry.status)) errors.push(`${label} status must be filed or granted.`);
      if (entry.status === 'granted') granted += 1;
      if (!['work', 'undergraduate'].includes(entry.group)) errors.push(`${label} group must be work or undergraduate.`);
      // Application numbers are public record and use the KIPO 10-YYYY-NNNNNNN form.
      if (!/^10-\d{4}-\d{7}$/.test(String(entry.number))) errors.push(`${label} number must be a KIPO application number.`);
      if (!isText(entry.filed)) errors.push(`${label} filed must be a non-empty string.`);
      requireTranslations(entry.translations, ['title'], label);
    }
    if (granted !== 3) errors.push('Public CV patents must record exactly 3 granted entries.');
  }
  if (!Array.isArray(candidate.awards) || candidate.awards.length !== 9) {
    errors.push('Public CV awards must contain exactly 9 entries.');
  } else {
    for (const [index, entry] of candidate.awards.entries()) {
      const label = `Public CV award ${index + 1}`;
      if (!requireKeys(entry, ['year', 'group', 'translations'], label)) continue;
      if (!isText(entry.year)) errors.push(`${label} year must be a non-empty string.`);
      if (!['academic', 'undergraduate'].includes(entry.group)) errors.push(`${label} group must be academic or undergraduate.`);
      requireTranslations(entry.translations, ['title', 'organization'], label);
    }
  }
  if (!Array.isArray(candidate.skills) || candidate.skills.length !== 5) {
    errors.push('Public CV skills must contain exactly 5 entries.');
  } else {
    for (const [index, entry] of candidate.skills.entries()) {
      const label = `Public CV skill ${index + 1}`;
      if (!requireKeys(entry, ['translations'], label)) continue;
      requireTranslations(entry.translations, ['category', 'items'], label);
    }
  }
  if (!Array.isArray(candidate.languages) || candidate.languages.length !== 2) {
    errors.push('Public CV languages must contain exactly 2 entries.');
  } else {
    for (const [index, language] of candidate.languages.entries()) {
      if (!requireKeys(language, ['language', 'translations'], `Public CV language ${index + 1}`)) continue;
      if (!isText(language.language)) errors.push(`Public CV language ${index + 1} language must be a non-empty string.`);
      requireLocalizedStrings(language.translations, `Public CV language ${index + 1}`);
    }
  }
  if (!serialized.includes('JLPT N2')) errors.push('Public CV must retain the valid JLPT N2 credential.');
  if (!serialized.includes('s10278-024-01014-z') || !serialized.includes('Joint first author')) {
    errors.push('Public CV must retain the public 2024 JIIM joint-first-author evidence.');
  }
  if (!serialized.includes('ACCAS 2022')) errors.push('Public CV must retain the ACCAS 2022 evidence.');
  return errors;
}

function sha256File(filePath) {
  return crypto.createHash('sha256').update(fs.readFileSync(filePath)).digest('hex');
}

function normalizedTextSourceSha256(filePath) {
  const text = fs.readFileSync(filePath, 'utf8').replace(/\r\n?/g, '\n');
  return crypto.createHash('sha256').update(text, 'utf8').digest('hex');
}

function pdfPageCount(filePath) {
  return (fs.readFileSync(filePath).toString('latin1').match(/\/Type\s*\/Page\b/g) || []).length;
}

function canonicalEvidenceForPdf(rootDir) {
  const register = readEvidenceRegister(rootDir);
  if (register.errors.length) return { evidence: null, errors: register.errors };
  return {
    evidence: register.entries.map((entry) => ({
      id: entry.id,
      project: entry.project,
      type: entry.type,
      state: entry.state,
      source: entry.source,
      note: entry.note
    })),
    errors: []
  };
}

function expectedPdfSourceDigest(rootDir, candidatePortfolio = data, candidateCv) {
  const errors = [];
  let cv = candidateCv;
  if (cv === undefined) {
    const cvPath = path.join(rootDir, 'data', 'public-cv.json');
    if (!fs.existsSync(cvPath) || !fs.lstatSync(cvPath).isFile()) {
      errors.push('data/public-cv.json: missing public CV data.');
    } else {
      try {
        cv = JSON.parse(fs.readFileSync(cvPath, 'utf8'));
      } catch {
        errors.push('data/public-cv.json: malformed public CV data.');
      }
    }
  }
  const evidenceResult = canonicalEvidenceForPdf(rootDir);
  errors.push(...evidenceResult.errors);
  if (errors.length || cv === undefined || !evidenceResult.evidence) return { digest: null, cv, errors };
  try {
    return {
      digest: pdfSourceDigest(canonicalPdfSource(candidatePortfolio, evidenceResult.evidence, cv)),
      cv,
      errors: []
    };
  } catch {
    return { digest: null, cv, errors: ['Canonical PDF source cannot be serialized.'] };
  }
}

function cvSummaryRecoveryArtifactErrors(rootDir) {
  const errors = [];
  const recoveryNamePattern = /\.public-cv-summary-.*\.(?:tmp|bak)$/i;
  const visit = (directory) => {
    let entries;
    try {
      entries = fs.readdirSync(directory, { withFileTypes: true });
    } catch (error) {
      errors.push(`${path.relative(rootDir, directory).replace(/\\/g, '/')}: cannot inspect CV summary recovery artifacts.`);
      return;
    }
    for (const entry of entries) {
      const absolutePath = path.join(directory, entry.name);
      const relativePath = path.relative(rootDir, absolutePath).replace(/\\/g, '/');
      if (recoveryNamePattern.test(entry.name)) {
        errors.push(`${relativePath}: stranded CV summary recovery artifact must be recovered or removed before publication.`);
      }
      if (entry.isDirectory()) visit(absolutePath);
    }
  };
  for (const relativeDirectory of ['cv', path.join('en', 'cv')]) {
    const directory = path.join(rootDir, relativeDirectory);
    if (fs.existsSync(directory) && fs.lstatSync(directory).isDirectory()) visit(directory);
  }
  return errors;
}

// The CV PDFs are authored in Word and committed, so they get their own safety gate instead of the
// generated-artifact contract: a real PDF of sane size, sanitized metadata, a public link annotation,
// no attachment, and no private contact detail or source path in the extractable text.
function cvPdfErrors(rootDir) {
  const errors = [];
  let cv;
  try { cv = JSON.parse(fs.readFileSync(path.join(rootDir, 'data/public-cv.json'), 'utf8')); } catch { errors.push('CV PDF synchronization review requires public-cv.json.'); }
  for (const name of cvPdfNames) {
    const filePath = path.join(rootDir, 'assets', 'cv', name);
    if (!fs.existsSync(filePath) || !fs.lstatSync(filePath).isFile()) {
      errors.push(`assets/cv/${name}: missing tracked CV PDF.`);
      continue;
    }
    const bytes = fs.readFileSync(filePath);
    const locale = name.includes('-ko.') ? 'ko' : 'en';
    if (cv?.sourcePdfs?.[locale]?.sha256 !== crypto.createHash('sha256').update(bytes).digest('hex')) errors.push(name + ': PDF edition changed; synchronization review is required.');
    const text = bytes.toString('latin1');
    if (bytes.subarray(0, 5).toString('ascii') !== '%PDF-' || bytes.length <= 12_000) errors.push(`assets/cv/${name}: invalid or unexpectedly small PDF.`);
    const pages = pdfPageCount(filePath);
    if (pages < 1 || pages > 4) errors.push(`assets/cv/${name}: a public CV must stay within four pages (found ${pages}).`);
    if (!/\/Author\s*\(Jinmin Kim\)/.test(text)) errors.push(`assets/cv/${name}: missing sanitized PDF author metadata.`);
    if (/\/(?:Creator|Producer)\s*\((?:Microsoft|Word|Adobe)/i.test(text)) {
      errors.push(`assets/cv/${name}: authoring-tool metadata must be replaced before publishing.`);
    }
    if (!/\/URI\s*\(/.test(text)) errors.push(`assets/cv/${name}: missing public link annotation.`);
    if (/\/EmbeddedFiles\b|\/Filespec\b/.test(text)) errors.push(`assets/cv/${name}: hidden attachment is not allowed.`);
    const outsideStreams = text.replace(/stream\r?\n[\s\S]*?endstream/g, 'stream endstream');
    if (/(?:^|[\s"'(])(?:[A-Za-z]:[\\/]|\\\\)|file:\/\/|OneDrive|private[\\/]raw/i.test(outsideStreams)) {
      errors.push(`assets/cv/${name}: PDF bytes expose a private source path.`);
    }
  }
  return errors;
}

function pdfArtifactErrors(rootDir, candidatePortfolio = data) {
  const errors = cvSummaryRecoveryArtifactErrors(rootDir);
  const projectNames = i18n.canonicalCaseSlugs.flatMap((slug) => ['ko', 'en'].map((locale) => `${slug}-${locale}.pdf`));
  const expectedOutputNames = projectNames.slice().sort();
  const outputRoot = path.join(rootDir, 'output', 'pdf');
  const projectRoot = path.join(rootDir, 'assets', 'pdfs');
  const cvRoot = path.join(rootDir, 'assets', 'cv');

  for (const [directory, label] of [[outputRoot, 'output/pdf'], [projectRoot, 'assets/pdfs'], [cvRoot, 'assets/cv']]) {
    if (!fs.existsSync(directory) || !fs.lstatSync(directory).isDirectory()) errors.push(`${label}: missing PDF artifact directory.`);
  }
  if (errors.length) return errors;

  const actualOutputEntries = fs.readdirSync(outputRoot).sort();
  const actualProjectEntries = fs.readdirSync(projectRoot).sort();
  const actualCvEntries = fs.readdirSync(cvRoot).sort();
  const actualOutputNames = actualOutputEntries.filter((name) => name.toLowerCase().endsWith('.pdf')).sort();
  const actualProjectNames = actualProjectEntries.filter((name) => name.toLowerCase().endsWith('.pdf')).sort();
  const actualCvNames = actualCvEntries.filter((name) => name.toLowerCase().endsWith('.pdf')).sort();
  const missingOutputNames = expectedOutputNames.filter((name) => !actualOutputNames.includes(name));
  const missingProjectNames = expectedOutputNames.filter((name) => !actualProjectNames.includes(name));
  const unexpectedOutputNames = actualOutputNames.filter((name) => !expectedOutputNames.includes(name));
  const unexpectedProjectNames = actualProjectNames.filter((name) => !expectedOutputNames.includes(name));
  for (const name of missingOutputNames) errors.push(`output/pdf/${name}: missing PDF artifact.`);
  for (const name of missingProjectNames) errors.push(`assets/pdfs/${name}: missing PDF artifact.`);
  if (unexpectedOutputNames.length) errors.push('output/pdf must contain exactly the eighteen canonical localized project PDFs.');
  if (unexpectedProjectNames.length) errors.push('assets/pdfs must contain exactly the eighteen canonical localized project PDFs.');
  if (JSON.stringify(actualCvNames) !== JSON.stringify(cvPdfNames.slice().sort())) errors.push('assets/cv must contain exactly the two localized CV PDFs.');
  if (actualOutputEntries.some((name) => name !== 'manifest.json' && !expectedOutputNames.includes(name))) errors.push('output/pdf contains an unexpected published artifact.');
  if (actualProjectEntries.some((name) => !expectedOutputNames.includes(name))) errors.push('assets/pdfs contains an unexpected published artifact.');
  if (JSON.stringify(actualCvEntries) !== JSON.stringify(cvPdfNames.slice().sort())) errors.push('assets/cv contains an unexpected or missing published artifact.');
  errors.push(...cvPdfErrors(rootDir));

  if (missingOutputNames.length || missingProjectNames.length) return errors;

  for (const name of expectedOutputNames) {
    const publishedPath = path.join(projectRoot, name);
    const outputPath = path.join(outputRoot, name);
    // Pages follow the content now, so the contract is "both copies agree and stay in a sane band".
    const expectedPages = pdfPageCount(publishedPath);
    if (!(expectedPages >= 2 && expectedPages <= 12)) errors.push(`${name}: PDF page count ${expectedPages} is outside the expected range.`);
    for (const filePath of [publishedPath, outputPath]) {
      if (!fs.existsSync(filePath) || !fs.lstatSync(filePath).isFile()) {
        errors.push(`${path.relative(rootDir, filePath)}: missing PDF artifact.`);
        continue;
      }
      const bytes = fs.readFileSync(filePath);
      const text = bytes.toString('latin1');
      if (bytes.subarray(0, 5).toString('ascii') !== '%PDF-' || bytes.length <= 12_000) errors.push(`${path.relative(rootDir, filePath)}: invalid or unexpectedly small PDF.`);
      if (pdfPageCount(filePath) !== expectedPages) errors.push(`${path.relative(rootDir, filePath)}: expected ${expectedPages} PDF pages.`);
      if (!/\/Author\s*\(Jinmin Kim\)/.test(text) || !/\/Creator\s*\(Jinmin Kim Portfolio PDF Generator\)/.test(text)) {
        errors.push(`${path.relative(rootDir, filePath)}: missing sanitized PDF metadata.`);
      }
      if (!/\/URI\s*\(/.test(text)) errors.push(`${path.relative(rootDir, filePath)}: missing public link annotation.`);
      if (/\/EmbeddedFiles\b|\/Filespec\b/.test(text)) errors.push(`${path.relative(rootDir, filePath)}: hidden attachment is not allowed.`);
      // Compressed stream bodies (images, fonts, content) are binary and can spell drive-letter fragments by chance;
      // private paths can only leak through dictionaries and metadata, so the scan skips stream bodies.
      const outsideStreams = text.replace(/stream\r?\n[\s\S]*?endstream/g, 'stream endstream');
      if (/(?:^|[\s"'(])(?:[A-Za-z]:[\\/]|\\\\)|file:\/\/|OneDrive|private[\\/]raw/i.test(outsideStreams)) errors.push(`${path.relative(rootDir, filePath)}: PDF bytes expose a private source path.`);
    }
    if (fs.existsSync(publishedPath) && fs.existsSync(outputPath) && sha256File(publishedPath) !== sha256File(outputPath)) {
      errors.push(`${name}: output and published PDF checksums differ.`);
    }
  }

  const sourceResult = expectedPdfSourceDigest(rootDir, candidatePortfolio);
  errors.push(...sourceResult.errors);
  if (sourceResult.cv !== undefined) errors.push(...publicCvDataErrors(sourceResult.cv));

  const manifestPath = path.join(outputRoot, 'manifest.json');
  let manifest;
  if (!fs.existsSync(manifestPath) || !fs.lstatSync(manifestPath).isFile()) {
    errors.push('output/pdf/manifest.json: missing PDF artifact manifest.');
  } else {
    try {
      manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
    } catch {
      errors.push('output/pdf/manifest.json: malformed PDF artifact manifest.');
    }
  }
  if (manifest && typeof manifest === 'object' && !Array.isArray(manifest)) {
    const topKeys = Object.keys(manifest).sort();
    if (JSON.stringify(topKeys) !== JSON.stringify(['artifacts', 'documents', 'generator', 'generatorSha256', 'generatorVersion', 'schemaVersion', 'sourceDigest'])) {
      errors.push('output/pdf/manifest.json: invalid manifest schema fields.');
    }
    if (manifest.schemaVersion !== 3) errors.push('output/pdf/manifest.json: unsupported manifest schemaVersion.');
    if (manifest.generator !== 'scripts/generate-portfolio-pdfs.py') errors.push('output/pdf/manifest.json: invalid generator identity.');
    if (manifest.generatorVersion !== pdfGeneratorVersion) errors.push('output/pdf/manifest.json: invalid generator version.');
    if (!/^[a-f0-9]{64}$/.test(manifest.generatorSha256 || '')) {
      errors.push('output/pdf/manifest.json: invalid generator SHA-256.');
    }
    const generatorPath = path.join(rootDir, pdfGeneratorRelativePath);
    if (!fs.existsSync(generatorPath) || !fs.lstatSync(generatorPath).isFile()) {
      errors.push('scripts/generate-portfolio-pdfs.py: missing current PDF generator source.');
    } else if (manifest.generatorSha256 !== normalizedTextSourceSha256(generatorPath)) {
      errors.push('output/pdf/manifest.json: generator source hash is stale for the current PDF layout code.');
    }
    if (!/^[a-f0-9]{64}$/.test(manifest.sourceDigest || '')) errors.push('output/pdf/manifest.json: invalid source digest.');
    if (sourceResult.digest && manifest.sourceDigest !== sourceResult.digest) {
      errors.push('output/pdf/manifest.json: source digest is stale for the current canonical portfolio, evidence register, or public CV data.');
    }

    const expectedDocuments = new Map();
    for (const slug of i18n.canonicalCaseSlugs) {
      for (const locale of ['ko', 'en']) {
        const name = `${slug}-${locale}.pdf`;
        expectedDocuments.set(name, { kind: 'project', slug, locale, pages: pdfPageCount(path.join(projectRoot, name)) });
      }
    }
    if (!Array.isArray(manifest.documents) || manifest.documents.length !== expectedDocuments.size) {
      errors.push('output/pdf/manifest.json: documents must track exactly the eighteen generated project PDFs.');
    } else {
      const seen = new Set();
      for (const document of manifest.documents) {
        if (!document || typeof document !== 'object' || Array.isArray(document)) {
          errors.push('output/pdf/manifest.json: document record must be an object.');
          continue;
        }
        const expected = expectedDocuments.get(document.name);
        const expectedKeys = expected && expected.kind === 'project'
          ? ['bytes', 'characters', 'kind', 'links', 'locale', 'name', 'pages', 'sha256', 'slug']
          : ['bytes', 'characters', 'kind', 'links', 'locale', 'name', 'pages', 'sha256'];
        if (!expected || seen.has(document.name)) {
          errors.push(`output/pdf/manifest.json: unexpected or duplicate document ${String(document.name)}.`);
          continue;
        }
        seen.add(document.name);
        if (JSON.stringify(Object.keys(document).sort()) !== JSON.stringify(expectedKeys)) errors.push(`${document.name}: invalid document manifest schema.`);
        if (document.kind !== expected.kind || document.locale !== expected.locale || document.pages !== expected.pages ||
            (expected.slug && document.slug !== expected.slug)) errors.push(`${document.name}: document manifest identity or page count mismatch.`);
        if (!Number.isInteger(document.links) || document.links < 1 || !Number.isInteger(document.characters) || document.characters < 1) {
          errors.push(`${document.name}: invalid document QA totals in manifest.`);
        }
        const filePath = path.join(outputRoot, document.name);
        if (fs.existsSync(filePath) && (document.bytes !== fs.statSync(filePath).size || document.sha256 !== sha256File(filePath))) {
          errors.push(`${document.name}: document manifest hash or byte count mismatch.`);
        }
      }
      if (seen.size !== expectedDocuments.size) errors.push('output/pdf/manifest.json: one or more canonical documents are missing.');
    }

    const expectedArtifacts = new Map();
    for (const slug of i18n.canonicalCaseSlugs) {
      for (const locale of ['ko', 'en']) {
        const name = `${slug}-${locale}.pdf`;
        for (const prefix of ['output/pdf', 'assets/pdfs']) {
          expectedArtifacts.set(`${prefix}/${name}`, { kind: 'project-pdf', slug, locale, pages: pdfPageCount(path.join(projectRoot, name)) });
        }
      }
    }
    if (!Array.isArray(manifest.artifacts) || manifest.artifacts.length !== expectedArtifacts.size) {
      errors.push('output/pdf/manifest.json: artifacts must track exactly 36 published files.');
    } else {
      const seen = new Set();
      for (const artifact of manifest.artifacts) {
        if (!artifact || typeof artifact !== 'object' || Array.isArray(artifact)) {
          errors.push('output/pdf/manifest.json: artifact record must be an object.');
          continue;
        }
        const expected = expectedArtifacts.get(artifact.path);
        if (!expected || seen.has(artifact.path)) {
          errors.push(`output/pdf/manifest.json: unexpected or duplicate artifact ${String(artifact.path)}.`);
          continue;
        }
        seen.add(artifact.path);
        const expectedKeys = expected.kind === 'project-pdf'
          ? ['bytes', 'kind', 'locale', 'pages', 'path', 'sha256', 'slug']
          : expected.kind === 'cv-pdf'
            ? ['bytes', 'kind', 'locale', 'pages', 'path', 'sha256']
            : ['bytes', 'height', 'kind', 'locale', 'page', 'path', 'sha256', 'width'];
        if (JSON.stringify(Object.keys(artifact).sort()) !== JSON.stringify(expectedKeys)) errors.push(`${artifact.path}: invalid artifact manifest schema.`);
        if (artifact.kind !== expected.kind || artifact.locale !== expected.locale ||
            (expected.slug && artifact.slug !== expected.slug) ||
            (expected.pages && artifact.pages !== expected.pages) ||
            (expected.page && artifact.page !== expected.page)) errors.push(`${artifact.path}: artifact manifest identity mismatch.`);
        const filePath = path.join(rootDir, ...artifact.path.split('/'));
        if (!fs.existsSync(filePath) || !fs.lstatSync(filePath).isFile()) continue;
        if (!Number.isInteger(artifact.bytes) || artifact.bytes !== fs.statSync(filePath).size || artifact.sha256 !== sha256File(filePath)) {
          errors.push(`${artifact.path}: artifact manifest hash or byte count mismatch.`);
        }
      }
      if (seen.size !== expectedArtifacts.size) errors.push('output/pdf/manifest.json: one or more canonical artifacts are missing.');
    }
  } else if (manifest !== undefined) {
    errors.push('output/pdf/manifest.json: manifest must be an object.');
  }

  for (const locale of ['ko', 'en']) {
    const relativePage = locale === 'en' ? path.join('en', 'cv', 'index.html') : path.join('cv', 'index.html');
    const htmlPath = path.join(rootDir, relativePage);
    if (!fs.existsSync(htmlPath)) {
      errors.push(`${relativePage}: missing CV page.`);
      continue;
    }
    const html = fs.readFileSync(htmlPath, 'utf8');
    const base = locale === 'en' ? '../../' : '../';
    const pdfHref = `${base}assets/cv/jinmin-kim-cv-${locale}.pdf`;
    if (!new RegExp(`<object[^>]+data="${escapeRegExp(pdfHref)}"[^>]+type="application/pdf"`).test(html)) errors.push(`${relativePage}: missing localized PDF object.`);
    if (!new RegExp(`<a[^>]+href="${escapeRegExp(pdfHref)}"[^>]+target="_blank"[^>]+rel="noopener"`).test(html)) errors.push(`${relativePage}: missing PDF open fallback.`);
    if (!new RegExp(`<a[^>]+href="${escapeRegExp(pdfHref)}"[^>]+download`).test(html)) errors.push(`${relativePage}: missing PDF download fallback.`);
    if (!/<section[^>]+data-cv-summary[^>]+aria-labelledby=/.test(html) || !/<ol\b/.test(html) || !/<ul\b/.test(html) || !/<dl\b/.test(html)) {
      errors.push(`${relativePage}: missing visible semantic HTML CV summary.`);
    }
    const htmlPii = portfolioPiiFindings(html);
    if (htmlPii.length) errors.push(`${relativePage}: CV HTML public surface contains prohibited private PII (${htmlPii.join('; ')}).`);
    if (sourceResult.cv !== undefined) {
      try {
        const actualSummary = extractPublicCvSummary(html);
        const expectedSummary = renderPublicCvSummary(sourceResult.cv, locale).envelope;
        if (actualSummary !== expectedSummary) {
          errors.push(`${relativePage}: semantic HTML CV summary does not match canonical public CV data.`);
        }
      } catch (error) {
        errors.push(`${relativePage}: semantic HTML CV summary cannot be derived from canonical public CV data (${error instanceof Error ? error.message : String(error)}).`);
      }
    }
  }
  return errors;
}

function visualAssetErrors(assets) {
  const errors = [];
  for (const asset of assets) {
    const content = typeof asset.content === 'string' ? asset.content : '';
    const prohibitedPartner = content.match(privatePartnerPattern)?.[0];
    if (prohibitedPartner) {
      errors.push(`${asset.relativePath}: contains a nonpublic partner or company-project name: ${prohibitedPartner}.`);
    }
  }
  return errors;
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function toPosix(value) {
  return String(value || '').replace(/\\/g, '/');
}

const htmlAttributeNamedEntities = {
  AMP: '&',
  amp: '&',
  apos: "'",
  bsol: '\\',
  bull: '\u2022',
  centerdot: '\u00b7',
  colon: ':',
  comma: ',',
  dash: '\u2010',
  emsp: '\u2003',
  ensp: '\u2002',
  equals: '=',
  GT: '>',
  gt: '>',
  hairsp: '\u200a',
  hellip: '\u2026',
  hyphen: '\u2010',
  ldquo: '\u201c',
  lpar: '(',
  lsquo: '\u2018',
  LT: '<',
  lt: '<',
  mdash: '\u2014',
  middot: '\u00b7',
  minus: '\u2212',
  nbsp: '\u00a0',
  ndash: '\u2013',
  NewLine: '\n',
  num: '#',
  period: '.',
  plus: '+',
  quest: '?',
  QUOT: '"',
  quot: '"',
  rdquo: '\u201d',
  rpar: ')',
  rsquo: '\u2019',
  semi: ';',
  sol: '/',
  Tab: '\t',
  thinsp: '\u2009'
};
const htmlNumericReferenceReplacements = {
  0x80: 0x20ac,
  0x82: 0x201a,
  0x83: 0x0192,
  0x84: 0x201e,
  0x85: 0x2026,
  0x86: 0x2020,
  0x87: 0x2021,
  0x88: 0x02c6,
  0x89: 0x2030,
  0x8a: 0x0160,
  0x8b: 0x2039,
  0x8c: 0x0152,
  0x8e: 0x017d,
  0x91: 0x2018,
  0x92: 0x2019,
  0x93: 0x201c,
  0x94: 0x201d,
  0x95: 0x2022,
  0x96: 0x2013,
  0x97: 0x2014,
  0x98: 0x02dc,
  0x99: 0x2122,
  0x9a: 0x0161,
  0x9b: 0x203a,
  0x9c: 0x0153,
  0x9e: 0x017e,
  0x9f: 0x0178
};
const htmlAttributeCharacterReferencePattern = /&#(?:[xX]([0-9a-fA-F]+)|(\d+));?|&([A-Za-z][A-Za-z0-9]+);|&(amp|AMP|lt|LT|gt|GT|quot|QUOT|nbsp)(?![A-Za-z0-9=])/g;

function decodeHtmlReferenceEntities(value) {
  return String(value || '').replace(
    htmlAttributeCharacterReferencePattern,
    (match, hexadecimal, decimal, named, legacyNamed) => {
      if (hexadecimal !== undefined || decimal !== undefined) {
        let codePoint = Number.parseInt(hexadecimal || decimal, hexadecimal !== undefined ? 16 : 10);
        if (codePoint === 0 || codePoint > 0x10ffff || (codePoint >= 0xd800 && codePoint <= 0xdfff)) {
          codePoint = 0xfffd;
        } else if (Object.hasOwn(htmlNumericReferenceReplacements, codePoint)) {
          codePoint = htmlNumericReferenceReplacements[codePoint];
        }
        return String.fromCodePoint(codePoint);
      }
      const name = named || legacyNamed;
      return Object.hasOwn(htmlAttributeNamedEntities, name)
        ? htmlAttributeNamedEntities[name]
        : match;
    }
  );
}

function decodePercentReference(value) {
  let decoded = String(value || '');
  for (let index = 0; index < 4; index++) {
    try {
      const next = decodeURIComponent(decoded);
      if (next === decoded) break;
      decoded = next;
    } catch {
      return null;
    }
  }
  return decoded;
}

function absoluteUrlRawPath(value) {
  const authorityStart = value.startsWith('//') ? 2 : value.indexOf('://') + 3;
  const pathSeparators = [value.indexOf('/', authorityStart), value.indexOf('\\', authorityStart)]
    .filter((index) => index !== -1);
  const pathStart = pathSeparators.length ? Math.min(...pathSeparators) : -1;
  const queryStart = value.indexOf('?', authorityStart);
  const fragmentStart = value.indexOf('#', authorityStart);
  const candidates = [queryStart, fragmentStart].filter((index) => index !== -1);
  const suffixStart = candidates.length ? Math.min(...candidates) : value.length;
  if (pathStart === -1 || pathStart > suffixStart) return '/';
  return value.slice(pathStart, suffixStart);
}

function normalizedReference(value, reference, options = {}) {
  const original = String(value || '').trim();
  if (!original || original.startsWith('#') || original.startsWith('?')) return { kind: 'skip' };
  if (/^(?:mailto:|tel:)/i.test(original)) {
    return reference.tag === 'a' ? { kind: 'external' } : { kind: 'error', reason: 'unsupported scheme' };
  }
  if (/^http:/i.test(original)) return { kind: 'error', reason: 'external references must use HTTPS' };
  if (/^https:/i.test(original) || original.startsWith('//')) {
    let parsed;
    try {
      parsed = new URL(original.startsWith('//') ? `https:${original}` : original);
    } catch {
      return { kind: 'error', reason: 'malformed absolute URL' };
    }
    if (parsed.protocol !== 'https:') return { kind: 'error', reason: 'external references must use HTTPS' };
    const sameHost = parsed.hostname.toLowerCase() === 'rafaam11.github.io';
    const samePort = !parsed.port || parsed.port === '443';
    if (!sameHost || !samePort) return { kind: 'external' };
    if (parsed.username || parsed.password) return { kind: 'error', reason: 'same-origin URL must not contain credentials' };
    const decodedPath = decodePercentReference(absoluteUrlRawPath(original));
    if (decodedPath === null) return { kind: 'error', reason: 'malformed encoded reference' };
    if (decodedPath.includes('\\')) return { kind: 'error', reason: 'unsafe local reference is not file-compatible' };
    const segments = decodedPath.split('/');
    if (segments.includes('..')) return { kind: 'error', reason: 'local reference path traversal escapes portfolio root' };
    return { kind: 'local', path: decodedPath.replace(/^\/+/, ''), rootRelative: true };
  }
  if (/^[a-z]:[\\/]/i.test(original)) return { kind: 'error', reason: 'unsafe local reference uses a drive path' };
  if (/^(?:file:|javascript:|data:)/i.test(original) || /^\\\\/.test(original)) {
    return { kind: 'error', reason: 'unsafe local reference uses a prohibited URL form' };
  }
  if (/^[a-z][a-z0-9+.-]*:/i.test(original)) return { kind: 'error', reason: 'unsafe local reference uses an unsupported scheme' };
  if (options.allowRootRelative && original.startsWith('/')) {
    const rawPath = original.split(/[?#]/, 1)[0];
    const decodedPath = decodePercentReference(rawPath);
    if (decodedPath === null) return { kind: 'error', reason: 'malformed encoded reference' };
    if (decodedPath.includes('\\')) return { kind: 'error', reason: 'unsafe local reference is not file-compatible' };
    if (decodedPath.split('/').includes('..')) {
      return { kind: 'error', reason: 'local reference path traversal escapes portfolio root' };
    }
    return { kind: 'local', path: decodedPath.replace(/^\/+/, ''), rootRelative: true };
  }
  if (original.includes('\\') || original.startsWith('/')) {
    return { kind: 'error', reason: 'unsafe local reference is not file-compatible' };
  }
  const rawPath = original.split(/[?#]/, 1)[0];
  const decodedPath = decodePercentReference(rawPath);
  if (decodedPath === null) return { kind: 'error', reason: 'malformed encoded reference' };
  return { kind: 'local', path: decodedPath, rootRelative: false };
}

function parseHtmlAttributes(source) {
  const attributes = [];
  let index = 0;
  while (index < source.length) {
    while (/\s/.test(source[index] || '')) index++;
    if (index >= source.length || source[index] === '/') break;
    const nameStart = index;
    while (index < source.length && !/[\s=/>]/.test(source[index])) index++;
    if (index === nameStart) {
      index++;
      continue;
    }
    const name = source.slice(nameStart, index).toLowerCase();
    while (/\s/.test(source[index] || '')) index++;
    let value = '';
    let hasValue = false;
    if (source[index] === '=') {
      hasValue = true;
      index++;
      while (/\s/.test(source[index] || '')) index++;
      const quote = source[index];
      if (quote === '"' || quote === "'") {
        index++;
        const valueStart = index;
        while (index < source.length && source[index] !== quote) index++;
        value = source.slice(valueStart, index);
        if (source[index] === quote) index++;
      } else {
        const valueStart = index;
        while (index < source.length && !/[\s>]/.test(source[index])) index++;
        value = source.slice(valueStart, index);
      }
    }
    const rawValue = value;
    if (hasValue) value = decodeHtmlReferenceEntities(value);
    attributes.push({ name, value, rawValue, hasValue });
  }
  return attributes;
}

function htmlTagEnd(source, start) {
  let quote = '';
  for (let index = start; index < source.length; index++) {
    const character = source[index];
    if (quote) {
      if (character === quote) quote = '';
      continue;
    }
    if (character === '"' || character === "'") quote = character;
    else if (character === '>') return index;
  }
  return -1;
}

function htmlRawClosingStart(lower, name, start) {
  const prefix = `</${name}`;
  let searchFrom = start;
  while (searchFrom < lower.length) {
    const candidate = lower.indexOf(prefix, searchFrom);
    if (candidate === -1) return -1;
    const boundary = lower[candidate + prefix.length];
    if (boundary === undefined || /[\s/>]/.test(boundary)) return candidate;
    searchFrom = candidate + prefix.length;
  }
  return -1;
}

function htmlStartTags(html) {
  const source = String(html || '');
  const lower = source.toLowerCase();
  const rawTextTags = new Set(['iframe', 'noembed', 'noframes', 'script', 'style', 'textarea', 'title', 'xmp']);
  const tags = [];
  let index = 0;
  while (index < source.length) {
    const opening = source.indexOf('<', index);
    if (opening === -1) break;
    if (source.startsWith('<!--', opening)) {
      const closing = source.indexOf('-->', opening + 4);
      index = closing === -1 ? source.length : closing + 3;
      continue;
    }
    if (source.startsWith('<![CDATA[', opening)) {
      const closing = source.indexOf(']]>', opening + 9);
      index = closing === -1 ? source.length : closing + 3;
      continue;
    }
    if (source[opening + 1] === '!' || source[opening + 1] === '?' || source[opening + 1] === '/') {
      const closing = htmlTagEnd(source, opening + 2);
      index = closing === -1 ? source.length : closing + 1;
      continue;
    }
    const nameMatch = source.slice(opening + 1).match(/^([A-Za-z][A-Za-z0-9:-]*)/);
    if (!nameMatch) {
      index = opening + 1;
      continue;
    }
    const name = nameMatch[1].toLowerCase();
    const nameEnd = opening + 1 + nameMatch[1].length;
    const closing = htmlTagEnd(source, nameEnd);
    if (closing === -1) break;
    const raw = source.slice(opening, closing + 1);
    tags.push({
      name,
      attributes: parseHtmlAttributes(source.slice(nameEnd, closing)),
      raw,
      startOffset: opening,
      endOffset: closing + 1
    });
    index = closing + 1;
    if (rawTextTags.has(name) && !/\/\s*>$/.test(raw)) {
      const rawClosing = htmlRawClosingStart(lower, name, index);
      if (rawClosing === -1) break;
      const rawClosingEnd = htmlTagEnd(source, rawClosing + name.length + 2);
      index = rawClosingEnd === -1 ? source.length : rawClosingEnd + 1;
    }
  }
  return tags;
}

function htmlReferences(html) {
  const references = [];
  const allowedAttributes = {
    a: new Set(['href']),
    area: new Set(['href']),
    base: new Set(['href']),
    link: new Set(['href']),
    audio: new Set(['src']),
    embed: new Set(['src']),
    iframe: new Set(['src']),
    img: new Set(['src']),
    input: new Set(['src']),
    script: new Set(['src']),
    source: new Set(['src']),
    track: new Set(['src']),
    video: new Set(['src', 'poster']),
    object: new Set(['data'])
  };
  for (const tag of htmlStartTags(html)) {
    const allowed = allowedAttributes[tag.name];
    if (!allowed) continue;
    for (const attribute of tag.attributes) {
      if (allowed.has(attribute.name) && attribute.hasValue) {
        references.push({ tag: tag.name, attribute: attribute.name, value: attribute.value });
      }
    }
  }
  return references;
}

function htmlAttributeValue(tag, name) {
  const attribute = tag && tag.attributes.find((candidate) => candidate.name === name);
  return attribute && attribute.hasValue ? attribute.value : undefined;
}

function htmlRelTokens(tag) {
  return String(htmlAttributeValue(tag, 'rel') || '')
    .split(/[\t\n\f\r ]+/)
    .filter(Boolean)
    .map((token) => token.toLowerCase());
}

function htmlAttributeOccurrences(tags, name, value) {
  const occurrences = [];
  for (const tag of tags) {
    for (const attribute of tag.attributes) {
      if (attribute.name === name && attribute.hasValue && attribute.value === value) {
        occurrences.push({ tag, attribute });
      }
    }
  }
  return occurrences;
}

function hasExactValuedAttributes(tag, expectedNames) {
  if (!tag || tag.attributes.length !== expectedNames.length) return false;
  return expectedNames.every((name) => {
    const matches = tag.attributes.filter((attribute) => attribute.name === name);
    return matches.length === 1 && matches[0].hasValue;
  });
}

function htmlAttributeSummary(tag) {
  if (!tag || !tag.attributes.length) return '<none>';
  return tag.attributes
    .map((attribute) => attribute.hasValue ? attribute.name : `${attribute.name} (boolean)`)
    .join(', ');
}

function inspectExactSitePath(rootDir, relativePath) {
  const normalized = toPosix(relativePath).replace(/^\.\//, '');
  const segments = normalized.split('/').filter(Boolean);
  let current = path.resolve(rootDir);
  for (const segment of segments) {
    let names;
    try {
      names = fs.readdirSync(current);
    } catch {
      return { error: `${normalized}: missing local reference target.`, filePath: null };
    }
    if (!names.includes(segment)) {
      if (names.some((name) => name.toLowerCase() === segment.toLowerCase())) {
        return { error: `${normalized}: local reference must match exact filesystem case.`, filePath: null };
      }
      return { error: `${normalized}: missing local reference target.`, filePath: null };
    }
    current = path.join(current, segment);
    let stats;
    try {
      stats = fs.lstatSync(current);
    } catch {
      return { error: `${normalized}: missing local reference target.`, filePath: null };
    }
    if (stats.isSymbolicLink()) {
      return { error: `${normalized}: symbolic links are not allowed for local references.`, filePath: null };
    }
  }
  return { error: '', filePath: current };
}

function localReferenceErrors(file, html, rootDir) {
  const errors = [];
  const pageRelativePath = toPosix(file.relativePath);
  const pageDirectory = path.posix.dirname(pageRelativePath);
  for (const reference of htmlReferences(html)) {
    const original = reference.value;
    const normalized = normalizedReference(original, reference);
    if (normalized.kind === 'skip' || normalized.kind === 'external') continue;
    if (normalized.kind === 'error') {
      errors.push(`${file.relativePath}: ${normalized.reason}: ${original}`);
      continue;
    }

    const localPath = normalized.path;
    const resolved = normalized.rootRelative
      ? path.posix.normalize(localPath || '.')
      : path.posix.normalize(path.posix.join(pageDirectory, localPath));
    if (resolved === '..' || resolved.startsWith('../') || path.posix.isAbsolute(resolved)) {
      errors.push(`${file.relativePath}: local reference path traversal escapes portfolio root: ${original}`);
      continue;
    }
    const isSharedAsset = resolved === 'assets' || resolved.startsWith('assets/');
    if (reference.tag === 'a' && file.locale === 'en' && !isSharedAsset && resolved !== 'en' && !resolved.startsWith('en/')) {
      errors.push(`${file.relativePath}: English link leaves /en/: ${original}`);
    }
    if (reference.tag === 'a' && file.locale === 'ko' && (resolved === 'en' || resolved.startsWith('en/'))) {
      errors.push(`${file.relativePath}: Korean link enters /en/: ${original}`);
    }

    let targetRelativePath = resolved === '.' ? 'index.html' : resolved;
    if (localPath.endsWith('/')) targetRelativePath = path.posix.join(targetRelativePath, 'index.html');
    let inspection = inspectExactSitePath(rootDir, targetRelativePath);
    if (!inspection.error && inspection.filePath && fs.lstatSync(inspection.filePath).isDirectory()) {
      targetRelativePath = path.posix.join(targetRelativePath, 'index.html');
      inspection = inspectExactSitePath(rootDir, targetRelativePath);
    }
    if (inspection.error) errors.push(`${file.relativePath}: ${inspection.error}`);
  }
  return errors;
}

// Declared 3D figures: [{ owner: <case slug>, name, poster }].
function scene3dDeclarations(candidate = data) {
  const declarations = [];
  for (const project of candidate?.projects || []) {
    if (project?.scene3d) declarations.push({ owner: project.slug, ...project.scene3d });
  }
  return declarations;
}

// The scene a page must load: a case page loads its project's scene3d; Home has none.
function pageScene3dName(file, candidate = data) {
  const match = /^projects\/([a-z0-9-]+)\/$/.exec(file.route || '');
  if (!match) return '';
  const project = (candidate?.projects || []).find((item) => item?.slug === match[1]);
  return project?.scene3d?.name || '';
}

function scene3dAssetErrors(rootDir, candidate = data) {
  const errors = [];
  const declarations = scene3dDeclarations(candidate);
  const jsDir = path.join(rootDir, 'js');
  const scenesDir = path.join(jsDir, 'scenes');
  const vendorDir = path.join(jsDir, 'vendor');
  const postersDir = path.join(rootDir, 'assets', '3d');
  const listFiles = (directory) => (fs.existsSync(directory)
    ? fs.readdirSync(directory, { withFileTypes: true }).filter((entry) => !entry.isDirectory()).map((entry) => entry.name)
    : []);
  const vendorFiles = listFiles(vendorDir);
  if (declarations.length || fs.existsSync(vendorDir)) {
    for (const name of scene3dVendorFiles) {
      if (!vendorFiles.includes(name)) errors.push(`js/vendor/${name}: missing vendored three.js for 3D figures.`);
    }
    for (const name of vendorFiles.filter((item) => !scene3dVendorFiles.includes(item))) {
      errors.push(`js/vendor/${name}: unexpected vendor file; only ${scene3dVendorFiles.join(', ')} is allowed.`);
    }
  }
  const engineExists = fs.existsSync(path.join(rootDir, ...scene3dEngineRelativePath.split('/')));
  if (declarations.length && !engineExists) errors.push(`${scene3dEngineRelativePath}: missing 3D figure engine.`);

  const declaredNames = new Set(declarations.map((item) => item.name));
  const sceneFiles = listFiles(scenesDir);
  for (const name of sceneFiles) {
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*\.js$/.test(name)) errors.push(`js/scenes/${name}: scene files must be <lowercase-name>.js.`);
    else if (!declaredNames.has(name.slice(0, -3))) errors.push(`js/scenes/${name}: scene is not declared by any scene3d record.`);
  }
  const { webpSize, metadataLeaks } = require('./activity-media.cjs');
  const posterFiles = listFiles(postersDir);
  let posterBytes = 0;
  for (const declaration of declarations) {
    const label = `${declaration.owner} scene3d ${declaration.name}`;
    if (!sceneFiles.includes(`${declaration.name}.js`)) errors.push(`${label}: missing js/scenes/${declaration.name}.js.`);
    const posterName = `${declaration.name}.webp`;
    if (declaration.poster !== `assets/3d/${posterName}`) continue;   // shape errors come from the data validator
    if (!posterFiles.includes(posterName)) {
      errors.push(`${label}: missing poster ${declaration.poster}.`);
      continue;
    }
    const buffer = fs.readFileSync(path.join(postersDir, posterName));
    if (!webpSize(buffer)) errors.push(`${declaration.poster}: poster must be a decodable WebP image.`);
    for (const leak of metadataLeaks(buffer, 'webp')) errors.push(`${declaration.poster}: poster must be metadata-stripped (${leak}).`);
  }
  for (const name of posterFiles) {
    posterBytes += fs.statSync(path.join(postersDir, name)).size;
    if (!declarations.some((item) => item.poster === `assets/3d/${name}`)) errors.push(`assets/3d/${name}: undeclared 3D poster.`);
  }
  if (posterBytes > maxScene3dPosterBytes) errors.push(`assets/3d: posters total ${posterBytes} bytes; the budget is ${maxScene3dPosterBytes}.`);

  const scripts = (engineExists ? [scene3dEngineRelativePath] : []).concat(sceneFiles.map((name) => `js/scenes/${name}`));
  let scriptBytes = 0;
  for (const relativePath of scripts) {
    const text = fs.readFileSync(path.join(rootDir, ...relativePath.split('/')), 'utf8');
    scriptBytes += Buffer.byteLength(text);
    if (contributionPattern.test(text)) errors.push(`${relativePath}: contains a contribution percentage.`);
    if (privatePartnerPattern.test(text)) errors.push(`${relativePath}: contains a nonpublic partner or company-project name.`);
    if (/\b(?:GLTFLoader|TextureLoader|XMLHttpRequest)\b|\bfetch\s*\(|\.glb\b/.test(text)) {
      errors.push(`${relativePath}: 3D scenes must be procedural (no model, texture or network loads).`);
    }
  }
  if (scriptBytes > maxScene3dScriptBytes) errors.push(`3D scene scripts total ${scriptBytes} bytes; the budget is ${maxScene3dScriptBytes} (vendor excluded).`);
  return errors;
}

// Declared films: [{ owner: <case slug>, path, poster }].
function filmDeclarations(candidate = data) {
  return (candidate?.projects || []).filter((project) => project?.film)
    .map((project) => ({ owner: project.slug, path: project.film.path, poster: project.film.poster }));
}

function pageHasFilm(file, candidate = data) {
  const match = /^projects\/([a-z0-9-]+)\/$/.exec(file.route || '');
  return Boolean(match) && filmDeclarations(candidate).some((item) => item.owner === match[1]);
}

function filmAssetErrors(rootDir, candidate = data) {
  const errors = [];
  const declarations = filmDeclarations(candidate);
  const directory = path.join(rootDir, 'assets', 'films');
  const names = fs.existsSync(directory) ? fs.readdirSync(directory) : [];
  if (!declarations.length && !names.length) return errors;
  if (!fs.existsSync(path.join(rootDir, ...filmPlayerRelativePath.split('/')))) errors.push(`${filmPlayerRelativePath}: missing film caption script.`);
  if (!names.includes('LICENSES.md')) errors.push('assets/films/LICENSES.md: missing licence record for the films.');
  const { webpSize, metadataLeaks } = require('./activity-media.cjs');
  const declared = new Set(['LICENSES.md']);
  for (const declaration of declarations) {
    const label = `${declaration.owner} film`;
    const videoName = `${declaration.owner}.mp4`;
    const posterName = `${declaration.owner}.webp`;
    declared.add(videoName).add(posterName);
    if (!names.includes(videoName)) errors.push(`${label}: missing assets/films/${videoName}.`);
    else {
      const filePath = path.join(directory, videoName);
      for (const error of approvedMp4Errors(filePath, filmPolicy)) errors.push(`assets/films/${videoName}: ${error}`);
      const buffer = fs.readFileSync(filePath);
      const movie = (mp4Boxes(buffer) || []).find((box) => box.type === 'moov');
      const children = movie && mp4Boxes(buffer, movie.dataStart, movie.end);
      if (!children || !mp4TrackInfo(buffer, children).handlerTypes.includes('soun')) errors.push(`assets/films/${videoName}: film must contain its music track.`);
    }
    if (!names.includes(posterName)) errors.push(`${label}: missing assets/films/${posterName}.`);
    else {
      const buffer = fs.readFileSync(path.join(directory, posterName));
      const size = webpSize(buffer);
      if (!size) errors.push(`assets/films/${posterName}: poster must be a decodable WebP image.`);
      if (buffer.length > maxFilmPosterBytes) errors.push(`assets/films/${posterName}: poster is ${buffer.length} bytes; the budget is ${maxFilmPosterBytes}.`);
      for (const leak of metadataLeaks(buffer, 'webp')) errors.push(`assets/films/${posterName}: poster must be metadata-stripped (${leak}).`);
    }
  }
  for (const name of names.filter((item) => !declared.has(item))) errors.push(`assets/films/${name}: undeclared film file.`);
  return errors;
}

function pageDependencyErrors(file, html, parsedTags) {
  const errors = [];
  const relativePath = toPosix(file.relativePath);
  const depth = relativePath.split('/').length - 1;
  const base = '../'.repeat(depth);
  const hasActivityOverlay = html.includes(`${base}js/local-feed.js`);
  const requiredStyles = [`${base}css/site.css`, `${base}css/scholar.css`];
  if (file.page === 'cv') requiredStyles.push(`${base}css/cv-pdf.css`);
  if (hasActivityOverlay) requiredStyles.push(`${base}css/local-feed.css`, `${base}css/local-projects.css`);
  const requiredScripts = [`${base}js/site-i18n.js`, `${base}js/nav.js`];
  if (file.page === 'home' || file.page === 'projects') {
    requiredScripts.splice(1, 0, `${base}js/portfolio-data.js`, `${base}js/portfolio-render.js`);
    // A page with a declared 3D figure loads the engine and its scene right after the renderer; others must not.
    const sceneName = pageScene3dName(file);
    if (sceneName) requiredScripts.splice(3, 0, `${base}js/scene3d.js`, `${base}js/scenes/${sceneName}.js`);
    if (pageHasFilm(file)) requiredScripts.push(`${base}${filmPlayerRelativePath}`);
  }
  if (hasActivityOverlay) {
    if (!requiredScripts.includes(`${base}js/portfolio-data.js`)) requiredScripts.push(`${base}js/portfolio-data.js`);
    requiredScripts.push(`${base}js/local-media-data.js`, `${base}js/local-feed.js`, `${base}js/local-projects.js`);
  }

  const tags = parsedTags || htmlStartTags(html);
  const stylesheetTags = tags
    .filter((tag) => tag.name === 'link' && htmlRelTokens(tag).includes('stylesheet'));
  const pageDirectory = path.posix.dirname(relativePath);
  const stylesheetRecords = stylesheetTags.map((tag) => {
    const href = htmlAttributeValue(tag, 'href');
    const normalized = href === undefined
      ? { kind: 'error', reason: 'missing stylesheet href' }
      : normalizedReference(href, { tag: 'link', attribute: 'href' }, { allowRootRelative: true });
    const sitePath = normalized.kind === 'local'
      ? path.posix.normalize(normalized.rootRelative
        ? normalized.path || '.'
        : path.posix.join(pageDirectory, normalized.path))
      : '';
    return { tag, href, normalized, sitePath };
  });
  const scriptTags = tags
    .filter((tag) => tag.name === 'script' && tag.attributes.some((attribute) => attribute.name === 'src'));
  const scripts = scriptTags.map((tag) => htmlAttributeValue(tag, 'src') || '');
  const localScripts = scripts.filter((src) => !/^[a-z][a-z0-9+.-]*:/i.test(src));
  for (const tag of stylesheetTags) {
    const hrefAttributes = tag.attributes.filter((attribute) => attribute.name === 'href');
    if (hrefAttributes.length !== 1 || !hrefAttributes[0].hasValue) {
      errors.push(`${file.relativePath}: every parsed stylesheet link must contain exactly one valued href attribute (found ${htmlAttributeSummary(tag)}).`);
    }
  }
  const requiredStylePaths = new Map(requiredStyles.map((required) => [
    required,
    path.posix.normalize(path.posix.join(pageDirectory, required))
  ]));
  for (const required of requiredStyles) {
    const requiredSitePath = requiredStylePaths.get(required);
    const candidates = stylesheetRecords.filter((record) => (
      record.normalized.kind === 'local' && record.sitePath === requiredSitePath
    ));
    if (candidates.length === 0) {
      errors.push(`${file.relativePath}: missing required local stylesheet ${required}.`);
      continue;
    }
    if (candidates.length !== 1) {
      errors.push(`${file.relativePath}: required local stylesheet ${required} must appear exactly once (found ${candidates.length}).`);
      continue;
    }
    const { tag, href } = candidates[0];
    const relTokens = htmlRelTokens(tag);
    if (!hasExactValuedAttributes(tag, ['rel', 'href']) ||
        relTokens.length !== 1 || relTokens[0] !== 'stylesheet' || href !== required) {
      errors.push(`${file.relativePath}: required local stylesheet ${required} must use the exact file-compatible href "${required}" and only one valued rel="stylesheet" plus one valued href attribute (found ${htmlAttributeSummary(tag)}).`);
    }
  }
  const requiredSitePathSet = new Set(requiredStylePaths.values());
  for (const record of stylesheetRecords.filter((candidate) => (
    candidate.normalized.kind === 'local' && !requiredSitePathSet.has(candidate.sitePath)
  ))) {
    errors.push(`${file.relativePath}: unexpected local stylesheet dependency ${record.href}.`);
  }
  for (const required of requiredScripts) {
    if (!localScripts.includes(required)) errors.push(`${file.relativePath}: missing required local script ${required}.`);
  }
  for (const unexpected of localScripts.filter((item) => !requiredScripts.includes(item))) {
    errors.push(`${file.relativePath}: unexpected local script dependency ${unexpected}.`);
  }
  if (scripts.length !== requiredScripts.length || scripts.some((item, index) => item !== requiredScripts[index])) {
    errors.push(`${file.relativePath}: expected exact parsed script sequence ${requiredScripts.join(' -> ')}; found ${scripts.join(' -> ') || '<none>'}.`);
  }
  for (const required of requiredScripts) {
    const candidates = scriptTags.filter((tag) => tag.attributes.some((attribute) => (
      attribute.name === 'src' && attribute.hasValue && attribute.value === required
    )));
    for (const tag of candidates) {
      if (!hasExactValuedAttributes(tag, ['src']) || htmlAttributeValue(tag, 'src') !== required) {
        errors.push(`${file.relativePath}: required local script ${required} must be a classic executable script with exactly one valued src attribute and no other attributes (found ${htmlAttributeSummary(tag)}).`);
      }
    }
  }
  const liveMounts = pageMountContracts.map((contract) => {
    const occurrences = htmlAttributeOccurrences(tags, 'id', contract.id);
    return occurrences.length === 1 && occurrences[0].tag.name === contract.tag
      ? occurrences[0].tag
      : null;
  });
  if (liveMounts.every(Boolean)) {
    const finalMountOffset = Math.max(...liveMounts.map((tag) => tag.startOffset));
    for (const tag of scriptTags) {
      const source = htmlAttributeValue(tag, 'src') || '';
      if (requiredScripts.includes(source) && tag.startOffset <= finalMountOffset) {
        errors.push(`${file.relativePath}: required local script ${source} must appear after all live mounts, including footer#site-footer.`);
      }
    }
  }
  if (/bootstrap|fontawesome|fonts\.googleapis\.com|startbootstrap/i.test(html) ||
      /(?:^|[\/"'])(?:styles|cv-theme)\.css(?:[?#"']|$)|spatial-signal\.js/i.test(html)) {
    errors.push(`${file.relativePath}: contains an obsolete legacy dependency.`);
  }
  return errors;
}

function excludedRouteReferenceErrors(file, html) {
  const errors = [];
  const pageDirectory = path.posix.dirname(toPosix(file.relativePath));
  for (const reference of htmlReferences(html)) {
    const normalized = normalizedReference(reference.value, reference);
    if (normalized.kind !== 'local') continue;
    const resolved = normalized.rootRelative
      ? path.posix.normalize(normalized.path || '.')
      : path.posix.normalize(path.posix.join(pageDirectory, normalized.path));
    const segments = resolved.toLowerCase().split('/').filter((segment) => segment && segment !== '.');
    if (segments[0] === 'en') segments.shift();
    if (segments[0] === 'research') {
      errors.push(`${file.relativePath}: excluded route reference remains: ${reference.value} -> ${resolved}`);
    }
    for (const slug of excludedProjectSlugs) {
      if (segments[0] === 'projects' && segments[1] === slug) {
        errors.push(`${file.relativePath}: excluded route reference remains: ${reference.value} -> ${resolved}`);
      }
    }
  }
  return errors;
}

function portfolioHtmlInventoryErrors(rootDir) {
  const errors = [];
  const expected = new Set(publicPortfolioFiles(rootDir).map((file) => toPosix(file.relativePath)));
  const actual = [];
  function visit(directory, relativeDirectory) {
    if (!fs.existsSync(directory)) return;
    for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
      if (!relativeDirectory && ignoredHtmlInventoryRoots.has(entry.name)) continue;
      const relativePath = relativeDirectory ? `${relativeDirectory}/${entry.name}` : entry.name;
      const absolutePath = path.join(directory, entry.name);
      if (entry.isDirectory()) visit(absolutePath, relativePath);
      else if (entry.isFile() && entry.name.toLowerCase().endsWith('.html')) actual.push(relativePath);
    }
  }
  visit(path.resolve(rootDir), '');
  for (const relativePath of actual) {
    if (!expected.has(relativePath)) errors.push(`${relativePath}: unexpected public HTML page outside the canonical twenty-route inventory.`);
  }
  for (const relativePath of expected) {
    if (!actual.includes(relativePath)) errors.push(`${relativePath}: missing canonical public HTML page.`);
  }
  for (const relativePath of standaloneLegacyFiles) {
    if (fs.existsSync(path.join(rootDir, ...relativePath.split('/')))) {
      errors.push(`${relativePath}: standalone legacy file must be removed.`);
    }
  }
  const diagramsRoot = path.join(rootDir, 'assets', 'diagrams');
  if (fs.existsSync(diagramsRoot)) {
    const pending = [diagramsRoot];
    while (pending.length) {
      const directory = pending.pop();
      for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
        const absolutePath = path.join(directory, entry.name);
        if (entry.isDirectory()) pending.push(absolutePath);
        else if (entry.isFile() && entry.name.toLowerCase().endsWith('.svg')) {
          errors.push(`${toPosix(path.relative(rootDir, absolutePath))}: legacy SVG must be removed.`);
        }
      }
    }
  }
  return errors;
}

function forbiddenSourceDocumentErrors(rootDir) {
  const errors = [];
  const ignoredDirectories = new Set(['.git', '.superpowers', 'node_modules']);
  const sourceExtensions = new Set(['.doc', '.docx', '.hwp', '.hwpx', '.odt', '.pages', '.rtf']);
  const sourceNamePattern = /(?:입사지원서|이력서|경력기술서|(?:resume|application)[-_. ]*(?:source|original))/i;
  const pending = [path.resolve(rootDir)];
  while (pending.length) {
    const directory = pending.pop();
    for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
      if (entry.isDirectory() && ignoredDirectories.has(entry.name)) continue;
      const absolutePath = path.join(directory, entry.name);
      if (entry.isDirectory()) {
        pending.push(absolutePath);
        continue;
      }
      if (!entry.isFile()) continue;
      const relativePath = toPosix(path.relative(rootDir, absolutePath));
      const extension = path.extname(entry.name).toLowerCase();
      const privateResumeDirectory = /(?:^|\/)docs\/이력서(?:\/|$)/i.test(relativePath);
      if (sourceExtensions.has(extension) || privateResumeDirectory || sourceNamePattern.test(entry.name)) {
        errors.push(`Private source document must not enter the public tree: ${relativePath}.`);
      }
    }
  }
  return errors;
}

function publicHtmlVisibleText(html) {
  let visible = String(html || '')
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<(script|style|title|textarea|xmp)\b[^>]*>[\s\S]*?<\/\1\s*>/gi, ' ')
    .replace(/<[^>]*>/g, ' ');
  for (let index = 0; index < 6; index += 1) {
    const next = decodeHtmlReferenceEntities(visible);
    if (next === visible) break;
    visible = next;
  }
  return visible;
}

function publicHtmlSurfaceErrors(file, html) {
  const visible = publicHtmlVisibleText(html);
  const errors = [];
  if (proseContainsLocalPath(visible)) {
    errors.push(`${file.relativePath}: visible public HTML contains a private source path or local path.`);
  }
  for (const finding of portfolioPiiFindings(visible)) {
    errors.push(`${file.relativePath}: visible public HTML contains prohibited private PII (${finding}).`);
  }
  if (/(?:\b(?:PatientName|PatientID|StudyInstanceUID|SOPInstanceUID)\b|환자(?:명|번호|ID))\s*[:=]/i.test(visible)) {
    errors.push(`${file.relativePath}: visible public HTML contains a private patient identifier.`);
  }
  return errors;
}

function staticPageErrors(file, html, rootDir) {
  const errors = [];
  const koreanUrl = siteUrl + file.route;
  const englishUrl = siteUrl + 'en/' + file.route;
  const canonicalUrl = file.locale === 'en' ? englishUrl : koreanUrl;
  const expectedLang = file.locale;
  const tags = htmlStartTags(html);

  if (!new RegExp(`<html lang="${expectedLang}">`).test(html)) {
    errors.push(`${file.relativePath}: expected html lang ${expectedLang}.`);
  }
  if (tags.some((tag) => tag.name === 'base')) {
    errors.push(`${file.relativePath}: real base elements are not allowed.`);
  }
  for (const inertName of ['template', 'noscript']) {
    if (tags.some((tag) => tag.name === inertName)) {
      errors.push(`${file.relativePath}: real ${inertName} inert containers are not allowed.`);
    }
  }
  const bodyTags = tags.filter((tag) => tag.name === 'body');
  if (bodyTags.length !== 1) errors.push(`${file.relativePath}: expected exactly one real body start tag.`);
  const body = bodyTags.length === 1 ? bodyTags[0] : null;
  const actualLang = htmlAttributeValue(body, 'data-lang');
  if (actualLang !== expectedLang) errors.push(`${file.relativePath}: expected body data-lang="${expectedLang}".`);
  const actualRoute = htmlAttributeValue(body, 'data-route');
  if (actualRoute !== file.route) errors.push(`${file.relativePath}: expected body data-route="${file.route}".`);
  const expectedBase = '../'.repeat(toPosix(file.relativePath).split('/').length - 1);
  const actualBase = htmlAttributeValue(body, 'data-base');
  if (actualBase !== expectedBase) errors.push(`${file.relativePath}: expected data-base="${expectedBase}".`);
  const actualPage = htmlAttributeValue(body, 'data-page');
  if (!i18n.supportedNavigationPages.includes(actualPage)) errors.push(`${file.relativePath}: unsupported data-page "${actualPage || ''}".`);
  if (actualPage !== file.page) errors.push(`${file.relativePath}: expected data-page="${file.page}".`);
  for (const contract of pageMountContracts) {
    const occurrences = htmlAttributeOccurrences(tags, 'id', contract.id);
    if (occurrences.length !== 1) {
      const state = occurrences.length === 0 ? `missing ${contract.label}` : `duplicate ${contract.label}`;
      errors.push(`${file.relativePath}: ${state}; expected exactly one real ${contract.tag}#${contract.id} and exactly one real id="${contract.id}" occurrence across all parsed tags (found ${occurrences.length}).`);
    } else if (occurrences[0].tag.name !== contract.tag) {
      errors.push(`${file.relativePath}: real id="${contract.id}" must belong to <${contract.tag}>; found <${occurrences[0].tag.name}>.`);
    }
  }

  const linkTags = tags.filter((tag) => tag.name === 'link');
  const canonicalLinks = linkTags.filter((tag) => htmlRelTokens(tag).includes('canonical'));
  if (canonicalLinks.length !== 1 || htmlAttributeValue(canonicalLinks[0], 'href') !== canonicalUrl) {
    errors.push(`${file.relativePath}: expected exactly one correct parsed canonical link for ${canonicalUrl}.`);
  }
  const alternateLinks = linkTags.filter((tag) => htmlRelTokens(tag).includes('alternate'));
  for (const [language, expectedUrl] of [['ko', koreanUrl], ['en', englishUrl], ['x-default', koreanUrl]]) {
    const matches = alternateLinks.filter((tag) => htmlAttributeValue(tag, 'hreflang') === language);
    if (matches.length !== 1 || htmlAttributeValue(matches[0], 'href') !== expectedUrl) {
      errors.push(`${file.relativePath}: expected exactly one correct parsed alternate link with hreflang="${language}" for ${expectedUrl}.`);
    }
  }

  errors.push(...pageDependencyErrors(file, html, tags));
  errors.push(...excludedRouteReferenceErrors(file, html));
  errors.push(...localReferenceErrors(file, html, rootDir));
  return errors;
}

const pipelineThumbMaxBytes = 90 * 1024;
const pipelineThumbTotalBytes = 300 * 1024;
function pipelineThumbErrors(rootDir) {
  const errors = [];
  const { webpSize, metadataLeaks } = require('./activity-media.cjs');
  let total = 0;
  for (let n = 1; n <= 5; n++) {
    const rel = `assets/pipeline/stage-${n}.webp`;
    const file = path.join(rootDir, ...rel.split('/'));
    if (!fs.existsSync(file)) { errors.push(`${rel}: missing pipeline thumbnail.`); continue; }
    const buffer = fs.readFileSync(file);
    total += buffer.length;
    const size = webpSize(buffer);
    if (!size) { errors.push(`${rel}: thumbnail must be a decodable WebP image.`); continue; }
    if (size.width !== 640 || size.height !== 360) errors.push(`${rel}: thumbnail must be 640x360, found ${size.width}x${size.height}.`);
    if (buffer.length > pipelineThumbMaxBytes) errors.push(`${rel}: ${buffer.length} bytes; the per-file budget is ${pipelineThumbMaxBytes}.`);
    for (const leak of metadataLeaks(buffer, 'webp')) errors.push(`${rel}: thumbnail must be metadata-stripped (${leak}).`);
    for (let off = 12; off + 8 <= buffer.length; off += 8 + buffer.readUInt32LE(off + 4) + (buffer.readUInt32LE(off + 4) % 2)) {
      if (buffer.toString('ascii', off, off + 4) === 'ICCP') errors.push(`${rel}: thumbnail must be metadata-stripped (ICC chunk).`);
    }
  }
  if (total > pipelineThumbTotalBytes) errors.push(`assets/pipeline: thumbnails total ${total} bytes; the budget is ${pipelineThumbTotalBytes}.`);
  return errors;
}

function validatePortfolio(rootDir) {
  const errors = portfolioDataErrors(data).slice();
  try {
    const profile = require('./profile-home.cjs');
    const cv = JSON.parse(fs.readFileSync(path.join(rootDir, 'data/public-cv.json'), 'utf8'));
    errors.push(...profile.newsErrors(), ...profile.activityMediaErrors(profile.readActivityMedia(rootDir)), ...profile.freshnessErrors(cv, rootDir));
  } catch (error) { errors.push(`Profile generation validation failed: ${error.message}`); }
  errors.push(...forbiddenSourceDocumentErrors(rootDir), ...publicScopeErrors(rootDir));
  errors.push(...portfolioHtmlInventoryErrors(rootDir));
  errors.push(...evidenceRegistryErrors(data, rootDir));
  errors.push(...evidenceDirectoryErrors(rootDir));
  errors.push(...pdfArtifactErrors(rootDir));
  errors.push(...scene3dAssetErrors(rootDir));
  errors.push(...filmAssetErrors(rootDir));
  errors.push(...pipelineThumbErrors(rootDir));

  for (const file of publicPortfolioFiles(rootDir)) {
    if (!fs.existsSync(file.absolutePath)) {
      errors.push(`${file.relativePath}: missing public page.`);
      continue;
    }
    const html = fs.readFileSync(file.absolutePath, 'utf8');
    if (contributionPattern.test(html)) {
      errors.push(`${file.relativePath}: contains a contribution percentage.`);
    }
    if (!file.allowsNamedEmployer && privatePartnerPattern.test(html)) {
      errors.push(`${file.relativePath}: contains a nonpublic partner or company-project name.`);
    }
    errors.push(...publicHtmlSurfaceErrors(file, html));
    errors.push(...staticPageErrors(file, html, rootDir));
  }

  const visualAssets = [];
  for (const file of publicPortfolioVisualFiles(rootDir)) {
    if (!isPathInsideRoot(rootDir, file.absolutePath)) {
      errors.push(`${file.relativePath}: public evidence asset resolves outside repository root.`);
      continue;
    }
    if (!fs.existsSync(file.absolutePath)) {
      errors.push(`${file.relativePath}: missing public evidence asset.`);
      continue;
    }
    // PNG/MP4 payloads are binary: a text-pattern scan over them only yields false positives,
    // so only text-like assets are scanned for nonpublic names.
    const binaryAsset = /\.(?:png|mp4)$/i.test(file.absolutePath);
    visualAssets.push({
      ...file,
      content: binaryAsset ? '' : fs.readFileSync(file.absolutePath, 'utf8')
    });
  }
  errors.push(...visualAssetErrors(visualAssets));

  return errors;
}

if (require.main === module) {
  const rootDir = path.join(__dirname, '..');
  const errors = validatePortfolio(rootDir);
  if (process.argv.includes('--private')) errors.push(...privateValidationErrors(rootDir));
  const sync = require('node:child_process').spawnSync('python', [path.join(__dirname, 'check-cv-pdf-sync.py'), '--root', rootDir], { encoding: 'utf8' });
  if (sync.status !== 0) errors.push(`CV PDF fact comparison failed: ${sync.error?.message || sync.stderr || sync.stdout}`);
  if (errors.length) {
    for (const error of errors) process.stderr.write(`- ${error}\n`);
    process.exitCode = 1;
  } else {
    process.stdout.write(`Portfolio validation passed: ${i18n.canonicalCaseSlugs.length} projects, ${data.capabilities.length} capabilities, ${publicPortfolioFiles(rootDir).length} localized pages.\n`);
  }
}

module.exports = {
  publicScopeErrors, privateValidationErrors,
  portfolioRoutes,
  publicPortfolioFiles,
  publicPortfolioVisualFiles,
  canonicalMediaEntries,
  portfolioHtmlInventoryErrors,
  forbiddenSourceDocumentErrors,
  htmlStartTags,
  htmlReferences,
  localReferenceErrors,
  pageDependencyErrors,
  pageScene3dName,
  scene3dDeclarations,
  scene3dAssetErrors,
  filmDeclarations,
  filmAssetErrors,
  pipelineThumbErrors,
  parseEvidenceRegister,
  readEvidenceRegister,
  evidenceRegistryErrors,
  approvedMp4Errors,
  evidenceRootInventoryErrors,
  evidenceDirectoryErrors,
  imageDimensions,
  portfolioDataErrors,
  publicPiiFindings,
  publicCvDataErrors,
  cvSummaryRecoveryArtifactErrors,
  normalizedTextSourceSha256,
  pdfArtifactErrors,
  cvPdfErrors,
  visualAssetErrors,
  validatePortfolio
};
