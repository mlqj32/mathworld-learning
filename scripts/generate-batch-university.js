/**
 * 大学内容批量生成 · 146 个小节（来自 missing-sections.json, segmentId=university）
 * 运行: node scripts/generate-batch-university.js
 * 跳过已存在: 默认跳过；强制覆盖 FORCE=1 node scripts/generate-batch-university.js
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const CONTENT_DIR = path.join(ROOT, 'content');
const MISSING_PATH = path.join(ROOT, 'scripts', 'missing-sections.json');
const FORCE = process.env.FORCE === '1';

const { sectionIdToContentPath } = require('./list-missing');
const { CONTENT_BODIES } = require('./batch-university-bodies');

const SKIP_IDS = new Set(['uni-calc-up-c1-s2']);

function loadUniversitySections() {
  const all = JSON.parse(fs.readFileSync(MISSING_PATH, 'utf8'));
  return all.filter((s) => s.segmentId === 'university');
}

/** 证明/综合类小节 difficulty=5，其余=4 */
function getDifficulty(sectionId) {
  const proofHeavy = [
    'uni-calc-up-c1-s3', 'uni-calc-up-c1-s8', 'uni-calc-up-c1-s10',
    'uni-calc-up-c2-s1', 'uni-calc-up-c3-s1', 'uni-calc-up-c3-s3',
    'uni-calc-up-c5-s1', 'uni-calc-up-c5-s2',
    'uni-calc-down-c11-s3', 'uni-calc-down-c11-s6', 'uni-calc-down-c11-s7',
    'uni-calc-down-c12-s2', 'uni-calc-down-c12-s6',
    'uni-la-c1-s3', 'uni-la-c1-s4', 'uni-la-c2-s3',
    'uni-la-c3-s2', 'uni-la-c4-s2', 'uni-la-c4-s5',
    'uni-la-c5-s2', 'uni-la-c5-s4', 'uni-la-c6-s1',
    'uni-prob-c1-s3', 'uni-prob-c1-s5', 'uni-prob-c5-s1', 'uni-prob-c5-s2',
    'uni-prob-c7-s1', 'uni-prob-c8-s1', 'uni-prob-c8-s3',
  ];
  return proofHeavy.includes(sectionId) ? 5 : 4;
}

function pickRelated(sectionId, allIds) {
  const m = sectionId.match(/^(.*-c\d+)-s(\d+)$/);
  if (!m) return [];
  const prefix = m[1];
  const cur = parseInt(m[2], 10);
  const siblings = allIds
    .filter((id) => id.startsWith(`${prefix}-s`) && id !== sectionId)
    .sort((a, b) => parseInt(a.match(/-s(\d+)$/)[1], 10) - parseInt(b.match(/-s(\d+)$/)[1], 10));

  const scored = siblings.map((id) => ({
    id,
    dist: Math.abs(parseInt(id.match(/-s(\d+)$/)[1], 10) - cur),
  }));
  scored.sort((a, b) => a.dist - b.dist);
  const count = Math.min(3, siblings.length);
  return scored.slice(0, count).map((s) => s.id);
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
  const sections = loadUniversitySections();
  const allIds = sections.map((s) => s.id);
  let written = 0;
  let skipped = 0;
  const missingBodies = [];

  for (const { id, title } of sections) {
    const relPath = sectionIdToContentPath(id);
    if (!relPath) {
      console.error(`无法解析路径: ${id}`);
      process.exit(1);
    }

    const filePath = path.join(CONTENT_DIR, relPath);
    if (SKIP_IDS.has(id)) {
      skipped++;
      continue;
    }

    if (!FORCE && fs.existsSync(filePath)) {
      skipped++;
      continue;
    }

    if (!CONTENT_BODIES[id]) {
      missingBodies.push(id);
      continue;
    }

    const relatedTopics = pickRelated(id, allIds);
    const topic = buildTopic(id, title, getContentBody(id), relatedTopics);
    fs.mkdirSync(path.dirname(filePath), { recursive: true });
    fs.writeFileSync(filePath, `${JSON.stringify(topic, null, 2)}\n`, 'utf8');
    written++;
  }

  console.log(`大学内容生成完成：写入 ${written} 个文件，跳过 ${skipped} 个${missingBodies.length ? `，缺正文 ${missingBodies.length} 个` : ''}。`);

  if (missingBodies.length) {
    console.error('缺少 CONTENT_BODIES 的小节:');
    missingBodies.forEach((id) => console.error(`  - ${id}`));
    process.exit(1);
  }

  const inListSkip = sections.filter((s) => SKIP_IDS.has(s.id)).length;
  const expected = sections.length;
  if (written + skipped !== expected) {
    console.error(`预期处理 ${expected} 节，实际写入 ${written} + 跳过 ${skipped} = ${written + skipped}`);
    process.exit(1);
  }
  if (inListSkip) {
    console.log(`（其中 ${inListSkip} 节在 SKIP_IDS 中）`);
  }
}

main();
