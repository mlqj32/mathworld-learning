/**
 * 生成 scripts/lib/primary-topic-knowledge.js
 * 运行: node scripts/_gen-primary-knowledge.js
 */
const fs = require('fs');
const path = require('path');
const { ALL_TOPICS } = require('./_primary-knowledge-data');

const OUT = path.join(__dirname, 'lib', 'primary-topic-knowledge.js');

function jsStr(s) {
  return JSON.stringify(s);
}

function conceptDef(c) {
  const args = [
    jsStr(c.name),
    jsStr(c.definition),
    jsStr(c.intuition),
    jsStr(c.example),
    c.counterexample ? jsStr(c.counterexample) : 'undefined',
    c.formula ? jsStr(c.formula) : 'undefined',
  ];
  return `def(${args.join(', ')})`;
}

function topicEntry(t) {
  const concepts = t.concepts.map(conceptDef).join(',\n      ');
  const kp = t.keyPoints.map(jsStr).join(', ');
  const probs = t.typicalProblems
    .map((p) => `prob(${jsStr(p.question)}, ${jsStr(p.approach)}, ${jsStr(p.solution)})`)
    .join(',\n      ');
  const mistakes = t.commonMistakes
    .map((m) => `mistake(${jsStr(m.mistake)}, ${jsStr(m.reason)})`)
    .join(',\n      ');
  const formulasOpt = t.formulas?.length
    ? `, formulas: [${t.formulas.map(jsStr).join(', ')}]`
    : '';

  return `  ${jsStr(t.key)}: (chapterTitle, gradeTitle) => body(
    ${jsStr(t.summary)},
    [
      ${concepts},
    ],
    [${kp}],
    [
      ${probs},
    ],
    [
      ${mistakes},
    ],
    { gradeTitle${formulasOpt} }
  ),`;
}

const header = `/**
 * 小学标准课题实质性知识库（131 题）
 */
const { def, prob, mistake } = require('./body-helpers');

const TEMPLATE_PATTERNS = [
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
  /通过具体情境理解.+，在.+中学会观察/,
  /「.+」是.+的重要内容，要结合实物/,
  /掌握「.+」后，能够解决简单的实际问题/,
];

function stripDifficulty(title) {
  return String(title).replace(/\\s*（极难）|\\s*（困难）/g, '').trim();
}

function readingMinutes(gradeTitle) {
  const g = parseInt(String(gradeTitle).match(/(\\d+)/)?.[1] || '3', 10);
  if (g <= 2) return 8 + (g % 2);
  if (g <= 4) return 10 + (g % 2);
  return 12 + (g % 3);
}

function body(summary, concepts, keyPoints, typicalProblems, commonMistakes, opts = {}) {
  return {
    summary,
    readingTimeMinutes: opts.readingTimeMinutes ?? readingMinutes(opts.gradeTitle),
    concepts,
    keyPoints,
    ...(opts.formulas ? { formulas: opts.formulas } : {}),
    typicalProblems,
    commonMistakes,
  };
}

function isTemplateBody(text) {
  const s = String(text);
  return TEMPLATE_PATTERNS.some((p) => p.test(s));
}

const TOPICS = {
`;

const footer = `
};

function getPrimaryTopicBody(title, chapterTitle, gradeTitle) {
  const key = stripDifficulty(title);
  const builder = TOPICS[key];
  if (!builder) return null;
  return builder(chapterTitle || '', gradeTitle || '');
}

module.exports = { getPrimaryTopicBody, isTemplateBody, stripDifficulty, TOPICS };
`;

const body = header + ALL_TOPICS.map(topicEntry).join('\n') + footer;
fs.writeFileSync(OUT, body, 'utf8');
console.log(`Wrote ${OUT} with ${ALL_TOPICS.length} topics`);
