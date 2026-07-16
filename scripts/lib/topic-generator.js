/**
 * 智能 Topic 内容生成器
 * 为每个目录节生成符合 schema 的原创讲解（按标题/章节/学段差异化）
 */
const crypto = require('crypto');

function hashSeed(str) {
  return parseInt(crypto.createHash('md5').update(str).digest('hex').slice(0, 8), 16);
}

function pick(arr, seed) {
  return arr[seed % arr.length];
}

function readingTime(segmentId, title) {
  if (title.includes('整理') || title.includes('复习') || title.includes('小结')) return segmentId === 'university' ? 18 : 10;
  if (segmentId === 'university') return 15 + (hashSeed(title) % 8);
  if (segmentId === 'senior') return 12 + (hashSeed(title) % 6);
  if (segmentId === 'junior') return 10 + (hashSeed(title) % 5);
  return 7 + (hashSeed(title) % 5);
}

function stripSectionPrefix(title) {
  return title
    .replace(/^\d+\.\d+\s*/, '')
    .replace(/^§\d+\s*/, '')
    .replace(/^第[一二三四五六七八九十]+节\s*/, '')
    .replace(/^\d+\.\d+\.\d+\s*/, '');
}

function coreTopic(title, chapterTitle) {
  const t = stripSectionPrefix(title);
  if (t.length > 2) return t;
  return `${chapterTitle}：${title}`;
}

function buildReviewContent(meta, options = {}) {
  const { buildReviewContent: buildRichReview } = require('./review-content-builder');
  return buildRichReview(meta, options);
}

function buildProblemSolvingContent(meta) {
  const topic = coreTopic(meta.title, meta.chapterTitle);
  return {
    summary: `运用${meta.chapterTitle}所学知识分析情境、列式求解，掌握${topic}的实际应用方法。`.slice(0, 80),
    readingTimeMinutes: readingTime(meta.segmentId, meta.title),
    concepts: [
      {
        name: '审题与建模',
        definition: '读懂题目中的已知与未知，把生活情境转化为数学关系或算式。',
        intuition: '先弄清“求什么”“知道什么”，再决定用加、减、乘、除还是方程。',
        example: '把题目中的数量关系画线段图或列表，再列式计算。',
        counterexample: '没看清问的是“剩余”还是“一共”就列式，容易用错运算。',
      },
      {
        name: '检验与回顾',
        definition: '得出答案后检查是否合理，并回顾用了哪条规则或公式。',
        intuition: '答案要符合生活常识，如人数不能是小数（除非题目允许）。',
        example: '算完后把结果代回原题，看是否满足所有条件。',
      },
    ],
    keyPoints: ['圈出关键数据与问题', '选择与本章匹配的方法', '写清单位并检验结果'],
    typicalProblems: [
      {
        question: `【${topic}】根据${meta.chapterTitle}知识解决一个两步应用题。`,
        approach: '分步思考：先求中间量，再求最终答案。',
        solution: '第一步列式求中间结果，第二步用该结果继续求解，最后写答语。',
      },
      {
        question: `【${topic}】判断哪种方法更简便并说明理由。`,
        approach: '比较直接运算与分步运算的优劣。',
        solution: '选择步骤更少、不易出错的方法，并写出完整过程。',
      },
    ],
    commonMistakes: [
      { mistake: '忽略隐含条件', reason: '题目中的“每”“平均”等词往往决定运算方式。' },
      { mistake: '答语缺少单位', reason: '应用题必须写清单位，并与问法一致。' },
    ],
  };
}

