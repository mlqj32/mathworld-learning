/**
 * Phase 2 Batch 1 · 内容正文（第2部分，83个小节）
 * 与 generate-batch1-content.js 中前8节合并使用
 */
const CONTENT_BODIES = {
  'primary-g1-up-c2-s1': {
    summary: '在5的基础上继续认识6、7、8、9，学会按顺序读写，理解每个数比前一个数多1。',
    readingTimeMinutes: 7,
    concepts: [
      {
        name: '6～9的读写',
        definition: '6、7、8、9分别表示六个、七个、八个、九个物体的数量，按5、6、7、8、9顺序排列。',
        intuition: '数手指时，5之后继续数就是6、7、8、9，每多数一个，数就变大1。',
        example: '一排有8个圆片，从1数到8，最后一个数是8，说明有8个。',
        counterexample: '不能把9写成6，数字要和实际个数一致。',
      },
      {
        name: '相邻数',
        definition: '一个数的前一个数比它小1，后一个数比它大1，这两个数叫相邻数。',
        intuition: '像楼梯，站在7级，上面是8级，下面是6级。',
        example: '7的相邻数是6和8，因为6+1=7，7+1=8。',
        counterexample: '6和8不是5的相邻数，5的相邻数是4和6。',
      },
    ],
    keyPoints: ['6～9按顺序排列，后一个比前一个大1', '会正确读写6、7、8、9', '能说出每个数的相邻数'],
    typicalProblems: [
      { question: '比7大1的数是几？', approach: '7的后一个相邻数。', solution: '比7大1是8。' },
      { question: '从5数到9，5后面的四个数是什么？', approach: '按顺序往后数。', solution: '6、7、8、9。' },
    ],
    commonMistakes: [
      { mistake: '6和9的书写方向搞混', reason: '6的圈在下面，9的圈在上面，书写时要分清。' },
      { mistake: '数到9后不知道下一个是10', reason: '9是9以内最大的数，再多数1就是10。' },
    ],
  },

  'primary-g1-up-c2-s2': {
    summary: '掌握6和7的分解与合成，知道一个数可以分成哪两个部分，两部分合起来是几。',
    readingTimeMinutes: 8,
    concepts: [
      {
        name: '6的组成',
        definition: '6可以分成1和5、2和4、3和3、4和2、5和1，这些分法合起来都等于6。',
        intuition: '6块积木分给两人，一人拿1块另一人拿5块，就是6分成1和5。',
        formula: '6=1+5=2+4=3+3=4+2=5+1',
        example: '6分成2和4，2和4合成6。',
        counterexample: '6不能分成2和3，因为2+3=5不等于6。',
      },
      {
        name: '7的组成',
        definition: '7可以分成1和6、2和5、3和4、4和3、5和2、6和1。',
        intuition: '按顺序找分法，先分1，再分2……不会漏掉。',
        formula: '7=1+6=2+5=3+4=4+3=5+2=6+1',
        example: '7分成3和4，3和4合成7。',
      },
    ],
    keyPoints: ['6和7的分与合要按顺序写全', '分与合互为逆运算', '可以用圆片摆一摆验证'],
    formulas: ['6=1+5=2+4=3+3', '7=1+6=2+5=3+4'],
    typicalProblems: [
      { question: '6可以分成几和几？', approach: '按顺序列出所有分法。', solution: '1和5、2和4、3和3、4和2、5和1。' },
      { question: '3和4合成几？', approach: '两部分合起来数总数。', solution: '3和4合成7。' },
    ],
    commonMistakes: [
      { mistake: '漏掉3和3这种对称分法', reason: '6分成3和3只有一种写法，不能漏。' },
      { mistake: '分成两个数相加不等于原数', reason: '每次分完要检验：两部分相加应等于总数。' },
    ],
  },

  'primary-g1-up-c2-s3': {
    summary: '掌握8和9的分解与合成，系统列出所有分法，为8、9的加减法口算打下基础。',
    readingTimeMinutes: 8,
    concepts: [
      {
        name: '8的组成',
        definition: '8可以分成1和7、2和6、3和5、4和4、5和3、6和2、7和1。',
        intuition: '8颗糖分给两人，先想一人1颗另一人7颗，再想一人2颗另一人6颗……',
        formula: '8=1+7=2+6=3+5=4+4=5+3=6+2=7+1',
        example: '8分成5和3，5和3合成8。',
      },
      {
        name: '9的组成',
        definition: '9可以分成1和8、2和7、3和6、4和5、5和4、6和3、7和2、8和1。',
        intuition: '9的分法比8多一种，按顺序找就不会乱。',
        formula: '9=1+8=2+7=3+6=4+5=5+4=6+3=7+2=8+1',
        example: '9分成4和5，4和5合成9。',
      },
    ],
    keyPoints: ['8和9的组成要系统列出', '4和4、5和5是对称分法', '组成是算加减法的工具'],
    formulas: ['8=3+5=4+4', '9=4+5=3+6'],
    typicalProblems: [
      { question: '8分成3和几？', approach: '想8可以分成3和几。', solution: '8分成3和5。' },
      { question: '2和7合成几？', approach: '两部分合起来。', solution: '2和7合成9。' },
    ],
    commonMistakes: [
      { mistake: '9的分法写不全', reason: '没有按1、2、3……的顺序系统地找。' },
      { mistake: '混淆8和9的组成', reason: '可以分别做组成表，对比记忆。' },
    ],
  },

  'primary-g1-up-c2-s4': {
    summary: '利用6、7的组成计算6和7的加减法，理解“想组成”的口算方法。',
    readingTimeMinutes: 8,
    concepts: [
      {
        name: '6的加减法',
        definition: '6的加法：两部分合起来；6的减法：从6里去掉一部分求剩余。',
        intuition: '算6-2时，想6分成2和几，剩下就是4。',
        formula: '6-2=4,\\quad 3+3=6',
        example: '6-4=2，因为6可以分成4和2。',
        counterexample: '6-7没有意义，不能从6里去掉7。',
      },
      {
        name: '7的加减法',
        definition: '7的加减法同样利用组成：加法想合成，减法想分成。',
        intuition: '算4+3时，想4和3合成7。',
        formula: '4+3=7,\\quad 7-5=2',
        example: '7-3=4，想7分成3和4。',
      },
    ],
    keyPoints: ['加法想合成，减法想分成', '6和7的加减法结果不超过7', '看图列式先找总数和部分'],
    formulas: ['6-1=5', '7-4=3', '2+4=6', '5+2=7'],
    typicalProblems: [
      { question: '6-3=?', approach: '想6分成3和几。', solution: '6-3=3。' },
      { question: '4+3=?', approach: '想4和3合成几。', solution: '4+3=7。' },
    ],
    commonMistakes: [
      { mistake: '减法结果比被减数大', reason: '去掉一些后应该变少，要检查是否合理。' },
      { mistake: '不会用组成来算', reason: '先背熟6、7的组成，再练口算。' },
    ],
  },

  'primary-g1-up-c2-s5': {
    summary: '学会从生活情境中找出加法问题，理解“合起来”“又来了”等关键词，正确列加法算式。',
    readingTimeMinutes: 8,
    concepts: [
      {
        name: '加法应用题',
        definition: '把两个数量合并成一个总数的问题，用加法解决，关键词有“一共”“合起来”“又来了”等。',
        intuition: '原来有一些，又来了一些，问现在有多少，就是把两部分合在一起。',
        example: '树上有3只鸟，又飞来2只，现在有几只？3+2=5（只）。',
        counterexample: '“飞走了2只”是减法，不是加法。',
      },
      {
        name: '列式步骤',
        definition: '先读题找两部分，再写算式，最后计算并写单位。',
        intuition: '像讲故事：先有什么，再有什么，合起来多少。',
        example: '小明有4支铅笔，小华有2支，他们一共有几支？4+2=6（支）。',
      },
    ],
    keyPoints: ['找清题目中的两部分', '合并问题用加法', '答案要带单位'],
    typicalProblems: [
      { question: '盒子里有5个球，又放进3个，现在有几个？', approach: '合并，用加法。', solution: '5+3=8（个）' },
      { question: '左边3朵花，右边4朵花，一共几朵？', approach: '两部分合起来。', solution: '3+4=7（朵）' },
    ],
    commonMistakes: [
      { mistake: '把加法题列成减法', reason: '没看清是“合起来”还是“去掉”。' },
      { mistake: '漏写单位', reason: '应用题答案要写清楚是几只、几朵等。' },
    ],
  },

  'primary-g1-up-c2-s6': {
    summary: '学会从情境中识别减法问题，理解“还剩”“飞走了”等含义，正确列减法算式。',
    readingTimeMinutes: 8,
    concepts: [
      {
        name: '减法应用题',
        definition: '已知总数和去掉的一部分，求还剩多少，用减法，关键词有“还剩”“飞走”“拿走”等。',
        intuition: '盘子里有一些，吃掉或拿走一些，问还剩多少，要从总数里去掉。',
        formula: '5-2=3',
        example: '有6个苹果，吃掉2个，还剩几个？6-2=4（个）。',
        counterexample: '“又来了3个”是加法，不是减法。',
      },
      {
        name: '被减数与减数',
        definition: '减法算式中，总数（原来的量）是被减数，去掉的量是减数，结果是差。',
        intuition: '被减数是“原来有多少”，减数是“去掉了多少”。',
        example: '7-3=4中，7是被减数，3是减数，4是差。',
      },
    ],
    keyPoints: ['从总数里去掉一部分用减法', '被减数是原来的总数', '答案要带单位'],
    typicalProblems: [
      { question: '8只蝴蝶，飞走3只，还剩几只？', approach: '从8里去掉3。', solution: '8-3=5（只）' },
      { question: '有7本书，借走2本，还剩几本？', approach: '7减去2。', solution: '7-2=5（本）' },
    ],
    commonMistakes: [
      { mistake: '把较小的数当被减数', reason: '减法要从总数（较大的数）里去掉一部分。' },
      { mistake: '混淆加法和减法情境', reason: '看是“增加/合并”还是“减少/去掉”。' },
    ],
  },

  'primary-g1-up-c2-s7': {
    summary: '利用8、9的组成熟练计算8和9的加减法，掌握全部9以内口算。',
    readingTimeMinutes: 9,
    concepts: [
      {
        name: '8的加减法',
        definition: '8的加法求合成，8的减法想8分成几和几，去掉一部分求剩余。',
        intuition: '算8-5时，想8分成5和3，答案是3。',
        formula: '8-5=3,\\quad 4+4=8',
        example: '3+5=8，想3和5合成8。',
      },
      {
        name: '9的加减法',
        definition: '9的加减法同样利用组成，9是9以内最大的数。',
        intuition: '算9-6时，想9分成6和3。',
        formula: '9-6=3,\\quad 5+4=9',
        example: '9-2=7，想9分成2和7。',
      },
    ],
    keyPoints: ['8、9的加减法想组成', '9以内加减法要熟练', '减法被减数不能小于减数'],
    formulas: ['8-3=5', '9-4=5', '6+3=9', '2+7=9'],
    typicalProblems: [
      { question: '9-5=?', approach: '想9分成5和4。', solution: '9-5=4。' },
      { question: '6+2=?', approach: '想6和2合成8。', solution: '6+2=8。' },
    ],
    commonMistakes: [
      { mistake: '8和9的组成不熟导致算错', reason: '先背熟组成再练口算。' },
      { mistake: '加减法混淆', reason: '加法合并变多，减法去掉变少。' },
    ],
  },

  'primary-g1-up-c2-s8': {
    summary: '综合运用加法和减法解决8、9范围内的实际问题，学会判断该用哪种运算。',
    readingTimeMinutes: 9,
    concepts: [
      {
        name: '选择运算',
        definition: '合并、增加用加法；去掉、比较剩余用减法，要根据情境判断。',
        intuition: '问“一共多少”想加法，问“还剩多少”想减法。',
        example: '有7个气球，又买来2个，现在有几个？加法：7+2=9。',
        counterexample: '问“多多少”可能是减法求差，要看具体情境。',
      },
      {
        name: '图文结合',
        definition: '有的题有图，要先看图数清数量，再对照文字列式。',
        intuition: '图帮助你看清原来有多少、变化了多少。',
        example: '图上5个●，又画了3个，一共8个，列式5+3=8。',
      },
    ],
    keyPoints: ['先读懂题意再选运算', '加法和减法情境要区分', '列式后检查结果是否合理'],
    typicalProblems: [
      { question: '停车场有8辆车，开走3辆，还剩几辆？', approach: '去掉，减法。', solution: '8-3=5（辆）' },
      { question: '小红有4本书，小明有5本，两人一共几本？', approach: '合并，加法。', solution: '4+5=9（本）' },
    ],
    commonMistakes: [
      { mistake: '见数字就加或就减', reason: '必须理解题意，不能只看数字。' },
      { mistake: '结果超过实际可能', reason: '比如减法结果不能比被减数大。' },
    ],
  },

  'primary-g1-up-c2-s9': {
    summary: '认识10这个数，理解10是9加1的结果，也是两个5组成，学会读写10。',
    readingTimeMinutes: 7,
    concepts: [
      {
        name: '10的含义',
        definition: '10表示十个物体的数量，是9后面紧接着的数，也是目前学过的最大的一位数。',
        intuition: '双手十指张开，正好十个，就是10。',
        example: '一捆10根小棒，表示10。',
        counterexample: '10不是两个数字分开写，而是写成一个数10。',
      },
      {
        name: '10的组成',
        definition: '10可以分成1和9、2和8……9和1，也可以看成两个5合成10。',
        intuition: '10像满格了，9再加1就满成10；也可以左手5右手5合起来是10。',
        formula: '10=5+5,\\quad 10=1+9=2+8=\\cdots=9+1',
        example: '10分成5和5，5和5合成10。',
      },
    ],
    keyPoints: ['10是9的下一个数', '10可以看成两个5', '10的写法是1和0'],
    formulas: ['10=5+5', '9+1=10'],
    typicalProblems: [
      { question: '9再添1是几？', approach: '9的后一个数。', solution: '9再添1是10。' },
      { question: '10可以分成5和几？', approach: '想10的组成。', solution: '10分成5和5。' },
    ],
    commonMistakes: [
      { mistake: '把10写成01或1和0分开', reason: '10是一个两位数，先写1再写0。' },
      { mistake: '认为10比9小', reason: '10在9的后面，比9大。' },
    ],
  },

  'primary-g1-up-c2-s10': {
    summary: '掌握10的加减法，理解10加几、几加10以及10减几的口算规律。',
    readingTimeMinutes: 8,
    concepts: [
      {
        name: '10的加法',
        definition: '10加几得十几，几加10也得十几，如10+3=13，7+10=17（本课范围内主要是10加几得10）。',
        intuition: '10已经满了，10加0还是10；利用组成算10以内的加减。',
        formula: '7+3=10,\\quad 10-7=3',
        example: '4+6=10，想4和6合成10。',
      },
      {
        name: '10的减法',
        definition: '从10里去掉几，想10可以分成几和几，如10-4=6。',
        intuition: '10减几，想10的组成。',
        formula: '10-3=7,\\quad 10-10=0',
        example: '10-6=4，因为10分成6和4。',
      },
    ],
    keyPoints: ['10的加减法想组成', '10减几得几要熟练', '10-10=0，10-0=10'],
    formulas: ['1+9=10', '10-5=5', '10-0=10'],
    typicalProblems: [
      { question: '10-4=?', approach: '想10分成4和6。', solution: '10-4=6。' },
      { question: '（ ）+6=10', approach: '想10分成6和几。', solution: '4+6=10，填4。' },
    ],
    commonMistakes: [
      { mistake: '10的组成不熟', reason: '10的分法较多，要系统记忆。' },
      { mistake: '10-0算成0', reason: '从10里去掉0个还是10。' },
    ],
  },

  'primary-g1-up-c2-s11': {
    summary: '理解连加、连减的含义，按从左到右的顺序依次计算，如2+3+1和8-2-3。',
    readingTimeMinutes: 8,
    concepts: [
      {
        name: '连加',
        definition: '两个以上的数连续相加，如2+3+1，表示先2+3再+1，从左到右算。',
        intuition: '分三次来的东西，一批一批合起来。',
        formula: '2+3+1=6',
        example: '1+2+3=6，先算1+2=3，再算3+3=6。',
        counterexample: '不能先算2+1再+3，必须从左到右。',
      },
      {
        name: '连减',
        definition: '从一个数里连续减去两个数，如8-2-3，从左到右依次减。',
        intuition: '先拿走一些，再拿走一些，看还剩多少。',
        formula: '8-2-3=3',
        example: '9-4-2=3，先9-4=5，再5-2=3。',
      },
    ],
    keyPoints: ['连加连减从左到右算', '每一步的结果要算对', '可以分步写中间结果'],
    formulas: ['3+2+1=6', '10-3-2=5'],
    typicalProblems: [
      { question: '4+1+2=?', approach: '从左到右：4+1=5，5+2=7。', solution: '4+1+2=7。' },
      { question: '7-2-3=?', approach: '7-2=5，5-3=2。', solution: '7-2-3=2。' },
    ],
    commonMistakes: [
      { mistake: '连减从右往左算', reason: '连减必须从左到右依次减。' },
      { mistake: '中间步骤算错', reason: '第一步错了后面全错，要仔细。' },
    ],
  },

  'primary-g1-up-c2-s12': {
    summary: '掌握加减混合运算，理解同一算式中既有加又有减，仍从左到右计算。',
    readingTimeMinutes: 8,
    concepts: [
      {
        name: '加减混合',
        definition: '一个算式里既有加法又有减法，如5-2+3，按从左到右顺序计算。',
        intuition: '先来一些，拿走一些，再来一些，一步步算。',
        formula: '5-2+3=6',
        example: '8-3+2=7，先8-3=5，再5+2=7。',
        counterexample: '不能先算加法再算减法，必须从左到右。',
      },
      {
        name: '分步计算',
        definition: '可以把每一步的结果写在上面或心里记住，再算下一步。',
        intuition: '像走台阶，一步算完再走下一步。',
        example: '6+2-4=4，6+2=8，8-4=4。',
      },
    ],
    keyPoints: ['加减混合从左到右算', '看清每一步是加还是减', '中间结果要记准'],
    formulas: ['7-4+2=5', '3+5-2=6'],
    typicalProblems: [
      { question: '9-5+3=?', approach: '9-5=4，4+3=7。', solution: '9-5+3=7。' },
      { question: '2+6-4=?', approach: '2+6=8，8-4=4。', solution: '2+6-4=4。' },
    ],
    commonMistakes: [
      { mistake: '先算加法再算减法', reason: '没有括号时必须从左到右。' },
      { mistake: '加减号看错', reason: '每一步要看清是加还是减。' },
    ],
  },

  'primary-g1-up-c2-s13': {
    summary: '系统回顾6～10的认识、组成、加减法及应用，形成完整的10以内运算知识链。',
    readingTimeMinutes: 10,
    concepts: [
      {
        name: '6～10知识网',
        definition: '认数→组成→加减法→应用题→连加连减混合，层层递进，组成是核心桥梁。',
        intuition: '像串珠子，认识每个数、知道怎么分、会算、会用来解决问题。',
        example: '算7-3=4，想7分成3和4；应用题看到“还剩”想到减法。',
      },
      {
        name: '复习策略',
        definition: '按数的顺序回顾组成表，练口算，再做情境题，查漏补缺。',
        intuition: '把6到10每个数的分与合和加减算式整理成表，一目了然。',
        example: '制作10以内加减法口诀表，每天练几分钟。',
      },
    ],
    keyPoints: ['6～10的组成是运算基础', '区分加法减法应用情境', '连加连减混合从左到右'],
    formulas: ['6+4=10', '10-7=3', '3+2+1=6'],
    typicalProblems: [
      { question: '综合：8可以分成3和几？8-3=?', approach: '想组成，减法同理。', solution: '8分成3和5；8-3=5。' },
      { question: '综合：树上有6只鸟，飞来2只又飞走1只，现在几只？', approach: '6+2-1，从左到右。', solution: '6+2-1=7（只）' },
    ],
    commonMistakes: [
      { mistake: '组成表记忆不全', reason: '复习时专门整理6～10的组成。' },
      { mistake: '混合运算顺序错', reason: '没有括号一律从左到右。' },
    ],
  },

  'primary-g1-up-c3-s1': {
    summary: '认识长方体、正方体、圆柱和球四种立体图形，能辨认并说出名称。',
    readingTimeMinutes: 7,
    concepts: [
      {
        name: '长方体',
        definition: '长长方方的立体图形，面是长方形，如牙膏盒、砖块。',
        intuition: '摸起来有棱有角，有的面是长长方方的。',
        example: '快递盒、书本都是长方体形状。',
        counterexample: '皮球是球，不是长方体。',
      },
      {
        name: '正方体、圆柱、球',
        definition: '正方体四四方方各面一样；圆柱上下两个圆面，侧面弯弯的；球圆滚滚能滚动。',
        intuition: '魔方像正方体，易拉罐像圆柱，篮球像球。',
        example: '骰子是正方体，水杯可以是圆柱，乒乓球是球。',
      },
    ],
    keyPoints: ['会辨认四种立体图形', '能联系生活物品举例', '立体图形是立体的，能摸到的'],
    typicalProblems: [
      { question: '下列哪个是圆柱？（球、罐头盒、积木块）', approach: '圆柱上下圆、侧面弯。', solution: '罐头盒是圆柱。' },
      { question: '找一找家里哪些东西是长方体。', approach: '长长方方的盒子类。', solution: '如书本、盒子等。' },
    ],
    commonMistakes: [
      { mistake: '把正方体说成方形', reason: '要说“正方体”，它是立体的。' },
      { mistake: '圆柱和球混淆', reason: '圆柱有平的底面，球整个是圆的。' },
    ],
  },

  'primary-g1-up-c3-s2': {
    summary: '运用立体图形知识解决简单问题，如堆叠、辨认从不同方向看到的形状。',
    readingTimeMinutes: 8,
    concepts: [
      {
        name: '图形与情境',
        definition: '根据物体形状选择合适的立体图形名称，解决实际中的辨认问题。',
        intuition: '看到物品先想它像哪种立体图形。',
        example: '要滚得远用球或圆柱，要稳当摆放用长方体或正方体。',
      },
      {
        name: '简单推理',
        definition: '根据已知图形特征，判断能否堆叠、哪个能滚动等。',
        intuition: '球和圆柱容易滚，长方体正方体比较稳定。',
        example: '球放在斜面上会滚下来，长方体不会滚。',
      },
    ],
    keyPoints: ['根据特征辨认图形', '联系生活解决问题', '球和圆柱能滚动'],
    typicalProblems: [
      { question: '哪个图形最容易滚动？', approach: '球最圆，最容易滚。', solution: '球最容易滚动。' },
      { question: '用正方体和球搭积木，哪个放上面合适？', approach: '正方体稳，球会滚。', solution: '正方体放下面更稳。' },
    ],
    commonMistakes: [
      { mistake: '不考虑稳定性', reason: '搭积木时要想到球放上面会滚下来。' },
      { mistake: '图形名称写错', reason: '要写“圆柱”不是“圆体”。' },
    ],
  },

  'primary-g1-up-c3-s3': {
    summary: '用立体图形拼搭组合，认识同一组图形可以拼出不同造型，培养空间想象。',
    readingTimeMinutes: 8,
    concepts: [
      {
        name: '拼搭',
        definition: '用两个或多个立体图形组合在一起，可以拼出新的形状。',
        intuition: '像搭积木，不同块组合成房子、火车等。',
        example: '两个长方体拼在一起可以更高，圆柱和球可以组成“人”。',
      },
      {
        name: '相同与不同',
        definition: '同样的图形，摆放方向不同，看起来可能不一样。',
        intuition: '长方体竖放和躺放高度不同。',
        example: '3个正方体排成一行和叠成塔，形状不同。',
      },
    ],
    keyPoints: ['动手拼一拼感受图形', '同一图形不同摆法看起来不同', '拼搭时注意稳定性'],
    typicalProblems: [
      { question: '用1个圆柱和2个球能拼出什么？', approach: '想象或动手拼。', solution: '如拼成“雪人”造型。' },
      { question: '两个相同的长方体能拼成什么？', approach: '并排或叠放。', solution: '可拼成更大的长方体。' },
    ],
    commonMistakes: [
      { mistake: '认为拼起来图形种类变了', reason: '拼搭后整体形状变，但用的还是原来的图形。' },
      { mistake: '忽视图形面的贴合', reason: '拼时要让平面贴平面才稳。' },
    ],
  },

  'primary-g1-up-c4-s1': {
    summary: '进一步理解10是一个完整的数，10个一可以捆成一捆，为认识11～20做准备。',
    readingTimeMinutes: 7,
    concepts: [
      {
        name: '10的再认识',
        definition: '10既是9+1的结果，也是计数的一个单位：10个一等于1个十。',
        intuition: '10根小棒捆成一捆，这一捆就表示1个十，也就是10。',
        example: '10个苹果可以看成1个十。',
        counterexample: '10不是10个十，10个十是100。',
      },
      {
        name: '位值初步',
        definition: '在十位上写1表示1个十，在个位上写0表示0个一，合起来是10。',
        intuition: '左边一位表示有几个十，右边一位表示有几个一。',
        example: '10：十位1表示1个十，个位0表示0个一。',
      },
    ],
    keyPoints: ['10是1个十', '10个一捆成1个十', '为11～20打基础'],
    formulas: ['10个一=1个十'],
    typicalProblems: [
      { question: '10个一是多少？', approach: '10个一等于1个十。', solution: '10个一等于10（1个十）。' },
      { question: '1个十是多少？', approach: '1个十就是10。', solution: '1个十是10。' },
    ],
    commonMistakes: [
      { mistake: '把10理解成1和0两个数', reason: '10是一个数，表示1个十。' },
      { mistake: '混淆“10个一”和“10个十”', reason: '10个一是10，10个十是100。' },
    ],
  },

  'primary-g1-up-c4-s2': {
    summary: '认识11到20各数，理解十几是由1个十和几个一组成，会读写和比较大小。',
    readingTimeMinutes: 9,
    concepts: [
      {
        name: '数的组成',
        definition: '十几的数由1个十和几个一组成，如15是1个十和5个一。',
        intuition: '一捆小棒（十）再加几根散的（一），就是十几。',
        formula: '15=1\\text{个十}+5\\text{个一}',
        example: '18是1个十和8个一，写作18，读作十八。',
        counterexample: '15不是1和5两个数，是1个十和5个一。',
      },
      {
        name: '读写与顺序',
        definition: '11读作十一，20读作二十；按顺序11、12……20排列，后一个比前一个大1。',
        intuition: '十几都在10和20之间，11最小，19最大（不含20）。',
        example: '16读作十六，比15大1，比17小1。',
      },
    ],
    keyPoints: ['十几=1个十+几个一', '会读写11～20', '按顺序比较大小'],
    formulas: ['17=10+7', '20=2个十'],
    typicalProblems: [
      { question: '14是由几个十和几个一组成？', approach: '14=10+4。', solution: '1个十和4个一。' },
      { question: '比16大1的数是几？', approach: '16的后一个数。', solution: '17。' },
    ],
    commonMistakes: [
      { mistake: '读成“一十六”', reason: '应读“十六”，不是“一十六”。' },
      { mistake: '组成说反', reason: '15是1个十和5个一，不是5个十和1个一。' },
    ],
  },

  'primary-g1-up-c4-s3': {
    summary: '掌握20以内不进位加法和不退位减法的口算，如10+几、十几减几。',
    readingTimeMinutes: 9,
    concepts: [
      {
        name: '10加几',
        definition: '10加几等于十几，如10+3=13，个位3不变，十位是1。',
        intuition: '已经有1个十，再加几个一就是十几。',
        formula: '10+5=15',
        example: '10+7=17。',
      },
      {
        name: '十几减几',
        definition: '从十几里去掉几个一，十位不变，个位相减，如17-5=12。',
        intuition: '1个十还在，只去掉几个一。',
        formula: '18-3=15,\\quad 16-6=10',
        example: '19-4=15，个位9-4=5，十位还是1。',
        counterexample: '17-8需要退位，本课主要是不退位的情况。',
      },
    ],
    keyPoints: ['10加几得十几', '不退位减法：十位不变个位相减', '利用数的组成帮助计算'],
    formulas: ['10+6=16', '14-2=12', '19-9=10'],
    typicalProblems: [
      { question: '10+8=?', approach: '10加几得十几。', solution: '10+8=18。' },
      { question: '16-3=?', approach: '个位6-3=3，十位不变。', solution: '16-3=13。' },
    ],
    commonMistakes: [
      { mistake: '10+5算成6', reason: '10+5是15，不是把1和5合成6。' },
      { mistake: '减法个位不够仍硬减', reason: '如13-5需要退位，本课练不退位的。' },
    ],
  },

  'primary-g1-up-c4-s4': {
    summary: '用20以内的加减法解决简单实际问题，理解求总数和求剩余的情境。',
    readingTimeMinutes: 9,
    concepts: [
      {
        name: '20以内应用题',
        definition: '在11～20范围内，合并用加法，去掉用减法，方法与10以内相同。',
        intuition: '只是数的范围变大了，列式思路不变。',
        example: '有12个苹果，吃掉2个，还剩10个，12-2=10。',
      },
      {
        name: '识别关键信息',
        definition: '从题目中找到原来的量、变化的量和要求的量。',
        intuition: '画简单图帮助理解：原来多少，变了多少，问什么。',
        example: '原来15人，来了3人，现在几人？15+3=18。',
      },
    ],
    keyPoints: ['20以内应用题思路与10以内相同', '找准总数和部分', '答案带单位'],
    typicalProblems: [
      { question: '书架上有14本书，又放上5本，现在几本？', approach: '合并，加法。', solution: '14+5=19（本）' },
      { question: '有18个气球，飞走6个，还剩几个？', approach: '去掉，减法。', solution: '18-6=12（个）' },
    ],
    commonMistakes: [
      { mistake: '数位搞错', reason: '16+2=18不是16+2=162，注意是十几的运算。' },
      { mistake: '运算类型选错', reason: '看清是“合起来”还是“还剩”。' },
    ],
  },

  'primary-g1-up-c4-s5': {
    summary: '回顾11～20的认识、组成、加减法及应用，巩固位值思想和口算能力。',
    readingTimeMinutes: 10,
    concepts: [
      {
        name: '11～20知识链',
        definition: '10的再认识→11～20组成→简单加减→应用，核心是“1个十和几个一”。',
        intuition: '每个十几都可以拆成1捆和几根来理解。',
        example: '13+6=19，想3+6=9，1个十还在，结果是19。',
      },
      {
        name: '综合复习',
        definition: '整理组成表、口算题和应用题，检查读写和计算。',
        intuition: '用一捆小棒加几根的方式复习每个数。',
        example: '制作11～20各数的组成卡片，互相提问。',
      },
    ],
    keyPoints: ['十几=1个十+几个一', '10加几、十几减几要熟练', '应用题分清加减'],
    formulas: ['15=10+5', '17-7=10', '10+9=19'],
    typicalProblems: [
      { question: '综合：19是由什么组成？19-9=?', approach: '组成和减法。', solution: '1个十9个一；19-9=10。' },
      { question: '综合：11+8=?', approach: '11+8=19。', solution: '11+8=19。' },
    ],
    commonMistakes: [
      { mistake: '读写混淆', reason: '专门练11～19的读法。' },
      { mistake: '组成与算式脱节', reason: '算式要和数的组成联系起来。' },
    ],
  },

  'primary-g1-up-c5-s1': {
    summary: '学习“凑十法”计算9加几，把9加几变成10加几，使口算更快。',
    readingTimeMinutes: 9,
    concepts: [
      {
        name: '凑十法',
        definition: '计算9加几时，从第二个加数里分出1给9凑成10，再算10加剩下的几。',
        intuition: '9还差1就是10，从另一堆里拿1过来凑成10，更好算。',
        formula: '9+3=9+1+2=10+2=12',
        example: '9+5：把5分成1和4，9+1=10，10+4=14。',
        counterexample: '不能直接把9和5合成14而不分步，初学要分步凑十。',
      },
      {
        name: '拆数凑十',
        definition: '把较小的加数分成“凑十需要的数”和“剩下的数”两部分。',
        intuition: '像分糖果，先给9一颗凑成10，剩下的再算。',
        example: '9+6：6分成1和5，9+1=10，10+5=15。',
      },
    ],
    keyPoints: ['9加几用凑十法', '把加数分成1和几', '先凑成10再加剩下的'],
    formulas: ['9+2=11', '9+7=16', '9+9=18'],
    typicalProblems: [
      { question: '9+4=?', approach: '4分成1和3，9+1=10，10+3=13。', solution: '9+4=13。' },
      { question: '9+8=?', approach: '8分成1和7，凑十得17。', solution: '9+8=17。' },
    ],
    commonMistakes: [
      { mistake: '拆数拆错', reason: '分出的1要给9，剩下的是几要算对。' },
      { mistake: '凑十后忘记加剩下的', reason: '9+1=10后还要加拆出来的另一部分。' },
    ],
  },

  'primary-g1-up-c5-s2': {
    summary: '用凑十法计算8、7、6加几，掌握拆2、拆3、拆4等不同凑十技巧。',
    readingTimeMinutes: 10,
    concepts: [
      {
        name: '8加几',
        definition: '8加几时，从第二个加数分出2凑成10，如8+5=8+2+3=10+3=13。',
        intuition: '8差2到10，就从另一数里拿2。',
        formula: '8+4=12,\\quad 8+6=14',
        example: '8+7：7分成2和5，8+2=10，10+5=15。',
      },
      {
        name: '7、6加几',
        definition: '7加几分出3凑十，6加几分出4凑十，方法相同。',
        intuition: '差几凑十，就从另一数里拿几。',
        formula: '7+5=12,\\quad 6+7=13',
        example: '6+9：9分成4和5，6+4=10，10+5=15。',
      },
    ],
    keyPoints: ['8加几拆出2', '7加几拆出3', '6加几拆出4', '凑十后再加剩余'],
    formulas: ['8+3=11', '7+6=13', '6+5=11'],
    typicalProblems: [
      { question: '8+6=?', approach: '6分成2和4，8+2=10，10+4=14。', solution: '8+6=14。' },
      { question: '7+8=?', approach: '8分成3和5，7+3=10，10+5=15。', solution: '7+8=15。' },
    ],
    commonMistakes: [
      { mistake: '8加几却拆1', reason: '8需要2凑十，不是1。' },
      { mistake: '7和6的凑十数混淆', reason: '8凑2、7凑3、6凑4，记清差几。' },
    ],
  },

  'primary-g1-up-c5-s3': {
    summary: '用凑十法或直接计算5、4、3、2加几，完成20以内进位加法的学习。',
    readingTimeMinutes: 9,
    concepts: [
      {
        name: '5、4、3、2加几',
        definition: '较大数加较小数，可以凑十，也可以直接想组成，如5+6=5+5+1=10+1=11。',
        intuition: '5加几差5凑十，4差6，3差7，2差8，或直接交换加数。',
        formula: '5+8=13,\\quad 4+7=11,\\quad 3+9=12',
        example: '4+9：9分成6和3，4+6=10，10+3=13。',
      },
      {
        name: '交换加数',
        definition: '5+9和9+5结果相同，可以把算式变成已学过的9+5来计算。',
        intuition: '两个数相加，交换位置结果不变。',
        example: '3+8=8+3=11。',
      },
    ],
    keyPoints: ['小加数在前也能用凑十法', '可以交换加数变形成9加几', '20以内进位加法要熟练'],
    formulas: ['5+6=11', '4+8=12', '2+9=11'],
    typicalProblems: [
      { question: '5+7=?', approach: '7分成5和2，5+5=10，10+2=12。', solution: '5+7=12。' },
      { question: '3+8=?', approach: '8+3=11，交换计算。', solution: '3+8=11。' },
    ],
    commonMistakes: [
      { mistake: '凑十数选错', reason: '看大数差几凑十，从另一数拆几。' },
      { mistake: '忘记进位', reason: '凑成10后十位要进1。' },
    ],
  },

  'primary-g1-up-c5-s4': {
    summary: '用20以内进位加法解决实际问题，正确理解题意并选择凑十法计算。',
    readingTimeMinutes: 9,
    concepts: [
      {
        name: '进位加法应用',
        definition: '合并两个数量且和超过10时，用进位加法，如9+6=15。',
        intuition: '两部分合起来超过10，就要进位。',
        example: '盒里有8个球，又放进5个，现在有几个？8+5=13。',
      },
      {
        name: '检验结果',
        definition: '算完后看结果是否合理，可以用交换加数或想减法来检验。',
        intuition: '9+7=16，想16-7=9来验证。',
        example: '6+8=14，检验：14-8=6，正确。',
      },
    ],
    keyPoints: ['合并问题且和超过10用进位加法', '用凑十法计算', '结果要合理'],
    typicalProblems: [
      { question: '小明有9张贴画，小华有6张，两人一共几张？', approach: '9+6，凑十法。', solution: '9+6=15（张）' },
      { question: '原来7个苹果，又买来8个，现在几个？', approach: '7+8=15。', solution: '7+8=15（个）' },
    ],
    commonMistakes: [
      { mistake: '该进位没进位', reason: '和超过10时十位要加1。' },
      { mistake: '情境理解错', reason: '“一共”是加法，不是减法。' },
    ],
  },

  'primary-g1-up-c5-s5': {
    summary: '解决逆向加法问题：已知和一个加数，求另一个加数，如（ ）+6=14。',
    readingTimeMinutes: 8,
    concepts: [
      {
        name: '逆向思维',
        definition: '知道和与一个加数，求另一个加数，想“几加6等于14”。',
        intuition: '加法反过来想：从和中去掉已知的加数。',
        formula: '(\\;)+6=14 \\Rightarrow 14-6=8',
        example: '（ ）+9=17，想17-9=8，填8。',
        counterexample: '不是用加法算，而是用减法求未知加数。',
      },
      {
        name: '加减互逆',
        definition: '加法算式中，和减去一个加数等于另一个加数。',
        intuition: '3+5=8，那么8-5=3，8-3=5。',
        example: '7+（ ）=15，15-7=8。',
      },
    ],
    keyPoints: ['求未知加数用减法', '和-已知加数=未知加数', '可以想凑十或组成'],
    formulas: ['14-6=8', '17-9=8'],
    typicalProblems: [
      { question: '（ ）+8=15', approach: '15-8=7。', solution: '填7。' },
      { question: '9+（ ）=16', approach: '16-9=7。', solution: '填7。' },
    ],
    commonMistakes: [
      { mistake: '用加法算未知加数', reason: '应该用和减去已知加数。' },
      { mistake: '减数和被减数搞反', reason: '和是被减数，已知加数是减数。' },
    ],
  },

  'primary-g1-up-c5-s6': {
    summary: '系统复习20以内进位加法，包括凑十法、应用题和逆向问题，形成完整技能。',
    readingTimeMinutes: 10,
    concepts: [
      {
        name: '凑十法总结',
        definition: '9加几拆1，8加几拆2，7加几拆3，6加几拆4，凑成10再加剩余。',
        intuition: '看大数差几凑十，从小数里拆几出来。',
        example: '9+7、8+5、7+6、6+8都能用凑十法。',
      },
      {
        name: '综合应用',
        definition: '正向加法、逆向求加数、情境应用题三类问题都要熟练。',
        intuition: '凑十法是工具，还要会读题列式。',
        example: '整理20以内进位加法表，每天练5分钟。',
      },
    ],
    keyPoints: ['凑十法拆数要正确', '逆向问题用减法', '应用题分清情境'],
    formulas: ['9+9=18', '8+7=15', '6+6=12'],
    typicalProblems: [
      { question: '综合：9+5=?', approach: '凑十：9+1+4=14。', solution: '9+5=14。' },
      { question: '综合：（ ）+7=13', approach: '13-7=6。', solution: '填6。' },
    ],
    commonMistakes: [
      { mistake: '凑十法步骤遗漏', reason: '分步：拆数、凑十、加剩余。' },
      { mistake: '进位加法仍按10以内算', reason: '和超过10必须进位。' },
    ],
  },

  'primary-g1-up-c6-s1': {
    summary: '总复习数与运算：10以内和20以内的认数、组成、加减法，形成完整运算体系。',
    readingTimeMinutes: 11,
    concepts: [
      {
        name: '数的体系',
        definition: '从1到20，每个数有读写、组成、大小比较和加减运算。',
        intuition: '像一棵大树，认数是根，组成是干，运算是枝。',
        example: '15=10+5，15-5=10，15+3=18。',
      },
      {
        name: '运算技能',
        definition: '10以内直接想组成，20以内进位用凑十法，不退位加减按位算。',
        intuition: '不同范围用不同方法，但都要理解算理。',
        example: '9+6用凑十，14-2直接个位减。',
      },
    ],
    keyPoints: ['1～20认数读写组成', '10以内和20以内加减法', '凑十法是进位加法核心'],
    formulas: ['5+5=10', '9+4=13', '18-3=15'],
    typicalProblems: [
      { question: '综合：17是由什么组成？', approach: '1个十7个一。', solution: '1个十和7个一。' },
      { question: '综合：8+7=?', approach: '凑十法。', solution: '8+7=15。' },
    ],
    commonMistakes: [
      { mistake: '方法混用', reason: '看清是否需要进位或退位。' },
      { mistake: '口算不熟练', reason: '每天练口算，形成条件反射。' },
    ],
  },

  'primary-g1-up-c6-s2': {
    summary: '总复习数量关系：比大小、第几、相差多少、合并与剩余等关系的理解与应用。',
    readingTimeMinutes: 10,
    concepts: [
      {
        name: '比较关系',
        definition: '用>、<、=比较数的大小；用“多几、少几”描述相差关系。',
        intuition: '5比3大2，也可以说5比3多2。',
        example: '8>5，8比5多3。',
      },
      {
        name: '顺序与数量',
        definition: '“第几”表顺序，“有几个”表数量，两者不同。',
        intuition: '排第3不等于有3个。',
        example: '5个小朋友，小明排第2，前面有1人。',
      },
    ],
    keyPoints: ['区分第几和有几个', '比大小开口朝大数', '多几少几用减法'],
    typicalProblems: [
      { question: '7比4多几？', approach: '7-4=3。', solution: '多3。' },
      { question: '从左边数排第3的是什么？', approach: '数位置不是数个数。', solution: '看具体排列。' },
    ],
    commonMistakes: [
      { mistake: '序数和基数混淆', reason: '看清问的是顺序还是总量。' },
      { mistake: '比大小符号方向错', reason: '开口朝向大数。' },
    ],
  },

  'primary-g1-up-c6-s3': {
    summary: '总复习图形的认识：立体图形的辨认、拼搭及与生活的联系，区分平面与立体。',
    readingTimeMinutes: 9,
    concepts: [
      {
        name: '立体图形回顾',
        definition: '长方体、正方体、圆柱、球的特征及生活实例。',
        intuition: '看到物品先想它像哪种立体图形。',
        example: '魔方是正方体，罐头盒是圆柱。',
      },
      {
        name: '图形应用',
        definition: '根据滚动性、稳定性等特征解决拼搭和选择问题。',
        intuition: '球易滚，长方体稳。',
        example: '搭高塔时把球放上面不合适。',
      },
    ],
    keyPoints: ['辨认四种立体图形', '联系生活举例', '拼搭时考虑稳定性'],
    typicalProblems: [
      { question: '下列哪个能滚动？（长方体、球）', approach: '球能滚动。', solution: '球。' },
      { question: '找出两个圆柱形的物品。', approach: '联系生活。', solution: '如易拉罐、笔筒等。' },
    ],
    commonMistakes: [
      { mistake: '名称不准确', reason: '要说“圆柱”不是“圆”。' },
      { mistake: '平面和立体混淆', reason: '本单元学的是立体图形。' },
    ],
  },

  'primary-g1-down-c1-s1': {
    summary: '认识长方形、正方形、三角形、圆形等平面图形，区分平面与立体。',
    readingTimeMinutes: 7,
    concepts: [
      {
        name: '平面图形',
        definition: '平平的、能画在纸上的图形，如长方形、正方形、三角形、圆。',
        intuition: '贴在纸上不会鼓起来，是“扁”的图形。',
        example: '窗户玻璃面是长方形，三角尺的面是三角形。',
        counterexample: '盒子是立体的，不是平面图形。',
      },
      {
        name: '辨认特征',
        definition: '长方形和正方形都有四条边，三角形有三条边，圆是弯弯的没有角。',
        intuition: '看边数和角的特点来区分。',
        example: '交通标志里的三角形、圆形都是平面图形。',
      },
    ],
    keyPoints: ['平面图形是平平的', '会辨认四种基本平面图形', '与立体图形不同'],
    typicalProblems: [
      { question: '下列哪个是圆？', approach: '圆是弯弯的，没有角。', solution: '选圆形那个。' },
      { question: '找一找生活中的长方形。', approach: '四条边，对边一样长。', solution: '如门、书本封面等。' },
    ],
    commonMistakes: [
      { mistake: '把立体图形当平面', reason: '盒子有厚度是立体的，它的面才是平面。' },
      { mistake: '正方形和长方形混淆', reason: '正方形四条边一样长，长方形对边相等。' },
    ],
  },

  'primary-g1-down-c1-s2': {
    summary: '用两个或多个平面图形拼组，认识同一组图形可以拼出不同的图案和造型。',
    readingTimeMinutes: 8,
    concepts: [
      {
        name: '图形拼组',
        definition: '用两个同样的三角形可以拼成一个正方形，用多个图形拼成新图案。',
        intuition: '像拼图，小块拼大块。',
        example: '两个相同的三角形拼成一个正方形。',
      },
      {
        name: '创意拼搭',
        definition: '用长方形、三角形等拼出房子、小船等图案。',
        intuition: '发挥想象，不同组合不同效果。',
        example: '1个正方形和2个三角形可以拼成“房子”。',
      },
    ],
    keyPoints: ['动手拼一拼', '两个三角形可拼正方形', '拼组后图形种类可能变化'],
    typicalProblems: [
      { question: '两个完全一样的三角形能拼成什么？', approach: '对边拼在一起。', solution: '可拼成正方形或更大的三角形。' },
      { question: '用1个圆和1个长方形能拼出什么？', approach: '想象组合。', solution: '如拼成“棒棒糖”图案。' },
    ],
    commonMistakes: [
      { mistake: '三角形拼法不对', reason: '要边对边拼，不能乱叠。' },
      { mistake: '认为拼完还是原来的图形', reason: '拼组后整体形状变了。' },
    ],
  },

  'primary-g1-down-c1-s3': {
    summary: '运用平面图形知识解决辨认、拼组和选择问题，从图案中找出基本图形。',
    readingTimeMinutes: 8,
    concepts: [
      {
        name: '图形解决问题',
        definition: '根据图形特征选择合适图形完成任务，如缺一块用什么形状补。',
        intuition: '看缺口的边和角，找匹配的图形。',
        example: '缺一个三角形的地方，用三角形补上。',
      },
      {
        name: '观察与推理',
        definition: '从复杂图案中找出基本图形，数出某种图形的个数。',
        intuition: '把图案拆开看，由哪些基本图形组成。',
        example: '一个房子图案可能由1个正方形和2个三角形组成。',
      },
    ],
    keyPoints: ['根据特征选图形', '复杂图案可分解', '边对边拼才合适'],
    typicalProblems: [
      { question: '缺角是直角，用什么图形补？', approach: '看缺口的形状。', solution: '可能用正方形或长方形。' },
      { question: '图案中有几个三角形？', approach: '逐个找出数清。', solution: '按实际图案数。' },
    ],
    commonMistakes: [
      { mistake: '数图形重复或遗漏', reason: '按顺序数，重叠的要分清。' },
      { mistake: '选错补块', reason: '要看缺口的边数和形状。' },
    ],
  },

  'primary-g1-down-c2-s1': {
    summary: '学习“破十法”计算十几减9，把十几分成10和几，先10-9再相加。',
    readingTimeMinutes: 9,
    concepts: [
      {
        name: '破十法',
        definition: '计算十几减9时，把被减数分成10和几，先算10-9=1，再和剩下的几相加。',
        intuition: '从1捆里先拿走9根，剩1根，再加上散的几根。',
        formula: '15-9=10-9+5=1+5=6',
        example: '14-9：14分成10和4，10-9=1，1+4=5。',
      },
      {
        name: '想加算减',
        definition: '算15-9可以想9+几=15，9+6=15，所以15-9=6。',
        intuition: '减法和加法互为逆运算。',
        example: '17-9想9+8=17，得8。',
      },
    ],
    keyPoints: ['十几减9用破十法', '分成10和几', '也可想加算减'],
    formulas: ['13-9=4', '16-9=7', '18-9=9'],
    typicalProblems: [
      { question: '15-9=?', approach: '10-9=1，1+5=6。', solution: '15-9=6。' },
      { question: '12-9=?', approach: '10-9=1，1+2=3。', solution: '12-9=3。' },
    ],
    commonMistakes: [
      { mistake: '分十错误', reason: '15要分成10和5，不是1和5。' },
      { mistake: '10-9后忘记加几', reason: '破十后还要加上个位上的几。' },
    ],
  },

  'primary-g1-down-c2-s2': {
    summary: '用破十法或想加算减计算十几减8、7、6，掌握20以内退位减法规律。',
    readingTimeMinutes: 10,
    concepts: [
      {
        name: '十几减8',
        definition: '把十几分成10和几，先10-8=2，再加个位上的几，如15-8=2+5=7。',
        intuition: '从1捆里拿走8根剩2根，加上散的几根。',
        formula: '15-8=10-8+5=2+5=7',
        example: '13-8：10-8=2，2+3=5。',
      },
      {
        name: '十几减7、6',
        definition: '方法相同，先10-7=3或10-6=4，再加个位上的几。',
        intuition: '破十法的步骤一样，只是减数变了。',
        formula: '14-7=7,\\quad 16-6=10',
        example: '17-6：10-6=4，4+7=11。',
      },
    ],
    keyPoints: ['十几减8、7、6都用破十法', '先算10减几', '结果加个位上的几'],
    formulas: ['14-8=6', '15-7=8', '13-6=7'],
    typicalProblems: [
      { question: '16-8=?', approach: '10-8=2，2+6=8。', solution: '16-8=8。' },
      { question: '14-6=?', approach: '10-6=4，4+4=8。', solution: '14-6=8。' },
    ],
    commonMistakes: [
      { mistake: '破十后加错', reason: '加的是被减数个位上的几，不是减数。' },
      { mistake: '不退位硬减', reason: '个位不够减必须破十。' },
    ],
  },

  'primary-g1-down-c2-s3': {
    summary: '计算十几减5、4、3、2，灵活选择破十法或直接减，完成退位减法学习。',
    readingTimeMinutes: 9,
    concepts: [
      {
        name: '十几减小数',
        definition: '十几减5、4、3、2时，个位有时够减可直接减，有时用破十法。',
        intuition: '17-5个位7-5够减，直接得12；13-5个位不够要破十。',
        formula: '17-5=12,\\quad 13-5=8',
        example: '14-3=11，个位4-3=1，十位不变。',
      },
      {
        name: '方法选择',
        definition: '个位够减直接减，不够减用破十法或想加算减。',
        intuition: '灵活选择最快的方法。',
        example: '16-2=14直接减；12-5=7用破十法。',
      },
    ],
    keyPoints: ['个位够减直接减', '不够减用破十法', '想加算减也可检验'],
    formulas: ['18-5=13', '15-4=11', '12-3=9', '11-2=9'],
    typicalProblems: [
      { question: '16-4=?', approach: '个位6-4=2，得16。', solution: '16-4=12。' },
      { question: '13-5=?', approach: '破十：10-5=5，5+3=8。', solution: '13-5=8。' },
    ],
    commonMistakes: [
      { mistake: '够减仍用破十', reason: '够减时直接减更简单。' },
      { mistake: '不够减仍直接减', reason: '如13-5不能3-5得负数。' },
    ],
  },

  'primary-g1-down-c2-s4': {
    summary: '复习20以内退位减法，包括破十法、想加算减及应用，形成完整技能。',
    readingTimeMinutes: 10,
    concepts: [
      {
        name: '退位减法总结',
        definition: '十几减9～2，核心是把被减数分成10和几，或直接想加算减。',
        intuition: '破十法和想加算减是两种工具，选顺手的用。',
        example: '15-9=6，想9+6=15也能得到。',
      },
      {
        name: '综合练习',
        definition: '口算、填空、应用题全面复习，提高速度和准确率。',
        intuition: '每天练一组，越练越熟。',
        example: '整理十几减9到减2的口诀表。',
      },
    ],
    keyPoints: ['破十法分10和几', '想加算减是检验方法', '应用题分清求剩余'],
    formulas: ['17-9=8', '14-7=7', '13-5=8'],
    typicalProblems: [
      { question: '综合：18-9=?', approach: '10-9=1，1+8=9。', solution: '18-9=9。' },
      { question: '综合：15-7=?', approach: '10-7=3，3+5=8。', solution: '15-7=8。' },
    ],
    commonMistakes: [
      { mistake: '破十步骤混乱', reason: '固定步骤：分、破、加。' },
      { mistake: '减法结果比被减数大', reason: '去掉一些应该变少。' },
    ],
  },

  'primary-g1-down-c3-s1': {
    summary: '认识100以内的数，理解十位和个位含义，会按顺序数、读、写和组成。',
    readingTimeMinutes: 9,
    concepts: [
      {
        name: '数位',
        definition: '从右边起，第一位是个位，第二位是十位；几个十和几个一组成两位数。',
        intuition: '十位上有几颗珠子表示几个十，个位表示几个一。',
        example: '35是3个十和5个一，读作三十五。',
        counterexample: '35不是3和5，是3个十和5个一。',
      },
      {
        name: '数数',
        definition: '按10、20、30……整十数，再按个位1～9数，可以数到100。',
        intuition: '一捆一捆数，再数零散的。',
        example: '从20数到30：20、21、22……30。',
      },
    ],
    keyPoints: ['十位和个位的含义', '几个十几个一组成数', '会读写100以内的数'],
    formulas: ['47=4\\text{个十}+7\\text{个一}'],
    typicalProblems: [
      { question: '56是由几个十和几个一组成？', approach: '十位5个十，个位6个一。', solution: '5个十和6个一。' },
      { question: '3个十和8个一组成几？', approach: '38。', solution: '38。' },
    ],
    commonMistakes: [
      { mistake: '读写颠倒', reason: '52读五十二，不是五二。' },
      { mistake: '组成说错', reason: '68是6个十8个一，不是8个十6个一。' },
    ],
  },

  'primary-g1-down-c3-s2': {
    summary: '掌握100以内数的顺序和大小比较，先比十位再比个位，会用符号表示。',
    readingTimeMinutes: 8,
    concepts: [
      {
        name: '数的顺序',
        definition: '100以内按0～99排列，后一个数比前一个大1，相邻两个数相差1。',
        intuition: '像数轴，越往右数越大。',
        example: '67后面是68，67前面是66。',
      },
      {
        name: '比较大小',
        definition: '先比十位，十位大的数大；十位相同比个位，个位大的数大。',
        intuition: '比十位数就像比有几捆，捆多的大。',
        formula: '45 > 38',
        example: '52和48比，十位5>4，所以52>48。',
        counterexample: '38和45比，38<45，不能写38>45。',
      },
    ],
    keyPoints: ['先比十位再比个位', '开口朝向大数', '相邻数相差1'],
    formulas: ['>', '<', '='],
    typicalProblems: [
      { question: '比较73和68的大小。', approach: '十位7>6。', solution: '73>68。' },
      { question: '比59大1的数是几？', approach: '59+1=60。', solution: '60。' },
    ],
    commonMistakes: [
      { mistake: '只比个位', reason: '必须先比十位。' },
      { mistake: '大小符号方向错', reason: '开口朝大数。' },
    ],
  },

  'primary-g1-down-c3-s3': {
    summary: '掌握100以内整十数加减整十数、两位数加减一位数（不进位不退位）的口算。',
    readingTimeMinutes: 9,
    concepts: [
      {
        name: '整十数加减',
        definition: '30+50=80，只算十位；70-40=30，同样只看十位。',
        intuition: '3捆加5捆是8捆，就是80。',
        formula: '40+30=70,\\quad 90-60=30',
        example: '20+60=80。',
      },
      {
        name: '两位数加减一位数',
        definition: '不进位：23+4=27，个位相加十位不变；不退位：35-2=33。',
        intuition: '只在个位上加减，十位不动。',
        formula: '45+3=48,\\quad 67-5=62',
        example: '56+2=58，6+2=8，十位还是5。',
      },
    ],
    keyPoints: ['整十数只看十位', '不进位不退位只算个位', '十位不变'],
    formulas: ['50+30=80', '78-6=72'],
    typicalProblems: [
      { question: '60+20=?', approach: '6+2=8，得80。', solution: '60+20=80。' },
      { question: '34+5=?', approach: '4+5=9，得39。', solution: '34+5=39。' },
    ],
    commonMistakes: [
      { mistake: '整十数加减算成个位', reason: '60+20是6个十加2个十。' },
      { mistake: '个位相加超过10仍不进位', reason: '如38+5需要进位，本课主要练不进位的。' },
    ],
  },

  'primary-g1-down-c3-s4': {
    summary: '通过摆小棒、拨珠子等动手操作，直观理解100以内数的组成和简单运算。',
    readingTimeMinutes: 8,
    concepts: [
      {
        name: '动手操作',
        definition: '用小棒、计数器等摆一摆，直观感受几个十和几个一。',
        intuition: '摆出来比光看数字更清楚。',
        example: '摆42：4捆小棒加2根散的。',
      },
      {
        name: '思考与验证',
        definition: '摆完后想组成，再算一算验证，如摆35加3得38。',
        intuition: '动手加动脑，理解更深刻。',
        example: '摆23+4，先摆23再摆4根，合起来38。',
      },
    ],
    keyPoints: ['动手摆一摆', '操作与算式对应', '验证计算结果'],
    typicalProblems: [
      { question: '用小棒表示56。', approach: '5捆6根。', solution: '5捆加6根小棒。' },
      { question: '摆一摆：41+6=?', approach: '41加6根。', solution: '41+6=47。' },
    ],
    commonMistakes: [
      { mistake: '小棒捆数搞错', reason: '1捆=10根，4捆是40不是4。' },
      { mistake: '操作与算式不对应', reason: '摆的要和算式一致。' },
    ],
  },

  'primary-g1-down-c3-s5': {
    summary: '复习100以内数的认识、顺序、比较和简单加减，巩固数位思想。',
    readingTimeMinutes: 10,
    concepts: [
      {
        name: '100以内数知识网',
        definition: '数位→组成→顺序→比较→简单运算，环环相扣。',
        intuition: '理解几个十几个一是核心。',
        example: '73>65，因为十位7>6。',
      },
      {
        name: '复习方法',
        definition: '整理数位表、组成表，练口算，用操作验证。',
        intuition: '把易错点专门列出来练。',
        example: '制作100以内数的读写卡片。',
      },
    ],
    keyPoints: ['十位个位含义', '先比十位再比个位', '整十数和简单口算'],
    formulas: ['85=8\\text{个十}+5\\text{个一}', '90-30=60'],
    typicalProblems: [
      { question: '综合：82和79谁大？', approach: '比十位8>7。', solution: '82>79。' },
      { question: '综合：5个十和3个一组成几？', approach: '53。', solution: '53。' },
    ],
    commonMistakes: [
      { mistake: '读写错误', reason: '专门练含0的数如50、60。' },
      { mistake: '比较方法错', reason: '必须从十位比起。' },
    ],
  },

  'primary-g1-down-c4-s1': {
    summary: '掌握100以内两位数加整十数、两位数加一位数（进位）的口算方法。',
    readingTimeMinutes: 9,
    concepts: [
      {
        name: '加整十数',
        definition: '45+30=75，十位4+3=7，个位5不变。',
        intuition: '加几捆，十位变，个位不变。',
        formula: '38+20=58',
        example: '27+50=77。',
      },
      {
        name: '加一位数进位',
        definition: '38+5=43，个位8+5=13，向十位进1，3+1=4。',
        intuition: '个位满十向十位进1。',
        formula: '46+7=53',
        example: '29+6：9+6=15，2+1=3，得35。',
      },
    ],
    keyPoints: ['加整十数只变十位', '个位满十要进位', '先算个位再处理十位'],
    formulas: ['35+40=75', '58+4=62'],
    typicalProblems: [
      { question: '56+30=?', approach: '5+3=8，得86。', solution: '56+30=86。' },
      { question: '47+8=?', approach: '7+8=15，4+1=5，得55。', solution: '47+8=55。' },
    ],
    commonMistakes: [
      { mistake: '进位忘记加', reason: '个位满十，十位要加1。' },
      { mistake: '加整十数个位也加', reason: '加30只变十位。' },
    ],
  },

  'primary-g1-down-c4-s2': {
    summary: '掌握100以内两位数减整十数、两位数减一位数（退位）的口算方法。',
    readingTimeMinutes: 9,
    concepts: [
      {
        name: '减整十数',
        definition: '68-30=38，十位6-3=3，个位8不变。',
        intuition: '去掉几捆，十位变，个位不变。',
        formula: '75-40=35',
        example: '92-50=42。',
      },
      {
        name: '减一位数退位',
        definition: '42-7=35，个位2不够减7，从十位借1，12-7=5，十位3-1=3。',
        intuition: '个位不够，从十位借1当10。',
        formula: '51-8=43',
        example: '63-9：13-9=4，5-1=4，得54。',
      },
    ],
    keyPoints: ['减整十数只变十位', '个位不够要退位', '退位时十位减1'],
    formulas: ['80-30=50', '72-5=67'],
    typicalProblems: [
      { question: '85-20=?', approach: '8-2=6，得65。', solution: '85-20=65。' },
      { question: '34-6=?', approach: '14-6=8，2-1=1，得28。', solution: '34-6=28。' },
    ],
    commonMistakes: [
      { mistake: '退位后十位忘记减1', reason: '借1给个位，十位要减1。' },
      { mistake: '够减仍退位', reason: '如56-3个位够减，直接53。' },
    ],
  },

  'primary-g1-down-c4-s3': {
    summary: '复习100以内口算加减法，包括整十数、进位和退位，提高计算速度。',
    readingTimeMinutes: 10,
    concepts: [
      {
        name: '口算分类',
        definition: '整十数加减、不进位不退位、进位加法、退位减法，方法各不相同。',
        intuition: '看清题型选方法，不能一刀切。',
        example: '65+20直接算十位；65+8要进位。',
      },
      {
        name: '速度与准确',
        definition: '在保证正确的前提下提高速度，错题要分析原因。',
        intuition: '每天限时练一组口算。',
        example: '1分钟口算10题，记录正确数。',
      },
    ],
    keyPoints: ['区分题型选方法', '进位退位要细心', '整十数只看十位'],
    formulas: ['47+30=77', '63-8=55', '90-50=40'],
    typicalProblems: [
      { question: '综合：38+50=?', approach: '3+5=8，得88。', solution: '38+50=88。' },
      { question: '综合：71-9=?', approach: '11-9=2，6-1=5，得62。', solution: '71-9=62。' },
    ],
    commonMistakes: [
      { mistake: '进位退位混淆', reason: '加法满十进位，减法不够退位。' },
      { mistake: '口算不验算', reason: '用逆运算检验，如55-8=47，验47+8=55。' },
    ],
  },

  'primary-g1-down-c5-s1': {
    summary: '学习100以内两位数加两位数（不进位）的竖式计算，相同数位对齐。',
    readingTimeMinutes: 9,
    concepts: [
      {
        name: '竖式写法',
        definition: '竖式计算时，个位对个位，十位对十位，从个位算起。',
        intuition: '像排队，相同数位站一列。',
        formula: '\\begin{array}{r}32\\\\+45\\\\\\hline77\\end{array}',
        example: '32+45：个位2+5=7，十位3+4=7，得77。',
      },
      {
        name: '不进位加法',
        definition: '各位相加都不满十，直接相加，如54+23=77。',
        intuition: '个位加个位，十位加十位，互不影响。',
        example: '61+27=88。',
      },
    ],
    keyPoints: ['相同数位对齐', '从个位算起', '不进位直接加'],
    formulas: ['43+25=68', '71+18=89'],
    typicalProblems: [
      { question: '用竖式计算36+52。', approach: '个位6+2=8，十位3+5=8。', solution: '36+52=88。' },
      { question: '25+34=?', approach: '竖式对齐计算。', solution: '25+34=59。' },
    ],
    commonMistakes: [
      { mistake: '数位没对齐', reason: '个位必须对个位，十位对十位。' },
      { mistake: '从十位算起', reason: '必须从个位开始。' },
    ],
  },

  'primary-g1-down-c5-s2': {
    summary: '学习100以内两位数减两位数的不退位竖式计算，数位对齐从个位减起。',
    readingTimeMinutes: 9,
    concepts: [
      {
        name: '竖式减法',
        definition: '竖式减法同样数位对齐，从个位减起，被减数写在上面。',
        intuition: '从上往下减，个位先减。',
        formula: '68-23=45',
        example: '竖式：68-23，8-3=5，6-2=4，得45。',
      },
      {
        name: '不退位减法',
        definition: '各位被减数都大于减数，直接相减，如79-36=43。',
        intuition: '个位够减、十位也够减，直接算。',
        example: '85-42=43。',
      },
    ],
    keyPoints: ['被减数在上', '从个位减起', '数位对齐'],
    formulas: ['57-24=33', '96-35=61'],
    typicalProblems: [
      { question: '竖式计算58-26。', approach: '8-6=2，5-2=3。', solution: '58-26=32。' },
      { question: '73-51=?', approach: '竖式计算。', solution: '73-51=22。' },
    ],
    commonMistakes: [
      { mistake: '减数和被减数位置反', reason: '大数（被减数）写上面。' },
      { mistake: '个位不够仍直接减', reason: '如32-18需要退位，本课练不退位的。' },
    ],
  },

  'primary-g1-down-c5-s3': {
    summary: '复习100以内笔算加减法，巩固竖式格式规范、对齐方式和计算步骤。',
    readingTimeMinutes: 10,
    concepts: [
      {
        name: '笔算规范',
        definition: '竖式要数位对齐、进退位标记清楚、得数写在横线下面。',
        intuition: '格式规范才能算对。',
        example: '进位时在十位小写1，退位时在十位点标记。',
      },
      {
        name: '加减对比',
        definition: '加法从个位加，满十进位；减法从个位减，不够退位。',
        intuition: '都是相同数位对齐，从个位算起。',
        example: '46+27进位，63-28退位（拓展）。',
      },
    ],
    keyPoints: ['竖式格式规范', '从个位算起', '进退位要标记'],
    formulas: ['38+41=79', '67-25=42'],
    typicalProblems: [
      { question: '竖式：45+33=?', approach: '5+3=8，4+3=7。', solution: '45+33=78。' },
      { question: '竖式：89-47=?', approach: '9-7=2，8-4=4。', solution: '89-47=42。' },
    ],
    commonMistakes: [
      { mistake: '竖式写得歪斜', reason: '数位没对齐导致算错。' },
      { mistake: '忘记写得数', reason: '横线下面必须写得数。' },
    ],
  },

  'primary-g1-down-c6-s1': {
    summary: '解决“求剩余”类应用题：从已知总数中去掉一部分，正确列减法算式。',
    readingTimeMinutes: 8,
    concepts: [
      {
        name: '求剩余',
        definition: '已知总数和用去的量，求还剩多少，列减法算式。',
        intuition: '原来有一些，用掉或拿走一些，问还剩多少。',
        formula: '15-7=8',
        example: '有18个苹果，吃掉9个，还剩几个？18-9=9（个）。',
        counterexample: '“又来了5个”不是求剩余，是加法。',
      },
      {
        name: '关键词',
        definition: '“还剩”“剩下”“用去”“拿走”等提示用减法。',
        intuition: '看到这些词想减法。',
        example: '买了20支铅笔，用去12支，还剩8支。20-12=8。',
      },
    ],
    keyPoints: ['求剩余用减法', '总数是被减数', '答案带单位'],
    typicalProblems: [
      { question: '有35本书，借出20本，还剩几本？', approach: '35-20=15。', solution: '35-20=15（本）' },
      { question: '52个气球，飞走8个，还剩几个？', approach: '52-8=44。', solution: '52-8=44（个）' },
    ],
    commonMistakes: [
      { mistake: '求剩余用加法', reason: '去掉一部分应该变少，用减法。' },
      { mistake: '被减数选错', reason: '总数（原来的量）是被减数。' },
    ],
  },

  'primary-g1-down-c6-s2': {
    summary: '解决“求总数”类应用题：把两个部分的数量合并，正确列加法算式计算。',
    readingTimeMinutes: 8,
    concepts: [
      {
        name: '求总数',
        definition: '已知两部分的数量，求合起来一共多少，列加法算式。',
        intuition: '两部分合并成一个整体。',
        formula: '28+35=63',
        example: '男生24人，女生26人，一共多少人？24+26=50（人）。',
      },
      {
        name: '关键词',
        definition: '“一共”“合起来”“共有”“总共”等提示用加法。',
        intuition: '合并、增加想加法。',
        example: '上午卖35个，下午卖42个，一天共卖77个。',
      },
    ],
    keyPoints: ['求总数用加法', '两部分相加', '注意进位'],
    typicalProblems: [
      { question: '小红有28颗糖，小明有35颗，两人一共几颗？', approach: '28+35=63。', solution: '28+35=63（颗）' },
      { question: '一筐有45个，又放进38个，现在几个？', approach: '45+38=83。', solution: '45+38=83（个）' },
    ],
    commonMistakes: [
      { mistake: '求总数用减法', reason: '合并应该变多，用加法。' },
      { mistake: '漏加一部分', reason: '两部分都要加进去。' },
    ],
  },

  'primary-g1-down-c6-s3': {
    summary: '解决“求相差数”类应用题：比较两个量相差多少，用大数减小数计算。',
    readingTimeMinutes: 8,
    concepts: [
      {
        name: '求相差数',
        definition: '已知两个数量，求大数比小数多几或小数比大数少几，用大数减小数。',
        intuition: '比较两个量差多少，从大的里去掉小的。',
        formula: '45-32=13',
        example: '小明有45元，小红有32元，小明比小红多几元？45-32=13（元）。',
      },
      {
        name: '关键词',
        definition: '“多几”“少几”“相差”“比……多/少”等提示比较求差。',
        intuition: '问多多少或少多少，用大减小。',
        example: '大书35页，小书28页，大书比小书多7页。35-28=7。',
      },
    ],
    keyPoints: ['求相差用大数减小数', '“多几”和“少几”同一算式', '不是求总数也不是求剩余'],
    typicalProblems: [
      { question: '哥哥12岁，弟弟8岁，哥哥比弟弟大几岁？', approach: '12-8=4。', solution: '12-8=4（岁）' },
      { question: '红球35个，蓝球27个，红球比蓝球多几个？', approach: '35-27=8。', solution: '35-27=8（个）' },
    ],
    commonMistakes: [
      { mistake: '用小数减大数', reason: '相差数用大数减小数。' },
      { mistake: '与求剩余混淆', reason: '求剩余是从总数去掉；求相差是比较两个量。' },
    ],
  },

  'primary-g1-down-c7-s1': {
    summary: '在欢乐购物街情境中认识人民币，练习换钱、付钱和找零，联系加减法。',
    readingTimeMinutes: 9,
    concepts: [
      {
        name: '人民币单位',
        definition: '元、角、分是人民币单位，1元=10角，1角=10分。',
        intuition: '买东西用元角分付钱。',
        formula: '1\\text{元}=10\\text{角}',
        example: '一个本子1元，可以用10个1角来换。',
      },
      {
        name: '购物计算',
        definition: '买东西时算总价用加法，付钱找零用减法。',
        intuition: '选两样商品算一共多少钱，付10元找回多少。',
        example: '买3元的笔和5元的尺，共8元；付10元找回2元。3+5=8，10-8=2。',
      },
    ],
    keyPoints: ['1元=10角', '总价用加法', '找零用减法'],
    formulas: ['1元=10角', '10角=1元'],
    typicalProblems: [
      { question: '买4元的橡皮和6元的铅笔，共几元？', approach: '4+6=10。', solution: '共10元。' },
      { question: '付10元买7元的东西，找回几元？', approach: '10-7=3。', solution: '找回3元。' },
    ],
    commonMistakes: [
      { mistake: '元角单位混淆', reason: '10角才是1元，不是100角。' },
      { mistake: '找零算错', reason: '付的钱减商品价钱。' },
    ],
  },

  'primary-g1-down-c8-s1': {
    summary: '一年级下册总复习：100以内数的认读写、组成、比较及加减运算。',
    readingTimeMinutes: 11,
    concepts: [
      {
        name: '100以内数与运算',
        definition: '数位、组成、顺序、比较、口算、笔算、进退位，构成完整体系。',
        intuition: '从认数到会算，一步步来。',
        example: '68=6个十8个一，68-25=43。',
      },
      {
        name: '方法汇总',
        definition: '口算整十数、进退位；笔算竖式对齐；凑十破十用于20以内。',
        intuition: '不同范围用不同方法。',
        example: '100以内用笔算或口算，20以内用凑十破十。',
      },
    ],
    keyPoints: ['数位和组成', '口算笔算都要会', '进退位细心'],
    formulas: ['75-30=45', '36+47=83'],
    typicalProblems: [
      { question: '综合：93和87谁大？', approach: '比十位9>8。', solution: '93>87。' },
      { question: '综合：54+38=?', approach: '竖式进位。', solution: '54+38=92。' },
    ],
    commonMistakes: [
      { mistake: '方法混用', reason: '看清题目范围和方法。' },
      { mistake: '竖式格式错', reason: '复习竖式书写规范。' },
    ],
  },

  'primary-g1-down-c8-s2': {
    summary: '总复习数量关系：求剩余、求总数、求相差及购物情境中的数量问题。',
    readingTimeMinutes: 10,
    concepts: [
      {
        name: '三类应用题',
        definition: '求剩余用减法，求总数用加法，求相差也用减法（大减小）。',
        intuition: '先读题判断问什么，再选运算。',
        example: '一共多少人→加；还剩多少→减；多多少→减。',
      },
      {
        name: '关键词辨析',
        definition: '“一共”加，“还剩”减，“多几”减（大减小）。',
        intuition: '圈出关键词帮助判断。',
        example: '比弟弟大4岁，不是弟弟4岁，是年龄差。',
      },
    ],
    keyPoints: ['三类问题三种思路', '关键词帮助判断', '列式后检查结果合理'],
    typicalProblems: [
      { question: '综合：28+35表示什么情境？', approach: '求总数。', solution: '如两部分合并。' },
      { question: '综合：50-23表示什么？', approach: '求剩余或相差。', solution: '看具体情境。' },
    ],
    commonMistakes: [
      { mistake: '三类问题混淆', reason: '先判断求什么再列式。' },
      { mistake: '相差数减反', reason: '大数减小数。' },
    ],
  },

  'primary-g1-down-c8-s3': {
    summary: '总复习平面图形认识、拼组方法及与立体图形的区别，巩固图形特征。',
    readingTimeMinutes: 9,
    concepts: [
      {
        name: '平面图形回顾',
        definition: '长方形、正方形、三角形、圆的特征及拼组。',
        intuition: '平平的图形，能拼出图案。',
        example: '两个三角形拼成正方形。',
      },
      {
        name: '与立体区分',
        definition: '平面图形是“面”，立体图形是“体”，不要混淆。',
        intuition: '盒子是立体的，盒子上的面是平面的。',
        example: '长方体有6个长方形的面。',
      },
    ],
    keyPoints: ['四种平面图形', '会拼组', '平面与立体不同'],
    typicalProblems: [
      { question: '综合：下列哪个是平面图形？', approach: '平平的、能画在纸上。', solution: '三角形是平面图形。' },
      { question: '综合：两个三角形能拼成什么？', approach: '对边拼。', solution: '可拼成正方形。' },
    ],
    commonMistakes: [
      { mistake: '名称不准', reason: '说“圆”不是“球”。' },
      { mistake: '拼组方法错', reason: '边对边拼。' },
    ],
  },

  'primary-g3-up-c1-s1': {
    summary: '从正面、上面、侧面观察简单立体积木，理解同一物体不同方向看到的形状可能不同。',
    readingTimeMinutes: 8,
    concepts: [
      {
        name: '观察方向',
        definition: '从不同方向看同一组积木，看到的平面图形可能不一样。',
        intuition: '像看一个盒子，正面是长方形，上面可能是正方形。',
        example: '两个叠放的正方体，正面看是竖着的长方形，上面看是正方形。',
      },
      {
        name: '空间想象',
        definition: '根据看到的形状，想象积木是怎么摆的。',
        intuition: '看到的只是“一个面”，要想到背后的立体结构。',
        example: '看到两个并排的正方形，可能是两个正方体并排。',
      },
    ],
    keyPoints: ['不同方向看到不同形状', '会描述从哪面看到什么', '动手摆一摆验证'],
    typicalProblems: [
      { question: '从上面看两个并排的正方体，看到什么形状？', approach: '上面看是两个正方形。', solution: '两个并排的正方形。' },
      { question: '从正面看一个圆柱，看到什么？', approach: '正面看是长方形。', solution: '长方形。' },
    ],
    commonMistakes: [
      { mistake: '把立体形状当平面', reason: '看到的是某个面的形状，不是整个立体。' },
      { mistake: '方向搞混', reason: '明确是从正面、上面还是侧面看。' },
    ],
  },

  'primary-g3-up-c1-s2': {
    summary: '根据给出的直观图（从某方向看到的形状），判断积木的摆放方式或组成。',
    readingTimeMinutes: 9,
    concepts: [
      {
        name: '读直观图',
        definition: '直观图是从某一方向看到的平面图形，要根据它推断积木的组成。',
        intuition: '图是“照片”，要还原成“实物”怎么摆。',
        example: '看到三个竖排的正方形，可能是三个正方体竖着叠。',
      },
      {
        name: '推理验证',
        definition: '列出可能的摆法，再对照其他方向的信息排除或确认。',
        intuition: '有时一种图对应多种摆法，需要更多信息。',
        example: '两个正方形并排，可能是两个正方体并排，也可能是一个长方体。',
      },
    ],
    keyPoints: ['从直观图还原立体', '可能有多种摆法', '结合多方向信息判断'],
    typicalProblems: [
      { question: '从正面看是2×2四个正方形，最少几个正方体？', approach: '至少4个排成2×2。', solution: '至少4个正方体。' },
      { question: '看到L形三个正方形，可能是怎么摆的？', approach: '三个正方体L形排列。', solution: '三个正方体组成L形。' },
    ],
    commonMistakes: [
      { mistake: '只看一个面就确定', reason: '有时需要看多方向才能确定。' },
      { mistake: '数方块个数错', reason: '被挡住的也要算进去。' },
    ],
  },

  'primary-g3-up-c1-s3': {
    summary: '认识长方体纸盒的展开图，理解展开后平面图形与立体之间的关系。',
    readingTimeMinutes: 9,
    concepts: [
      {
        name: '展开图',
        definition: '把立体图形沿棱剪开展平，得到的平面图形叫展开图。',
        intuition: '像拆快递盒，摊平在桌上就是展开图。',
        example: '长方体纸盒展开后是6个长方形（或正方形）相连。',
      },
      {
        name: '展开与还原',
        definition: '展开图折回去能还原成立体，相对的面在展开图中不相邻。',
        intuition: '折盒子时，相对的面要面对面。',
        example: '展开图中最远的两个面可能是相对的底面和顶面。',
      },
    ],
    keyPoints: ['展开图是立体摊平', '长方体展开图有6个面', '相对的面在展开图中不邻'],
    typicalProblems: [
      { question: '长方体有几个面？展开图有几个面？', approach: '都是6个面。', solution: '6个面。' },
      { question: '下列哪个能折成长方体？', approach: '看6个面能否围成。', solution: '选能围成长方体的那个。' },
    ],
    commonMistakes: [
      { mistake: '认为展开图只有一种', reason: '同一立体可以有不同剪法。' },
      { mistake: '相对面判断错', reason: '展开图中隔一个面的可能是相对面。' },
    ],
  },

  'primary-g3-up-c2-s1': {
    summary: '掌握不含括号的两步混合运算，同级运算按从左到右顺序依次计算。',
    readingTimeMinutes: 9,
    concepts: [
      {
        name: '混合运算',
        definition: '一个算式里有两种运算（如加减混合、乘除混合），不含括号时从左到右算。',
        intuition: '没有括号就像排队，谁先写谁先算。',
        formula: '24\\div 4\\times 2=6\\times 2=12',
        example: '15-7+3=8+3=11，从左到右。',
        counterexample: '不能先算7+3再减15，必须从左到右。',
      },
      {
        name: '同级运算',
        definition: '只有加减或只有乘除时，都是同级运算，从左到右依次算。',
        intuition: '加减一样“级别”，乘除一样“级别”。',
        example: '8\\div 2\\times 3=4\\times 3=12。',
      },
    ],
    keyPoints: ['不含括号从左到右', '同级运算顺序相同', '每步结果要算对'],
    formulas: ['36\\div 6\\times 2=12', '20-8+5=17'],
    typicalProblems: [
      { question: '18\\div 3\\times 2=?', approach: '18\\div 3=6，6\\times 2=12。', solution: '18\\div 3\\times 2=12。' },
      { question: '25+15-10=?', approach: '25+15=40，40-10=30。', solution: '25+15-10=30。' },
    ],
    commonMistakes: [
      { mistake: '先算后面的', reason: '无括号必须从左到右。' },
      { mistake: '乘除和加减混算不按规则', reason: '本课同级运算从左到右；乘加混合在后续学。' },
    ],
  },

  'primary-g3-up-c2-s2': {
    summary: '掌握含括号的两步混合运算，必须先算括号里面的，再算括号外面。',
    readingTimeMinutes: 9,
    concepts: [
      {
        name: '括号优先',
        definition: '算式中有括号时，先算括号里面的，再算括号外面的。',
        intuition: '括号像“VIP通道”，里面的先算。',
        formula: '(15-7)\\times 2=8\\times 2=16',
        example: '24\\div(4\\times 2)=24\\div 8=3。',
        counterexample: '不能先算24\\div 4再乘2当没有括号。',
      },
      {
        name: '小括号',
        definition: '用小括号（ ）改变运算顺序，把要先算的部分括起来。',
        intuition: '想让谁先算就给谁加括号。',
        example: '想先算3+5再乘2，写(3+5)\\times 2=16。',
      },
    ],
    keyPoints: ['有括号先算括号里', '括号改变运算顺序', '括号内外分步算'],
    formulas: ['(20-8)\\div 4=3', '5\\times(3+2)=25'],
    typicalProblems: [
      { question: '(18+6)\\div 3=?', approach: '先18+6=24，再24\\div 3=8。', solution: '(18+6)\\div 3=8。' },
      { question: '7\\times(9-5)=?', approach: '先9-5=4，再7\\times 4=28。', solution: '7\\times(9-5)=28。' },
    ],
    commonMistakes: [
      { mistake: '忽略括号从左到右', reason: '有括号必须先算括号内。' },
      { mistake: '括号内算错', reason: '括号内错了，整个结果都错。' },
    ],
  },

  'primary-g3-up-c2-s3': {
    summary: '复习混合运算，区分有无括号及运算顺序，能正确计算两步混合算式。',
    readingTimeMinutes: 10,
    concepts: [
      {
        name: '运算顺序总结',
        definition: '有括号先算括号内；无括号同级运算从左到右。',
        intuition: '括号>从左到右。',
        example: '(12+8)\\times 2=40；12+8\\times 2先算乘（拓展）。',
      },
      {
        name: '综合练习',
        definition: '混合各种题型，养成先观察有无括号的习惯。',
        intuition: '做题前先“扫一眼”有没有括号。',
        example: '整理易错题：忘记括号优先的题。',
      },
    ],
    keyPoints: ['括号优先', '无括号从左到右', '分步计算检查'],
    formulas: ['(30-12)\\div 6=3', '16\\div 4\\times 2=8'],
    typicalProblems: [
      { question: '综合：(25-5)\\div 4=?', approach: '25-5=20，20\\div 4=5。', solution: '(25-5)\\div 4=5。' },
      { question: '综合：14+6-8=?', approach: '从左到右：20-8=12。', solution: '14+6-8=12。' },
    ],
    commonMistakes: [
      { mistake: '括号内外顺序混', reason: '先括号内，再括号外。' },
      { mistake: '无括号不按左到右', reason: '同级运算必须从左到右。' },
    ],
  },

  'primary-g3-up-c3-s1': {
    summary: '认识毫米（mm）这一长度单位，理解1厘米=10毫米，会用毫米测量和描述。',
    readingTimeMinutes: 8,
    concepts: [
      {
        name: '毫米',
        definition: '毫米是较小的长度单位，符号mm，1厘米=10毫米。',
        intuition: '尺子上一小格往往是1毫米，10小格是1厘米。',
        formula: '1\\text{cm}=10\\text{mm}',
        example: '身份证厚度约1毫米，数学书厚约6毫米。',
      },
      {
        name: '何时用毫米',
        definition: '测量很薄、很短的物体时用毫米更精确，如厚度、细线。',
        intuition: '用厘米量太粗，用毫米更准。',
        example: '量一支铅笔的直径、一张卡的厚度用毫米。',
        counterexample: '教室长度用毫米数太大，应该用米。',
      },
    ],
    keyPoints: ['1厘米=10毫米', '毫米用于精确测量', '会读尺子上的毫米'],
    formulas: ['1\\text{cm}=10\\text{mm}', '10\\text{mm}=1\\text{cm}'],
    typicalProblems: [
      { question: '3厘米等于多少毫米？', approach: '1cm=10mm，3cm=30mm。', solution: '3厘米=30毫米。' },
      { question: '25毫米等于几厘米几毫米？', approach: '25mm=2cm5mm。', solution: '2厘米5毫米。' },
    ],
    commonMistakes: [
      { mistake: '1厘米=10毫米记成100', reason: '10毫米是1厘米，不是100。' },
      { mistake: '单位写错', reason: '毫米符号mm，厘米cm。' },
    ],
  },

  'primary-g3-up-c3-s2': {
    summary: '认识分米（dm），理解1分米=10厘米，会在厘米和分米之间换算。',
    readingTimeMinutes: 8,
    concepts: [
      {
        name: '分米',
        definition: '分米是介于厘米和米之间的单位，符号dm，1分米=10厘米。',
        intuition: '尺子上一大格往往是1厘米，10厘米就是1分米。',
        formula: '1\\text{dm}=10\\text{cm}',
        example: '一支粉笔长约1分米，即10厘米。',
      },
      {
        name: '单位换算',
        definition: '分米和厘米互换：几分米就是几十厘米，几厘米就是零点几分米。',
        intuition: '大单位变小单位乘10，小变大除以10。',
        example: '5dm=50cm，30cm=3dm。',
      },
    ],
    keyPoints: ['1分米=10厘米', '1米=10分米', '换算时乘或除以10'],
    formulas: ['1\\text{dm}=10\\text{cm}', '1\\text{m}=10\\text{dm}'],
    typicalProblems: [
      { question: '4分米等于多少厘米？', approach: '4\\times 10=40。', solution: '4分米=40厘米。' },
      { question: '80厘米等于几分米？', approach: '80\\div 10=8。', solution: '80厘米=8分米。' },
    ],
    commonMistakes: [
      { mistake: '分米和厘米换算乘除搞反', reason: 'dm变cm乘10，cm变dm除以10。' },
      { mistake: '分米和毫米直接换算错', reason: '先换成分米或厘米再换。' },
    ],
  },

  'primary-g3-up-c3-s3': {
    summary: '认识千米（km），理解1千米=1000米，用于表示较长距离如路程。',
    readingTimeMinutes: 8,
    concepts: [
      {
        name: '千米',
        definition: '千米是较大的长度单位，符号km，1千米=1000米。',
        intuition: '走大约15分钟的路可能是1千米。',
        formula: '1\\text{km}=1000\\text{m}',
        example: '两个小区之间可能相距2千米。',
      },
      {
        name: '单位选择',
        definition: '很短用毫米，较短用厘米分米，较长用米，很长用千米。',
        intuition: '根据实际距离选合适单位，数字不能太大或太小。',
        example: '北京到上海用千米，书本厚度用毫米。',
        counterexample: '操场跑道一圈400米，不宜写0.4千米（虽然对但不常用）。',
      },
    ],
    keyPoints: ['1千米=1000米', '千米用于长距离', '合理选择单位'],
    formulas: ['1\\text{km}=1000\\text{m}', '1\\text{m}=1000\\text{mm}'],
    typicalProblems: [
      { question: '2千米等于多少米？', approach: '2\\times 1000=2000。', solution: '2千米=2000米。' },
      { question: '5000米等于几千米？', approach: '5000\\div 1000=5。', solution: '5000米=5千米。' },
    ],
    commonMistakes: [
      { mistake: '千米和米换算错', reason: '1km=1000m，不是100m。' },
      { mistake: '短距离用千米', reason: '铅笔长度不能用千米。' },
    ],
  },

  'primary-g3-up-c3-s4': {
    summary: '复习毫米、厘米、分米、米、千米的换算和实际应用，建立长度单位体系。',
    readingTimeMinutes: 10,
    concepts: [
      {
        name: '长度单位体系',
        definition: 'mm、cm、dm、m、km从小到大排列，相邻单位进率多为10或1000。',
        intuition: '像台阶，每上一级单位变大。',
        formula: '1\\text{m}=10\\text{dm}=100\\text{cm}=1000\\text{mm}',
        example: '2m=20dm=200cm=2000mm。',
      },
      {
        name: '综合应用',
        definition: '根据情境选单位，进行换算和比较大小。',
        intuition: '先统一单位再比较。',
        example: '3m和250cm比：3m=300cm>250cm。',
      },
    ],
    keyPoints: ['掌握各单位进率', '合理选单位', '换算后再比较'],
    formulas: ['1\\text{dm}=10\\text{cm}', '1\\text{km}=1000\\text{m}'],
    typicalProblems: [
      { question: '综合：5dm3cm=?cm', approach: '5dm=50cm，50+3=53。', solution: '53厘米。' },
      { question: '综合：1km比800m长多少？', approach: '1000-800=200m。', solution: '长200米。' },
    ],
    commonMistakes: [
      { mistake: '进率记混', reason: '整理进率表：cm-mm是10，m-km是1000。' },
      { mistake: '复合单位换算错', reason: '如3m5cm=305cm，不是35cm。' },
    ],
  },

  'primary-g3-up-c4-s1': {
    summary: '通过曹冲称象的故事理解等量代换：大物体重量等于若干石头总重量。',
    readingTimeMinutes: 8,
    concepts: [
      {
        name: '等量代换',
        definition: '两个量相等时可以互相替代，曹冲用石头总重量代替大象重量。',
        intuition: '船沉下去一样深，说明重量一样。',
        example: '大象和石头使水位相同，则大象重量=石头总重量。',
      },
      {
        name: '称量思想',
        definition: '无法直接称的大物体，可以用已知重量的小物体累加来测量。',
        intuition: '化整为零，一块块石头加起来。',
        example: '每块石头20kg，100块就是2000kg，大象也是2000kg。',
      },
    ],
    keyPoints: ['等量代换的核心是相等', '化大为小逐块测量', '累加得到总重量'],
    typicalProblems: [
      { question: '每袋石头25kg，80袋石头总重多少？', approach: '25\\times 80=2000kg。', solution: '2000千克。' },
      { question: '为什么石头总重能代表大象重？', approach: '船沉深度相同，重量相等。', solution: '因为等量代换，重量相同。' },
    ],
    commonMistakes: [
      { mistake: '认为石头和大象“看起来”要一样', reason: '重量相等即可，体积可以不同。' },
      { mistake: '累加时漏算', reason: '每袋重量×袋数=总重量。' },
    ],
  },

  'primary-g3-up-c5-s1': {
    summary: '掌握整十、整百数乘一位数的口算，以及两位数乘一位数的口算方法。',
    readingTimeMinutes: 9,
    concepts: [
      {
        name: '整十数乘一位数',
        definition: '如20\\times 3，先算2\\times 3=6，再在末尾加0得60。',
        intuition: '2个十乘3得6个十，就是60。',
        formula: '30\\times 4=120',
        example: '40\\times 5=200。',
      },
      {
        name: '两位数乘一位数',
        definition: '如12\\times 3，可以算10\\times 3+2\\times 3=36，或2\\times 3=6，10+6=16不对，应是30+6=36。',
        intuition: '把两位数分成整十和个位分别乘再相加。',
        formula: '23\\times 2=46',
        example: '15\\times 3=10\\times 3+5\\times 3=45。',
      },
    ],
    keyPoints: ['整十数乘一位数末尾加0', '两位数乘一位数拆分计算', '口算要熟练'],
    formulas: ['20\\times 5=100', '14\\times 3=42'],
    typicalProblems: [
      { question: '30\\times 6=?', approach: '3\\times 6=18，加0得180。', solution: '30\\times 6=180。' },
      { question: '24\\times 2=?', approach: '20\\times 2+4\\times 2=48。', solution: '24\\times 2=48。' },
    ],
    commonMistakes: [
      { mistake: '整十数乘一位数忘记加0', reason: '20\\times 3=60不是6。' },
      { mistake: '拆分后只算一部分', reason: '整十部分和个位部分都要乘。' },
    ],
  },

  'primary-g3-up-c5-s2': {
    summary: '学习两位数乘一位数的不进位竖式笔算，相同数位对齐，从个位乘起。',
    readingTimeMinutes: 9,
    concepts: [
      {
        name: '不进位笔算',
        definition: '用竖式计算两位数乘一位数，个位乘个位，十位乘十位，都不进位。',
        intuition: '像竖式加法一样对齐，用乘号。',
        formula: '23\\times 2=46',
        example: '竖式：23\\times 2，3\\times 2=6，2\\times 2=4，得46。',
      },
      {
        name: '竖式格式',
        definition: '两位数写在上面，一位数写在下面，个位对齐，积写在横线下面。',
        intuition: '格式规范才能算对。',
        example: '32\\times 3=96，竖式个位2\\times 3=6，十位3\\times 3=9。',
      },
    ],
    keyPoints: ['数位对齐', '从个位乘起', '不进位直接写积'],
    formulas: ['31\\times 3=93', '22\\times 4=88'],
    typicalProblems: [
      { question: '竖式计算21\\times 4。', approach: '1\\times 4=4，2\\times 4=8。', solution: '21\\times 4=84。' },
      { question: '13\\times 3=?', approach: '竖式计算。', solution: '13\\times 3=39。' },
    ],
    commonMistakes: [
      { mistake: '数位没对齐', reason: '一位数的个位对准两位数的个位。' },
      { mistake: '从十位乘起', reason: '必须从个位开始。' },
    ],
  },

  'primary-g3-up-c5-s3': {
    summary: '学习两位数乘一位数的进位竖式笔算方法，个位乘积满十要向十位进1。',
    readingTimeMinutes: 10,
    concepts: [
      {
        name: '进位乘法',
        definition: '个位乘积满十，向十位进1，十位乘积加上进位。',
        intuition: '和加法进位类似，满十进一。',
        formula: '26\\times 3=78',
        example: '27\\times 3：7\\times 3=21，写1进2；2\\times 3+2=8，得81。',
      },
      {
        name: '连续进位',
        definition: '有时十位乘完加进位后也可能满十，需继续进位（拓展）。',
        intuition: '每一步都要记得加进位。',
        example: '38\\times 2=76，8\\times 2=16进1，3\\times 2+1=7。',
      },
    ],
    keyPoints: ['个位满十向十位进', '十位乘完要加进位', '进位标记要清楚'],
    formulas: ['18\\times 5=90', '47\\times 2=94'],
    typicalProblems: [
      { question: '竖式计算36\\times 2。', approach: '6\\times 2=12写2进1，3\\times 2+1=7。', solution: '36\\times 2=72。' },
      { question: '29\\times 3=?', approach: '9\\times 3=27，2\\times 3+2=8。', solution: '29\\times 3=87。' },
    ],
    commonMistakes: [
      { mistake: '忘记加进位', reason: '十位乘完必须加上个位的进位。' },
      { mistake: '进位写错位置', reason: '进位加到十位上。' },
    ],
  },

  'primary-g3-up-c5-s4': {
    summary: '理解0乘任何数得0，任何数乘0得0，以及因数中间或末尾有0的乘法。',
    readingTimeMinutes: 8,
    concepts: [
      {
        name: '0的乘法',
        definition: '0乘任何数都得0，任何数乘0也都得0。',
        intuition: '0个5是0，5个0加起来也是0。',
        formula: '0\\times 8=0,\\quad 15\\times 0=0',
        example: '0\\times 100=0。',
        counterexample: '0\\times 0=0，不是1。',
      },
      {
        name: '末尾有0的乘法',
        definition: '如200\\times 3，先算2\\times 3=6，再在末尾加两个0得600。',
        intuition: '2个百乘3得6个百。',
        formula: '150\\times 2=300',
        example: '40\\times 5=200，先4\\times 5=20，加0得200。',
      },
    ],
    keyPoints: ['0乘任何数得0', '末尾0先不算，算完再加', '中间有0按正常笔算'],
    formulas: ['0\\times n=0', '300\\times 2=600'],
    typicalProblems: [
      { question: '0\\times 47=?', approach: '0乘任何数得0。', solution: '0\\times 47=0。' },
      { question: '120\\times 4=?', approach: '12\\times 4=48，加0得480。', solution: '120\\times 4=480。' },
    ],
    commonMistakes: [
      { mistake: '0乘几得几', reason: '0乘任何数都得0。' },
      { mistake: '末尾0漏加', reason: '200\\times 3=600不是60。' },
    ],
  },

  'primary-g3-up-c5-s5': {
    summary: '复习口算和笔算乘法，包括整十数、进位乘法、0的乘法及简单应用题。',
    readingTimeMinutes: 10,
    concepts: [
      {
        name: '乘法方法汇总',
        definition: '口算拆分、竖式不进位、竖式进位、0的乘法，按题型选择。',
        intuition: '看清题目选合适方法。',
        example: '30\\times 6口算，36\\times 7竖式进位。',
      },
      {
        name: '乘法应用',
        definition: '求几个相同加数的和用乘法，如3个12是12\\times 3。',
        intuition: '每份一样多，有几份就乘几。',
        example: '每盒24支，5盒共120支，24\\times 5=120。',
      },
    ],
    keyPoints: ['口算笔算都要熟练', '进位要标记', '几个相同加数用乘法'],
    formulas: ['25\\times 4=100', '0\\times 99=0'],
    typicalProblems: [
      { question: '综合：45\\times 2=?', approach: '竖式进位。', solution: '45\\times 2=90。' },
      { question: '综合：每袋5kg，8袋多少kg？', approach: '5\\times 8=40。', solution: '40千克。' },
    ],
    commonMistakes: [
      { mistake: '进位遗漏', reason: '竖式乘法进位和加法类似。' },
      { mistake: '应用题列除法', reason: '几个相同加数用乘法。' },
    ],
  },

  'primary-g3-up-c6-s1': {
    summary: '了解数字编码在生活中的应用，如身份证号、邮政编码、学号等的组成规则。',
    readingTimeMinutes: 8,
    concepts: [
      {
        name: '数字编码',
        definition: '用数字按一定规则编成的代码，可以传递信息、区分不同对象。',
        intuition: '像给每个人一个专属号码，不会重复。',
        example: '学号20230101可能表示2023年入学1班1号。',
      },
      {
        name: '编码规则',
        definition: '不同位置上的数字代表不同含义，如地区、出生日期等。',
        intuition: '号码的每一段都有特定意思。',
        example: '邮政编码前两位可能表示省，后面表示市县。',
      },
    ],
    keyPoints: ['编码能传递信息', '不同位置含义不同', '编码要唯一不重复'],
    typicalProblems: [
      { question: '为什么学号不能两个同学一样？', approach: '编码要唯一区分。', solution: '否则无法区分不同学生。' },
      { question: '邮政编码有什么用？', approach: '帮助邮件分拣投递。', solution: '表示投递区域，方便邮政。' },
    ],
    commonMistakes: [
      { mistake: '认为编码是随便编的', reason: '编码有规则，不是随机数。' },
      { mistake: '混淆不同编码系统', reason: '身份证、邮编、学号规则不同。' },
    ],
  },

  'primary-g3-up-c7-s1': {
    summary: '认识线段、直线和射线，理解三者在端点个数和能否延伸上的区别。',
    readingTimeMinutes: 8,
    concepts: [
      {
        name: '线段',
        definition: '有两个端点，不能延伸，可以测量长度。',
        intuition: '像一根拉紧的绳子，两头固定。',
        example: '连接A、B两点的线段AB，可以量有多长。',
      },
      {
        name: '直线与射线',
        definition: '直线没有端点，向两端无限延伸；射线有一个端点，向一端无限延伸。',
        intuition: '直线像无限长的路，射线像手电筒的光。',
        example: '射线从A点向B方向无限延伸。',
        counterexample: '线段不能“延长”成直线除非去掉端点概念。',
      },
    ],
    keyPoints: ['线段有两个端点可测量', '直线无端点', '射线有一个端点'],
    typicalProblems: [
      { question: '线段有几个端点？', approach: '线段定义。', solution: '2个端点。' },
      { question: '手电筒光近似什么线？', approach: '从一点出发向一方延伸。', solution: '射线。' },
    ],
    commonMistakes: [
      { mistake: '直线和线段混淆', reason: '线段有限长，直线无限长。' },
      { mistake: '射线端点个数错', reason: '射线只有1个端点。' },
    ],
  },

  'primary-g3-up-c7-s2': {
    summary: '认识角及其各部分名称，学会用三角尺和量角器度量角的大小，单位是度。',
    readingTimeMinutes: 10,
    concepts: [
      {
        name: '角',
        definition: '从一点引出两条射线所组成的图形，这个点叫顶点，两条射线叫边。',
        intuition: '像打开的剪刀，两条边夹出的部分就是角。',
        example: '三角尺上的三个角，大小不同。',
      },
      {
        name: '角的度量',
        definition: '角的大小用度（°）表示，1周角=360°，直角=90°。',
        intuition: '量角器上有刻度，对准顶点和边来量。',
        formula: '1\\text{直角}=90°',
        example: '用量角器量得一个角是65°。',
      },
    ],
    keyPoints: ['角由顶点和两条边组成', '角的大小与边长短无关', '直角是90°'],
    formulas: ['1\\text{直角}=90°', '1\\text{平角}=180°'],
    typicalProblems: [
      { question: '一个角的两边越长角越大吗？', approach: '角的大小与边长无关。', solution: '不对，只与张开程度有关。' },
      { question: '三角尺上的直角是多少度？', approach: '直角定义。', solution: '90°。' },
    ],
    commonMistakes: [
      { mistake: '认为边越长角越大', reason: '角的大小看两条边夹角，不看边长。' },
      { mistake: '量角器读数错', reason: '内圈外圈刻度要看清，顶点对准中心。' },
    ],
  },

  'primary-g3-up-c7-s3': {
    summary: '复习线段、直线、射线及角的认识与度量，区分不同线型和角的特征。',
    readingTimeMinutes: 10,
    concepts: [
      {
        name: '线型对比',
        definition: '线段2端点可测；直线0端点无限；射线1端点无限延伸。',
        intuition: '记端点个数：线段2、射线1、直线0。',
        example: '可以用“210”记忆：线2、射1、直0。',
      },
      {
        name: '角的知识',
        definition: '角的组成、直角锐角钝角分类（拓展）、度量方法。',
        intuition: '小于90°是锐角，等于90°是直角，大于90°小于180°是钝角。',
        example: '45°是锐角，90°是直角，120°是钝角。',
      },
    ],
    keyPoints: ['三种线型端点不同', '角的大小用度衡量', '直角=90°'],
    formulas: ['1\\text{直角}=90°'],
    typicalProblems: [
      { question: '综合：射线有几个端点？', approach: '射线定义。', solution: '1个。' },
      { question: '综合：比直角小的角叫什么？', approach: '锐角。', solution: '锐角。' },
    ],
    commonMistakes: [
      { mistake: '线型混淆', reason: '按端点个数区分。' },
      { mistake: '量角读数内外圈混', reason: '看0°刻度在哪条边上。' },
    ],
  },

  'primary-g3-up-c8-s1': {
    summary: '认识几分之一：把一个物体或图形平均分成几份，其中一份用分数表示。',
    readingTimeMinutes: 9,
    concepts: [
      {
        name: '分数',
        definition: '把一个整体平均分成若干份，表示其中一份或几份的数叫分数。',
        intuition: '分蛋糕，平均切成4块，1块就是1/4。',
        formula: '\\frac{1}{4}',
        example: '把一张纸平均分成3份，取1份是1/3。',
        counterexample: '不平均分不能写分数，如一大一小两块不是1/2。',
      },
      {
        name: '分数各部分',
        definition: '中间的线叫分数线，下面叫分母（总份数），上面叫分子（取的份数）。',
        intuition: '分母说分成几份，分子说取几份。',
        example: '1/5中，5是分母，1是分子。',
      },
    ],
    keyPoints: ['必须平均分', '1/2表示一半', '分母是总份数分子是取的份数'],
    formulas: ['\\frac{1}{2}', '\\frac{1}{3}', '\\frac{1}{4}'],
    typicalProblems: [
      { question: '把8个苹果平均分给4人，每人得几分之几？', approach: '每人1/4。', solution: '每人得1/4，即2个。' },
      { question: '阴影占图形的几分之几（平均分成5份涂1份）？', approach: '1/5。', solution: '1/5。' },
    ],
    commonMistakes: [
      { mistake: '没平均分就写分数', reason: '分数前提必须是平均分。' },
      { mistake: '分子分母写反', reason: '上面是分子，下面是分母。' },
    ],
  },

  'primary-g3-up-c8-s2': {
    summary: '认识几分之几：取平均分成几份中的几份，如3/4表示4份中的3份。',
    readingTimeMinutes: 9,
    concepts: [
      {
        name: '几分之几',
        definition: '平均分成b份，取其中的a份，用a/b表示，读作b分之a。',
        intuition: '3/4就是平均切4块拿3块。',
        formula: '\\frac{3}{4}',
        example: '把长方形平均分成5份，涂3份，涂色部分是3/5。',
      },
      {
        name: '分数与除法',
        definition: 'a/b也可以理解为a除以b（后续拓展），3/4表示3÷4。',
        intuition: '3块蛋糕分给4人，每人得3/4块。',
        example: '2/5表示5份中的2份。',
      },
    ],
    keyPoints: ['分子≤分母时分数≤1', '几分之几是多个1/b', '同一整体才能比较'],
    formulas: ['\\frac{2}{5}', '\\frac{3}{8}'],
    typicalProblems: [
      { question: '平均分成8份取5份，用分数表示。', approach: '5/8。', solution: '5/8。' },
      { question: '3/5表示什么？', approach: '5份中取3份。', solution: '平均5份中的3份。' },
    ],
    commonMistakes: [
      { mistake: '分子大于分母时仍当几分之几', reason: '本课主要学真分数，分子≤分母。' },
      { mistake: '不同整体比较', reason: '必须同一个整体平均分。' },
    ],
  },

  'primary-g3-up-c8-s3': {
    summary: '掌握同分母分数的简单加减法：计算时分母不变，只把分子相加减。',
    readingTimeMinutes: 9,
    concepts: [
      {
        name: '同分母分数加法',
        definition: '分母相同，分子相加，分母不变，如1/5+2/5=3/5。',
        intuition: '同样大小的块，1块加2块得3块，每块还是1/5。',
        formula: '\\frac{1}{5}+\\frac{2}{5}=\\frac{3}{5}',
        example: '2/7+3/7=5/7。',
      },
      {
        name: '同分母分数减法',
        definition: '分母不变，分子相减，如3/4-1/4=2/4=1/2。',
        intuition: '3份减1份剩2份。',
        formula: '\\frac{3}{4}-\\frac{1}{4}=\\frac{2}{4}',
        example: '5/6-2/6=3/6=1/2。',
      },
    ],
    keyPoints: ['同分母加减分母不变', '分子相加减', '结果要约分（拓展）'],
    formulas: ['\\frac{2}{9}+\\frac{4}{9}=\\frac{6}{9}', '\\frac{5}{8}-\\frac{2}{8}=\\frac{3}{8}'],
    typicalProblems: [
      { question: '1/6+4/6=?', approach: '1+4=5，分母6。', solution: '5/6。' },
      { question: '7/10-3/10=?', approach: '7-3=4。', solution: '4/10。' },
    ],
    commonMistakes: [
      { mistake: '分子分母都加', reason: '同分母加减只动分子。' },
      { mistake: '分母变了', reason: '分母表示每份大小，不变。' },
    ],
  },

  'primary-g3-up-c8-s4': {
    summary: '复习分数的认识、读写、几分之几及同分母简单计算，建立分数初步概念。',
    readingTimeMinutes: 10,
    concepts: [
      {
        name: '分数知识网',
        definition: '平均分→几分之一→几分之几→同分母加减，层层递进。',
        intuition: '分数描述“部分与整体”的关系。',
        example: '1/4是基础，3/4是三个1/4。',
      },
      {
        name: '综合应用',
        definition: '看图写分数、比较大小（同分母分子大则大）、简单计算。',
        intuition: '同一圆平均分，涂色多分数大（同分母）。',
        example: '3/5>2/5，因为份数相同每份一样，3份>2份。',
      },
    ],
    keyPoints: ['平均分是前提', '同分母加减分子运算', '同分母比大小看分子'],
    formulas: ['\\frac{1}{2}+\\frac{1}{2}=1', '\\frac{4}{7}-\\frac{1}{7}=\\frac{3}{7}'],
    typicalProblems: [
      { question: '综合：2/5+1/5=?', approach: '3/5。', solution: '3/5。' },
      { question: '综合：3/8和5/8谁大？', approach: '同分母比分子。', solution: '5/8大。' },
    ],
    commonMistakes: [
      { mistake: '忘记平均分', reason: '复习时强调分数定义。' },
      { mistake: '加减法分母也运算', reason: '同分母只加减分子。' },
    ],
  },

  'primary-g3-up-c9-s1': {
    summary: '三年级上册总复习：万以内加减、乘法、混合运算等数与运算技能。',
    readingTimeMinutes: 11,
    concepts: [
      {
        name: '运算体系',
        definition: '加减乘、混合运算、口算笔算、进退位和进位，构成完整计算能力。',
        intuition: '不同运算有不同规则和竖式。',
        example: '36\\times 7竖式进位，(20-8)\\times 2先括号。',
      },
      {
        name: '计算策略',
        definition: '先观察能否口算，需要时用竖式；混合运算看有无括号。',
        intuition: '选对方法又快又准。',
        example: '30\\times 4口算，156\\times 3竖式。',
      },
    ],
    keyPoints: ['口算笔算熟练', '混合运算顺序', '乘法进位细心'],
    formulas: ['25\\times 4=100', '(15-3)\\times 2=24'],
    typicalProblems: [
      { question: '综合：48\\times 2=?', approach: '竖式进位。', solution: '96。' },
      { question: '综合：72\\div 8\\times 3=?', approach: '从左到右9\\times 3=27。', solution: '27。' },
    ],
    commonMistakes: [
      { mistake: '运算顺序错', reason: '括号优先，无括号从左到右。' },
      { mistake: '乘进位遗漏', reason: '竖式标记进位。' },
    ],
  },

  'primary-g3-up-c9-s2': {
    summary: '总复习数量关系：倍数、总价、剩余、相差等问题及乘法除法的应用。',
    readingTimeMinutes: 10,
    concepts: [
      {
        name: '倍数关系',
        definition: '一个数是另一个数的几倍，用除法：A是B的几倍即A÷B。',
        intuition: '12是3的4倍，因为12÷3=4。',
        example: '每份4元，3份12元，12是4的3倍。',
      },
      {
        name: '乘除应用',
        definition: '几个相同加数用乘法；平均分用除法；总价=单价×数量。',
        intuition: '买3个5元的，5\\times 3=15元。',
        example: '24本书放4个书架，每架6本，24÷4=6。',
      },
    ],
    keyPoints: ['相同加数→乘法', '平均分→除法', '总价=单价×数量'],
    typicalProblems: [
      { question: '综合：每支3元，买7支多少元？', approach: '3\\times 7=21。', solution: '21元。' },
      { question: '综合：20是5的几倍？', approach: '20\\div 5=4。', solution: '4倍。' },
    ],
    commonMistakes: [
      { mistake: '倍数关系列错式', reason: 'A是B的几倍用A÷B。' },
      { mistake: '总价用加法', reason: '单价相同多份用乘法。' },
    ],
  },

  'primary-g3-up-c9-s3': {
    summary: '总复习图形与测量：观察物体、线段射线、角、长度单位及分数初步。',
    readingTimeMinutes: 10,
    concepts: [
      {
        name: '图形与空间',
        definition: '观察方向、展开图、线型、角、长度单位构成空间观念。',
        intuition: '从看到、量到算，全方位理解。',
        example: '从上面看积木、量线段几厘米、认识直角。',
      },
      {
        name: '测量与分数',
        definition: '长度用合适单位；分数描述部分与整体。',
        intuition: '毫米量厚度，分数说占几分之几。',
        example: '1km=1000m，阴影占3/8。',
      },
    ],
    keyPoints: ['线型按端点区分', '长度单位换算', '分数要平均分'],
    formulas: ['1\\text{km}=1000\\text{m}', '1\\text{cm}=10\\text{mm}'],
    typicalProblems: [
      { question: '综合：线段和射线区别？', approach: '端点数。', solution: '线段2端点，射线1端点。' },
      { question: '综合：2dm=?cm', approach: '20cm。', solution: '20厘米。' },
    ],
    commonMistakes: [
      { mistake: '单位换算进率错', reason: '整理进率表复习。' },
      { mistake: '观察方向混淆', reason: '明确从哪面看。' },
    ],
  },

  'primary-g3-up-c10-s1': {
    summary: '学习搭配问题：用有序列举或连线法，不重复不遗漏地找出搭配总数。',
    readingTimeMinutes: 9,
    concepts: [
      {
        name: '搭配问题',
        definition: '从几类物品中各选一个组成一组，求一共有多少种不同搭配。',
        intuition: '穿衣服：3件上衣2条裤子，每件上衣配每条裤子。',
        example: '2种饮料3种点心，一种饮料配一种点心，2\\times 3=6种搭配。',
      },
      {
        name: '有序列举',
        definition: '按一定顺序列出所有搭配，不重复不遗漏，或用乘法原理。',
        intuition: '第一个选2种，每个又配3种，共2\\times 3=6种。',
        example: 'A1、A2两种，B1、B2、B3三种，搭配A1B1、A1B2……共6种。',
      },
    ],
    keyPoints: ['有序列举不遗漏', '乘法：第一类数×第二类数', '画连线帮助思考'],
    formulas: ['\\text{搭配数}=\\text{第一类}\\times\\text{第二类}'],
    typicalProblems: [
      { question: '3顶帽子2副手套，各戴一顶一副，几种搭配？', approach: '3\\times 2=6。', solution: '6种搭配。' },
      { question: '2种主食4种菜，一主食一菜几种？', approach: '2\\times 4=8。', solution: '8种。' },
    ],
    commonMistakes: [
      { mistake: '重复计数', reason: '用有序列举或乘法避免重复。' },
      { mistake: '遗漏某些搭配', reason: '固定一个选另一个，逐个配对。' },
    ],
  },
};

module.exports = { CONTENT_BODIES };
