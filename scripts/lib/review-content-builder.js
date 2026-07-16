/**
 * 按单元生成「整理和复习」专属内容（非通用模板）
 */
function reviewReadingTime(segmentId) {
  if (segmentId === 'university') return 18;
  if (segmentId === 'senior') return 14;
  if (segmentId === 'junior') return 12;
  return 12;
}

function stripChapterPrefix(title) {
  return title.replace(/^[一二三四五六七八九十]+[、.．]\s*/, '').trim();
}

function stripSectionLabel(title) {
  return title.replace(/\s*（极难）|\s*（困难）/g, '').trim();
}

function isReviewSection(title) {
  const t = String(title).trim();
  return /整理和复习|复习与关联|^小结$/.test(t);
}

/** 按章标题/ sibling 关键词匹配单元主题 */
const UNIT_THEMES = [
  {
    test: /圆柱|圆锥/,
    summaryTail: '串联柱体与锥体的认识、表面积与体积公式，区分易混点。',
    concept2: {
      name: '圆柱与圆锥对比',
      definition:
        '圆柱上下底面相同且平行，侧面展开是长方形；圆锥只有1个底面、1个顶点。同底等高时，圆柱体积是圆锥的3倍。',
      intuition: '圆锥像“尖顶圆柱”，把3个等底等高圆锥的水才能装满1个圆柱。',
      example: 'r=3cm、h=4cm：V圆柱=π×9×4=36π；V圆锥=12π。',
      counterexample: '圆锥体积不能直接用 πr²h，必须乘 1/3。',
    },
    formulas: [
      'V_{\\text{圆柱}}=\\pi r^2 h',
      'V_{\\text{圆锥}}=\\tfrac{1}{3}\\pi r^2 h',
      'S_{\\text{圆柱侧}}=2\\pi rh',
    ],
    keyPointsExtra: ['先判断图形再选公式', '无盖物体只算需要的面', '体积单位用 cm³、m³ 等'],
    problems: [
      {
        question: '综合：圆柱形水桶底面半径0.4m、高0.5m，最多装水多少升？',
        approach: 'V=πr²h，1m³=1000L。',
        solution: 'V=π×0.16×0.5=0.08π≈0.251(m³)≈251(L)。',
      },
      {
        question: '综合：等底等高圆柱与圆锥体积和为48cm³，各自体积？',
        approach: '体积比 3:1。',
        solution: '圆柱36cm³，圆锥12cm³。',
      },
    ],
    mistakes: [
      { mistake: '圆锥体积忘乘 1/3', reason: '记“等底等高，锥是柱的三分之一”。' },
      { mistake: '表面积漏算底面或顶面', reason: '看清题目是有盖还是无盖。' },
    ],
  },
  {
    test: /比例/,
    summaryTail: '整合比例意义、正反比例判断与应用题解法。',
    concept2: {
      name: '正比例与反比例辨析',
      definition:
        '正比例：两种量商一定（y/x=k）；反比例：两种量积一定（xy=k）。比例应用题先判断关系类型再列式。',
      intuition: '“同时变大变小”常是正比例；“一个变大另一个变小”常是反比例。',
      example: '路程一定，速度与时间成反比例；速度一定，路程与时间成正比例。',
      counterexample: '看到两个量有关不一定是正/反比例，需验证商或积是否不变。',
    },
    formulas: ['a:b=c:d \\Rightarrow ad=bc', '\\frac{x}{y}=k\\text{（正比例）}', 'xy=k\\text{（反比例）}'],
    keyPointsExtra: ['比例尺=图上距离:实际距离', '解比例先写内项积=外项积', '应用题单位要统一'],
    problems: [
      {
        question: '综合：图上8cm表示实际400km，比例尺？',
        approach: '统一单位后写比。',
        solution: '400km=40000000cm，比例尺 1:5000000。',
      },
      {
        question: '综合：每本书页数一定，本数与总页数成什么比例？',
        approach: '总页数÷本数=每本页数（一定）。',
        solution: '成正比例。',
      },
    ],
    mistakes: [
      { mistake: '比例尺前后项单位不统一', reason: '都化成 cm 或都化成 km 再写比。' },
      { mistake: '正反比例判断凭感觉', reason: '用“商一定”或“积一定”检验。' },
    ],
  },
  {
    test: /百分数/,
    summaryTail: '梳理百分数意义、互化及折扣/成数/税率/利率等应用。',
    concept2: {
      name: '百分数实际应用',
      definition: '折扣几折=售价是原价的百分之几十；成数、税率、利率都是“求一个数的百分之几”。',
      intuition: '八五折就是付原价的85%，不是减85%。',
      example: '原价200元打八折：200×80%=160（元）。',
      counterexample: '“降二成”是变为原来的80%，不是减去20元。',
    },
    formulas: ['\\text{百分数}=\\frac{\\text{部分}}{\\text{整体}}\\times100\\%', '\\text{售价}=\\text{原价}\\times\\text{折扣率}'],
    keyPointsExtra: ['分数、小数、百分数互化', '找准单位“1”', '利息=本金×利率×时间'],
    problems: [
      {
        question: '综合：商品原价500元，先降10%再升10%，现价多少？',
        approach: '两次单位“1”不同，不能认为不变。',
        solution: '500×0.9×1.1=495（元）。',
      },
      {
        question: '综合：存1000元，年利率2.5%，1年利息？',
        approach: '利息=本金×利率。',
        solution: '1000×2.5%=25（元）。',
      },
    ],
    mistakes: [
      { mistake: '把折扣当成减去的钱数', reason: '折扣是乘百分比。' },
      { mistake: '单位“1”找错', reason: '“占谁的百分之几”谁就是单位“1”。' },
    ],
  },
  {
    test: /^比$|比的应用|比的意义/,
    testChapter: /比/,
    summaryTail: '回顾比的意义、基本性质与化简，掌握按比分配。',
    concept2: {
      name: '比与除法、分数的联系',
      definition: 'a:b=a÷b=a/b（b≠0）。比的前项、后项同时乘或除以相同数，比值不变。',
      intuition: '比表示两个量的关系，如糖与水的比 2:3。',
      example: '18:24 化简：同时除以6得 3:4。',
      counterexample: '比的后项不能为0；带单位写比时单位要相同。',
    },
    formulas: ['a:b=\\frac{a}{b}', '\\text{按比分配：总份数}=a+b+\\cdots'],
    keyPointsExtra: ['化简比得到最简整数比', '按比分配先求总份数', '区分比与比值'],
    problems: [
      {
        question: '综合：把120按2:3分配，两部分各多少？',
        approach: '总份数5，每份24。',
        solution: '48 和 72。',
      },
      {
        question: '综合：男生女生比5:4，全班36人，女生多少人？',
        approach: '女生占 4/9。',
        solution: '36×4/9=16（人）。',
      },
    ],
    mistakes: [
      { mistake: '化简时只化前项或只化后项', reason: '前后项要同时乘除同数。' },
      { mistake: '比与比值混淆', reason: '比带“:”，比值是一个数。' },
    ],
  },
  {
    testChapter: /圆/,
    test: /圆/,
    summaryTail: '整合圆的特征、周长 C=2πr 与面积 S=πr² 的计算与应用。',
    concept2: {
      name: '圆的周长与面积',
      definition: '周长是围一圈的长度 C=2πr=πd；面积是圆面的大小 S=πr²。d=2r。',
      intuition: '沿圆边走一圈是周长；给圆“铺地毯”是面积。',
      example: 'r=7cm：C=14π cm，S=49π cm²。',
      counterexample: 'd与r混淆会导致两个公式都错；π 取 3.14 时计算要一致。',
    },
    formulas: ['C=2\\pi r=\\pi d', 'S=\\pi r^2'],
    keyPointsExtra: ['已知 d 先算 r=d÷2', '半圆周长=πr+2r', '环面积=大圆减小圆'],
    problems: [
      {
        question: '综合：圆形花坛直径10m，围篱笆需多长？',
        approach: '求周长 C=πd。',
        solution: 'C=10π≈31.4（m）。',
      },
      {
        question: '综合：r=5cm 的圆，面积是多少？',
        approach: 'S=πr²。',
        solution: 'S=25π≈78.5（cm²）。',
      },
    ],
    mistakes: [
      { mistake: '用直径直接代入 S=πr²', reason: '面积公式用半径 r。' },
      { mistake: '半圆面积忘除以2', reason: '半圆面积是整圆的一半。' },
    ],
  },
  {
    testChapter: /分数乘/,
    summaryTail: '梳理分数乘法意义、计算法则与“求一个数的几分之几”。',
    concept2: {
      name: '分数乘法算理',
      definition: '分数×分数：分子乘分子、分母乘分母；分数×整数：分子与整数相乘，分母不变。能约分先约分。',
      intuition: '求一个数的几分之几用乘法，如求 3/4 的 2/5 用 3/4×2/5。',
      example: '2/3×3/4=6/12=1/2；先约分 2/3×3/4=1/2。',
      counterexample: '带分数要先化成假分数再乘。',
    },
    formulas: ['\\frac{a}{b}\\times\\frac{c}{d}=\\frac{ac}{bd}', '\\frac{a}{b}\\times n=\\frac{an}{b}'],
    keyPointsExtra: ['求一个数的几分之几→乘法', '应用题找准单位“1”', '结果化成最简分数'],
    problems: [
      {
        question: '综合：一根绳长4m，用去2/5，用去多少米？',
        approach: '4×2/5。',
        solution: '8/5=1.6（m）。',
      },
      {
        question: '综合：计算 5/6×3/10。',
        approach: '先约分再乘。',
        solution: '1/4。',
      },
    ],
    mistakes: [
      { mistake: '分子分母约分对象搞错', reason: '交叉约分或先约再乘。' },
      { mistake: '带分数直接相乘', reason: '先化假分数。' },
    ],
  },
  {
    testChapter: /分数除/,
    summaryTail: '掌握分数除法与乘法的互逆关系及“包含除”应用。',
    concept2: {
      name: '分数除法法则',
      definition: '除以一个数等于乘这个数的倒数：a/b÷c/d=a/b×d/c。分数÷整数，分母乘除数或分子÷除数视情况。',
      intuition: '“除以”变“乘倒数”是核心口诀。',
      example: '3/4÷2/5=3/4×5/2=15/8。',
      counterexample: '0没有倒数，不能作除数。',
    },
    formulas: ['a\\div b=a\\times\\frac{1}{b}', '\\frac{a}{b}\\div\\frac{c}{d}=\\frac{a}{b}\\times\\frac{d}{c}'],
    keyPointsExtra: ['倒数：乘积为1的两数', '混合运算先乘除后加减', '应用题判断用乘还是除'],
    problems: [
      {
        question: '综合：3/5÷9/10=?',
        approach: '乘倒数。',
        solution: '3/5×10/9=2/3。',
      },
      {
        question: '综合：一瓶油用去2/3，还剩2L，原来多少升？',
        approach: '剩1/3对应2L。',
        solution: '2÷1/3=6（L）。',
      },
    ],
    mistakes: [
      { mistake: '除法变乘法时只倒被除数', reason: '除号后面的数取倒数。' },
      { mistake: '混合运算顺序错', reason: '先算乘除，从左到右。' },
    ],
  },
  {
    testChapter: /分数.*加|分数.*减/,
    summaryTail: '巩固通分、异分母加减与分数混合运算顺序。',
    concept2: {
      name: '异分母分数加减',
      definition: '分母不同先通分化为同分母，再加减分子；结果化成最简分数。',
      intuition: '分数单位不同不能直接加减，要先统一“分数单位”。',
      example: '1/3+1/4=4/12+3/12=7/12。',
      counterexample: '分子分母不能分别相加，如 1/2+1/3≠2/5。',
    },
    formulas: ['\\frac{a}{b}\\pm\\frac{c}{d}=\\frac{ad\\pm bc}{bd}\\text{（通分后）}'],
    keyPointsExtra: ['找最小公倍数作公分母', '带分数加减可先化假分数', '混合运算从左到右'],
    problems: [
      {
        question: '综合：5/6-1/4=?',
        approach: '通分分母12。',
        solution: '10/12-3/12=7/12。',
      },
      {
        question: '综合：1/2+1/3+1/6=?',
        approach: '通分后相加。',
        solution: '1。',
      },
    ],
    mistakes: [
      { mistake: '分子分母直接相加', reason: '必须先通分。' },
      { mistake: '结果未约分', reason: '化成最简分数。' },
    ],
  },
  {
    testChapter: /分数的意义|分数的基本/,
    summaryTail: '回顾分数意义、基本性质、约分通分与分数小数互化。',
    concept2: {
      name: '分数意义与性质',
      definition: '分数表示把单位“1”平均分成若干份，取其中的一份或几份。分子分母同乘同除非零数，分数大小不变。',
      intuition: '1/2 就是把整体平均分成2份取1份。',
      example: '3/4 表示4份里的3份；18/24=3/4（约分）。',
      counterexample: '平均分必须是等分，否则不能用分数准确表示。',
    },
    formulas: ['\\frac{a}{b}=a\\div b', '\\frac{a}{b}=\\frac{ka}{kb}(k\\neq0)'],
    keyPointsExtra: ['真分数<1，假分数≥1', '约分用公因数，通分用公倍数', '分数小数互化'],
    problems: [
      {
        question: '综合：把 12/18 约成最简分数。',
        approach: '分子分母同除以6。',
        solution: '2/3。',
      },
      {
        question: '综合：3/5 化成小数。',
        approach: '3÷5。',
        solution: '0.6。',
      },
    ],
    mistakes: [
      { mistake: '约分不彻底', reason: '一直除到互质。' },
      { mistake: '假分数化带分数出错', reason: '分子÷分母，商作整数部分。' },
    ],
  },
  {
    testChapter: /方程/,
    summaryTail: '整合用字母表示数、方程意义、解方程与列方程解应用题。',
    chainIntuition:
      '方程像天平：先用字母表示未知数，再写出左右相等的式子，最后用等式性质解出未知数——从“表示”到“列式”再到“求解”环环相扣。',
    chainExample:
      '画思维导图：中心写“简易方程”，分支写“字母表示→方程意义→解方程→应用”，每枝附一例如 x+3=8、2x=10。',
    concept2: {
      name: '列方程解应用题',
      definition: '找等量关系→设未知数→列方程→解方程→检验作答。常见关系：总数、相差、倍数、工程问题等。',
      intuition: '把题目里的等量关系“翻译”成含 x 的等式。',
      example: '苹果比梨多5个，梨x个，苹果 x+5 个；总数30：x+(x+5)=30。',
      counterexample: '设 x 时要写清 x 代表什么，单位一致。',
    },
    formulas: ['x+a=b \\Rightarrow x=b-a', 'ax=b \\Rightarrow x=b\\div a'],
    keyPointsExtra: ['等式两边同加减同乘除（除数≠0）', '移项变号', '写答语带单位'],
    problems: [
      {
        question: '综合：某数加上8等于20，求某数。',
        approach: 'x+8=20。',
        solution: 'x=12。',
      },
      {
        question: '综合：两条绳共长24m，第一条比第二条长4m，各多长？',
        approach: '设第二条x m。',
        solution: 'x+(x+4)=24，x=10；10m 与 14m。',
      },
    ],
    mistakes: [
      { mistake: '移项不变号', reason: '过等号要变号。' },
      { mistake: '等量关系找错', reason: '画线段图帮助分析。' },
    ],
  },
  {
    testChapter: /小数乘/,
    summaryTail: '复习小数乘法法则、积的近似数与运算定律推广。',
    concept2: {
      name: '小数乘法计算',
      definition: '先按整数乘法算，再看因数共有几位小数，积的小数点从左数几位；末尾0可去掉。',
      intuition: '小数乘法本质是“整数算完再点小数点”。',
      example: '1.2×0.3：12×3=36，两位小数→0.36。',
      counterexample: '小数点位置数错是最常见错误，要用箭头标注。',
    },
    formulas: ['\\text{积的小数位数}=\\text{因数小数位数之和}'],
    keyPointsExtra: ['积的近似数用“四舍五入”', '乘法分配律对小数同样适用', '验算可用交换因数'],
    problems: [
      {
        question: '综合：3.25×1.4=?',
        approach: '325×14=4550，三位小数。',
        solution: '4.55。',
      },
      {
        question: '综合：0.85×1.2 保留一位小数。',
        approach: '先精确算再保留。',
        solution: '1.0。',
      },
    ],
    mistakes: [
      { mistake: '小数点位置点错', reason: '标出因数小数位数再点积的小数点。' },
      { mistake: '近似数保留位数看错', reason: '看“保留几位”要求。' },
    ],
  },
  {
    testChapter: /小数.*除|一个数除以小数/,
    summaryTail: '掌握除数是整数/小数的除法及商的近似数、循环小数。',
    concept2: {
      name: '小数除法与循环小数',
      definition: '除数是小数时，被除数和除数同时扩大相同倍数化为整数除法；商循环时写简便形式如0.3̇。',
      intuition: '把除数变成整数，商不变。',
      example: '6.3÷0.7→63÷7=9；1÷3=0.333…记0.3̇。',
      counterexample: '被除数和除数必须乘同一个数，不能只乘一边。',
    },
    formulas: ['a\\div b=\\frac{a}{b}', '1\\div3=0.\\dot{3}'],
    keyPointsExtra: ['试商与验算', '余数处理与近似商', '循环节标记'],
    problems: [
      {
        question: '综合：4.2÷0.5=?',
        approach: '42÷5。',
        solution: '8.4。',
      },
      {
        question: '综合：1÷6 保留两位小数。',
        approach: '除到第三位再四舍五入。',
        solution: '0.17。',
      },
    ],
    mistakes: [
      { mistake: '只扩大被除数不扩大除数', reason: '同乘相同倍数。' },
      { mistake: '循环小数写错循环节', reason: '找重复出现的最短数字段。' },
    ],
  },
  {
    testChapter: /面积/,
    summaryTail: '梳理平行四边形、三角形、梯形面积及组合图形分割。',
    concept2: {
      name: '图形面积公式',
      definition: '平行四边形 S=ah；三角形 S=ah÷2；梯形 S=(上底+下底)×高÷2。组合图形分割或补形。',
      intuition: '三角形面积是等底等高平行四边形的一半。',
      example: '底6cm高4cm的三角形：S=6×4÷2=12(cm²)。',
      counterexample: '高必须是垂直于底的，不能随意选一条边当高。',
    },
    formulas: ['S_{\\parallel}=ah', 'S_{\\triangle}=ah\\div2', 'S_{\\梯形}=(a+b)h\\div2'],
    keyPointsExtra: ['单位换算 1m²=100dm²', '组合图形先分割', '半圆、扇形结合圆面积'],
    problems: [
      {
        question: '综合：梯形上底3cm、下底5cm、高4cm，面积？',
        approach: '(3+5)×4÷2。',
        solution: '16cm²。',
      },
      {
        question: '综合：长方形长8cm宽5cm，切下一个最大三角形，面积？',
        approach: '最大三角形面积=长方形一半。',
        solution: '20cm²。',
      },
    ],
    mistakes: [
      { mistake: '三角形忘除以2', reason: '口诀“底乘高除以2”。' },
      { mistake: '高与底不对应', reason: '高必须垂直于所选底。' },
    ],
  },
  {
    testChapter: /乘法口诀|表内乘|表内除/,
    summaryTail: '巩固乘法口诀与用口诀求商，熟练口算。',
    concept2: {
      name: '乘除互逆关系',
      definition: '乘法口诀既算乘法也算除法：想“三五十五”则 3×5=15，15÷3=5，15÷5=3。',
      intuition: '一个乘法口诀对应两个除法算式。',
      example: '24÷6=？想 6×4=24，得4。',
      counterexample: '不能死记硬背顺序，要理解乘除是逆运算。',
    },
    formulas: ['3\\times5=15', '15\\div3=5', '15\\div5=3'],
    keyPointsExtra: ['熟记2～9的口诀', '除法想乘法', '混合运算从左到右'],
    problems: [
      {
        question: '综合：56÷7=?',
        approach: '想七八五十六。',
        solution: '8。',
      },
      {
        question: '综合：4×6÷8=?',
        approach: '从左到右：24÷8。',
        solution: '3。',
      },
    ],
    mistakes: [
      { mistake: '口诀记混', reason: '按顺序每天练几分钟。' },
      { mistake: '除法不会想乘法', reason: '用口诀逆推。' },
    ],
  },
  {
    testChapter: /混合运算/,
    summaryTail: '区分有无括号，掌握同级运算从左到右的顺序。',
    concept2: {
      name: '运算顺序',
      definition: '有括号先算括号内；无括号先乘除后加减；同级从左到右。',
      intuition: '括号像“VIP通道”，先算里面。',
      example: '(20-8)÷3=12÷3=4；24÷4×2=6×2=12。',
      counterexample: '无括号时不能先算加法再算减法。',
    },
    formulas: ['(a+b)\\times c', 'a+b-c\\text{ 从左到右}'],
    keyPointsExtra: ['先观察有无括号', '分步计算便于检查', '混合运算写中间过程'],
    problems: [
      {
        question: '综合：(36-12)÷6=?',
        approach: '先括号内。',
        solution: '4。',
      },
      {
        question: '综合：18+12÷3=?',
        approach: '先除后加。',
        solution: '22。',
      },
    ],
    mistakes: [
      { mistake: '无括号不按左到右', reason: '同级运算从左往右。' },
      { mistake: '括号内外顺序混', reason: '先算括号内全部。' },
    ],
  },
  {
    testChapter: /退位减|20以内.*减/,
    summaryTail: '巩固破十法、想加算减及20以内退位减法口算。',
    concept2: {
      name: '退位减法策略',
      definition: '十几减几：破十法（拆被减数）或想加算减（想几加几得被减数）。',
      intuition: '13-5：3不够减5，从10里减5得5，再加3得8。',
      example: '15-7：想 7+8=15，所以 15-7=8。',
      counterexample: '个位不够减时必须向十位借1，不能硬算。',
    },
    formulas: ['13-5=8', '15-7=8'],
    keyPointsExtra: ['想加算减互为检验', '破十法画分解图', '每天口算练速度'],
    problems: [
      {
        question: '综合：14-9=?',
        approach: '想5+9=14。',
        solution: '5。',
      },
      {
        question: '综合：16-8=?',
        approach: '破十或想8+8=16。',
        solution: '8。',
      },
    ],
    mistakes: [
      { mistake: '退位借1后忘记减', reason: '十位减1后还要算个位。' },
      { mistake: '用错加法口诀', reason: '想加算减要配对正确。' },
    ],
  },
  {
    testChapter: /进位加|20以内.*加/,
    summaryTail: '熟练凑十法与20以内进位加法口算。',
    concept2: {
      name: '凑十法',
      definition: '看大数的个位，把小数拆成能与大数个位凑成10的部分和剩余部分；先凑十再加余下。',
      intuition: '9+5：把5拆成1和4，9+1=10，10+4=14。',
      example: '8+7：8+2=10，10+5=15。',
      counterexample: '拆数时要保证两部分之和等于原数。',
    },
    formulas: ['9+5=14', '8+7=15'],
    keyPointsExtra: ['凑十优先', '加数交换位置结果不变', '用减法验算加法'],
    problems: [
      {
        question: '综合：9+6=?',
        approach: '9+1+5=15。',
        solution: '15。',
      },
      {
        question: '综合：7+8=?',
        approach: '7+3+5=15。',
        solution: '15。',
      },
    ],
    mistakes: [
      { mistake: '凑十后忘记加剩余', reason: '10+剩余部分。' },
      { mistake: '拆数错误', reason: '检查两部分是否还原原数。' },
    ],
  },
  {
    testChapter: /5以内|6～10|10以内|11～20|100以内/,
    summaryTail: '串讲认数、比较、组成与加减法的联系。',
    concept2: {
      name: '数的组成与运算',
      definition: '认识数→比大小→第几→分与合→加减法，组成是加减法的桥梁。',
      intuition: '会分合就会算加减，如 7分成3和4 则 7-3=4。',
      example: '8可以分成5和3，所以 8-5=3，5+3=8。',
      counterexample: '“第几”表示顺序，与“有几个”含义不同。',
    },
    formulas: ['3+2=5', '5-2=3'],
    keyPointsExtra: ['区分几个与第几', '分与合表要熟', '加减互逆可验算'],
    problems: [
      {
        question: '综合：5>（ ），填一个合适的数。',
        approach: '比5小的整数。',
        solution: '可填4（或0～4）。',
      },
      {
        question: '综合：8分成3和几？8-3=?',
        approach: '想组成。',
        solution: '5；8-3=5。',
      },
    ],
    mistakes: [
      { mistake: '混淆“几个”和“第几”', reason: '第几带顺序，几个是总量。' },
      { mistake: '组成记忆不全', reason: '制作组成表每天看。' },
    ],
  },
  {
    testChapter: /长方体|正方体/,
    summaryTail: '回顾长方体、正方体表面积与体积公式及单位换算。',
    concept2: {
      name: '表面积与体积',
      definition: '长方体 V=abh，S=2(ab+ah+bh)；正方体 V=a³，S=6a²。1dm³=1000cm³。',
      intuition: '体积是占空间大小，表面积是所有面的面积之和。',
      example: '长4宽3高2：V=24cm³；S=2(12+8+6)=52cm²。',
      counterexample: '无盖鱼缸不算顶面面积。',
    },
    formulas: ['V=abh', 'V=a^3', '1\\,\\text{m}^3=1000\\,\\text{dm}^3'],
    keyPointsExtra: ['棱长总和=(a+b+c)×4', '拼切后体积不变表面积变', '单位换算进率1000'],
    problems: [
      {
        question: '综合：正方体棱长5cm，体积与表面积？',
        approach: 'V=a³，S=6a²。',
        solution: 'V=125cm³，S=150cm²。',
      },
      {
        question: '综合：无盖长方体水箱长6dm宽4dm高5dm，需刷漆面积？',
        approach: '缺顶面。',
        solution: '6×4+2(6×5+4×5)=24+100=124(dm²)。',
      },
    ],
    mistakes: [
      { mistake: '表面积漏算某个面', reason: '数清楚有几个面。' },
      { mistake: '体积与表面积单位混淆', reason: '体积 cm³，面积 cm²。' },
    ],
  },
  {
    testChapter: /负数/,
    summaryTail: '理解负数意义、数轴表示及正负数的大小比较。',
    concept2: {
      name: '负数与数轴',
      definition: '0既不是正数也不是负数；数轴上右边大于左边；-3<-1<0<2。',
      intuition: '零下温度、地下楼层、欠债用负数表示。',
      example: '-5°C 比 -2°C 更冷；-5<-2。',
      counterexample: '两个负数比较，绝对值大的反而更小。',
    },
    formulas: ['\\text{相反数：}a\\text{ 与 }-a', '-(-3)=3'],
    keyPointsExtra: ['正数>0>负数', '数轴上距离原点越远绝对值越大', '温差=高温度-低温度'],
    problems: [
      {
        question: '综合：比较 -4 和 -1 的大小。',
        approach: '数轴上-4在左。',
        solution: '-4<-1。',
      },
      {
        question: '综合：海拔-30m与-50m哪个更高？',
        approach: '-30>-50。',
        solution: '-30m 更高。',
      },
    ],
    mistakes: [
      { mistake: '认为-5比-2大', reason: '负数绝对值越大数值越小。' },
      { mistake: '忘记写负号', reason: '零下、低于海平面要带“-”。' },
    ],
  },
];

