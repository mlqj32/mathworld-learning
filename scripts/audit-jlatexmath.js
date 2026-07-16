/**
 * 扫描内容中 LaTeX 片段，标记 JLatexMath 可能不兼容的模式
 * node scripts/audit-jlatexmath.js
 */
const fs = require('fs');
const path = require('path');

const CONTENT = path.join(__dirname, '..', 'content');
const INLINE = /\$([^$\n]+?)\$/g;

const RISKY = [
  { name: 'oiint', re: /\\oiint/ },
  { name: 'oiiint', re: /\\oiiint/ },
  { name: 'begin_env', re: /\\begin\{/ },
  { name: 'end_env', re: /\\end\{/ },
  { name: 'operatorname', re: /\\operatorname/ },
  { name: 'boldsymbol', re: /\\boldsymbol/ },
  { name: 'mathscr', re: /\\mathscr/ },
  { name: 'xrightarrow', re: /\\xrightarrow/ },
  { name: 'overline_combo', re: /\\overline\{[^}]*\\overline/ },
  { name: 'unicode_in_math', re: /[\u4e00-\u9fff]/ },
  { name: 'dollar_imbalance', re: null },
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

function collectStrings(obj, out) {
  if (typeof obj === 'string') out.push(obj);
  else if (Array.isArray(obj)) obj.forEach((v) => collectStrings(v, out));
  else if (obj && typeof obj === 'object') Object.values(obj).forEach((v) => collectStrings(v, out));
}

function extractLatex(str) {
  const out = [];
  let m;
  const re = new RegExp(INLINE.source, 'g');
  while ((m = re.exec(str))) out.push(m[1]);
  return out;
}

const hits = {};
const fileHits = [];

for (const f of findFiles(CONTENT)) {
  const data = JSON.parse(fs.readFileSync(f, 'utf8'));
  const rel = path.relative(CONTENT, f).replace(/\\/g, '/');
  const strings = [];
  collectStrings(data, strings);
  const fileIssues = new Set();

  for (const s of strings) {
    if (!s.includes('$')) continue;
    const opens = (s.match(/\$/g) || []).length;
    if (opens % 2 !== 0) {
      hits.dollar_imbalance = (hits.dollar_imbalance || 0) + 1;
      fileIssues.add('dollar_imbalance');
    }
    for (const tex of extractLatex(s)) {
      for (const r of RISKY) {
        if (!r.re) continue;
        if (r.re.test(tex)) {
          hits[r.name] = (hits[r.name] || 0) + 1;
          fileIssues.add(r.name);
        }
      }
    }
  }
  if (fileIssues.size) fileHits.push({ file: rel, id: data.id, issues: [...fileIssues] });
}

console.log('Risky pattern counts in $...$ blocks:');
for (const [k, v] of Object.entries(hits).sort((a, b) => b[1] - a[1])) {
  console.log(`  ${k}: ${v}`);
}
console.log(`\nFiles with risky LaTeX: ${fileHits.length}`);
fileHits.slice(0, 25).forEach((h) => console.log(`  ${h.file} [${h.issues.join(', ')}]`));
if (fileHits.length > 25) console.log(`  ... and ${fileHits.length - 25} more`);

fs.writeFileSync(
  path.join(__dirname, 'audit-jlatexmath-report.json'),
  JSON.stringify({ hits, fileHits }, null, 2),
);
