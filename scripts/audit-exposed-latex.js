/**
 * 扫描 $ 定界符外的裸露 LaTeX（\oiint、\Omega 等）
 * node scripts/audit-exposed-latex.js
 */
const fs = require('fs');
const path = require('path');

const CONTENT = path.join(__dirname, '..', 'content');
const CMD = /^\\(?:[a-zA-Z]+|oiint|iiint|iint|oint|varnothing|cdot|times|leq|geq|neq|to|quad|qquad|,|;|!|>|\\|\{|\}|\[|\]|\(|\)|\||\&|#|%|\$|_|^)/;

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

function findExposed(text) {
  const hits = [];
  if (!text || !text.includes('\\')) return hits;
  let i = 0;
  while (i < text.length) {
    if (text[i] === '$') {
      const end = text.indexOf('$', i + 1);
      if (end === -1) break;
      i = end + 1;
      continue;
    }
    if (text[i] === '\\') {
      const m = text.slice(i).match(CMD);
      if (m) {
        hits.push({
          cmd: m[0],
          snippet: text.slice(Math.max(0, i - 8), Math.min(text.length, i + 48)).replace(/\n/g, ' '),
        });
        i += m[0].length;
        continue;
      }
    }
    i++;
  }
  return hits;
}

function walk(obj, ctx, all) {
  if (typeof obj === 'string') {
    const hits = findExposed(obj);
    for (const h of hits) all.push({ ...ctx, ...h, text: obj.slice(0, 100) });
  } else if (Array.isArray(obj)) {
    obj.forEach((v, i) => walk(v, { ...ctx, path: `${ctx.path}[${i}]` }, all));
  } else if (obj && typeof obj === 'object') {
    for (const [k, v] of Object.entries(obj)) {
      walk(v, { ...ctx, path: ctx.path ? `${ctx.path}.${k}` : k }, all);
    }
  }
}

const files = listSectionJson(CONTENT);
const all = [];
for (const rel of files) {
  const data = JSON.parse(fs.readFileSync(path.join(CONTENT, rel), 'utf8'));
  walk(data, { file: rel, path: '' }, all);
}

const byFile = {};
for (const h of all) {
  byFile[h.file] = byFile[h.file] || [];
  byFile[h.file].push(h);
}

console.log(`扫描: ${files.length} 节`);
console.log(`裸露 LaTeX: ${all.length} 处，涉及 ${Object.keys(byFile).length} 个文件\n`);

for (const [file, list] of Object.entries(byFile).sort((a, b) => b[1].length - a[1].length).slice(0, 25)) {
  console.log(`${file} (${list.length})`);
  for (const h of list.slice(0, 2)) {
    console.log(`  [${h.path}] ${h.cmd} | …${h.snippet}…`);
  }
  if (list.length > 2) console.log(`  … 另有 ${list.length - 2} 处`);
}

if (all.length > 0) process.exit(1);
