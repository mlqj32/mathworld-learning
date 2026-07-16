/**
 * 批量重写小学模板化/薄弱小节内容
 * 运行: node scripts/regenerate-weak-content.js
 */
const fs = require('fs');
const path = require('path');
const { sectionIdToContentPath, pickRelated } = require('./lib/content-utils');
const { isReviewSection, stripSectionLabel } = require('./lib/review-content-builder');
const { getPrimaryTopicBody, isTemplateBody } = require('./lib/primary-topic-knowledge');

const ROOT = path.resolve(__dirname, '..');
const TOC_PATH = path.join(ROOT, 'content', 'toc.json');
const CONTENT_DIR = path.join(ROOT, 'content');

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
  let noKnowledge = 0;

  walk(toc.tree, (node, ancestors) => {
    if (node.level !== 'section') return;

    const segment = ancestors.find((a) => a.level === 'segment');
    if (segment?.id !== 'primary') return;

    const title = stripSectionLabel(node.title);
    if (isReviewSection(title)) {
      skipped++;
      return;
    }

    const rel = sectionIdToContentPath(node.id);
    if (!rel) {
      skipped++;
      return;
    }

    const filePath = path.join(CONTENT_DIR, rel);
    if (!fs.existsSync(filePath)) {
      skipped++;
      return;
    }

    const existing = JSON.parse(fs.readFileSync(filePath, 'utf8'));
    const isWeak = isTemplateBody(JSON.stringify(existing));

    const grade = ancestors.find((a) => a.level === 'grade');
    const chapter = ancestors.find((a) => a.level === 'chapter');
    const newBody = getPrimaryTopicBody(title, chapter?.title || '', grade?.title || '');

    if (!newBody) {
      noKnowledge++;
      return;
    }

    const topic = {
      id: existing.id,
      title: existing.title,
      level: existing.level || 'topic',
      parentSection: existing.parentSection || existing.id,
      relatedTopics: pickRelated(node.id, allIds),
      difficulty: existing.difficulty,
      summary: newBody.summary,
      readingTimeMinutes: newBody.readingTimeMinutes,
      concepts: newBody.concepts,
      keyPoints: newBody.keyPoints,
      typicalProblems: newBody.typicalProblems,
      commonMistakes: newBody.commonMistakes,
    };

    if (newBody.formulas) topic.formulas = newBody.formulas;
    else delete topic.formulas;

    fs.writeFileSync(filePath, `${JSON.stringify(topic, null, 2)}\n`, 'utf8');
    updated++;
  });

  console.log(`小学薄弱内容已更新：${updated} 节`);
  console.log(`  跳过（复习节/无文件等）：${skipped} 节`);
  console.log(`  无知识库条目：${noKnowledge} 节`);
}

main();