function findTheme(chapterTitle, siblingTitles) {
  const chapter = stripChapterPrefix(chapterTitle);
  const blob = `${chapter} ${siblingTitles.join(' ')}`;
  for (const theme of UNIT_THEMES) {
    const chapterOk = theme.testChapter ? theme.testChapter.test(chapter) : false;
    const blobOk = theme.test ? theme.test.test(blob) : false;
    if (chapterOk || blobOk) return theme;
  }
  return null;
}

function buildChainIntuition(chapterTitle, siblingTitles, theme) {
  if (theme?.chainIntuition) return theme.chainIntuition;

  const chapter = stripChapterPrefix(chapterTitle);
  const blob = `${chapter} ${siblingTitles.join(' ')}`;

  const rules = [
    {
      test: /方程|字母表示数/,
      intuition:
        '方程像天平：先用字母表示未知数，再写出左右相等的式子，最后用等式性质解出未知数——从“表示”到“列式”再到“求解”环环相扣。',
    },
    {
      test: /圆柱|圆锥/,
      intuition:
        '先认识底面、高、侧面，再算表面积，最后算体积；圆锥体积是同底等高圆柱的⅓，四步由浅入深。',
    },
    {
      test: /比例|百分数|^比$/,
      intuition:
        '先理解意义（比、比例、百分数各是什么），再掌握性质与互化，最后才能正确解应用题——不能跳过中间步骤直接套公式。',
    },
    {
      test: /分数乘|分数除|分数.*加/,
      intuition:
        '分数运算先巩固意义与性质，再练计算法则，最后做应用题；乘除与加减的规则不同，复习时要分块对比。',
    },
    {
      test: /小数乘|小数.*除|小数.*加/,
      intuition:
        '小数运算的关键是“点的位置”和“单位1”；先掌握意义与性质，再练对齐小数点或化整数除法，最后做应用。',
    },
    {
      test: /乘法口诀|表内乘|表内除|求商/,
      intuition:
        '乘法和除法是“一对”：会算 3×4=12，就要会想 12÷3=4；口诀是桥梁，复习时成对记忆。',
    },
    {
      test: /混合运算/,
      intuition:
        '混合运算像交通规则：括号优先，再乘除后加减，同级从左到右——顺序错了结果就错。',
    },
    {
      test: /面积|周长|圆/,
      intuition:
        '图形计算先认图形、记公式，再练代入计算；周长是“围一圈的长度”，面积是“铺满的大小”，二者不可混。',
    },
    {
      test: /因数|倍数|质数|分数的意义/,
      intuition:
        '数的认识由整到分：先整除与因数倍数，再分数意义，最后性质与运算——后面都建立在“平均分”的理解上。',
    },
    {
      test: /观察物体|图形|对称|平移|旋转/,
      intuition:
        '空间想象要“动脑子看”：从不同方向观察、想象旋转平移后的样子，再对照原图检验。',
    },
    {
      test: /统计|折线|条形|扇形/,
      intuition:
        '统计复习抓三点：怎么收集整理、选哪种图、从图里读出什么信息——图表是数据的“翻译”。',
    },
    {
      test: /5以内|6～10|10以内|11～20|100以内|退位|进位/,
      intuition:
        '数的运算像搭台阶：认数→组成/分解→算式→应用题，缺了“组成”加减法就容易卡壳。',
    },
    {
      test: /复习与关联/,
      intuition:
        '整册复习像拼图：每个单元是一块，要看到块与块之间的连接（如分数、小数、百分数其实都在表示“部分与整体”）。',
    },
  ];

  for (const rule of rules) {
    if (rule.test.test(blob) || rule.test.test(chapter)) return rule.intuition;
  }

  if (siblingTitles.length >= 2) {
    return `本单元从「${siblingTitles[0]}」学到「${siblingTitles[siblingTitles.length - 1]}」，前面是后面基础；复习时逐节自测，哪节卡壳就回那一节重学。`;
  }
  return `围绕「${chapter}」逐节回顾，每节至少独立完成一道典型题，确认会算、会讲算理。`;
}

