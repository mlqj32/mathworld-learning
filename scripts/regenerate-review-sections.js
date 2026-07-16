/**
 * 批量重写「整理和复习 / 复习与关联」节内容为单元专属版本
 * 运行: node scripts/regenerate-review-sections.js
 */
const fs = require('fs');
const path = require('path');
const { sectionIdToContentPath } = require('./list-missing');
const {
  buildReviewContent,
  isReviewSection,
  stripSectionLabel,
} = require('./lib/review-content-builder');
const { pickRelated } = require('./lib/content-utils');

const ROOT = path.resolve(__dirname, '..');
const TOC_PATH = path.join(ROOT, 'content', 'toc.json');

function walk(nodes, fn, ancestors = []) {
  for (const n of nodes) {
    fn(n, ancestors);
    if (n.children) walk(n.children, fn, [...ancestors, n]);
  }
}

function collectAllSectionIds(tree) {
  const ids = [];
  walk(tree, (node) => {
    if (node.level === 'section') ids.push(node.id);
  });
  return ids;
}

function main() {
  const toc = JSON.parse(fs.readFileSync(TOC_PATH, 'utf8'));
  const allIds = collectAllSectionIds(toc.tree);
  let updated = 0;
  let skipped = 0;

  walk(toc.tree, (node, ancestors) => {
    if (node.level !== 'section') return;
    if (!isReviewSection(stripSectionLabel(node.title))) return;

    const rel = sectionIdToContentPath(node.id);
    if (!rel) {
      console.warn('跳过（无路径）:', node.id);
      skipped++;
      return;
    }

    const filePath = path.join(ROOT, 'content', rel);
    if (!fs.existsSync(filePath)) {
      console.warn('跳过（无文件）:', node.id);
      skipped++;
      return;
    }

    const grade = ancestors.find((a) => a.level === 'grade');
    const chapter = ancestors.find((a) => a.level === 'chapter');
    const segment = ancestors.find((a) => a.level === 'segment');

    const siblingTitles =
      chapter?.children
        ?.filter((s) => s.level === 'section' && !isReviewSection(stripSectionLabel(s.title)))
        .map((s) => stripSectionLabel(s.title)) || [];

    const gradeChapterTitles =
      grade?.children
        ?.filter((c) => c.level === 'chapter' && !/复习与关联/.test(c.title))
        .map((c) => c.title) || [];

    const meta = {
      id: node.id,
      title: stripSectionLabel(node.title),
      gradeTitle: grade?.title,
      chapterTitle: chapter?.title,
      segmentId: segment?.id,
    };

    const existing = JSON.parse(fs.readFileSync(filePath, 'utf8'));
    const body = buildReviewContent(meta, { siblingTitles, gradeChapterTitles });

    const topic = {
      ...existing,
      title: existing.title,
      summary: body.summary,
      readingTimeMinutes: body.readingTimeMinutes,
      concepts: body.concepts,
      keyPoints: body.keyPoints,
      typicalProblems: body.typicalProblems,
      commonMistakes: body.commonMistakes,
      relatedTopics: pickRelated(node.id, allIds),
    };

    if (body.formulas) topic.formulas = body.formulas;
    else delete topic.formulas;

    fs.writeFileSync(filePath, `${JSON.stringify(topic, null, 2)}\n`, 'utf8');
    updated++;
  });

  console.log(`复习节内容已更新：${updated} 节，跳过 ${skipped} 节`);
}

main();
