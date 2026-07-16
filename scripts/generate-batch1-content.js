/**
 * Phase 2 Batch 1 · 生成 91 个 topic JSON 内容文件
 * 运行: node scripts/generate-batch1-content.js
 * 跳过已存在: SKIP_EXISTING=1 node scripts/generate-batch1-content.js
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const CONTENT_DIR = path.join(ROOT, 'content');
const SKIP_EXISTING = process.env.SKIP_EXISTING === '1';

const BATCH1_SECTIONS = [
  ['primary-g1-up-c1-s1', '1～5的认识'],
  ['primary-g1-up-c1-s2', '比大小'],
  ['primary-g1-up-c1-s3', '第几'],
  ['primary-g1-up-c1-s4', '分与合'],
  ['primary-g1-up-c1-s5', '1～5的加、减法（加法）'],
  ['primary-g1-up-c1-s6', '1～5的加、减法（减法）'],
  ['primary-g1-up-c1-s7', '0的认识和加、减法'],
  ['primary-g1-up-c1-s8', '整理和复习'],
  ['primary-g1-up-c2-s1', '6～9的认识'],
  ['primary-g1-up-c2-s2', '6、7的组成'],
  ['primary-g1-up-c2-s3', '8、9的组成'],
  ['primary-g1-up-c2-s4', '6和7的加、减法'],
  ['primary-g1-up-c2-s5', '用加法解决问题'],
  ['primary-g1-up-c2-s6', '用减法解决问题'],
  ['primary-g1-up-c2-s7', '8和9的加、减法'],
  ['primary-g1-up-c2-s8', '用加、减法解决问题'],
  ['primary-g1-up-c2-s9', '10的认识'],
  ['primary-g1-up-c2-s10', '10的加、减法'],
  ['primary-g1-up-c2-s11', '连加、连减'],
  ['primary-g1-up-c2-s12', '加、减混合'],
  ['primary-g1-up-c2-s13', '整理和复习'],
  ['primary-g1-up-c3-s1', '认识立体图形'],
  ['primary-g1-up-c3-s2', '解决问题'],
  ['primary-g1-up-c3-s3', '拼一拼'],
  ['primary-g1-up-c4-s1', '10的再认识'],
  ['primary-g1-up-c4-s2', '11～20的认识'],
  ['primary-g1-up-c4-s3', '简单加、减法'],
  ['primary-g1-up-c4-s4', '解决问题'],
  ['primary-g1-up-c4-s5', '整理和复习'],
  ['primary-g1-up-c5-s1', '9加几'],
  ['primary-g1-up-c5-s2', '8、7、6加几'],
  ['primary-g1-up-c5-s3', '5、4、3、2加几'],
  ['primary-g1-up-c5-s4', '解决问题'],
  ['primary-g1-up-c5-s5', '逆向用加法解决问题'],
  ['primary-g1-up-c5-s6', '整理和复习'],
  ['primary-g1-up-c6-s1', '数与运算'],
  ['primary-g1-up-c6-s2', '数量关系'],
  ['primary-g1-up-c6-s3', '图形的认识'],
  ['primary-g1-down-c1-s1', '认识平面图形'],
  ['primary-g1-down-c1-s2', '图形的拼组'],
  ['primary-g1-down-c1-s3', '解决问题'],
  ['primary-g1-down-c2-s1', '十几减9'],
  ['primary-g1-down-c2-s2', '十几减8、7、6'],
  ['primary-g1-down-c2-s3', '十几减5、4、3、2'],
  ['primary-g1-down-c2-s4', '整理和复习'],
  ['primary-g1-down-c3-s1', '数数、数的组成'],
  ['primary-g1-down-c3-s2', '数的顺序、比较大小'],
  ['primary-g1-down-c3-s3', '简单的加、减法'],
  ['primary-g1-down-c3-s4', '摆一摆，想一想'],
  ['primary-g1-down-c3-s5', '整理和复习'],
  ['primary-g1-down-c4-s1', '口算加法'],
  ['primary-g1-down-c4-s2', '口算减法'],
  ['primary-g1-down-c4-s3', '整理和复习'],
  ['primary-g1-down-c5-s1', '笔算加法'],
  ['primary-g1-down-c5-s2', '笔算减法'],
  ['primary-g1-down-c5-s3', '整理和复习'],
  ['primary-g1-down-c6-s1', '求剩余'],
  ['primary-g1-down-c6-s2', '求总数'],
  ['primary-g1-down-c6-s3', '求相差数'],
  ['primary-g1-down-c7-s1', '欢乐购物街'],
  ['primary-g1-down-c8-s1', '数与运算'],
  ['primary-g1-down-c8-s2', '数量关系'],
  ['primary-g1-down-c8-s3', '图形的认识'],
  ['primary-g3-up-c1-s1', '观察简单的立体积木'],
  ['primary-g3-up-c1-s2', '根据直观图判断积木形状'],
  ['primary-g3-up-c1-s3', '长方体纸盒的展开'],
  ['primary-g3-up-c2-s1', '不含括号的混合运算'],
  ['primary-g3-up-c2-s2', '含括号的混合运算'],
  ['primary-g3-up-c2-s3', '整理和复习'],
  ['primary-g3-up-c3-s1', '毫米的认识'],
  ['primary-g3-up-c3-s2', '分米的认识'],
  ['primary-g3-up-c3-s3', '千米的认识'],
  ['primary-g3-up-c3-s4', '整理和复习'],
  ['primary-g3-up-c4-s1', '曹冲称象的故事'],
  ['primary-g3-up-c5-s1', '口算乘法'],
  ['primary-g3-up-c5-s2', '笔算乘法（不进位）'],
  ['primary-g3-up-c5-s3', '笔算乘法（进位）'],
  ['primary-g3-up-c5-s4', '有关0的乘法'],
  ['primary-g3-up-c5-s5', '整理和复习'],
  ['primary-g3-up-c6-s1', '数字编码'],
  ['primary-g3-up-c7-s1', '线段、直线、射线'],
  ['primary-g3-up-c7-s2', '角的认识与度量'],
  ['primary-g3-up-c7-s3', '整理和复习'],
  ['primary-g3-up-c8-s1', '几分之一'],
  ['primary-g3-up-c8-s2', '几分之几'],
  ['primary-g3-up-c8-s3', '分数的简单计算'],
  ['primary-g3-up-c8-s4', '整理和复习'],
  ['primary-g3-up-c9-s1', '数与运算'],
  ['primary-g3-up-c9-s2', '数量关系'],
  ['primary-g3-up-c9-s3', '图形的认识'],
  ['primary-g3-up-c10-s1', '数学广角：搭配问题'],
];

function sectionIdToContentPath(sectionId) {
  const primary = sectionId.match(/^primary-g(\d+)-(up|down)-c(\d+)-s(\d+)$/);
  if (primary) {
    return `primary/g${primary[1]}-${primary[2]}/c${primary[3]}-s${primary[4]}.json`;
  }
  return null;
}

function getDifficulty(sectionId) {
  return sectionId.startsWith('primary-g3-') ? 2 : 1;
}

function pickRelated(sectionId, allIds) {
  const m = sectionId.match(/^(.*-c\d+)-s(\d+)$/);
  if (!m) return [];
  const prefix = m[1];
  const cur = parseInt(m[2], 10);
  const siblings = allIds
    .filter((id) => id.startsWith(`${prefix}-s`) && id !== sectionId)
    .sort((a, b) => parseInt(a.match(/-s(\d+)$/)[1], 10) - parseInt(b.match(/-s(\d+)$/)[1], 10));

  if (siblings.length >= 2) {
    const scored = siblings.map((id) => ({
      id,
      dist: Math.abs(parseInt(id.match(/-s(\d+)$/)[1], 10) - cur),
    }));
    scored.sort((a, b) => a.dist - b.dist);
    const count = Math.min(3, siblings.length);
    return scored.slice(0, count).map((s) => s.id);
  }

  const gradeMatch = sectionId.match(/^(primary-g\d+-(?:up|down))/);
  if (!gradeMatch) return siblings.slice(0, 2);
  const gradePrefix = gradeMatch[1];
  const chapterNum = parseInt(sectionId.match(/-c(\d+)-s/)[1], 10);
  const gradeSections = allIds
    .filter((id) => id.startsWith(gradePrefix) && id !== sectionId)
    .map((id) => ({
      id,
      dist: Math.abs(parseInt(id.match(/-c(\d+)-s/)[1], 10) - chapterNum),
    }))
    .sort((a, b) => a.dist - b.dist || a.id.localeCompare(b.id));
  const count = Math.min(3, Math.max(2, gradeSections.length));
  return gradeSections.slice(0, count).map((s) => s.id);
}

function buildTopic(id, title, body, relatedTopics) {
  return {
    id,
    title,
    level: 'topic',
    parentSection: id,
    relatedTopics,
    difficulty: getDifficulty(id),
    ...body,
  };
}

const CONTENT_BODIES = {
  'primary-g1-up-c1-s1': {
    summary: '从手指、玩具等具体事物出发，认识1到5，学会按顺序数、读、写这些数。',
    readingTimeMinutes: 7,
    concepts: [
      {
        name: '数的含义',
        definition: '1、2、3、4、5分别表示一个、两个、三个、四个、五个物体的数量。',
        intuition: '伸出一根手指是1，伸出两根是2——数就是用来表示“有多少”的符号。',
        example: '桌上有3个苹果，我们就说“有3个”，写数字3。',
        counterexample: '不能把5个苹果说成“有1个”，数字要和实际个数一样多。',
      },
      {
        name: '一一对应数数',
        definition: '数物体时，每数一个就点一个，数到最后一个对应的数就是总数。',
        intuition: '像发糖果，一人一颗，发完几颗就是几。',
        example: '数5朵花：点第一朵说1，第二朵说2……第五朵说5，一共5朵。',
        counterexample: '跳着数或重复点同一个，会数错。',
      },
    ],
    keyPoints: ['1到5每个数对应固定的个数', '数数要一一对应、不重复不遗漏', '会读会写1、2、3、4、5'],
    typicalProblems: [
      { question: '图中有几只小鸟？', approach: '从左到右一一数，最后一个数是几就是几只。', solution: '一一数得4只，答案是4。' },
      { question: '用圆片摆出数字3。', approach: '数字3表示3个，摆出3个圆片。', solution: '摆3个圆片，表示3。' },
    ],
    commonMistakes: [
      { mistake: '把4和5的写法搞混', reason: '5的圈在上方，4是开口向右，要多练习书写。' },
      { mistake: '数的时候漏数或多数', reason: '没有用手指点着数，眼睛和手指不同步。' },
    ],
  },

  'primary-g1-up-c1-s2': {
    summary: '学会用“大于、小于、等于”比较5以内数的大小，理解开口朝向大数。',
    readingTimeMinutes: 6,
    concepts: [
      {
        name: '等于',
        definition: '两个数一样多时，用“=”连接，读作“等于”。',
        intuition: '两边苹果一样多，就像天平平衡。',
        formula: '3 = 3',
        example: '3个●和3个●一样多，写 3=3。',
        counterexample: '3和4不一样多，不能写 3=4。',
      },
      {
        name: '大于与小于',
        definition: '大数在前写“>”，小数在前写“<”；开口总是朝向较大的数。',
        intuition: '符号像鳄鱼嘴，总是想吃多的那边。',
        formula: '4 > 2,\\quad 2 < 4',
        example: '5比3大，写 5>3 或 3<5。',
        counterexample: '开口不能朝向小数，2>5 是错的。',
      },
    ],
    keyPoints: ['先数清两边各有多少', '开口朝向较大的数', '同样多写等号'],
    formulas: ['>', '<', '='],
    typicalProblems: [
      { question: '比较 4 和 2 的大小。', approach: '4比2大，用>或<表示。', solution: '4 > 2（或 2 < 4）' },
      { question: '哪边多？3个★和5个★。', approach: '5比3大，5个★那边多。', solution: '5个★那边多，因为 5>3。' },
    ],
    commonMistakes: [
      { mistake: '开口方向写反', reason: '记成“尖角朝向大数”，应记“开口朝向大数”。' },
      { mistake: '没数清就比较', reason: '看图时要先数两边物体个数再比较。' },
    ],
  },

  'primary-g1-up-c1-s3': {
    summary: '理解“第几”表示顺序位置，区分“有几个”和“排第几”两种不同的数。',
    readingTimeMinutes: 7,
    concepts: [
      {
        name: '第几',
        definition: '“第几”表示物体在排列中的位置，从1开始按顺序数。',
        intuition: '排队时，你前面有几个人和你是第几个，说的是不同的事。',
        example: '▲●●● 中，●排第2、第3、第4；▲排第1。',
        counterexample: '“有3个●”说的是数量，不是“第3”。',
      },
      {
        name: '基数与序数',
        definition: '“有几个”是基数，回答总量；“第几”是序数，回答位置。',
        intuition: '基数像数钱包里几张钞票；序数像你是第几个进教室。',
        example: '5个小朋友排队，小红排第3，表示前面有2个人。',
        counterexample: '不能把“第5个”理解成“一共有5个”。',
      },
    ],
    keyPoints: ['“有几个”和“第几”意思不同', '第几从1开始数位置', '看图时要分清问的是数量还是顺序'],
    typicalProblems: [
      { question: '从左边数，排第4的是什么图形？', approach: '从左边第1个开始数到第4个。', solution: '数到第4个是●。' },
      { question: '图中有几个圆？', approach: '这是问数量，不是问第几。', solution: '数一数，共有3个圆。' },
    ],
    commonMistakes: [
      { mistake: '把“第5”当成“5个”', reason: '没看清题目问的是顺序还是总数。' },
      { mistake: '数方向搞错', reason: '题目说“从右边数”却从左边数了。' },
    ],
  },

  'primary-g1-up-c1-s4': {
    summary: '掌握5以内数的分解与合成：一个数可以分成哪两个数，两个数合起来是几。',
    readingTimeMinutes: 8,
    concepts: [
      {
        name: '分与合',
        definition: '把一个数分成两个部分叫“分”；两个部分合起来成一个数叫“合”。',
        intuition: '5块糖分给两人，一人2块一人3块，就是5的分与合。',
        formula: '5 \\text{ 分成 } 2 \\text{ 和 } 3;\\quad 2 \\text{ 和 } 3 \\text{ 合成 } 5',
        example: '4可以分成1和3，1和3可以合成4。',
        counterexample: '4不能分成2和3，因为2+3=5不等于4。',
      },
      {
        name: '有序思考',
        definition: '分解时按顺序写，如4分成1和3、2和2、3和1，不遗漏。',
        intuition: '像拆积木，先拆出最小的一块，再逐渐变大。',
        example: '3分成1和2、2和1（2和2只有一种对称分法）。',
      },
    ],
    keyPoints: ['分与合是互逆的', '分解要按顺序写全', '可以用圆片摆一摆帮助理解'],
    formulas: ['4=1+3=2+2=3+1', '5=1+4=2+3=3+2=4+1'],
    typicalProblems: [
      { question: '5可以分成几和几？', approach: '按顺序列出所有分法。', solution: '1和4、2和3、3和2、4和1。' },
      { question: '2和3合成几？', approach: '两部分合起来数总数。', solution: '2和3合成5。' },
    ],
    commonMistakes: [
      { mistake: '漏掉某种分法', reason: '没有按从小到大的顺序系统地找。' },
      { mistake: '分成两个数和不等于原数', reason: '合起来检验：两部分相加应等于总数。' },
    ],
  },

  'primary-g1-up-c1-s5': {
    summary: '在分与合基础上理解加法：把两部分合在一起，求一共有多少。',
    readingTimeMinutes: 8,
    concepts: [
      {
        name: '加法的含义',
        definition: '把两个部分合并成一个整体，求总数的运算叫加法，用“+”表示。',
        intuition: '左手2颗糖、右手1颗糖，合起来一共几颗？这就是加法。',
        formula: '2 + 1 = 3',
        example: '3个●和1个●合起来，写 3+1=4。',
        counterexample: '拿走一些是减法，不是加法。',
      },
      {
        name: '加法算式',
        definition: '加法算式写作：一部分+另一部分=总数，等号后面是合并后的结果。',
        intuition: '加法像把两堆东西倒进一个大筐里再数。',
        example: '2+3=5，读作“2加3等于5”。',
      },
    ],
    keyPoints: ['加法表示合并、增加', '想组成：知道两部分求合成', '看图先找两部分再列式'],
    formulas: ['1+1=2', '2+3=5', '4+1=5'],
    typicalProblems: [
      { question: '左边2个苹果，右边3个苹果，一共几个？', approach: '合并用加法。', solution: '2+3=5（个）' },
      { question: '填空：3+（ ）=5', approach: '想5可以分成3和几。', solution: '3+2=5，填2。' },
    ],
    commonMistakes: [
      { mistake: '把加号看成减号', reason: '没看清是“合起来”还是“去掉”。' },
      { mistake: '结果超过5还不会检查', reason: '5以内加法结果不应超过5（本题范围内）。' },
    ],
  },

  'primary-g1-up-c1-s6': {
    summary: '理解减法：从总数里去掉一部分，求还剩多少；与加法互为逆运算。',
    readingTimeMinutes: 8,
    concepts: [
      {
        name: '减法的含义',
        definition: '已知总数和其中一部分，求另一部分，用减法，符号是“-”。',
        intuition: '盘子里5块饼干，吃掉2块，还剩几块？要从5里去掉2。',
        formula: '5 - 2 = 3',
        example: '4个●去掉1个，写 4-1=3。',
        counterexample: '又来2个是加法，不是减法。',
      },
      {
        name: '减法与组成',
        definition: '算减法时可以想数的组成：从总数里分出去一部分，剩下的是另一部分。',
        intuition: '5分成2和3，从5里去掉2就剩3。',
        example: '5-3=2，因为5可以分成3和2。',
      },
    ],
    keyPoints: ['减法表示去掉、减少', '总数写在减号前面', '想组成帮助计算'],
    formulas: ['5-1=4', '4-2=2', '3-3=0'],
    typicalProblems: [
      { question: '5只鸟飞走2只，还剩几只？', approach: '从5里去掉2。', solution: '5-2=3（只）' },
      { question: '（ ）-1=3', approach: '想3和1合成4，所以被减数是4。', solution: '4-1=3，填4。' },
    ],
    commonMistakes: [
      { mistake: '把较小的数当被减数', reason: '减法要从总数里去掉，大数减小数。' },
      { mistake: '减法结果比被减数大', reason: '去掉一些后应该变少或不变，不会变多。' },
    ],
  },

  'primary-g1-up-c1-s7': {
    summary: '认识0表示“没有”，掌握0加任何数、任何数减0以及相同数相减的结果。',
    readingTimeMinutes: 7,
    concepts: [
      {
        name: '0的含义',
        definition: '0表示一个也没有，是比1更小的数，在数轴上位于1的左边。',
        intuition: '盘里本来有苹果，全吃完了，就是一个也没有，用0表示。',
        example: '盒子里0个球，表示空盒子。',
        counterexample: '0不是“没有数字”，它本身就是一个数。',
      },
      {
        name: '0的加减法',
        definition: '0加几或几加0还得几；几减0还得几；相同的数相减得0。',
        intuition: '本来没有，再来几个就是几个；全部拿走就剩0。',
        formula: '3+0=3,\\quad 3-0=3,\\quad 3-3=0',
        example: '4+0=4，4-4=0。',
      },
    ],
    keyPoints: ['0表示没有', '加0或减0结果不变', '相同数相减等于0'],
    formulas: ['n+0=n', 'n-0=n', 'n-n=0'],
    typicalProblems: [
      { question: '5+0=?', approach: '加0不变。', solution: '5+0=5' },
      { question: '3-3=?', approach: '全部去掉剩0。', solution: '3-3=0' },
    ],
    commonMistakes: [
      { mistake: '认为0加0等于1', reason: '0+0还是0，没有东西再加没有东西还是没有。' },
      { mistake: '0的书写不规范', reason: '0要写成封闭的椭圆，不是字母O。' },
    ],
  },

  'primary-g1-up-c1-s8': {
    summary: '回顾5以内数的认识、比大小、第几、分与合及加减法，形成完整知识链。',
    readingTimeMinutes: 10,
    concepts: [
      {
        name: '5以内数知识网',
        definition: '认识1～5→比较大小→理解第几→分与合→加减法，环环相扣。',
        intuition: '像搭积木，下面稳了上面才高；组成是加减法的桥梁。',
        example: '算3+2=5，可以想5分成3和2来验证。',
      },
      {
        name: '整理复习方法',
        definition: '按“认数—比较—顺序—组成—运算”顺序回顾，用圆片摆一摆、画一画巩固。',
        intuition: '把学过的内容串成一条线，比孤立记算式更牢。',
        example: '用一张表列出1～5每个数的组成和加减算式。',
      },
    ],
    keyPoints: ['分与合是5以内运算的核心', '区分“有几个”和“第几”', '加减互逆，可以互相检验'],
    formulas: ['1+4=5', '5-2=3', '3=3'],
    typicalProblems: [
      { question: '综合：4>（ ），填一个合适的数。', approach: '比4小的数有3、2、1、0。', solution: '可填3（或其他比4小的数）。' },
      { question: '综合：从左边数排第2，从右边数排第4，这一排共几人？', approach: '第2且从右数第4说明一共5人。', solution: '共5人。' },
    ],
    commonMistakes: [
      { mistake: '复习时只背算式不理解', reason: '应结合分与合和情境理解算理。' },
      { mistake: '混淆大小符号方向', reason: '复习时专门练“开口朝大数”。' },
    ],
  },
};

const { CONTENT_BODIES: BATCH1_BODIES_REST } = require('./batch1-content-bodies');
Object.assign(CONTENT_BODIES, BATCH1_BODIES_REST);

function getContentBody(id) {
  const body = CONTENT_BODIES[id];
  if (!body) {
    throw new Error(`Missing content body for ${id}`);
  }
  return body;
}

function main() {
  const allIds = BATCH1_SECTIONS.map(([id]) => id);
  let written = 0;
  let skipped = 0;

  for (const [id, title] of BATCH1_SECTIONS) {
    const relPath = sectionIdToContentPath(id);
    if (!relPath) {
      console.error(`无法解析路径: ${id}`);
      process.exit(1);
    }
    const filePath = path.join(CONTENT_DIR, relPath);
    if (SKIP_EXISTING && fs.existsSync(filePath)) {
      skipped++;
      continue;
    }
    const relatedTopics = pickRelated(id, allIds);
    const topic = buildTopic(id, title, getContentBody(id), relatedTopics);
    fs.mkdirSync(path.dirname(filePath), { recursive: true });
    fs.writeFileSync(filePath, `${JSON.stringify(topic, null, 2)}\n`, 'utf8');
    written++;
  }

  console.log(`Batch 1 内容生成完成：写入 ${written} 个文件${skipped ? `，跳过 ${skipped} 个已存在文件` : ''}。`);
  if (written + skipped !== BATCH1_SECTIONS.length) {
    console.error(`预期 ${BATCH1_SECTIONS.length} 节，实际处理 ${written + skipped} 节`);
    process.exit(1);
  }
}

main();