function buildChainExample(chapterTitle, siblingTitles, theme) {
  const chapter = stripChapterPrefix(chapterTitle);
  if (theme?.chainExample) return theme.chainExample;
  if (/方程|字母/.test(chapter + siblingTitles.join(''))) {
    return '画思维导图：中心写“简易方程”，分支写“字母表示→方程意义→解方程→应用”，每枝附一个例子如 x+3=8。';
  }
  if (/圆柱|圆锥/.test(chapter)) {
    return '思维导图中心写“圆柱与圆锥”，分支列出 V=πr²h、V=⅓πr²h 及表面积公式，标注“圆锥=⅓圆柱”。';
  }
  return `以「${chapter}」为中心画思维导图，每个分支写一节标题、核心公式或方法，并各举一个数字例子。`;
}

function buildKnowledgeChainConcept(chapterTitle, siblingTitles, theme) {
  const chapter = stripChapterPrefix(chapterTitle);
  const items = siblingTitles.map((t, i) => `${i + 1}. ${t}`).join('；');
  return {
    name: `「${chapter}」知识串讲`,
    definition: `本单元共 ${siblingTitles.length} 节：${items}。复习时按顺序回忆每节的核心概念、公式与典型题型，再画思维导图串联。`,
    intuition: buildChainIntuition(chapterTitle, siblingTitles, theme),
    example: buildChainExample(chapterTitle, siblingTitles, theme),
    counterexample: '只翻课本不做题，无法发现哪一节还薄弱。',
  };
}

