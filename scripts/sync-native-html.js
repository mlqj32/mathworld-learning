/**
 * 构建期 KaTeX 预渲染 → Android assets/content-html/
 * 运行时 WebView 仅加载静态 HTML + CSS，无需执行 JS，标准数学排版且稳定。
 * node scripts/sync-native-html.js
 */
const fs = require('fs');
const path = require('path');
const { buildTabBody } = require('./lib/native-html-builder');

const ROOT = path.resolve(__dirname, '..');
const CONTENT = path.join(ROOT, 'native-android', 'app', 'src', 'main', 'assets', 'content');
const DEST = path.join(ROOT, 'native-android', 'app', 'src', 'main', 'assets', 'content-html');

function flattenSections(tree) {
  const out = [];
  function walk(nodes, ancestors) {
    for (const node of nodes) {
      const pathNodes = [...ancestors, node];
      if (node.level === 'section') {
        const segment = pathNodes.find((n) => n.level === 'segment');
        const grade = pathNodes.find((n) => n.level === 'grade');
        const chapter = pathNodes.find((n) => n.level === 'chapter');
        if (segment && grade && chapter) {
          out.push({ id: node.id, title: node.title });
        }
      }
      if (node.children) walk(node.children, pathNodes);
    }
  }
  walk(tree, []);
  return out;
}

function listSectionJsonFiles(dir, base = '') {
  const files = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const rel = base ? `${base}/${e.name}` : e.name;
    const full = path.join(dir, e.name);
    if (e.isDirectory()) files.push(...listSectionJsonFiles(full, rel));
    else if (/c\d+-s\d+\.json$/.test(e.name)) files.push(rel.replace(/\\/g, '/'));
  }
  return files;
}

if (!fs.existsSync(CONTENT)) {
  console.error('Content not synced. Run: node scripts/sync-native-content.js');
  process.exit(1);
}

const toc = JSON.parse(fs.readFileSync(path.join(CONTENT, 'toc.json'), 'utf8'));
const titleById = Object.fromEntries(flattenSections(toc.tree).map((s) => [s.id, s.title]));

if (fs.existsSync(DEST)) fs.rmSync(DEST, { recursive: true, force: true });
fs.mkdirSync(DEST, { recursive: true });

const files = listSectionJsonFiles(CONTENT);
let pages = 0;

for (const rel of files) {
  const jsonPath = path.join(CONTENT, rel);
  const content = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
  const base = rel.replace(/\.json$/, '');

  for (let tab = 0; tab < 5; tab++) {
    const body = buildTabBody(content, tab, titleById);
    const outPath = path.join(DEST, `${base}-t${tab}.html`);
    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, body, 'utf8');
    pages++;
  }
}

console.log(`Pre-rendered KaTeX HTML → ${DEST}`);
console.log(`Pages: ${pages} (${files.length} sections × 5 tabs)`);
if (pages !== files.length * 5) {
  console.error('Page count mismatch');
  process.exit(1);
}
