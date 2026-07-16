/**
 * 核查与 c1-s2 同类的严重 LaTeX 定界符错误
 * node scripts/audit-latex-delimiters.js
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const CONTENT = path.join(ROOT, 'content');

const PATTERNS = [
  {
    id: 'split-brace',
    name: '花括号与 $ 混用（\\{$...$\\}）',
    re: /\\{[^}]*\$[^$]+\$[^}]*\\}/g,
  },
  {
    id: 'split-abs-start',
    name: '绝对值竖线在 $ 外（|$...）',
    re: /\|(\s*)?\$[^$]+\$/g,
  },
  {
    id: 'split-abs-end',
    name: '绝对值竖线在 $ 外（...$|）',
    re: /\$[^$]+\$(\s*)?\|/g,
  },
  {
    id: 'plain-brace-set',
    name: '纯文本 \\{...\\}（集合/数列记号，应包进 $）',
    re: /\\{[^{}$]{0,80}\\}/g,
  },
];

function collectJsonFiles(dir, out = []) {
  for (const name of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, name.name);
    if (name.isDirectory()) collectJsonFiles(p, out);
    else if (name.name.endsWith('.json') && !['search-index.json', 'toc.json'].includes(name.name)) {
      out.push(p);
    }
  }
  return out;
}

function walk(obj, cb) {
  if (typeof obj === 'string') cb(obj);
  else if (Array.isArray(obj)) obj.forEach((v) => walk(v, cb));
  else if (obj && typeof obj === 'object') Object.values(obj).forEach((v) => walk(v, cb));
}

const files = collectJsonFiles(CONTENT);
const hits = [];

for (const file of files) {
  const rel = path.relative(CONTENT, file);
  const data = JSON.parse(fs.readFileSync(file, 'utf8'));
  walk(data, (text) => {
    for (const p of PATTERNS) {
      p.re.lastIndex = 0;
      let m;
      while ((m = p.re.exec(text)) !== null) {
        // split-abs-end 在已是 $|x|$ 完整公式内可能误报，过滤 $|...|$ 中间
        if (p.id === 'split-abs-end' && /\$[^$]+\$[^|]*\|[^|]/.test(m[0])) {
          // keep - likely real issue like $|x_n|$
        }
        hits.push({
          file: rel,
          kind: p.id,
          name: p.name,
          match: m[0].slice(0, 100),
        });
      }
    }
  });
}

const byKind = {};
for (const h of hits) {
  byKind[h.kind] = (byKind[h.kind] || 0) + 1;
}

const fileSet = new Set(hits.map((h) => h.file));

console.log('扫描节数:', files.length);
console.log('问题总数:', hits.length);
console.log('涉及文件:', fileSet.size);
console.log('\n按类型:');
for (const p of PATTERNS) {
  console.log(`  ${p.name}: ${byKind[p.id] || 0}`);
}

const critical = hits.filter((h) => h.kind.startsWith('split-'));
const criticalFiles = [...new Set(critical.map((h) => h.file))].sort();

console.log('\n=== 严重（与 c1-s2 同类，页面上会露出 \\ 或竖线错乱）===');
console.log('条数:', critical.length, '· 文件:', criticalFiles.length);
for (const f of criticalFiles) {
  const list = critical.filter((h) => h.file === f);
  console.log(`\n${f}`);
  for (const h of list.slice(0, 4)) {
    console.log(`  · ${h.match}`);
  }
  if (list.length > 4) console.log(`  … 另有 ${list.length - 4} 处`);
}

const plainBraceFiles = [...new Set(
  hits.filter((h) => h.kind === 'plain-brace-set').map((h) => h.file),
)].sort();

console.log('\n=== 中等（\\{1,2,3\\} 类集合写法在 $ 外，会显示反斜线）===');
console.log('文件数:', plainBraceFiles.length);
console.log(plainBraceFiles.join('\n'));