function buildDefaultProblems(chapterTitle, siblingTitles) {
  const chapter = stripChapterPrefix(chapterTitle);
  const focus = siblingTitles.slice(-2).join('、') || chapter;
  return [
    {
      question: `【${chapter}】综合：说出「${focus}」与前面内容的联系，各举一题。`,
      approach: '回顾各节标题，找出前后依赖关系。',
      solution: `写出两节之间的知识递进（如先学${siblingTitles[0] || '概念'}再学${siblingTitles[siblingTitles.length - 1] || '应用'}），并各列一道例题。`,
    },
    {
      question: `【${chapter}】自测：完成一道涵盖本单元至少两节内容的综合题。`,
      approach: '选取需2步以上、跨知识点的小题。',
      solution: '分步书写，每步注明依据的节标题或公式。',
    },
  ];
}

function buildDefaultMistakes(chapterTitle, siblingTitles) {
  const chapter = stripChapterPrefix(chapterTitle);
  return [
    {
      mistake: `复习「${chapter}」时只看不练`,
      reason: '应对每节至少做1道典型题，尤其是' + (siblingTitles[siblingTitles.length - 1] || '最后一节') + '。',
    },
    {
      mistake: '各节知识孤立记忆',
      reason: `用表格列出：${siblingTitles.slice(0, 3).join('、')}等节的核心公式/方法，对比异同。`,
    },
  ];
}