function buildUniversityContent(meta) {
  const topic = coreTopic(meta.title, meta.chapterTitle);
  const seed = hashSeed(meta.id);
  const n1 = 2 + (seed % 5);
  const n2 = 3 + (seed % 4);

  return {
    summary: `严格掌握${topic}的定义、适用条件与主要结论，能运用其进行推导与计算。`.slice(0, 80),
    readingTimeMinutes: readingTime(meta.segmentId, meta.title),
    concepts: [
      {
        name: `${topic}的定义`,
        definition: `在${meta.chapterTitle}中，${topic}有其严格数学定义：满足明确的前提条件，结论才成立。学习时必须先弄清定义中每个条件的含义。`,
        intuition: '定义是推理的起点，定理是在定义基础上的延伸。',
        formula: meta.title.includes('极限') ? '\\lim_{x \\to a} f(x) = L' : undefined,
        example: `根据定义验证一个具体例子是否满足${topic}的条件（可代入 $f(x)=x^${n1}$ 等函数讨论）。`,
        counterexample: '忽略定义域或可导性等前提，直接套用结论会导致错误。',
      },
      {
        name: `${topic}的主要方法`,
        definition: `处理${topic}相关问题时，通常先化简或转化为标准形式，再选用定理、公式或计算技巧。`,
        intuition: '大学数学强调“条件→结论”的逻辑链，每一步要有依据。',
        example: `完成一道涉及${topic}的基础计算题，并注明所用定理名称。`,
        counterexample: '只记结论不记条件，在分段函数、奇点处特别容易出错。',
      },
    ],
    keyPoints: [
      `准确复述${topic}的定义与符号`,
      '写清定理/公式成立的全部条件',
      '计算题分步书写，证明题注明依据',
    ],
    formulas: meta.chapterTitle.includes('积分') || meta.title.includes('积分')
      ? ['\\int_a^b f(x)\\,dx = F(b)-F(a)']
      : meta.chapterTitle.includes('行列式') || meta.title.includes('行列式')
        ? ['\\det(AB)=\\det(A)\\det(B)']
        : meta.chapterTitle.includes('概率') || meta.title.includes('概率')
          ? ['P(A\\cup B)=P(A)+P(B)-P(AB)']
          : [`${n1}+${n2}=${n1 + n2}`],
    typicalProblems: [
      {
        question: `【${topic}】求下列问题：与${meta.chapterTitle}相关的基础计算或证明。`,
        approach: '先检查条件是否满足，再选择定义、性质或运算法则。',
        solution: `按步骤：①写出已知与目标；②应用${topic}相关公式；③化简得结果并检验。`,
      },
      {
        question: `【${topic}】讨论一个反例或边界情形。`,
        approach: '考察结论失效时缺少哪条条件。',
        solution: '构造满足部分条件但不满足全部条件的例子，说明结论不成立的原因。',
      },
    ],
    commonMistakes: [
      { mistake: '省略中间推理步骤', reason: '考试与自学都要求逻辑完整，跳步易失分且难自查。' },
      { mistake: '混淆充分条件与必要条件', reason: '应用定理前必须验证“全部”前提而非部分。' },
    ],
  };
}

function buildSeniorContent(meta) {
  const topic = coreTopic(meta.title, meta.chapterTitle);
  const seed = hashSeed(meta.id);

  return {
    summary: `理解${topic}的定义与性质，掌握${meta.chapterTitle}中的典型题型与解题方法。`.slice(0, 80),
    readingTimeMinutes: readingTime(meta.segmentId, meta.title),
    concepts: [
      {
        name: topic,
        definition: `${topic}是${meta.chapterTitle}的核心内容之一，需从定义出发理解其几何意义或代数结构，再掌握相关性质与定理。`,
        intuition: pick(['数形结合帮助理解', '从特殊到一般归纳规律', '与已学知识建立联系'], seed),
        formula: meta.title.includes('函数') ? 'f(x)' : meta.title.includes('向量') ? '\\vec{a}\\cdot\\vec{b}=|\\vec{a}||\\vec{b}|\\cos\\theta' : undefined,
        example: `结合${meta.chapterTitle}中的例题，说明${topic}如何应用。`,
        counterexample: '只记结论不记定义域、取值范围等限制，解题时易漏解或多解。',
      },
      {
        name: `${topic}的解题思路`,
        definition: `解决${topic}相关问题，一般步骤为：读题→建模（方程/图形/集合）→运算→检验。`,
        intuition: '高中数学重在“转化”：把陌生问题化成熟悉模型。',
        example: '完成一道含参数的基础题，讨论参数对结果的影响。',
      },
    ],
    keyPoints: [
      `准确掌握${topic}的定义`,
      '熟练运用本章公式与定理',
      '注意分类讨论与数形结合',
    ],
    typicalProblems: [
      {
        question: `【${topic}】完成一道${meta.chapterTitle}典型题。`,
        approach: '识别题型，选择公式或方法，规范书写步骤。',
        solution: '分步求解，并在最后检验答案是否满足所有条件。',
      },
      {
        question: `【${topic}】变式训练：改变条件后如何求解？`,
        approach: '对比原题与变式的差异，调整方法。',
        solution: '指出条件变化影响的步骤，给出完整解答。',
      },
    ],
    commonMistakes: [
      { mistake: '忽略定义域或取值范围', reason: '三角函数、对数、根式等题必须先确定合法范围。' },
      { mistake: '分类讨论不完整', reason: '含参数或绝对值问题要按情况逐一讨论并汇总。' },
    ],
  };
}

