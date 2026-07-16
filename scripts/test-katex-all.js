/**
 * 用 KaTeX 渲染所有 $...$ 片段，检测失败
 */
const fs = require('fs');
const path = require('path');
const katex = require('katex');

const CONTENT_DIR = path.join(__dirname, '..', 'content');
const INLINE = /\$([^$\n]+?)\$/g;
const BLOCK = /\$\$([\s\S]+?)\$\$/g;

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
  if (typeof obj === 'string' && obj.includes('$')) out.push(obj);
  else if (Array.isArray(obj)) obj.forEach((v) => collectStrings(v, out));
  else if (obj && typeof obj === 'object') Object.values(obj).forEach((v) => collectStrings(v, out));
}

function renderAll(text) {
  let ok = true;
  const render = (tex, display) => {
    try {
      katex.renderToString(tex.trim(), { displayMode: display, throwOnError: true });
    } catch (e) {
      ok = false;
      return e.message;
    }
    return null;
  };
  let err;
  text.replace(BLOCK, (_, tex) => {
    err = err || render(tex, true);
    return '';
  });
  text.replace(INLINE, (_, tex) => {
    err = err || render(tex, false);
    return '';
  });
  return ok ? null : err;
}

let fails = 0;
for (const f of findFiles(CONTENT_DIR)) {
  const data = JSON.parse(fs.readFileSync(f, 'utf8'));
  const strings = [];
  collectStrings(data, strings);
  for (const s of strings) {
    const err = renderAll(s);
    if (err) {
      fails++;
      if (fails <= 8) {
        console.log('FAIL', path.relative(CONTENT_DIR, f), err.slice(0, 80));
        console.log(' ', s.slice(0, 120));
      }
    }
  }
}
console.log(`\nKaTeX 渲染：${fails} 处失败`);
