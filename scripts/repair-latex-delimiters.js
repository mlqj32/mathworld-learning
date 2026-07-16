/**
 * 批量修复 content/ 中常见 LaTeX 定界符穿帮（仅修复明确错误模式，不碰 $ 内内容）
 * node scripts/repair-latex-delimiters.js
 */
const fs = require('fs');
const path = require('path');
const { transformOutsideMath } = require('./lib/latex-normalizer');

const CONTENT = path.join(__dirname, '..', 'content');

function listSectionJson(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) listSectionJson(p, out);
    else if (/c\d+-s\d+\.json$/.test(e.name)) out.push(p);
  }
  return out;
}

function repairPlain(plain) {
  let s = plain;
  // |$x$| → $|x|$
  s = s.replace(/\|(\$[^$]+\$)\|/g, (_, inner) => `$|${inner.slice(1, -1)}|$`);
  // \{$...$\} → $\{...\}$
  s = s.replace(/\\\{\$([^$]+)\$\}/g, (_, inner) => `$\\{${inner}\\}$`);
  return s;
}

function repairString(text) {
  if (typeof text !== 'string') return text;
  return transformOutsideMath(text, repairPlain);
}

function walk(obj) {
  if (typeof obj === 'string') return repairString(obj);
  if (Array.isArray(obj)) return obj.map(walk);
  if (obj && typeof obj === 'object') {
    const o = {};
    for (const [k, v] of Object.entries(obj)) o[k] = walk(v);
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
console.log(`repair-latex-delimiters: ${updated} files updated`);
