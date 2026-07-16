/**
 * 内容质量核查：识别模板化/空泛的小节
 * 运行: node scripts/audit-content-quality.js
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const CONTENT_DIR = path.join(ROOT, 'content');

const TEMPLATE_PATTERNS = [
  /本单元「所学」/,
  /涉及相关概念的理解与计算/,
  /需要在具体情境中体会其意义/,
  /课本例题与课堂活动中的典型情境，帮助理解/,
  /用摆小棒、画图、情境故事等方式，把抽象知识变得看得见/,
  /数学来自生活，也要回到生活中去检验学得是否扎实/,
  /关于「.+」的基础练习：完成一道典型计算或概念题/,
  /「.+」计算或概念上的典型错误/,
  /与「.+」相关的重要公式或关系式需在练习中熟记/,
  /为后续学习打下基础/,
  /学习「.+」：结合生活情境与操作活动/,
  /学习「.+」：深入理解原理，灵活解决实际问题/,
  /抓住核心概念和关键步骤，举一反三解决变式问题/,
  /sibling 节标题/,
  /单元知识梳理/,
  /像整理书包/,
];

const WEAK_DEFINITION = [
  /^「.+」是.+的重要内容，涉及相关概念/,
  /^「.+」是低年级数学的重要内容/,
  /^「.+」是高年级数学的重要内容/,
  /^「.+」属于.+的重要内容，需要理解其定义/,
  /^在.+中，.+有其严格数学定义：满足明确的前提条件/,
  /^.+是.+的核心内容之一，需从定义出发理解/,
];

function findFiles(dir, files = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) findFiles(p, files);
    else if (e.name.endsWith('.json') && e.name !== 'toc.json' && e.name !== 'search-index.json') {
      files.push(p);
    }
  }
  return files;
}

function scoreFile(data) {
  const text = JSON.stringify(data);
  const issues = [];
  let templateHits = 0;

  for (const p of TEMPLATE_PATTERNS) {
    if (p.test(text)) {
      templateHits++;
      issues.push(`模板句式: ${p.source.slice(0, 40)}`);
    }
  }

  const concepts = data.concepts || [];
  if (concepts.length < 2) issues.push('概念少于2个');

  for (const c of concepts) {
    const def = c.definition || '';
    if (def.length < 40) issues.push(`概念「${c.name}」定义过短(${def.length}字)`);
    for (const wp of WEAK_DEFINITION) {
      if (wp.test(def)) issues.push(`概念「${c.name}」模板化定义`);
    }
    if (/帮助理解「/.test(c.example || '')) issues.push(`概念「${c.name}」例题空泛`);
  }

  const summary = data.summary || '';
  if (summary.length < 25) issues.push('摘要过短');

  const keyPoints = data.keyPoints || [];
  if (keyPoints.length < 3) issues.push('要点少于3条');

  const problems = data.typicalProblems || [];
  if (problems.length < 2) issues.push('典型题少于2道');

  const isReview = /整理|复习|关联/.test(data.title);

  return {
    id: data.parentSection || data.id,
    title: data.title,
    templateHits,
    issueCount: issues.length,
    issues: issues.slice(0, 5),
    isReview,
    severity: templateHits >= 2 || issues.some((i) => i.includes('模板化')) ? 'high' : issues.length >= 3 ? 'medium' : issues.length > 0 ? 'low' : 'ok',
  };
}

function main() {
  const files = findFiles(CONTENT_DIR);
  const results = files.map((f) => scoreFile(JSON.parse(fs.readFileSync(f, 'utf8'))));

  const bySeverity = { high: [], medium: [], low: [], ok: [] };
  for (const r of results) bySeverity[r.severity].push(r);

  console.log(`全库 ${results.length} 节`);
  console.log(`  严重模板化 high: ${bySeverity.high.length}`);
  console.log(`  中等 medium: ${bySeverity.medium.length}`);
  console.log(`  轻微 low: ${bySeverity.low.length}`);
  console.log(`  通过 ok: ${bySeverity.ok.length}`);

  const bySeg = {};
  for (const r of [...bySeverity.high, ...bySeverity.medium]) {
    const seg = r.id.startsWith('primary')
      ? 'primary'
      : r.id.startsWith('junior')
        ? 'junior'
        : r.id.startsWith('senior')
          ? 'senior'
          : 'university';
    bySeg[seg] = (bySeg[seg] || 0) + 1;
  }
  console.log('  需改进按学段:', bySeg);

  fs.writeFileSync(
    path.join(ROOT, 'scripts', 'audit-content-report.json'),
    JSON.stringify({ summary: { total: results.length, ...Object.fromEntries(Object.entries(bySeverity).map(([k, v]) => [k, v.length])) }, high: bySeverity.high, medium: bySeverity.medium.slice(0, 80) }, null, 2),
  );
  console.log('  报告: scripts/audit-content-report.json');
}

main();
