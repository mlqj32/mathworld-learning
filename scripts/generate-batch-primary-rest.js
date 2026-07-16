/**
 * Phase 2 · 生成小学剩余 199 个 topic JSON 内容文件
 * 运行: node scripts/generate-batch-primary-rest.js
 * 跳过已存在: node scripts/generate-batch-primary-rest.js（默认）
 * 强制覆盖: FORCE=1 node scripts/generate-batch-primary-rest.js
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const CONTENT_DIR = path.join(ROOT, 'content');
const MISSING_PATH = path.join(__dirname, 'missing-sections.json');
const FORCE = process.env.FORCE === '1';

const { sectionIdToContentPath } = require('./list-missing');
const { CONTENT_BODIES } = require('./batch-primary-rest-bodies');

const PRIMARY_SECTIONS = JSON.parse(fs.readFileSync(MISSING_PATH, 'utf8'))
  .filter((s) => s.segmentId === 'primary')
  .map((s) => [s.id, s.title]);

function getDifficulty(sectionId) {
  const m = sectionId.match(/^primary-g(\d+)-/);
  if (!m) return 1;
  const grade = parseInt(m[1], 10);
  return grade <= 2 ? 1 : 2;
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
    const count = Math.min(3, siblings.length);
    return scored.slice(0, count).map((s) => s.id);
  }

  const gradeMatch = sectionId.match(/^(primary-g\d+-(?:up|down))/);
  if (!gradeMatch) return siblings.slice(0, 2);
  const gradePrefix = gradeMatch[1];
  const chapterNum = parseInt(sectionId.match(/-c(\d+)-s/)[1], 10);
  const gradeSections = allIds
    .filter((id) => id.startsWith(gradePrefix) && id !== sectionId)
    .map((id) => ({
      id,
      dist: Math.abs(parseInt(id.match(/-c(\d+)-s/)[1], 10) - chapterNum),
    }))
    .sort((a, b) => a.dist - b.dist || a.id.localeCompare(b.id));
  const count = Math.min(3, Math.max(2, gradeSections.length));
  return gradeSections.slice(0, count).map((s) => s.id);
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

function getContentBody(id) {
  const body = CONTENT_BODIES[id];
  if (!body) {
    throw new Error(`Missing content body for ${id}`);
  }
  return body;
}

function main() {
  const allIds = PRIMARY_SECTIONS.map(([id]) => id);
  let written = 0;
  let skipped = 0;
  const errors = [];

  for (const [id, title] of PRIMARY_SECTIONS) {
    const relPath = sectionIdToContentPath(id);
    if (!relPath) {
      errors.push(`无法解析路径: ${id}`);
      continue;
    }
    const filePath = path.join(CONTENT_DIR, relPath);
    if (!FORCE && fs.existsSync(filePath)) {
      skipped++;
      continue;
    }
    try {
      const relatedTopics = pickRelated(id, allIds);
      const topic = buildTopic(id, title, getContentBody(id), relatedTopics);
      fs.mkdirSync(path.dirname(filePath), { recursive: true });
      fs.writeFileSync(filePath, `${JSON.stringify(topic, null, 2)}\n`, 'utf8');
      written++;
    } catch (e) {
      errors.push(`${id}: ${e.message}`);
    }
  }

  console.log(
    `小学剩余内容生成完成：写入 ${written} 个文件${skipped ? `，跳过 ${skipped} 个已存在文件` : ''}。`,
  );
  if (errors.length) {
    console.error('错误:');
    errors.forEach((e) => console.error(`  - ${e}`));
    process.exit(1);
  }
  if (written + skipped !== PRIMARY_SECTIONS.length) {
    console.error(`预期 ${PRIMARY_SECTIONS.length} 节，实际处理 ${written + skipped} 节`);
    process.exit(1);
  }
}

main();
