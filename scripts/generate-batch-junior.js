/**
 * 初中内容批量生成（89 节）
 * 运行: node scripts/generate-batch-junior.js
 * 跳过已存在: node scripts/generate-batch-junior.js（默认）
 * 强制覆盖: FORCE=1 node scripts/generate-batch-junior.js
 */
const fs = require('fs');
const path = require('path');
const { writeTopic } = require('./lib/content-utils');

const ROOT = path.resolve(__dirname, '..');
const MISSING_PATH = path.join(ROOT, 'scripts', 'missing-sections.json');

if (process.env.FORCE !== '1') {
  process.env.SKIP_EXISTING = '1';
}

const { CONTENT_BODIES } = require('./batch-junior-bodies');

function loadJuniorSections() {
  const all = JSON.parse(fs.readFileSync(MISSING_PATH, 'utf8'));
  return all.filter((s) => s.segmentId === 'junior').map((s) => [s.id, s.title]);
}

function getContentBody(id) {
  const body = CONTENT_BODIES[id];
  if (!body) {
    throw new Error(`Missing content body for ${id}`);
  }
  return body;
}

function main() {
  const sections = loadJuniorSections();
  const allIds = sections.map(([id]) => id);
  let written = 0;
  let skipped = 0;

  for (const [id, title] of sections) {
    const result = writeTopic(id, title, getContentBody(id), allIds, 'junior');
    if (result === 'written') written++;
    else skipped++;
  }

  console.log(`初中内容生成完成：写入 ${written} 个文件${skipped ? `，跳过 ${skipped} 个已存在文件` : ''}。`);
  if (written + skipped !== sections.length) {
    console.error(`预期 ${sections.length} 节，实际处理 ${written + skipped} 节`);
    process.exit(1);
  }
}

main();