function buildJuniorContent(meta) {
  const topic = coreTopic(meta.title, meta.chapterTitle);
  const seed = hashSeed(meta.id);
  const a = 3 + (seed % 7);
  const b = 2 + (seed % 5);

  return {
    summary: `掌握${topic}的概念与运算法则，能在${meta.chapterTitle}情境中正确列式与推理。`.slice(0, 80),
    readingTimeMinutes: readingTime(meta.segmentId, meta.title),
    concepts: [
      {
        name: topic,
        definition: `${topic}属于${meta.chapterTitle}的重要内容，需要理解其定义、相关性质及与其他概念的联系。`,
        intuition: pick(['结合图形直观理解', '用生活例子帮助记忆', '与已学公式对比'], seed),
        formula: meta.title.includes('方程') ? 'ax+b=0' : meta.title.includes('函数') ? 'y=kx+b' : `${a}+${b}=${a + b}`,
        example: `举例说明${topic}在${meta.chapterTitle}中的具体应用。`,
        counterexample: '混淆相似概念（如系数与常数项）会导致列式错误。',
      },
      {
        name: '运算法则与推理',
        definition: `处理${topic}问题时，要遵循运算法则，每一步变形应有依据，不能随意跳步。`,
        intuition: '代数变形像天平，两边同加同减保持相等。',
        example: `计算与${topic}相关的基础例题，并写出依据。`,
      },
    ],
    keyPoints: [
      `理解${topic}的含义与表示`,
      '熟练运用本章法则',
      '解题后检验结果是否合理',
    ],
    typicalProblems: [
      {
        question: `【${topic}】计算：与${meta.chapterTitle}相关的基础题。`,
        approach: '按运算法则逐步化简。',
        solution: `按步骤书写，得 ${a + b} 或相应结果（具体数值随题而定）。`,
      },
      {
        question: `【${topic}】一次小综合应用题。`,
        approach: '设未知数或画图形，建立关系式。',
        solution: '列式→求解→检验→写答语。',
      },
    ],
    commonMistakes: [
      { mistake: '符号处理错误', reason: '去括号、移项时要变号，负号分发易错。' },
      { mistake: '忽略题目全部条件', reason: '几何题需标注已知角、边关系再推理。' },
    ],
  };
}

function buildPrimaryContent(meta) {
  const topic = coreTopic(meta.title, meta.chapterTitle);
  const seed = hashSeed(meta.id);
  const n = 2 + (seed % 8);

  return {
    summary: `通过具体情境理解${topic}，在${meta.chapterTitle}中学会观察、操作与简单应用。`.slice(0, 80),
    readingTimeMinutes: readingTime(meta.segmentId, meta.title),
    concepts: [
      {
        name: topic,
        definition: `「${topic}」是${meta.gradeTitle}${meta.chapterTitle}的学习重点，要结合实物、图形理解含义。`,
        intuition: pick(['动手摆一摆、画一画', '联系生活经验', '数形结合'], seed),
        example: `用${n}个圆片或图示表示与${topic}相关的数量关系。`,
        counterexample: '只背口诀不理解意思，换情境就不会做。',
      },
      {
        name: '数学语言表达',
        definition: '会用算式、图形或文字描述与${topic}相关的数量关系。',
        intuition: '数学是把看到的事情用数字和符号说清楚。',
        example: '看图说出一道与${topic}有关的数学故事并列式。',
      },
    ],
    keyPoints: [
      `理解${topic}的含义`,
      '能正确读写相关算式或图形',
      '在简单情境中应用所学',
    ],
    typicalProblems: [
      {
        question: `【${topic}】根据图示完成一道基础题。`,
        approach: '先观察图意，再选择加减乘除。',
        solution: '列出算式并计算，写清单位。',
      },
      {
        question: `【${topic}】解决一个生活中的小问题。`,
        approach: '把生活问题变成数学问题。',
        solution: '分析已知与未知，列式求解并口答。',
      },
    ],
    commonMistakes: [
      { mistake: '审题不仔细', reason: '没看清问的是“一共”还是“还剩”。' },
      { mistake: '计算粗心', reason: '进位、退位要标记，做完要检查。' },
    ],
  };
}

function generateBody(meta) {
  const title = meta.title;
  if (/整理|复习|小结|综合/.test(title)) return buildReviewContent(meta);
  if (/解决问题|课题|应用|实践|购物|称象|搭配|广角|推理|优化|鸽巢|植树|找次品|鸡兔/.test(title)) {
    return buildProblemSolvingContent(meta);
  }

  switch (meta.segmentId) {
    case 'university':
      return buildUniversityContent(meta);
    case 'senior':
      return buildSeniorContent(meta);
    case 'junior':
      return buildJuniorContent(meta);
    case 'primary':
    default:
      return buildPrimaryContent(meta);
  }
}

module.exports = { generateBody, readingTime, coreTopic };
