/**
 * 高中全册 · 生成 72 个 topic JSON 内容文件
 * 运行: node scripts/generate-batch-senior.js
 * 跳过已存在: 默认跳过；FORCE=1 覆盖
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const CONTENT_DIR = path.join(ROOT, 'content');
const MISSING_PATH = path.join(__dirname, 'missing-sections.json');
const FORCE = process.env.FORCE === '1';
const SKIP_IDS = new Set(['senior-bx1-c2-s3']);

function loadSeniorSections() {
  const all = JSON.parse(fs.readFileSync(MISSING_PATH, 'utf8'));
  return all
    .filter((s) => s.segmentId === 'senior')
    .map((s) => [s.id, s.title]);
}

function sectionIdToContentPath(sectionId) {
  const m = sectionId.match(/^senior-(bx[12]|xx[123])-c(\d+)-s(\d+)$/);
  if (!m) return null;
  return `senior/${m[1]}/c${m[2]}-s${m[3]}.json`;
}

function getDifficulty(sectionId) {
  const m = sectionId.match(/^senior-(bx[12]|xx[123])-/);
  if (!m) return 3;
  const book = m[1];
  if (book === 'bx1') return 3;
  if (book === 'bx2') return 4;
  if (book === 'xx3') return 5;
  return 4;
}

function pickRelated(sectionId, allIds) {
  const m = sectionId.match(/^(.*-c\d+)-s(\d+)$/);
  if (!m) return [];
  const prefix = m[1];
  const cur = parseInt(m[2], 10);
  const siblings = allIds
    .filter((id) => id.startsWith(`${prefix}-s`) && id !== sectionId)
    .sort((a, b) => parseInt(a.match(/-s(\d+)$/)[1], 10) - parseInt(b.match(/-s(\d+)$/)[1], 10));

  if (siblings.length >= 2) {
    const scored = siblings.map((id) => ({
      id,
      dist: Math.abs(parseInt(id.match(/-s(\d+)$/)[1], 10) - cur),
    }));
    scored.sort((a, b) => a.dist - b.dist);
    return scored.slice(0, Math.min(3, siblings.length)).map((s) => s.id);
  }

  const bookMatch = sectionId.match(/^(senior-(?:bx[12]|xx[123]))/);
  if (!bookMatch) return siblings.slice(0, 2);
  const bookPrefix = bookMatch[1];
  const chapterNum = parseInt(sectionId.match(/-c(\d+)-s/)[1], 10);
  const bookSections = allIds
    .filter((id) => id.startsWith(bookPrefix) && id !== sectionId)
    .map((id) => ({
      id,
      dist: Math.abs(parseInt(id.match(/-c(\d+)-s/)[1], 10) - chapterNum),
    }))
    .sort((a, b) => a.dist - b.dist || a.id.localeCompare(b.id));
  return bookSections.slice(0, Math.min(3, bookSections.length)).map((s) => s.id);
}

function buildTopic(id, title, body, relatedTopics) {
  return {
    id,
    title,
    level: 'topic',
    parentSection: id,
    relatedTopics,
    difficulty: getDifficulty(id),
    ...body,
  };
}

const { CONTENT_BODIES } = require('./batch-senior-bodies');

function getContentBody(id) {
  const body = CONTENT_BODIES[id];
  if (!body) {
    throw new Error(`Missing content body for ${id}`);
  }
  return body;
}

function main() {
  const SENIOR_SECTIONS = loadSeniorSections();
  const allIds = SENIOR_SECTIONS.map(([id]) => id);
  let written = 0;
  let skipped = 0;

  for (const [id, title] of SENIOR_SECTIONS) {
    if (SKIP_IDS.has(id)) {
      skipped++;
      continue;
    }
    const relPath = sectionIdToContentPath(id);
    if (!relPath) {
      console.error(`无法解析路径: ${id}`);
      process.exit(1);
    }
    const filePath = path.join(CONTENT_DIR, relPath);
    if (!FORCE && fs.existsSync(filePath)) {
      skipped++;
      continue;
    }
    const relatedTopics = pickRelated(id, allIds);
    const topic = buildTopic(id, title, getContentBody(id), relatedTopics);
    fs.mkdirSync(path.dirname(filePath), { recursive: true });
    fs.writeFileSync(filePath, `${JSON.stringify(topic, null, 2)}\n`, 'utf8');
    written++;
  }

  console.log(
    `高中内容生成完成：写入 ${written} 个文件${skipped ? `，跳过 ${skipped} 个` : ''}。`,
  );
  if (written + skipped !== SENIOR_SECTIONS.length) {
    console.error(`预期 ${SENIOR_SECTIONS.length} 节，实际处理 ${written + skipped} 节`);
    process.exit(1);
  }
}

main();
