/**
 * 扫描内容 JSON 是否缺少 Android 端必填字段
 * node scripts/audit-content-fields.js
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..', 'content');

function walk(dir, files = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, files);
    else if (e.name.endsWith('.json') && !['toc.json', 'search-index.json'].includes(e.name)) {
      files.push(p);
    }
  }
  return files;
}

const issues = [];
for (const f of walk(ROOT)) {
  const rel = path.relative(ROOT, f).replace(/\\/g, '/');
  let data;
  try {
    data = JSON.parse(fs.readFileSync(f, 'utf8'));
  } catch (e) {
    issues.push({ file: rel, issue: 'json_parse', detail: e.message });
    continue;
  }
  for (const field of ['id', 'title', 'summary', 'concepts', 'keyPoints', 'typicalProblems', 'commonMistakes']) {
    if (data[field] == null) issues.push({ file: rel, id: data.id, issue: `missing_${field}` });
  }
  for (const c of data.concepts || []) {
    for (const f of ['name', 'definition', 'intuition']) {
      if (c[f] == null) issues.push({ file: rel, id: data.id, issue: `concept_missing_${f}`, concept: c.name });
    }
    if (c.example == null) {
      issues.push({ file: rel, id: data.id, issue: 'concept_missing_example', concept: c.name });
    }
  }
}

console.log(`Issues: ${issues.length}`);
issues.slice(0, 30).forEach((i) => console.log(JSON.stringify(i)));
if (issues.length > 30) console.log(`... and ${issues.length - 30} more`);
