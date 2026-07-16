/**
 * 批量修复 LaTeX：先清除错误 $ 拆分，再安全重包裹
 * 运行: node scripts/fix-latex-content.js
 */
const fs = require('fs');
const path = require('path');
const { fixString } = require('./lib/latex-wrap');

const CONTENT_DIR = path.join(path.resolve(__dirname, '..'), 'content');

const SKIP_KEYS = new Set([
  'id',
  'parentSection',
  'relatedTopics',
  'level',
  'difficulty',
  'readingTimeMinutes',
]);

function findFiles(dir, files = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) findFiles(p, files);
    else if (e.name.endsWith('.json') && !['toc.json', 'search-index.json'].includes(e.name)) {
      files.push(p);
    }
  }
  return files;
}

function fixValue(v, key = '') {
  if (typeof v === 'string') {
    if (SKIP_KEYS.has(key)) return v;
    return fixString(v);
  }
  if (Array.isArray(v)) {
    if (key === 'relatedTopics') return v;
    return v.map((item) => fixValue(item, key));
  }
  if (v && typeof v === 'object') {
    const o = {};
    for (const [k, val] of Object.entries(v)) o[k] = fixValue(val, k);
    return o;
  }
  return v;
}

function main() {
  const files = findFiles(CONTENT_DIR);
  let updated = 0;

  for (const f of files) {
    const raw = fs.readFileSync(f, 'utf8');
    const data = JSON.parse(raw);
    const fixed = fixValue(data);
    const next = `${JSON.stringify(fixed, null, 2)}\n`;
    if (next !== raw) {
      fs.writeFileSync(f, next, 'utf8');
      updated++;
    }
  }

  console.log(`LaTeX 内容修复：${updated}/${files.length} 个文件已更新`);
}

main();
