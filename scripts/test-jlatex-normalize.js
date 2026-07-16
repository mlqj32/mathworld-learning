/**
 * 提取全部 $...$ 片段，应用与 LatexNormalizer.kt 等价的 JS 规范化，再用 KaTeX 试渲染
 * node scripts/test-jlatex-normalize.js
 */
const fs = require('fs');
const path = require('path');
const katex = require('katex');

const CONTENT = path.join(__dirname, '..', 'content');
const INLINE = /\$([^$\n]+?)\$/g;
const CJK = /[\u4e00-\u9fff\u3000-\u303f\uff00-\uffef]/;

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

function findBalancedBrace(s, start) {
  if (start >= s.length || s[start] !== '{') return -1;
  let depth = 0;
  for (let i = start; i < s.length; i++) {
    if (s[i] === '{') depth++;
    else if (s[i] === '}') {
      depth--;
      if (depth === 0) return i;
    }
  }
  return -1;
}

function wrapCjkInText(latex) {
  if (!CJK.test(latex)) return latex;
  const out = [];
  let i = 0;
  while (i < latex.length) {
    if (latex.startsWith('\\text{', i)) {
      const end = findBalancedBrace(latex, i + 5);
      if (end === -1) {
        out.push(latex[i]);
        i++;
        continue;
      }
      out.push(latex.slice(i, end + 1));
      i = end + 1;
      continue;
    }
    const ch = latex[i];
    if (CJK.test(ch)) {
      out.push('\\text{');
      while (i < latex.length && CJK.test(latex[i])) {
        out.push(latex[i]);
        i++;
      }
      out.push('}');
    } else {
      out.push(ch);
      i++;
    }
  }
  return out.join('');
}

function normalize(raw) {
  let s = raw.trim();
  if (!s) return s;
  s = s.replace(/\\boldsymbol/g, '\\mathbf');
  s = s.replace(/\\operatorname/g, '\\mathrm');
  s = s.replace(/\\oiint/g, '\\iint');
  s = s.replace(/\\oiiint/g, '\\iiint');
  s = s.replace(/\\displaystyle/g, '');
  s = s.replace(/\\quad/g, '\\ ');
  s = s.replace(/\\qquad/g, '\\ \\ ');
  s = s.replace(/\\xrightarrow/g, '\\longrightarrow');
  s = s.replace(/\\xleftarrow/g, '\\longleftarrow');
  s = s.replace(/&,/g, '&');
  s = s.replace(/,\\\\/g, '\\\\');
  s = s.replace(/\\text\{\}/g, '');
  s = wrapCjkInText(s);
  return s;
}

function extractLatex(str) {
  const out = [];
  let m;
  const re = new RegExp(INLINE.source, 'g');
  while ((m = re.exec(str))) out.push(m[1]);
  return out;
}

const failures = [];
const seen = new Set();
let total = 0;
let ok = 0;

for (const f of findFiles(CONTENT)) {
  const data = JSON.parse(fs.readFileSync(f, 'utf8'));
  const rel = path.relative(CONTENT, f).replace(/\\/g, '/');
  const strings = [];
  collectStrings(data, strings);

  for (const s of strings) {
    if (!s.includes('$')) continue;
    const opens = (s.match(/\$/g) || []).length;
    if (opens % 2 !== 0) {
      failures.push({ file: rel, id: data.id, raw: s.slice(0, 80), err: 'dollar_imbalance' });
      continue;
    }
    for (const raw of extractLatex(s)) {
      const key = raw;
      if (seen.has(key)) continue;
      seen.add(key);
      total++;
      const norm = normalize(raw);
      try {
        katex.renderToString(norm, { throwOnError: true, strict: 'ignore' });
        ok++;
      } catch (e) {
        failures.push({ file: rel, id: data.id, raw: raw.slice(0, 120), norm: norm.slice(0, 120), err: e.message });
      }
    }
  }
}

console.log(`LaTeX fragments: ${total} unique, OK after normalize: ${ok}, FAIL: ${failures.length}`);
if (failures.length) {
  failures.slice(0, 30).forEach((f) => {
    console.log(`\n[${f.file}] ${f.id}`);
    console.log(`  raw: ${f.raw}`);
    if (f.norm) console.log(`  norm: ${f.norm}`);
    console.log(`  err: ${f.err}`);
  });
  if (failures.length > 30) console.log(`\n... and ${failures.length - 30} more`);
  process.exitCode = 1;
}

fs.writeFileSync(
  path.join(__dirname, 'test-jlatex-normalize-report.json'),
  JSON.stringify({ total, ok, fail: failures.length, failures }, null, 2),
);
