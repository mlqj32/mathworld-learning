/**
 * 列出 toc 中尚未生成内容的节
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');

function sectionIdToContentPath(sectionId) {
  let m = sectionId.match(/^primary-g(\d+)-(up|down)-c(\d+)-s(\d+)$/);
  if (m) return `primary/g${m[1]}-${m[2]}/c${m[3]}-s${m[4]}.json`;
  m = sectionId.match(/^junior-g(\d+)-(up|down)-c(\d+)-s(\d+)$/);
  if (m) return `junior/g${m[1]}-${m[2]}/c${m[3]}-s${m[4]}.json`;
  m = sectionId.match(/^senior-(bx\d+|xx\d+)-c(\d+)-s(\d+)$/);
  if (m) return `senior/${m[1]}/c${m[2]}-s${m[3]}.json`;
  m = sectionId.match(/^uni-calc-(up|down)-c(\d+)-s(\d+)$/);
  if (m) return `university/calculus/c${m[2]}-s${m[3]}.json`;
  m = sectionId.match(/^uni-la-c(\d+)-s(\d+)$/);
  if (m) return `university/linear-algebra/c${m[1]}-s${m[2]}.json`;
  m = sectionId.match(/^uni-prob-c(\d+)-s(\d+)$/);
  if (m) return `university/probability/c${m[1]}-s${m[2]}.json`;
  return null;
}

function walk(nodes, fn, ancestors = []) {
  for (const n of nodes) {
    fn(n, ancestors);
    if (n.children) walk(n.children, fn, [...ancestors, n]);
  }
}

const toc = JSON.parse(fs.readFileSync(path.join(ROOT, 'content/toc.json'), 'utf8'));
const missing = [];
const existing = [];

walk(toc.tree, (node, ancestors) => {
  if (node.level !== 'section') return;
  const rel = sectionIdToContentPath(node.id);
  if (!rel) return;
  const fp = path.join(ROOT, 'content', rel);
  const grade = ancestors.find((a) => a.level === 'grade');
  const chapter = ancestors.find((a) => a.level === 'chapter');
  const segment = ancestors.find((a) => a.level === 'segment');
  const meta = {
    id: node.id,
    title: node.title,
    gradeId: grade?.id,
    gradeTitle: grade?.title,
    chapterId: chapter?.id,
    chapterTitle: chapter?.title,
    segmentId: segment?.id,
  };
  if (fs.existsSync(fp)) existing.push(meta);
  else missing.push(meta);
});

const bySegment = {};
for (const m of missing) {
  bySegment[m.segmentId] = (bySegment[m.segmentId] || 0) + 1;
}

console.log(JSON.stringify({ existing: existing.length, missing: missing.length, bySegment }, null, 2));

if (process.argv[2] === '--write-list') {
  fs.writeFileSync(
    path.join(ROOT, 'scripts/missing-sections.json'),
    JSON.stringify(missing, null, 2),
  );
}

module.exports = { sectionIdToContentPath, missing, existing };
