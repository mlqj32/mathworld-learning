/**
 * 用与 APK 相同的预渲染管线扫描全部内容，报告 katex-error
 * node scripts/audit-native-prerender.js
 */
const fs = require('fs');
const path = require('path');
const katex = require('katex');
const { buildTabBody } = require('./lib/native-html-builder');
const { prepareForKatex, wrapLatex } = require('./lib/latex-normalizer');

const CONTENT = path.join(__dirname, '..', 'content');
const BLOCK = /\$\$([\s\S]+?)\$\$/g;
const INLINE = /\$([^$\n]+?)\$/g;

function flattenSections(tree) {
  const out = [];
  function walk(nodes, ancestors) {
    for (const node of nodes) {
      const pathNodes = [...ancestors, node];
      if (node.level === 'section') out.push({ id: node.id, title: node.title });
      if (node.children) walk(node.children, pathNodes);
    }
  }
  walk(tree, []);
  return out;
}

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

function renderLatex(text) {
  if (!text) return { html: '', errors: [] };
  const errors = [];
  const render = (tex, display) => {
    try {
      return katex.renderToString(tex.trim(), {
        displayMode: display,
        throwOnError: true,
        strict: false,
        trust: true,
      });
    } catch (e) {
      errors.push(e.message);
      return `<span class="katex-error">${tex.slice(0, 60)}</span>`;
    }
  };
  let result = text.replace(BLOCK, (_, tex) => render(tex, true));
  result = result.replace(INLINE, (_, tex) => render(tex, false));
  return { html: result, errors };
}

function auditString(text, ctx) {
  const prepared = prepareForKatex(text, false);
  const { errors } = renderLatex(prepared);
  return errors.map((msg) => ({ ...ctx, msg, snippet: text.slice(0, 120) }));
}

function walkFields(obj, ctx, hits) {
  if (typeof obj === 'string' && (obj.includes('$') || obj.includes('\\'))) {
    hits.push(...auditString(obj, ctx));
  } else if (Array.isArray(obj)) {
    obj.forEach((v, i) => walkFields(v, { ...ctx, path: `${ctx.path}[${i}]` }, hits));
  } else if (obj && typeof obj === 'object') {
    for (const [k, v] of Object.entries(obj)) {
      walkFields(v, { ...ctx, path: ctx.path ? `${ctx.path}.${k}` : k }, hits);
    }
  }
}

function auditFormula(text, ctx, hits) {
  const prepared = prepareForKatex(text, false);
  const { errors } = renderLatex(prepared);
  for (const msg of errors) {
    hits.push({ ...ctx, msg, snippet: text.slice(0, 120) });
  }
}

const toc = JSON.parse(fs.readFileSync(path.join(CONTENT, 'toc.json'), 'utf8'));
const titleById = Object.fromEntries(flattenSections(toc.tree).map((s) => [s.id, s.title]));
const files = listSectionJson(CONTENT);
const hits = [];

for (const rel of files) {
  const content = JSON.parse(fs.readFileSync(path.join(CONTENT, rel), 'utf8'));
  walkFields(content, { file: rel, path: '' }, hits);
  for (let tab = 0; tab < 5; tab++) {
    const html = buildTabBody(content, tab, titleById);
    const errCount = (html.match(/katex-error/g) || []).length;
    if (errCount > 0) {
      hits.push({
        file: rel,
        path: `tab-${tab}`,
        msg: `${errCount} katex-error in prerendered HTML`,
        snippet: html.match(/katex-error[^<]{0,80}/)?.[0] || '',
      });
    }
  }
  if (content.formulas) {
    content.formulas.forEach((f, i) => auditFormula(f, { file: rel, path: `formulas[${i}]` }, hits));
  }
}

const unique = [];
const seen = new Set();
for (const h of hits) {
  const key = `${h.file}|${h.path}|${h.msg}`;
  if (seen.has(key)) continue;
  seen.add(key);
  unique.push(h);
}

console.log(`扫描: ${files.length} 节`);
console.log(`问题: ${unique.length} 处\n`);

const byFile = {};
for (const h of unique) {
  byFile[h.file] = byFile[h.file] || [];
  byFile[h.file].push(h);
}

for (const [file, list] of Object.entries(byFile).sort()) {
  console.log(`\n${file} (${list.length})`);
  for (const h of list.slice(0, 3)) {
    console.log(`  [${h.path}] ${h.msg}`);
    console.log(`    ${h.snippet}`);
  }
  if (list.length > 3) console.log(`  … 另有 ${list.length - 3} 处`);
}

if (unique.length > 0) process.exit(1);
