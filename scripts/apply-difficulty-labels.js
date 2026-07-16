/**
 * 为全库小节标题添加难度标记：（困难）（极难）
 * 依据 scripts/difficulty-curated.js 人工清单，不依赖比例算法
 * 运行: node scripts/apply-difficulty-labels.js
 */
const fs = require('fs');
const path = require('path');
const { CURATED_LABELS } = require('./difficulty-curated');

const ROOT = path.resolve(__dirname, '..');
const TOC_PATH = path.join(ROOT, 'content', 'toc.json');
const CONTENT_DIR = path.join(ROOT, 'content');

function stripLabel(title) {
  return title.replace(/\s*（极难）\s*$/, '').replace(/\s*（困难）\s*$/, '').trim();
}

function applyLabel(title, tier) {
  const base = stripLabel(title);
  if (tier === 'extreme') return `${base}（极难）`;
  if (tier === 'hard') return `${base}（困难）`;
  return base;
}

function findContentFiles(dir, files = []) {
  if (!fs.existsSync(dir)) return files;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) findContentFiles(full, files);
    else if (
      entry.name.endsWith('.json') &&
      entry.name !== 'toc.json' &&
      entry.name !== 'search-index.json'
    ) {
      files.push(full);
    }
  }
  return files;
}

function walkToc(nodes, visitor) {
  for (const node of nodes) {
    visitor(node);
    if (node.children) walkToc(node.children, visitor);
  }
}

function getSegmentId(sectionId) {
  if (sectionId.startsWith('primary')) return 'primary';
  if (sectionId.startsWith('junior')) return 'junior';
  if (sectionId.startsWith('senior')) return 'senior';
  if (sectionId.startsWith('uni-')) return 'university';
  return null;
}

function main() {
  const files = findContentFiles(CONTENT_DIR);
  const allIds = new Set();
  for (const file of files) {
    const data = JSON.parse(fs.readFileSync(file, 'utf8'));
    allIds.add(data.parentSection || data.id);
  }

  const unknownIds = Object.keys(CURATED_LABELS).filter((id) => !allIds.has(id));
  if (unknownIds.length) {
    console.error('清单中存在无效 section id：');
    unknownIds.forEach((id) => console.error(`  - ${id}`));
    process.exit(1);
  }

  const labelById = new Map();
  for (const [id, { tier }] of Object.entries(CURATED_LABELS)) {
    labelById.set(id, tier);
  }

  const segmentStats = {
    primary: { extreme: 0, hard: 0, total: 0 },
    junior: { extreme: 0, hard: 0, total: 0 },
    senior: { extreme: 0, hard: 0, total: 0 },
    university: { extreme: 0, hard: 0, total: 0 },
  };

  let hardTotal = 0;
  let extremeTotal = 0;
  let titleChanged = 0;

  for (const file of files) {
    const data = JSON.parse(fs.readFileSync(file, 'utf8'));
    const id = data.parentSection || data.id;
    const tier = labelById.get(id) ?? null;
    const seg = getSegmentId(id);
    if (seg && segmentStats[seg]) {
      segmentStats[seg].total++;
      if (tier === 'extreme') segmentStats[seg].extreme++;
      else if (tier === 'hard') segmentStats[seg].hard++;
    }

    const newTitle = applyLabel(data.title, tier);
    if (tier === 'extreme') extremeTotal++;
    else if (tier === 'hard') hardTotal++;

    if (newTitle !== data.title) {
      data.title = newTitle;
      titleChanged++;
    }

    fs.writeFileSync(file, `${JSON.stringify(data, null, 2)}\n`, 'utf8');
  }

  const toc = JSON.parse(fs.readFileSync(TOC_PATH, 'utf8'));
  let tocUpdated = 0;
  walkToc(toc.tree, (node) => {
    if (node.level !== 'section') return;
    const tier = labelById.get(node.id) ?? null;
    const newTitle = applyLabel(node.title, tier);
    if (newTitle !== node.title) {
      node.title = newTitle;
      tocUpdated++;
    }
  });
  toc.meta.generatedAt = new Date().toISOString();
  fs.writeFileSync(TOC_PATH, `${JSON.stringify(toc, null, 2)}\n`, 'utf8');

  console.log(`难度标记完成（人工清单）：${files.length} 节`);
  console.log(`  清单条目: ${Object.keys(CURATED_LABELS).length} 节`);
  console.log(`  合计（困难）: ${hardTotal} 节`);
  console.log(`  合计（极难）: ${extremeTotal} 节`);
  console.log(`  无标签: ${files.length - hardTotal - extremeTotal} 节`);
  console.log(`  标题更新: ${titleChanged} 节`);
  console.log(`  目录标题同步: ${tocUpdated} 节`);
  console.log('  各学段分布:');
  for (const [seg, stat] of Object.entries(segmentStats)) {
    const unlabeled = stat.total - stat.extreme - stat.hard;
    console.log(
      `    ${seg}: 共 ${stat.total}，极难 ${stat.extreme}，困难 ${stat.hard}，无标 ${unlabeled}`,
    );
  }
}

main();
