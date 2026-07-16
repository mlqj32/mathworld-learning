/**
 * 修复误将 id / parentSection / relatedTopics 包进 $...$ 的问题
 */
const fs = require('fs');
const path = require('path');

const CONTENT_DIR = path.join(path.resolve(__dirname, '..'), 'content');
const SKIP_KEYS = new Set(['id', 'parentSection', 'relatedTopics', 'level']);

function unwrapId(value) {
  if (typeof value !== 'string') return value;
  const m = value.match(/^\$([a-z][a-z0-9-]+)\$$/i);
  return m ? m[1] : value;
}

function repair(obj, key = '') {
  if (Array.isArray(obj)) {
    if (key === 'relatedTopics') return obj.map(unwrapId);
    return obj.map((item) => repair(item, key));
  }
  if (obj && typeof obj === 'object') {
    const out = {};
    for (const [k, val] of Object.entries(obj)) {
      if (SKIP_KEYS.has(k) && typeof val === 'string') {
        out[k] = unwrapId(val);
      } else if (k === 'relatedTopics' && Array.isArray(val)) {
        out[k] = val.map(unwrapId);
      } else {
        out[k] = repair(val, k);
      }
    }
    return out;
  }
  return obj;
}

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

let updated = 0;
for (const f of findFiles(CONTENT_DIR)) {
  const raw = fs.readFileSync(f, 'utf8');
  const data = JSON.parse(raw);
  const fixed = repair(data);
  const next = `${JSON.stringify(fixed, null, 2)}\n`;
  if (next !== raw) {
    fs.writeFileSync(f, next, 'utf8');
    updated++;
  }
}
console.log(`ID 字段修复：${updated} 个文件`);
