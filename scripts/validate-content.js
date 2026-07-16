/**
 * 数学世界 · 内容完整性校验脚本
 * 运行: node scripts/validate-content.js
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const TOC_PATH = path.join(ROOT, 'content', 'toc.json');
const CONTENT_DIR = path.join(ROOT, 'content');

const REQUIRED_FIELDS = [
  'id', 'title', 'level', 'summary', 'concepts', 'keyPoints',
  'typicalProblems', 'commonMistakes', 'relatedTopics', 'difficulty', 'readingTimeMinutes',
];

function walkToc(nodes, visitor, ancestors = []) {
  for (const node of nodes) {
    visitor(node, ancestors);
    if (node.children) walkToc(node.children, visitor, [...ancestors, node]);
  }
}

function flattenSections(tree) {
  const sections = [];
  walkToc(tree, (node, ancestors) => {
    if (node.level !== 'section') return;
    sections.push({ node, ancestors });
  });
  return sections;
}

function loadJson(filePath) {
  return JSON.parse(fs.readFileSync(filePath, 'utf8'));
}

function findContentFiles(dir, files = []) {
  if (!fs.existsSync(dir)) return files;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) findContentFiles(full, files);
    else if (entry.name.endsWith('.json') && entry.name !== 'toc.json' && entry.name !== 'search-index.json') files.push(full);
  }
  return files;
}

function validateTopicFile(filePath, tocSectionIds) {
  const errors = [];
  const warnings = [];
  let data;
  try {
    data = loadJson(filePath);
  } catch (e) {
    return { errors: [`${filePath}: JSON 解析失败 - ${e.message}`], warnings: [] };
  }

  for (const field of REQUIRED_FIELDS) {
    if (data[field] === undefined || data[field] === null) {
      errors.push(`${filePath}: 缺少必填字段 "${field}"`);
    } else if (typeof data[field] === 'string' && data[field].trim() === '') {
      errors.push(`${filePath}: 字段 "${field}" 为空字符串`);
    } else if (Array.isArray(data[field]) && data[field].length === 0) {
      errors.push(`${filePath}: 字段 "${field}" 为空数组`);
    }
  }

  const forbidden = ['待补充', '内容开发中', 'TODO', 'Lorem ipsum', 'TBD'];
  const raw = JSON.stringify(data);
  for (const word of forbidden) {
    if (raw.includes(word)) errors.push(`${filePath}: 含禁止占位符 "${word}"`);
  }

  if (data.concepts?.length < 2) errors.push(`${filePath}: concepts 少于 2 条`);
  if (data.keyPoints?.length < 3) errors.push(`${filePath}: keyPoints 少于 3 条`);
  if (data.typicalProblems?.length < 2) errors.push(`${filePath}: typicalProblems 少于 2 道`);
  if (data.commonMistakes?.length < 2) errors.push(`${filePath}: commonMistakes 少于 2 条`);

  if (data.parentSection && !tocSectionIds.has(data.parentSection)) {
    errors.push(`${filePath}: parentSection "${data.parentSection}" 不在 toc 中`);
  }

  if (data.relatedTopics) {
    for (const rel of data.relatedTopics) {
      if (!tocSectionIds.has(rel)) {
        errors.push(`${filePath}: relatedTopics 死链 "${rel}" 不在 toc 节列表中`);
      }
    }
  }

  const relPath = path.relative(ROOT, filePath).replace(/\\/g, '/');
  const isJuniorOrPrimary = relPath.startsWith('content/junior/') || relPath.startsWith('content/primary/');
  if (isJuniorOrPrimary) {
    const hsPatterns = [
      { re: /\\mathbb\{[A-Z]\}/, msg: '含高中集合符号 \\mathbb{}' },
      { re: /\\complement|\\forall|\\exists|\\subsetneq|\\supsetneq/, msg: '含高中逻辑/集合符号' },
    ];
    for (const { re, msg } of hsPatterns) {
      if (re.test(raw)) warnings.push(`${relPath}: ${msg}，建议使用文字或初中表述`);
    }
  }

  if (data.title && data.title.includes('待')) {
    warnings.push(`${filePath}: 标题可能含占位文字`);
  }

  return { errors, warnings };
}

function main() {
  console.log('数学世界 · 内容校验\n');

  if (!fs.existsSync(TOC_PATH)) {
    console.error('❌ 未找到 content/toc.json，请先运行 node scripts/generate-toc.js');
    process.exit(1);
  }

  const toc = loadJson(TOC_PATH);
  const sections = flattenSections(toc.tree);
  const tocSectionIds = new Set(sections.map((s) => s.node.id));
  const tocSectionTitles = new Map(sections.map((s) => [s.node.id, s.node.title]));

  console.log(`📚 目录节数: ${sections.length}`);

  const contentFiles = findContentFiles(CONTENT_DIR);
  console.log(`📄 内容文件数: ${contentFiles.length}\n`);

  let allErrors = [];
  let allWarnings = [];

  for (const file of contentFiles) {
    const { errors, warnings } = validateTopicFile(file, tocSectionIds);
    allErrors = allErrors.concat(errors);
    allWarnings = allWarnings.concat(warnings);

    if (errors.length === 0) {
      const data = loadJson(file);
      const rel = path.relative(ROOT, file);
      const tocTitle = tocSectionTitles.get(data.parentSection || data.id);
      if (tocTitle && data.title !== tocTitle && !data.title.startsWith(tocTitle.split(' ').pop())) {
        allWarnings.push(`${rel}: 标题 "${data.title}" 与 toc 节标题 "${tocTitle}" 不完全一致`);
      }
      console.log(`  ✅ ${rel}`);
    }
  }

  // 检查目录节是否全部有内容文件
  const coveredIds = new Set(contentFiles.map((f) => {
    try {
      const data = loadJson(f);
      return data.parentSection || data.id;
    } catch { return null; }
  }).filter(Boolean));

  const missingSections = sections.filter((s) => !coveredIds.has(s.node.id));
  if (missingSections.length > 0) {
    allErrors.push(`目录节缺少内容文件: ${missingSections.length} 个`);
    missingSections.slice(0, 5).forEach((s) => allErrors.push(`  缺失: ${s.node.id} ${s.node.title}`));
  }

  if (allWarnings.length) {
    console.log('\n⚠️  警告:');
    allWarnings.forEach((w) => console.log(`  - ${w}`));
  }

  if (allErrors.length) {
    console.log('\n❌ 错误:');
    allErrors.forEach((e) => console.log(`  - ${e}`));
    process.exit(1);
  }

  console.log(`\n✅ 校验通过：${contentFiles.length} 个内容文件，${sections.length} 个目录节`);
  if (sections.length === contentFiles.length) {
    console.log('   🎉 目录覆盖率 100%');
  } else {
    console.log(`   待生成内容节数: ${sections.length - contentFiles.length}`);
  }
}

main();