/**
 * @param {object} meta
 * @param {string} meta.chapterTitle
 * @param {string} meta.gradeTitle
 * @param {string} meta.segmentId
 * @param {string[]} siblingTitles - 同章非复习节标题
 */
function buildUnitReviewContent(meta, siblingTitles) {
  const chapter = stripChapterPrefix(meta.chapterTitle);
  const cleanSiblings = siblingTitles.map(stripSectionLabel).filter(Boolean);
  const theme = findTheme(meta.chapterTitle, cleanSiblings);
  const topicsBrief =
    cleanSiblings.length <= 4
      ? cleanSiblings.join('、')
      : `${cleanSiblings.slice(0, 3).join('、')}等${cleanSiblings.length}节`;

  const summary = theme
    ? `回顾「${chapter}」：${topicsBrief}。${theme.summaryTail}`
    : `回顾「${chapter}」单元各节（${topicsBrief}），按学习顺序梳理概念、公式与典型题，查漏补缺。`;

  const concept1 = buildKnowledgeChainConcept(meta.chapterTitle, cleanSiblings, theme);
  const concept2 = theme?.concept2 || {
    name: '单元易混点对比',
    definition: `针对「${cleanSiblings[cleanSiblings.length - 1] || chapter}」与前面各节的联系，整理容易混淆的概念、公式或解题步骤。`,
    intuition: '把相似的内容放一起比一比，差异就清楚了。',
    example: `列表对比本单元 ${Math.min(2, cleanSiblings.length)} 个相关概念的定义与适用条件。`,
    counterexample: '只背结论不对比条件，变式题容易用错方法。',
  };

  const keyPoints = [
    ...(theme?.reviewKeyPoints ||
      cleanSiblings.slice(0, 4).map((t) => {
        const short = t.length > 12 ? t.slice(0, 12) + '…' : t;
        return `「${short}」：能说出核心方法并各做1题`;
      })),
    ...(theme?.keyPointsExtra || ['按目录顺序逐节回顾', '整理错题与易混点']),
  ].slice(0, 6);

  const body = {
    summary: summary.slice(0, 120),
    readingTimeMinutes: reviewReadingTime(meta.segmentId),
    concepts: [concept1, concept2],
    keyPoints,
    typicalProblems: theme?.problems || buildDefaultProblems(meta.chapterTitle, cleanSiblings),
    commonMistakes: theme?.mistakes || buildDefaultMistakes(meta.chapterTitle, cleanSiblings),
  };

  if (theme?.formulas?.length) {
    body.formulas = theme.formulas;
  }

  return body;
}

