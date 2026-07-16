/**
 * 扩写一、二年级非复习节至与六年级相同的详细程度
 * 运行: node scripts/expand-g12-content.js
 */
const fs = require('fs');
const path = require('path');
const { sectionIdToContentPath } = require('./lib/content-utils');
const { isReviewSection, stripSectionLabel } = require('./lib/review-content-builder');
const { getPrimaryTopicBody } = require('./lib/primary-topic-knowledge');
const { enrichBody, needsEnrich } = require('./lib/enrich-primary-body');

const ROOT = path.resolve(__dirname, '..');
const TOC_PATH = path.join(ROOT, 'content', 'toc.json');
const CONTENT_DIR = path.join(ROOT, 'content');

function walk(nodes, fn, ancestors = []) {
  for (const n of nodes) {
    fn(n, ancestors);
    if (n.children) walk(n.children, fn, [...ancestors, n]);
  }
}

function readingMinutes(gradeTitle) {
  const g = parseInt(String(gradeTitle).match(/(\d+)/)?.[1] || '1', 10);
  if (g <= 1) return 9 + (g % 2);
  if (g <= 2) return 10 + (g % 2);
  return 11;
}

function main() {
  const toc = JSON.parse(fs.readFileSync(TOC_PATH, 'utf8'));
  let updated = 0;
  let skipped = 0;
  let kbApplied = 0;

  walk(toc.tree, (node, ancestors) => {
    if (node.level !== 'section') return;

    const segment = ancestors.find((a) => a.level === 'segment');
    if (segment?.id !== 'primary') return;

    const grade = ancestors.find((a) => a.level === 'grade');
    if (!grade?.id?.match(/primary-g[12]-/)) return;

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
    const chapter = ancestors.find((a) => a.level === 'chapter');
    const gradeTitle = grade.title || '';

    let body = getPrimaryTopicBody(title, chapter?.title || '', gradeTitle);
    const fromKb = !!body;
    if (fromKb) kbApplied++;

    if (!body) {
      if (!needsEnrich(existing)) {
        const rt = readingMinutes(gradeTitle);
        if (existing.readingTimeMinutes === rt) {
          skipped++;
          return;
        }
        existing.readingTimeMinutes = rt;
        fs.writeFileSync(filePath, `${JSON.stringify(existing, null, 2)}\n`, 'utf8');
        updated++;
        return;
      }
      body = existing;
    }

    body = enrichBody(body, { title, chapterTitle: chapter?.title || '' });
    body.readingTimeMinutes = readingMinutes(gradeTitle);

    const topic = {
      id: existing.id,
      title: existing.title,
      level: existing.level || 'topic',
      parentSection: existing.parentSection || existing.id,
      relatedTopics: existing.relatedTopics,
      difficulty: existing.difficulty,
      summary: body.summary,
      readingTimeMinutes: body.readingTimeMinutes,
      concepts: body.concepts,
      keyPoints: body.keyPoints,
      typicalProblems: body.typicalProblems,
      commonMistakes: body.commonMistakes,
    };

    if (body.formulas?.length) topic.formulas = body.formulas;
    else delete topic.formulas;

    fs.writeFileSync(filePath, `${JSON.stringify(topic, null, 2)}\n`, 'utf8');
    updated++;
  });

  console.log(`一、二年级内容扩写完成：${updated} 节`);
  console.log(`  知识库直接覆盖：${kbApplied} 节`);
  console.log(`  跳过：${skipped} 节`);
}

main();
