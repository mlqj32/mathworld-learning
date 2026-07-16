/**
 * 构建搜索索引（轻量，不含全文）
 * 运行: node scripts/build-search-index.js
 */
const fs = require('fs');
const path = require('path');
const { sectionIdToContentPath } = require('./lib/content-utils');

const ROOT = path.resolve(__dirname, '..');
const CONTENT_DIR = path.join(ROOT, 'content');
const OUT = path.join(CONTENT_DIR, 'search-index.json');

function walk(nodes, fn, ancestors = []) {
  for (const n of nodes) {
    fn(n, ancestors);
    if (n.children) walk(n.children, fn, [...ancestors, n]);
  }
}

const toc = JSON.parse(fs.readFileSync(path.join(ROOT, 'content/toc.json'), 'utf8'));
const index = [];

walk(toc.tree, (node, ancestors) => {
  if (node.level !== 'section') return;
  const rel = sectionIdToContentPath(node.id);
  if (!rel) return;
  const fp = path.join(CONTENT_DIR, rel);
  if (!fs.existsSync(fp)) return;
  const data = JSON.parse(fs.readFileSync(fp, 'utf8'));
  const grade = ancestors.find((a) => a.level === 'grade');
  const chapter = ancestors.find((a) => a.level === 'chapter');
  const segment = ancestors.find((a) => a.level === 'segment');
  index.push({
    id: node.id,
    title: data.title || node.title,
    summary: data.summary,
    segment: segment?.title,
    grade: grade?.title,
    chapter: chapter?.title,
    text: [
      data.title,
      data.summary,
      ...(data.concepts || []).map((c) => `${c.name} ${c.definition} ${c.intuition}`),
      ...(data.keyPoints || []),
      ...(data.formulas || []),
    ].join(' '),
  });
});

fs.writeFileSync(OUT, JSON.stringify({ generatedAt: new Date().toISOString(), count: index.length, items: index }, null, 0), 'utf8');

const PUBLIC_OUT = path.join(ROOT, 'web/public/search-index.json');
fs.mkdirSync(path.dirname(PUBLIC_OUT), { recursive: true });
fs.copyFileSync(OUT, PUBLIC_OUT);
console.log(`✓ 搜索索引已生成：${index.length} 条 → content/search-index.json + web/public/search-index.json`);
