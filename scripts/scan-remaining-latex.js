/**
 * 找出 $ 未成对、或 [ $...$ ] 嵌套等剩余损坏
 */
const fs = require('fs');
const path = require('path');

const CONTENT = path.join(__dirname, '..', 'content');

function findFiles(dir, files = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) findFiles(p, files);
    else if (e.name.endsWith('.json') && !['toc.json', 'search-index.json'].includes(e.name)) files.push(p);
  }
  return files;
}

function walk(obj, fn, prefix = '') {
  if (typeof obj === 'string') fn(prefix, obj);
  else if (Array.isArray(obj)) obj.forEach((v, i) => walk(v, fn, `${prefix}[${i}]`));
  else if (obj && typeof obj === 'object') {
    for (const [k, v] of Object.entries(obj)) walk(v, fn, prefix ? `${prefix}.${k}` : k);
  }
}

const issues = [];
for (const file of findFiles(CONTENT)) {
  const data = JSON.parse(fs.readFileSync(file, 'utf8'));
  const rel = path.relative(CONTENT, file).replace(/\\/g, '/');
  walk(data, (field, s) => {
    if (!s.includes('$')) return;
    const n = (s.match(/\$/g) || []).length;
    if (n % 2 !== 0) {
      issues.push({ file: rel, id: data.id, field, type: 'odd_dollars', n, sample: s.slice(0, 140) });
    }
    if (/\[\$[^\]]+\$\]/.test(s)) {
      issues.push({ file: rel, id: data.id, field, type: 'nested_bracket_dollar', sample: s.slice(0, 140) });
    }
    if (/\\,d[a-zA-Z\\{}]+。/.test(s) && !/\\,d[a-zA-Z\\{}]+\$。/.test(s)) {
      issues.push({ file: rel, id: data.id, field, type: 'missing_close_before_period', sample: s.slice(0, 140) });
    }
  });
}

console.log(`Issues: ${issues.length}`);
const byFile = {};
for (const i of issues) {
  if (!byFile[i.file]) byFile[i.file] = [];
  byFile[i.file].push(i);
}
for (const [f, list] of Object.entries(byFile).sort()) {
  console.log(`\n${f}`);
  for (const i of list) console.log(`  [${i.type}] ${i.field}: ${i.sample}`);
}
