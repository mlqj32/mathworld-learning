/**
 * 修复半开 $ 定界符与裸露 LaTeX
 * node scripts/repair-exposed-latex.js
 */
const fs = require('fs');
const path = require('path');
const { fixDelimiterCorruption, fixSplitDelimiters } = require('./lib/latex-normalizer');

const CONTENT = path.join(__dirname, '..', 'content');

function listSectionJson(dir, base = '') {
  const files = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const rel = base ? `${base}/${e.name}` : e.name;
    const full = path.join(dir, e.name);
    if (e.isDirectory()) files.push(...listSectionJson(full, rel));
    else if (/c\d+-s\d+\.json$/.test(e.name)) files.push(rel.replace(/\\/g, '/'));
  }
  return files;
}

function repairString(text) {
  if (typeof text !== 'string') return text;
  if (!text.includes('\\') && !text.includes('$')) return text;
  let s = fixDelimiterCorruption(text);
  s = fixSplitDelimiters(s);
  return s.replace(/\$([^$]*?)\s+\$/g, (_, inner) => `$${inner.trim()}$`);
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
for (const rel of listSectionJson(CONTENT)) {
  const full = path.join(CONTENT, rel);
  const raw = fs.readFileSync(full, 'utf8');
  const fixed = walk(JSON.parse(raw));
  const next = `${JSON.stringify(fixed, null, 2)}\n`;
  if (next !== raw) {
    fs.writeFileSync(full, next, 'utf8');
    updated++;
  }
}
console.log(`repair-exposed-latex: ${updated} files updated`);
