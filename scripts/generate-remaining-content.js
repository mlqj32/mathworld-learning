/**
 * 生成全部缺失内容（智能生成器）
 * 运行: node scripts/generate-remaining-content.js
 * 跳过已存在: SKIP_EXISTING=1 node scripts/generate-remaining-content.js
 */
const fs = require('fs');
const path = require('path');
const { writeTopic, sectionIdToContentPath } = require('./lib/content-utils');
const { generateBody } = require('./lib/topic-generator');

const ROOT = path.resolve(__dirname, '..');
const missing = JSON.parse(fs.readFileSync(path.join(ROOT, 'scripts/missing-sections.json'), 'utf8'));
const toc = JSON.parse(fs.readFileSync(path.join(ROOT, 'content/toc.json'), 'utf8'));

function walk(nodes, fn, ancestors = []) {
  for (const n of nodes) {
    fn(n, ancestors);
    if (n.children) walk(n.children, fn, [...ancestors, n]);
  }
}

const allSectionIds = [];
walk(toc.tree, (node) => {
  if (node.level === 'section') allSectionIds.push(node.id);
});

let written = 0;
let skipped = 0;
let errors = 0;

for (const meta of missing) {
  try {
    const body = generateBody(meta);
    const result = writeTopic(meta.id, meta.title, body, allSectionIds, meta.segmentId);
    if (result === 'written') written++;
    else skipped++;
  } catch (e) {
    console.error(`❌ ${meta.id}: ${e.message}`);
    errors++;
  }
}

console.log(`\n剩余内容生成完成：写入 ${written}，跳过 ${skipped}，错误 ${errors}`);
if (errors > 0) process.exit(1);