/** 册末「复习与关联」：按同册其他章标题汇总 */
function buildGradeReviewContent(meta, chapterTitlesInGrade) {
  const grade = meta.gradeTitle || '';
  const chapters = chapterTitlesInGrade.map(stripChapterPrefix);
  const brief = chapters.slice(0, 6).join('、') + (chapters.length > 6 ? '等' : '');

  return {
    summary: `系统回顾${grade}主要单元（${brief}），串联数与运算、图形与测量、统计与应用等模块。`.slice(
      0,
      120,
    ),
    readingTimeMinutes: reviewReadingTime(meta.segmentId),
    concepts: [
      {
        name: `${grade}知识网络`,
        definition: `本册主要单元包括：${chapters.map((c, i) => `${i + 1}. ${c}`).join('；')}。复习时按单元模块分块，再跨单元找联系（如分数与小数、图形与面积）。`,
        intuition: '整册像一张网，每个单元是一个结点，复习要看到结点之间的线。',
        example: '绘制本册知识地图：每个单元写1个核心公式或方法，用箭头标出先后关系。',
      },
      {
        name: '综合应用与查漏补缺',
        definition: '选取各单元代表性题目混合练习，标记薄弱单元回课本重学；错题按单元分类整理。',
        intuition: '模拟“期末复习”：不按章节顺序，随机抽题检验真实掌握度。',
        example: '每个单元自选1道易错题，汇总成“本册易错TOP10”清单。',
        counterexample: '只做某一单元的题不代表全册掌握，要覆盖各模块。',
      },
    ],
    keyPoints: chapters.slice(0, 5).map((c) => `「${c}」：能说出1个核心知识点`),
    typicalProblems: [
      {
        question: `【${grade}】综合：从本册选两个不同单元的知识出一道两步应用题。`,
        approach: '明确每一步属于哪个单元的方法。',
        solution: '写出题目、分步解答，并标注单元名称。',
      },
      {
        question: `【${grade}】自评：列出本册最薄弱的两处及改进计划。`,
        approach: '回顾错题本与课堂笔记。',
        solution: '写出薄弱点、错因、计划练习的题型。',
      },
    ],
    commonMistakes: [
      { mistake: '期末复习只刷难题忽略基础', reason: '基础概念和计算占分比例高。' },
      { mistake: '各单元孤立复习无联系', reason: '如分数、小数、百分数、比可以一起对比。' },
    ],
  };
}

function buildReviewContent(meta, options = {}) {
  let { siblingTitles = [], gradeChapterTitles = [] } = options;

  if (/复习与关联/.test(meta.chapterTitle) && gradeChapterTitles.length) {
    return buildGradeReviewContent(meta, gradeChapterTitles);
  }

  if (siblingTitles.length === 0) {
    siblingTitles = ['本单元各节'];
  }

  return buildUnitReviewContent(meta, siblingTitles);
}

module.exports = {
  buildReviewContent,
  buildUnitReviewContent,
  buildGradeReviewContent,
  isReviewSection,
  stripSectionLabel,
  stripChapterPrefix,
};
