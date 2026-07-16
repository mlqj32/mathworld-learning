/**
 * 修复嵌套 $、中文逗号拆公式、双 $$ 等导致 KaTeX 穿帮的内容
 * node scripts/repair-broken-math.js
 */
const fs = require('fs');
const path = require('path');
const { transformOutsideMath, consolidateSplitDollars } = require('./lib/latex-normalizer');

const CONTENT = path.join(__dirname, '..', 'content');

function listSectionJson(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) listSectionJson(p, out);
    else if (/c\d+-s\d+\.json$/.test(e.name)) out.push(p);
  }
  return out;
}

function cjkSub(sub) {
  const s = sub.replace(/^\\/, '');
  return /[\u4e00-\u9fff]/.test(s) ? `\\text{${s}}` : sub;
}

function repairPlainMathRuns(plain) {
  let s = plain;
  s = s.replace(/\(([^)]+)\)×\$(-?\d+)=([^$；。,\s]+)\$/g, '($$1)×$2=$3$');
  s = s.replace(/\(([^)]+)\)÷\$(-?\d+)=([^$；。,\s]+)\$/g, '($$1)÷$2=$3$');
  s = s.replace(/\(([^)]+)\)×\$\(([^)]+)\)=([^$；。]+)\$/g, '($$1)×($2)=$3$');
  s = s.replace(/\(([^)]+)\)×\$(-?\d+)=([^$；。]+)\$/g, '($$1)×$2=$3$');
  s = s.replace(/\(([^)]+)\)÷\$(-?\d+)=([^$；。]+)\$/g, '($$1)÷$2=$3$');
  s = s.replace(/\$([^$]+)\$×\$(-?\d+)=([^$]+)\$/g, '$$$1×$2=$3$');
  s = s.replace(/\$([^$]+)\$×\$(-?\d+)\/(\d+)=([^$]+)\$/g, '$$$1×$2/$3=$4$');
  s = s.replace(/=\$\$([^$]+)\$/g, '={$1}');
  s = s.replace(/=\$\$([^$]+)\$\$/g, '={$1}');
  s = s.replace(/\$\$([^$]+)\$\$/g, (_, inner) => `$${inner}$`);
  return s;
}

function normalizeFormulaEntry(text) {
  if (typeof text !== 'string') return text;
  let s = consolidateSplitDollars(text.trim());
  if (!s) return s;

  // S_{菱形}=$\dfrac{1}{2}d_1d_2$
  const subMatch = s.match(/^([A-Za-z\\]+)_\{([^}]+)\}=\$(.+)\$$/);
  if (subMatch) {
    return `$${subMatch[1]}_{${cjkSub(subMatch[2])}}=${subMatch[3].replace(/\$/g, '')}$`;
  }

  // $(-1)^n$：说明文字 → 只保留公式部分
  const explain = s.match(/^(\$[^$]+\$)[：:].+$/);
  if (explain) return explain[1];

  // 多条公式用中文逗号分隔
  if (/，\$/.test(s) || /;\s*\$/.test(s) || /\\,\s*\$/.test(s)) {
    s = '$' + s.replace(/\$/g, '') + '$';
  } else if (s.startsWith('$') && s.endsWith('$') && (s.match(/\$/g) || []).length > 2) {
    s = '$' + s.slice(1, -1).replace(/\$/g, '') + '$';
  } else if (s.includes('$') && !(s.startsWith('$') && s.endsWith('$') && s.indexOf('$', 1) === s.length - 1)) {
    s = '$' + s.replace(/\$/g, '') + '$';
  } else if (!s.includes('$') && (/\\[a-zA-Z]/.test(s) || /[_^=]/.test(s))) {
    s = `$${s}$`;
  }

  return s;
}

function repairString(text) {
  if (typeof text !== 'string') return text;
  let s = repairPlainMathRuns(text);
  s = transformOutsideMath(s, repairPlainMathRuns);
  s = consolidateSplitDollars(s);
  return s;
}

function walk(obj, key = '') {
  if (typeof obj === 'string') {
    if (key === 'formula') return normalizeFormulaEntry(obj);
    return repairString(obj);
  }
  if (Array.isArray(obj)) {
    if (key === 'formulas') return obj.map((v) => normalizeFormulaEntry(v));
    return obj.map((v) => walk(v, key));
  }
  if (obj && typeof obj === 'object') {
    const o = {};
    for (const [k, v] of Object.entries(obj)) o[k] = walk(v, k);
    return o;
  }
  return obj;
}

let updated = 0;
for (const file of listSectionJson(CONTENT)) {
  const raw = fs.readFileSync(file, 'utf8');
  const data = JSON.parse(raw);
  const fixed = walk(data);
  const next = `${JSON.stringify(fixed, null, 2)}\n`;
  if (next !== raw) {
    fs.writeFileSync(file, next, 'utf8');
    updated++;
  }
}
console.log(`repair-broken-math: ${updated} files updated`);
