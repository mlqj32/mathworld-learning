const fs = require('fs');
const path = require('path');
const katex = require('katex');

const file = process.argv[2] || 'content/senior/xx3/c8-s3.json';
const data = JSON.parse(fs.readFileSync(path.join(__dirname, '..', file), 'utf8'));

function collect(o, out) {
  if (typeof o === 'string') out.push(o);
  else if (Array.isArray(o)) o.forEach((v) => collect(v, out));
  else if (o && typeof o === 'object') Object.values(o).forEach((v) => collect(v, out));
}

const strs = [];
collect(data, strs);
const INLINE = /\$([^$\n]+?)\$/g;
const frags = new Set();
for (const s of strs) {
  if (!s.includes('$')) continue;
  let m;
  const re = new RegExp(INLINE.source, 'g');
  while ((m = re.exec(s))) frags.add(m[1]);
}

let fail = 0;
for (const f of frags) {
  try {
    katex.renderToString(f, { throwOnError: true });
  } catch (e) {
    fail++;
    console.log('FAIL:', f);
    console.log(' ', e.message);
  }
}
console.log(`file: ${file}, fragments: ${frags.size}, fail: ${fail}`);
