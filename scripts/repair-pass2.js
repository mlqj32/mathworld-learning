/**
 * 第二轮针对性修复：补全缺失 $、去掉 [ $...$ ] 内嵌套
 * 仅处理 scan-remaining-latex.js 报告的损坏类型
 * node scripts/repair-pass2.js [--dry-run]
 */
const fs = require('fs');
const path = require('path');

const CONTENT = path.join(__dirname, '..', 'content');
const DRY = process.argv.includes('--dry-run');

function fixNestedBracketDollar(s) {
  let r = s;
  let prev;
  do {
    prev = r;
    r = r.replace(/\[\$([^$]+)\$\]/g, '[$1]');
    r = r.replace(/\(\$([^$]+)\$\)/g, '($1)');
  } while (r !== prev);
  return r;
}

function fixOddDollars(s) {
  const n = (s.match(/\$/g) || []).length;
  if (n % 2 === 0) return s;

  let inMath = false;
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    if (ch === '$') {
      inMath = !inMath;
      continue;
    }
    if (inMath && /[\u4e00-\u9fff？，。；：）]/.test(ch)) {
      return s.slice(0, i) + '$' + s.slice(i);
    }
  }
  if (inMath) return s + '$';
  return s;
}

/** 纯数学片段缺外层 $ 的情况，如 [-e^{-x}]_0^{+\infty}=1 */
function wrapBareEvalBracket(s) {
  if (/\$/.test(s)) return s;
  if (/^\[[^\]]+\]_/.test(s.trim())) return `$${s.trim()}$`;
  return s;
}

function repairString(s) {
  if (!s || typeof s !== 'string' || !s.includes('$')) return s;
  let r = s;
  r = fixNestedBracketDollar(r);
  r = fixOddDollars(r);
  // 再次处理嵌套（fixOddDollars 后可能暴露）
  r = fixNestedBracketDollar(r);
  r = fixOddDollars(r);
  return r;
}

function walk(obj) {
  if (typeof obj === 'string') return repairString(obj);
  if (Array.isArray(obj)) return obj.map(walk);
  if (obj && typeof obj === 'object') {
    const out = {};
    for (const [k, v] of Object.entries(obj)) out[k] = walk(v);
    return out;
  }
  return obj;
}

function needsPass2(s) {
  if (typeof s !== 'string' || !s.includes('$')) return false;
  const n = (s.match(/\$/g) || []).length;
  if (n % 2 !== 0) return true;
  if (/\[\$[^\]]+\$\]/.test(s)) return true;
  if (/\(\$[^)]+\$\)/.test(s)) return true;
  return false;
}

function treeNeeds(obj) {
  if (typeof obj === 'string') return needsPass2(obj);
  if (Array.isArray(obj)) return obj.some(treeNeeds);
  if (obj && typeof obj === 'object') return Object.values(obj).some(treeNeeds);
  return false;
}

function findFiles(dir, files = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) findFiles(p, files);
    else if (e.name.endsWith('.json') && !['toc.json', 'search-index.json'].includes(e.name)) files.push(p);
  }
  return files;
}

const changed = [];
for (const file of findFiles(CONTENT)) {
  const raw = fs.readFileSync(file, 'utf8');
  const data = JSON.parse(raw);
  if (!treeNeeds(data)) continue;
  const fixed = walk(data);
  const out = JSON.stringify(fixed, null, 2) + '\n';
  if (out !== raw) {
    changed.push(path.relative(CONTENT, file).replace(/\\/g, '/'));
    if (!DRY) fs.writeFileSync(file, out);
  }
}

console.log(DRY ? '[dry-run] ' : '', `Pass2 repaired ${changed.length} files:`);
changed.forEach((f) => console.log(' ', f));

module.exports = { repairString, fixOddDollars, fixNestedBracketDollar };
