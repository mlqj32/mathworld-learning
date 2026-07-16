/**
 * 只读扫描：$\\,$ / $\\, / ]_$ 等已知损坏模式
 * node scripts/scan-thinspace-damage.js
 */
const fs = require('fs');
const path = require('path');

const CONTENT = path.join(__dirname, '..', 'content');

const PATTERNS = [
  { name: 'dollar_thinspace_dollar', re: /\$\\,\$/g },
  { name: 'dollar_thinspace', re: /\$\\,/g },
  { name: 'eval_bracket_dollar', re: /\]_\$/g },
  { name: 'equals_open_bracket_dollar', re: /=\[\$/g },
  { name: 'dollar_differential', re: /\$d[a-z\\]/g },
  { name: 'exists_dollar_thinspace', re: /\\exists\$\\,/g },
  { name: 'text_dollar_thinspace', re: /\\text\{[^}]*\}\$\\,/g },
];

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

function walk(obj, fn, prefix = '') {
  if (typeof obj === 'string') fn(prefix, obj);
  else if (Array.isArray(obj)) obj.forEach((v, i) => walk(v, fn, `${prefix}[${i}]`));
  else if (obj && typeof obj === 'object') {
    for (const [k, v] of Object.entries(obj)) walk(v, fn, prefix ? `${prefix}.${k}` : k);
  }
}

const report = [];
for (const file of findFiles(CONTENT)) {
  const data = JSON.parse(fs.readFileSync(file, 'utf8'));
  const rel = path.relative(CONTENT, file).replace(/\\/g, '/');
  const fieldHits = [];

  walk(data, (field, text) => {
    if (!text.includes('$') && !text.includes('\\,')) return;
    for (const p of PATTERNS) {
      p.re.lastIndex = 0;
      if (p.re.test(text)) {
        fieldHits.push({ field, type: p.name, sample: text.slice(0, 120) });
        break;
      }
    }
  });

  if (fieldHits.length) report.push({ path: rel, id: data.id, hits: fieldHits });
}

console.log(`Found ${report.length} files with thin-space / eval damage`);
for (const r of report) {
  console.log(`\n${r.path} (${r.id})`);
  for (const h of r.hits) console.log(`  [${h.type}] ${h.field}: ${h.sample}`);
}

fs.writeFileSync(path.join(__dirname, 'thinspace-damage-report.json'), JSON.stringify(report, null, 2));
