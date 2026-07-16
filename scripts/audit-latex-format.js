/**
 * 逐节核查 LaTeX 格式（裸公式、拆碎 $、重复句号）
 * 运行: node scripts/audit-latex-format.js
 */
const fs = require('fs');
const path = require('path');
const { hasBareLatex, hasBrokenLatex, hasExposedLatex } = require('./lib/latex-wrap');

const ROOT = path.resolve(__dirname, '..');
const CONTENT_DIR = path.join(ROOT, 'content');
const OUT = path.join(__dirname, 'audit-latex-report.json');

const TEXT_PATHS = [
  ['summary'],
  ['concepts', '*', 'name'],
  ['concepts', '*', 'definition'],
  ['concepts', '*', 'intuition'],
  ['concepts', '*', 'example'],
  ['concepts', '*', 'counterexample'],
  ['concepts', '*', 'formula'],
  ['keyPoints', '*'],
  ['formulas', '*'],
  ['typicalProblems', '*', 'question'],
  ['typicalProblems', '*', 'approach'],
  ['typicalProblems', '*', 'solution'],
  ['commonMistakes', '*', 'mistake'],
  ['commonMistakes', '*', 'reason'],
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

function collectStrings(obj, pathParts, out) {
  if (!pathParts.length) {
    if (typeof obj === 'string' && obj.trim()) out.push(obj);
    return;
  }
  const [head, ...rest] = pathParts;
  if (head === '*') {
    if (!Array.isArray(obj)) return;
    obj.forEach((item) => collectStrings(item, rest, out));
    return;
  }
  if (obj && typeof obj === 'object' && head in obj) {
    collectStrings(obj[head], rest, out);
  }
}

function auditFile(filePath, data) {
  const rel = path.relative(CONTENT_DIR, filePath).replace(/\\/g, '/');
  const issues = [];

  for (const p of TEXT_PATHS) {
    const strings = [];
    collectStrings(data, p, strings);
    for (const s of strings) {
      if (hasBrokenLatex(s)) {
        issues.push({ type: 'broken_latex', field: p.join('.'), sample: s.slice(0, 100) });
      } else if (hasExposedLatex(s)) {
        issues.push({ type: 'exposed_latex', field: p.join('.'), sample: s.slice(0, 100) });
      } else if (hasBareLatex(s)) {
        issues.push({ type: 'bare_latex', field: p.join('.'), sample: s.slice(0, 100) });
      }
      if (/。{2,}/.test(s)) {
        issues.push({ type: 'double_period', field: p.join('.'), sample: s.slice(0, 80) });
      }
    }
  }

  return issues.length ? { id: data.id, title: data.title, path: rel, issues } : null;
}

function main() {
  const files = findFiles(CONTENT_DIR);
  const bad = [];
  const byType = {};

  for (const f of files) {
    const data = JSON.parse(fs.readFileSync(f, 'utf8'));
    const row = auditFile(f, data);
    if (row) {
      bad.push(row);
      for (const iss of row.issues) {
        byType[iss.type] = (byType[iss.type] || 0) + 1;
      }
    }
  }

  const report = { total: files.length, withIssues: bad.length, byType, items: bad };
  fs.writeFileSync(OUT, `${JSON.stringify(report, null, 2)}\n`, 'utf8');

  console.log(`LaTeX 格式核查：${files.length} 节，${bad.length} 节有问题`);
  console.log('  问题类型:', byType);
  if (bad.length) {
    console.log('  示例:');
    bad.slice(0, 5).forEach((b) => {
      console.log(`   - ${b.title} (${b.path}): ${b.issues.map((i) => i.type).join(', ')}`);
    });
  }
  console.log(`  报告: ${path.relative(ROOT, OUT)}`);
}

main();
