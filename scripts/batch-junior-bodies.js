/**
 * 初中内容正文（89 个小节）
 * 与 generate-batch-junior.js 配合使用
 */
const CONTENT_BODIES = {
  'junior-g7-up-c1-s1': {
    "summary": "理解正数、负数的意义，会用正负号表示具有相反意义的量，建立数轴上“左负右正”的直观认识。",
    "readingTimeMinutes": 10,
    "concepts": [
      {
        "name": "正数与负数",
        "definition": "大于 0 的数叫正数，小于 0 的数叫负数；0 既不是正数也不是负数。",
        "intuition": "温度计上零上为正、零下为负；收入为正、支出为负——正负表示相反方向的变化。",
        "formula": "+a \\text{ 表示正方向，} -a \\text{ 表示相反方向}",
        "example": "海拔 +8848 m 表示高于海平面 8848 m，-154 m 表示低于海平面 154 m。",
        "counterexample": "“没有温度”用 0℃ 表示，不能写成 -0 表示没有。"
      },
      {
        "name": "相反意义的量",
        "definition": "用正负数表示时，要先规定其中一个方向（或状态）为正，另一个为负。",
        "intuition": "像规定“向东为正”，则向西就是负；规定“盈利为正”，亏损就是负。",
        "example": "若规定向东走 3 km 记为 +3 km，则向西走 5 km 记为 -5 km。",
        "counterexample": "不先规定正方向就写 +5、-3，无法判断实际含义。"
      }
    ],
    "keyPoints": [
      "0 是正负数的分界，不是正数也不是负数",
      "表示相反意义的量须先规定正方向",
      "正号“+”通常可省略，负号“-”不能省略"
    ],
    "formulas": [
      "+a",
      "-a",
      "0"
    ],
    "typicalProblems": [
      {
        "question": "若规定盈利 200 元记为 +200，亏损 150 元应如何表示？",
        "approach": "亏损与盈利相反，用负数表示。",
        "solution": "记为 -150 元。"
      },
      {
        "question": "在数轴上，-3 与 +2 哪个数离原点更远？",
        "approach": "比较绝对值，即到原点距离。",
        "solution": "|-3|=3，|+2|=2，-3 离原点更远。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "认为 0 是正数",
        "reason": "0 是正负数的分界点，不属于正数集合。"
      },
      {
        "mistake": "未说明正方向就写正负",
        "reason": "相反意义的量必须约定哪一类记为正。"
      }
    ]
  },

  'junior-g7-up-c1-s2': {
    "summary": "掌握有理数的分类、数轴表示及大小比较，理解绝对值的几何意义。",
    "readingTimeMinutes": 12,
    "concepts": [
      {
        "name": "有理数",
        "definition": "整数和分数统称有理数，可写成分数 $\\dfrac{p}{q}$（$q\\neq0$，$p,q$ 为整数）的形式。",
        "intuition": "数轴上每一个点都对应一个有理数（或实数），有理数填满数轴上的“格点”部分。",
        "formula": "\\text{有理数} = \\dfrac{p}{q}\\ (p,\\,q\\text{ 为整数，}q\\neq 0)",
        "example": "3、-2、0、$\\dfrac{3}{4}$、$-0.5$ 都是有理数。",
        "counterexample": "$\\pi$、$\\sqrt{2}$ 不是有理数，不能写成分数形式。"
      },
      {
        "name": "绝对值",
        "definition": "数轴上表示数 $a$ 的点到原点的距离，记作 $|a|$；$|a|\\geq0$。",
        "intuition": "绝对值只看“有多远”，不看“往哪边”；-5 和 +5 到原点距离都是 5。",
        "formula": "|a| = \\begin{cases} a & (a\\geq0) \\\\ -a & (a<0) \\end{cases}",
        "example": "|-7|=7，|3.2|=3.2，|0|=0。",
        "counterexample": "|a|=-3 无解，距离不能为负。"
      }
    ],
    "keyPoints": [
      "有理数包括整数、分数、有限小数和循环小数",
      "比较负数大小：绝对值大的反而小",
      "数轴上右边的数总比左边的大"
    ],
    "formulas": [
      "|a|\\geq0",
      "a>0 \\Leftrightarrow |a|=a",
      "a<0 \\Leftrightarrow |a|=-a"
    ],
    "typicalProblems": [
      {
        "question": "比较 $-2.5$ 与 $-\\dfrac{7}{3}$ 的大小。",
        "approach": "同为负，比较绝对值，绝对值大的数反而小。",
        "solution": "|-2.5|=2.5，|-7/3|≈2.33，因 2.5>2.33，故 -2.5<-7/3。"
      },
      {
        "question": "求 $| -\\dfrac{4}{5} | + | 0 | - | 1.2 |$ 的值。",
        "approach": "分别求绝对值再运算。",
        "solution": "4/5 + 0 - 1.2 = 0.8 - 1.2 = -0.4。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "认为两个负数中绝对值大的更大",
        "reason": "负数比较时符号相反：|-5|>|−2|，但 -5<-2。"
      },
      {
        "mistake": "把 -|3| 与 |-3| 混淆",
        "reason": "-|3|=-3，而 |-3|=3，符号位置不同结果不同。"
      }
    ]
  },

  'junior-g7-up-c2-s1': {
    "summary": "掌握有理数加减法的法则，理解“同号相加、异号相减、取绝对值较大数的符号”的运算规律。",
    "readingTimeMinutes": 12,
    "concepts": [
      {
        "name": "有理数加法法则",
        "definition": "同号两数相加，取相同符号，并把绝对值相加；异号两数相加，取绝对值较大数的符号，并用较大绝对值减较小绝对值；互为相反数的两数和为 0。",
        "intuition": "同向行走距离相加仍同向；反向行走看哪边走得更远，结果偏向那边。",
        "formula": "(+a)+(+b)=+(a+b),\\quad (-a)+(-b)=-(a+b)",
        "example": "(-3)+(-5)=-8；(-7)+4=-3（取负号，7-4=3）。",
        "counterexample": "(-2)+3=1，不是 -5；异号不能直接把绝对值相加。"
      },
      {
        "name": "减法化为加法",
        "definition": "减去一个数，等于加上这个数的相反数：$a-b=a+(-b)$。",
        "intuition": "“减去向东 3 步”等于“加上向西 3 步”。",
        "formula": "a - b = a + (-b)",
        "example": "5-(-2)=5+2=7；(-4)-3=(-4)+(-3)=-7。"
      }
    ],
    "keyPoints": [
      "减法统一化为加法",
      "多个数相加，可先归类同号再合并",
      "利用交换律、结合律简化运算"
    ],
    "formulas": [
      "a-b=a+(-b)",
      "(-a)+a=0"
    ],
    "typicalProblems": [
      {
        "question": "计算 $(-12)+(+7)+(-5)$。",
        "approach": "先算两个负数，再加正数。",
        "solution": "(-12)+(-5)=-17，-17+7=-10。"
      },
      {
        "question": "计算 $3\\dfrac{1}{2} - (-2\\dfrac{1}{4})$。",
        "approach": "减负数等于加正数。",
        "solution": "3.5+2.25=5.75，即 5¾。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "异号相加时符号判断错误",
        "reason": "应比较绝对值大小，取较大绝对值对应的符号。"
      },
      {
        "mistake": "a-b 中 b 为负时变号出错",
        "reason": "减去负数要变成加正数，如 3-(-2)=3+2。"
      }
    ]
  },

  'junior-g7-up-c2-s2': {
    "summary": "掌握有理数乘除法法则与多个有理数混合运算的顺序，理解“同号得正、异号得负”。",
    "readingTimeMinutes": 12,
    "concepts": [
      {
        "name": "乘法法则",
        "definition": "两数相乘，同号得正，异号得负，并把绝对值相乘；任何数与 0 相乘得 0。",
        "intuition": "连续两次反向（负负）回到正向；一正一负则仍为负。",
        "formula": "(-a)\\times(-b)=ab,\\quad (-a)\\times b=-ab",
        "example": "(-3)×4=-12；(-2)×(-5)=10。",
        "counterexample": "(-3)×(-2)×0=0，不能忽略与 0 相乘的特殊性。"
      },
      {
        "name": "除法法则",
        "definition": "除以一个不为 0 的数，等于乘这个数的倒数；符号法则与乘法相同。",
        "intuition": "“除以负的”等于“乘以负的倒数”。",
        "formula": "a\\div b = a\\times\\dfrac{1}{b}\\ (b\\neq0)",
        "example": "(-12)÷3=-4；(-8)÷(-2)=4。"
      }
    ],
    "keyPoints": [
      "乘除同级，从左到右；加减同级，从左到右",
      "先算乘除，后算加减；有括号先算括号",
      "多个因数中负号个数为偶数则积为正"
    ],
    "formulas": [
      "(-1)^n: n偶数为1，n奇数为-1"
    ],
    "typicalProblems": [
      {
        "question": "计算 $(-2)\\times(-3)\\times(-4)$。",
        "approach": "三个负号，积为负；绝对值相乘。",
        "solution": "(-2)×(-3)×(-4)=-24。"
      },
      {
        "question": "计算 $(-18)\\div3\\times(-\\dfrac{1}{6})$。",
        "approach": "同级从左到右，注意符号。",
        "solution": "(-18)÷3=-6，-6×(-1/6)=1。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "乘除混合时随意改变顺序",
        "reason": "同级运算须从左到右，不能随意交换。"
      },
      {
        "mistake": "负号个数数错",
        "reason": "每出现一个负因数或负除数，符号翻转一次。"
      }
    ]
  },

  'junior-g7-up-c2-s3': {
    "summary": "理解乘方的意义，掌握有理数乘方运算及科学记数法，注意符号与括号的处理。",
    "readingTimeMinutes": 11,
    "concepts": [
      {
        "name": "乘方",
        "definition": "求 $n$ 个相同因数 $a$ 的积的运算叫乘方，记作 $a^n$；$a$ 是底数，$n$ 是指数。",
        "intuition": "2³ 就是三个 2 相乘，像面积、体积的维度扩展。",
        "formula": "a^n = \\underbrace{a\\times a\\times\\cdots\\times a}_{n个}",
        "example": "(-2)⁴=16；(-2)³=-8。",
        "counterexample": "(-2)²=4，而 -2²=-4；括号位置决定底数是否含负号。"
      },
      {
        "name": "科学记数法",
        "definition": "把一个大于 10 的数表示成 $a\\times10^n$ 的形式，其中 $1\\leq|a|<10$，$n$ 为正整数。",
        "intuition": "把大数“拆”成一位整数与 10 的幂，便于读写和比较。",
        "formula": "N = a\\times10^n\\ (1\\leq a<10)",
        "example": "300000000=3×10⁸；0.000006=6×10⁻⁶。"
      }
    ],
    "keyPoints": [
      "负数的偶次幂为正，奇次幂为负",
      "底数含负号必须加括号",
      "科学记数法中 a 是一位整数"
    ],
    "formulas": [
      "(-a)^{2n}=a^{2n}",
      "(-a)^{2n+1}=-a^{2n+1}"
    ],
    "typicalProblems": [
      {
        "question": "计算 $(-1)^{2024} + (-2)^3$。",
        "approach": "偶次幂 (-1) 为 1，(-2)³=-8。",
        "solution": "1+(-8)=-7。"
      },
      {
        "question": "用科学记数法表示 0.000000045。",
        "approach": "小数点右移确定 n 为负。",
        "solution": "4.5×10⁻⁸。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "-3² 与 (-3)² 混淆",
        "reason": "-3²=-9（先平方再取负），(-3)²=9（底数为 -3）。"
      },
      {
        "mistake": "科学记数法中 a 写成两位数",
        "reason": "a 必须满足 1≤|a|<10，如 45×10⁵ 应写成 4.5×10⁶。"
      }
    ]
  },

  'junior-g7-up-c3-s1': {
    "summary": "理解用字母表示数的意义，会根据实际问题列出代数式并解释其中字母的含义。",
    "readingTimeMinutes": 10,
    "concepts": [
      {
        "name": "字母表示数",
        "definition": "用字母 $x,y,a,b$ 等表示任意一个数或特定范围内的数，使数量关系具有一般性。",
        "intuition": "字母像“占位符”，同一个式子可以代表一类情况，而不只是一个例子。",
        "formula": "S = ab\\ (\\text{长方形面积})",
        "example": "长方形长 $a$ cm、宽 $b$ cm，周长 $C=2(a+b)$ cm。",
        "counterexample": "字母不是标签，$2a$ 表示 $a+a$，不是 $2$ 和 $a$ 并列无关。"
      },
      {
        "name": "代数式",
        "definition": "用运算符号把数或表示数的字母连接成的式子；单独一个数或字母也是代数式。",
        "intuition": "代数式是“带字母的算式”，字母可以取不同的值。",
        "example": "3x+2、$\\dfrac{a+b}{2}$、$\\pi r^2$ 都是代数式。",
        "counterexample": "等号连接的叫方程，如 2x+1=5 不是代数式（是方程）。"
      }
    ],
    "keyPoints": [
      "同一字母在同一问题中通常表示同一量",
      "含字母的式子要注明单位",
      "列式前先明确各量的关系"
    ],
    "formulas": [
      "C=2\\pi r",
      "v=s/t"
    ],
    "typicalProblems": [
      {
        "question": "小明有 $a$ 元，买书用去 12 元，还剩多少元？",
        "approach": "剩余=原有-用去。",
        "solution": "还剩 $(a-12)$ 元。"
      },
      {
        "question": "三个连续整数，中间数为 $n$，表示这三个数的和。",
        "approach": "前一个 n-1，后一个 n+1。",
        "solution": "和为 $(n-1)+n+(n+1)=3n$。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "2a 与 a+2 混淆",
        "reason": "2a 是 a 的两倍，a+2 是 a 加 2，含义不同。"
      },
      {
        "mistake": "列式时单位不统一",
        "reason": "如长用米、宽用厘米，须先换算再列式。"
      }
    ]
  },

  'junior-g7-up-c3-s2': {
    "summary": "会在给定字母取值时求代数式的值，理解代入求值的步骤与符号处理。",
    "readingTimeMinutes": 10,
    "concepts": [
      {
        "name": "代数式的值",
        "definition": "用数值代替代数式中的字母，按运算关系计算得到的结果，叫代数式在该取值下的值。",
        "intuition": "把字母“填”成具体数字，式子就变成普通的算术计算。",
        "formula": "x=2 \\text{ 时，} 3x+1 \\text{ 的值为 } 3\\times2+1=7",
        "example": "当 $a=-1$，$b=3$ 时，$2a-b=2×(-1)-3=-5$。",
        "counterexample": "代入时忽略括号，如 $x=-2$ 时算 $x²$ 得 -4 是错误的。"
      },
      {
        "name": "代入法则",
        "definition": "代入负数或分数时，原式中字母前的系数、指数、分母等须加括号以保证运算正确。",
        "intuition": "负号像“附件”，代入时要把整个替换物包在括号里。",
        "example": "当 $x=-3$ 时，$-2x²=-2×(-3)²=-2×9=-18$。"
      }
    ],
    "keyPoints": [
      "代入负数务必加括号",
      "先代入再按运算顺序计算",
      "多个字母时逐个代入或整体代入均可"
    ],
    "formulas": [
      "(x+y)^2 \\text{ 代入时整体加括号}"
    ],
    "typicalProblems": [
      {
        "question": "当 $x=-2$，$y=\\dfrac{1}{3}$ 时，求 $3x-2y$ 的值。",
        "approach": "代入并注意符号。",
        "solution": "3×(-2)-2×(1/3)=-6-2/3=-20/3。"
      },
      {
        "question": "若 $a+b=5$，$ab=6$，求 $2a+2b$ 的值。",
        "approach": "提取公因式，整体代入。",
        "solution": "2a+2b=2(a+b)=2×5=10。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "x=-2 时代入 -x² 算成 -4",
        "reason": "应先算 (-2)²=4，再取负得 -4；注意运算顺序。"
      },
      {
        "mistake": "分数代入时不加括号",
        "reason": "如 2×1/2 与 2×(1/2) 在复杂式中可能歧义。"
      }
    ]
  },

  'junior-g7-up-c4-s1': {
    "summary": "认识单项式、多项式及整式的概念，理解次数、系数、项等术语。",
    "readingTimeMinutes": 11,
    "concepts": [
      {
        "name": "单项式",
        "definition": "数与字母的积组成的代数式，单独一个数或字母也是单项式；系数是数字因数，次数是所有字母指数之和。",
        "intuition": "单项式只有“一项”，像 3x²、-5ab、7 都是单项式。",
        "formula": "3x^2y \\text{ 系数 } 3，\\text{次数 } 3",
        "example": "-0.5x³ 的系数是 -0.5，次数是 3。",
        "counterexample": "x+1 不是单项式，有两项相加。"
      },
      {
        "name": "多项式",
        "definition": "几个单项式的和叫多项式；每一项的系数、次数按该项中字母最高次确定。",
        "intuition": "多项式像“几个单项式排队相加”，项数由加号分隔的个数决定。",
        "example": "2x²-3x+1 是三项式，次数为 2（最高次项 2x²）。",
        "counterexample": "1/(x+1) 不是整式，分母含字母。"
      }
    ],
    "keyPoints": [
      "整式包括单项式和多项式，分母不含字母",
      "系数包括前面的符号",
      "多项式的次数看最高次项"
    ],
    "formulas": [
      "\\text{单项式次数}=\\sum\\text{字母指数}"
    ],
    "typicalProblems": [
      {
        "question": "指出 $-2x^2y + 5x - 7$ 的项、系数和次数。",
        "approach": "按加号拆分各项。",
        "solution": "三项：-2x²y（系数-2，次数3）、5x（系数5，次数1）、-7（常数项）。"
      },
      {
        "question": "若单项式 $-\\dfrac{2a^2b}{3}$ 的次数为 4，求 $a$ 的指数（已知 b 的指数为 1）。",
        "approach": "次数=字母指数之和。",
        "solution": "a 的指数为 3。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "系数不含符号",
        "reason": "如 -3x 的系数是 -3，不是 3。"
      },
      {
        "mistake": "把常数项次数说成 0 次时表述混乱",
        "reason": "常数项可视为次数 0 或单独说明为常数项。"
      }
    ]
  },

  'junior-g7-up-c4-s2': {
    "summary": "掌握整式加减的去括号与合并同类项，能化简并求值。",
    "readingTimeMinutes": 12,
    "concepts": [
      {
        "name": "同类项",
        "definition": "所含字母相同，且相同字母的指数也相同的项叫同类项；常数项都是同类项。",
        "intuition": "同类项像“同一种水果”，可以合并成一堆。",
        "formula": "3x^2 + 2x^2 = 5x^2",
        "example": "5ab 与 -2ab 是同类项，可合并为 3ab。",
        "counterexample": "3x² 与 3x 不是同类项，指数不同不能合并。"
      },
      {
        "name": "去括号法则",
        "definition": "括号前是“+”，去括号不变号；括号前是“-”，去括号各项变号。",
        "intuition": "减号像“翻转开关”，穿过括号时里面各项符号都要翻转。",
        "formula": "a-(b+c)=a-b-c,\\quad a+(b-c)=a+b-c",
        "example": "3x-(2x-1)=3x-2x+1=x+1。"
      }
    ],
    "keyPoints": [
      "合并同类项：系数相加，字母部分不变",
      "去括号时注意符号，尤其是括号前为负",
      "化简后再代入求值更简便"
    ],
    "formulas": [
      "ax+bx=(a+b)x"
    ],
    "typicalProblems": [
      {
        "question": "化简 $2(3x-1)-3(x+2)$。",
        "approach": "去括号再合并同类项。",
        "solution": "6x-2-3x-6=3x-8。"
      },
      {
        "question": "化简并求值：$3a²-2a+1-(a²-a-2)$，其中 $a=-1$。",
        "approach": "先去括号化简。",
        "solution": "2a²-a+3，代入得 2+1+3=6。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "去括号时只变第一项符号",
        "reason": "括号前为负时，括号内每一项都要变号。"
      },
      {
        "mistake": "合并时字母指数改变",
        "reason": "合并同类项只加系数，x² 与 x² 合并仍为 x²。"
      }
    ]
  },

  'junior-g7-up-c5-s1': {
    "summary": "理解方程、方程的解等概念，会根据等量关系列一元一次方程。",
    "readingTimeMinutes": 11,
    "concepts": [
      {
        "name": "方程",
        "definition": "含有未知数的等式叫方程；只含一个未知数且未知数次数为 1 的方程叫一元一次方程。",
        "intuition": "方程是“带未知数的平衡天平”，两边相等。",
        "formula": "ax+b=0\\ (a\\neq0)",
        "example": "2x+3=7 是一元一次方程；x²+1=0 不是一次方程。",
        "counterexample": "2x+3 不是方程，没有等号。"
      },
      {
        "name": "方程的解",
        "definition": "使方程左右两边相等的未知数的值，叫方程的解。",
        "intuition": "解就是“猜对”的那个数，代入后等式成立。",
        "example": "x=2 是 3x-1=5 的解，因为 3×2-1=5。",
        "counterexample": "x=1 不是 3x-1=5 的解，3×1-1=2≠5。"
      }
    ],
    "keyPoints": [
      "列方程关键是找等量关系",
      "设未知数要清晰，单位要一致",
      "检验：把解代入原方程看是否成立"
    ],
    "formulas": [
      "\\text{总量}=\\text{部分之和}"
    ],
    "typicalProblems": [
      {
        "question": "某数加 5 等于 12，列方程。",
        "approach": "设某数为 x，加 5 等于 12。",
        "solution": "x+5=12。"
      },
      {
        "question": "判断 x=3 是否为 2(x-1)=4 的解。",
        "approach": "代入左边计算。",
        "solution": "2(3-1)=4，成立，是解。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "列方程时单位不统一",
        "reason": "如一个用千克一个用克，须先统一。"
      },
      {
        "mistake": "把代数式与方程混淆",
        "reason": "必须有等号才是方程。"
      }
    ]
  },

  'junior-g7-up-c5-s2': {
    "summary": "掌握解一元一次方程的基本步骤：去分母、去括号、移项、合并同类项、系数化为 1。",
    "readingTimeMinutes": 13,
    "concepts": [
      {
        "name": "等式性质",
        "definition": "等式两边同加（减）、同乘（除以不为零的数）同一个数或式，等式仍成立。",
        "intuition": "天平两边同时加同样重量，仍然平衡——这就是移项、系数化 1 的依据。",
        "formula": "a=b \\Rightarrow a+c=b+c,\\quad a=b \\Rightarrow ka=kb\\ (k\\neq0)",
        "example": "x+3=7 两边减 3 得 x=4。"
      },
      {
        "name": "移项",
        "definition": "把方程中的项从一边移到另一边时改变符号，叫移项。",
        "intuition": "“过桥要变号”——从等号一边到另一边，符号要翻转。",
        "formula": "x+3=7 \\Rightarrow x=7-3",
        "example": "2x-5=3 移项得 2x=3+5=8，x=4。",
        "counterexample": "移项时不变号会导致错误，如 x+3=7 写成 x=7+3。"
      }
    ],
    "keyPoints": [
      "移项要变号",
      "去分母时各项都要乘最小公倍数",
      "系数化为 1 时注意符号"
    ],
    "formulas": [
      "ax=b \\Rightarrow x=\\dfrac{b}{a}\\ (a\\neq0)"
    ],
    "typicalProblems": [
      {
        "question": "解方程 $\\dfrac{2x-1}{3} - \\dfrac{x+2}{2} = 1$。",
        "approach": "去分母 6，去括号，移项合并。",
        "solution": "4(2x-1)-3(x+2)=6，5x-10=6，x=16/5。"
      },
      {
        "question": "解方程 $3(2x-1)-2(x+3)=x+1$。",
        "approach": "去括号后移项。",
        "solution": "6x-3-2x-6=x+1，3x=10，x=10/3。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "去分母时漏乘某项",
        "reason": "方程每一项都要乘最小公倍数，包括常数项。"
      },
      {
        "mistake": "移项不变号",
        "reason": "移项本质是两边同加相反数，符号必须改变。"
      }
    ]
  },

  'junior-g7-up-c5-s3': {
    "summary": "运用一元一次方程解决行程、工程、配套等实际问题，掌握审题与建模步骤。",
    "readingTimeMinutes": 14,
    "concepts": [
      {
        "name": "行程问题",
        "definition": "路程=速度×时间；相向而行路程和=速度和×时间；同向追及路程差=速度差×时间。",
        "intuition": "两人相向而行，像“对开”，每小时靠近的距离是速度和。",
        "formula": "s=vt,\\quad s_{\\text{和}}=v_{\\text{和}}t,\\quad s_{\\text{差}}=v_{\\text{差}}t",
        "example": "甲 5 km/h、乙 3 km/h 相向，2 小时相遇，路程和 (5+3)×2=16 km。"
      },
      {
        "name": "工程问题",
        "definition": "工作量=工作效率×工作时间；常设总工作量为 1，效率为完成单位工作所需时间的倒数。",
        "intuition": "甲单独 6 天完成，甲效率就是每天 1/6。",
        "formula": "\\dfrac{1}{a}+\\dfrac{1}{b}=\\dfrac{1}{t}",
        "example": "甲 6 天、乙 4 天完成，合作效率 1/6+1/4=5/12，需 12/5 天。"
      }
    ],
    "keyPoints": [
      "审题：找已知、未知和等量关系",
      "设元要合理，答要带单位",
      "检验解是否符合实际（如时间为正）"
    ],
    "formulas": [
      "\\text{利润}=\\text{售价}-\\text{进价}"
    ],
    "typicalProblems": [
      {
        "question": "父子相距 28 km，父骑 16 km/h，子骑 12 km/h 相向而行，几小时相遇？",
        "approach": "路程和=28。",
        "solution": "设 t 小时，(16+12)t=28，t=1。"
      },
      {
        "question": "某商品进价 80 元，按 25% 利润率定价，再八折出售，求售价。",
        "approach": "定价=进价×(1+利润率)，售价=定价×折扣。",
        "solution": "定价 100 元，售价 80 元。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "相向与同向公式混用",
        "reason": "相向用速度和，同向追及用速度差。"
      },
      {
        "mistake": "工程问题效率相加后直接当天数",
        "reason": "效率相加得的是单位时间完成量，需再求时间。"
      }
    ]
  },

  'junior-g7-up-c6-s1': {
    "summary": "认识立体图形与平面图形，理解从不同方向观察几何体得到的视图。",
    "readingTimeMinutes": 10,
    "concepts": [
      {
        "name": "立体图形与平面图形",
        "definition": "长方体、圆柱等占有空间的是立体图形；三角形、圆等只在平面上的是平面图形。",
        "intuition": "立体图形可以拿在手里，平面图形像画在纸上的形状。",
        "example": "魔方是立方体（立体），它的每个面是正方形（平面）。",
        "counterexample": "圆是平面图形，球是立体图形，二者不同。"
      },
      {
        "name": "三视图",
        "definition": "从正面、左面、上面观察立体图形得到的三个平面图形，分别叫主视图、左视图、俯视图。",
        "intuition": "像给物体拍三张不同角度的“证件照”。",
        "example": "圆柱的主视图是矩形，俯视图是圆。"
      }
    ],
    "keyPoints": [
      "立体图形由面、棱、顶点组成",
      "不同方向看到的形状可能不同",
      "画视图时注意可见棱与轮廓"
    ],
    "typicalProblems": [
      {
        "question": "正方体的面数、棱数、顶点数各是多少？",
        "approach": "回忆正方体结构。",
        "solution": "6 个面、12 条棱、8 个顶点。"
      },
      {
        "question": "一个几何体主视图和左视图都是矩形，俯视图是圆，这是什么几何体？",
        "approach": "结合三视图特征。",
        "solution": "圆柱。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "混淆圆与球",
        "reason": "圆是平面曲线，球是空间立体。"
      },
      {
        "mistake": "画视图时虚线使用不当",
        "reason": "看不见棱通常用虚线，轮廓用实线。"
      }
    ]
  },

  'junior-g7-up-c6-s2': {
    "summary": "理解直线、射线、线段的概念与表示，掌握两点间距离和线段的中点。",
    "readingTimeMinutes": 11,
    "concepts": [
      {
        "name": "直线、射线、线段",
        "definition": "直线向两端无限延伸；射线有一个端点向一端无限延伸；线段有两个端点，长度有限。",
        "intuition": "直线像无限长的路，射线像手电筒的光，线段像一根固定长度的绳。",
        "formula": "AB \\text{ 表示线段；射线 } \\overrightarrow{AB}",
        "example": "手电筒射出的光可抽象为射线，有两个端点的桌边是线段。",
        "counterexample": "射线 BA 与射线 AB 端点不同，方向不同，不是同一条射线。"
      },
      {
        "name": "两点间距离",
        "definition": "连接两点间的线段的长度，叫两点间的距离；两点之间线段最短。",
        "intuition": "走直线最近，绕弯会更长——这是线段最短的生活经验。",
        "formula": "AB = |a-b| \\text{（数轴上）}",
        "example": "数轴上 A(-2)、B(3)，AB=|3-(-2)|=5。"
      }
    ],
    "keyPoints": [
      "线段可度量，直线和射线不可度量长度",
      "中点将线段分成相等的两部分",
      "两点确定一条直线"
    ],
    "formulas": [
      "AM=MB=\\dfrac{1}{2}AB \\text{（M 为中点）}"
    ],
    "typicalProblems": [
      {
        "question": "线段 AB=8 cm，M 为 AB 中点，求 AM。",
        "approach": "中点平分线段。",
        "solution": "AM=4 cm。"
      },
      {
        "question": "数轴上 P 在 -3，Q 在 5，求 PQ 的长度。",
        "approach": "大数减小数或取绝对值。",
        "solution": "PQ=8。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "射线 AB 与射线 BA 混为一谈",
        "reason": "端点和方向都决定射线，顺序不能颠倒。"
      },
      {
        "mistake": "线段 AB 与 BA 认为不同",
        "reason": "线段没有方向，AB 与 BA 表示同一条线段。"
      }
    ]
  },

  'junior-g7-up-c6-s3': {
    "summary": "理解角的概念、度量与分类，掌握角的计算与余角、补角关系。",
    "readingTimeMinutes": 12,
    "concepts": [
      {
        "name": "角",
        "definition": "有公共端点的两条射线组成的图形叫角；角的大小与边的长短无关，由旋转量决定。",
        "intuition": "角像打开的门，门轴是顶点，两扇门边是两条边。",
        "formula": "1^\\circ = 60',\\quad 1' = 60''",
        "example": "直角 90°，平角 180°，周角 360°。",
        "counterexample": "两条射线若无公共端点，不能组成角。"
      },
      {
        "name": "余角与补角",
        "definition": "两个角和为 90° 互余，和为 180° 互补。",
        "intuition": "余角像拼成直角的两块，补角像拼成平角的两块。",
        "formula": "\\alpha + \\beta = 90^\\circ \\text{（互余）},\\quad \\alpha + \\beta = 180^\\circ \\text{（互补）}",
        "example": "30° 的余角是 60°，120° 的补角是 60°。"
      }
    ],
    "keyPoints": [
      "角的大小与边长无关",
      "同角或等角的余角相等",
      "方位角从北方向顺时针测量"
    ],
    "formulas": [
      "\\text{补角}=180^\\circ-\\alpha",
      "\\text{余角}=90^\\circ-\\alpha"
    ],
    "typicalProblems": [
      {
        "question": "一个角是 35°，求它的余角和补角。",
        "approach": "分别用 90° 和 180° 减。",
        "solution": "余角 55°，补角 145°。"
      },
      {
        "question": "∠A 与 ∠B 互余，∠A=2∠B，求 ∠A。",
        "approach": "列方程 ∠A+∠B=90°。",
        "solution": "2∠B+∠B=90°，∠B=30°，∠A=60°。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "认为角的大小与边长有关",
        "reason": "角由两条边的张开程度决定，与画的长短无关。"
      },
      {
        "mistake": "互余与互补混淆",
        "reason": "互余和为 90°，互补和为 180°。"
      }
    ]
  },

  'junior-g7-down-c1-s1': {
    "summary": "理解两条直线相交形成的对顶角、邻补角及其性质，会用“对顶角相等、邻补角互补”进行角度计算与推理。",
    "readingTimeMinutes": 12,
    "concepts": [
      {
        "name": "对顶角",
        "definition": "两条直线相交，有一个公共顶点且两边互为反向延长线的两个角，叫做对顶角。",
        "intuition": "像“X”形交叉的两条直线，相对的角是对顶角，它们张开程度相同。",
        "formula": "\\angle 1 = \\angle 3,\\quad \\angle 2 = \\angle 4 \\text{（对顶角相等）}",
        "example": "直线 AB 与 CD 交于 O，∠AOC 与 ∠BOD 是对顶角，若 ∠AOC=65°，则 ∠BOD=65°。",
        "counterexample": "∠AOC 与 ∠AOD 有公共边，不是对顶角，而是邻补角。"
      },
      {
        "name": "邻补角",
        "definition": "两条直线相交，有一个公共顶点且有一条公共边的两个角，互为邻补角；邻补角的和为 180°。",
        "intuition": "相邻的两个角拼成一条直线，像打开平角的两半。",
        "formula": "\\angle 1 + \\angle 2 = 180^\\circ",
        "example": "∠AOC=65°，则邻补角 ∠AOD=180°-65°=115°。",
        "counterexample": "两个角和为 180° 不一定是邻补角，还须共顶点、共一边且另一边互为反向延长线。"
      }
    ],
    "keyPoints": [
      "对顶角相等，邻补角互补",
      "识别对顶角时看是否“相对”且两边互为反向延长线",
      "垂直时两直线夹角为 90°，得到四个直角",
      "角度计算常设未知数列方程"
    ],
    "formulas": [
      "\\angle 1 = \\angle 3",
      "\\angle 1 + \\angle 2 = 180^\\circ",
      "a \\perp b \\Rightarrow \\angle = 90^\\circ"
    ],
    "typicalProblems": [
      {
        "question": "直线 AB、CD 交于 O，∠AOC=38°，求 ∠BOD 与 ∠AOD。",
        "approach": "对顶角相等，邻补角互补。",
        "solution": "∠BOD=∠AOC=38°；∠AOD=180°-38°=142°。"
      },
      {
        "question": "直线 AB⊥CD 于 O，求 ∠AOC 的度数。",
        "approach": "垂直则夹角为 90°。",
        "solution": "∠AOC=90°。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "把邻补角当成对顶角",
        "reason": "邻补角相邻且有公共边，对顶角相对且无公共边（除顶点外）。"
      },
      {
        "mistake": "对顶角相等误用于不相交的角",
        "reason": "对顶角必须由两条相交直线产生。"
      }
    ]
  },

  'junior-g7-down-c1-s2': {
    "summary": "掌握平行线的判定与性质，理解“同位角、内错角、同旁内角”的位置关系，能进行简单的平行证明与角度求解。",
    "readingTimeMinutes": 13,
    "concepts": [
      {
        "name": "平行线判定",
        "definition": "同位角相等、内错角相等或同旁内角互补，可判定两直线平行；在同一平面内，不相交的两直线叫平行线。",
        "intuition": "两条“永不相交”的路，被第三条路（截线）穿过时，某些角相等或互补就能说明它们平行。",
        "formula": "\\angle 1 = \\angle 5 \\Rightarrow a \\parallel b \\text{（同位角）}",
        "example": "∠1=∠5（同位角），则直线 a∥b。",
        "counterexample": "仅知道两角相等，若位置关系不是同位角、内错角或同旁内角，不能判定平行。"
      },
      {
        "name": "平行线性质",
        "definition": "两直线平行，同位角相等，内错角相等，同旁内角互补。",
        "intuition": "一旦确认平行，被截线截出的对应角就“同步”相等或互补。",
        "formula": "a \\parallel b \\Rightarrow \\angle 3 = \\angle 6 \\text{（内错角）}",
        "example": "a∥b，∠3 与 ∠6 为内错角，则 ∠3=∠6。",
        "counterexample": "不能由“同旁内角相等”推出平行，同旁内角应互补而非相等。"
      }
    ],
    "keyPoints": [
      "判定与性质因果关系相反：角的关系→平行；平行→角的关系",
      "同位角在截线同侧、两平行线同侧",
      "内错角在截线两侧、两平行线之间",
      "平行公理：过直线外一点有且只有一条直线与已知直线平行"
    ],
    "formulas": [
      "\\angle 1=\\angle 5 \\Rightarrow a\\parallel b",
      "a\\parallel b \\Rightarrow \\angle 3+\\angle 6=180^\\circ"
    ],
    "typicalProblems": [
      {
        "question": "a∥b，∠1=110°（同位角），求 ∠2（同旁内角）。",
        "approach": "先由平行得同位角相等，再用邻补角或同旁内角互补。",
        "solution": "同位角 ∠1=110°；同旁内角 ∠2=180°-110°=70°。"
      },
      {
        "question": "∠1=∠4（内错角），能否判定 a∥b？",
        "approach": "内错角相等是平行判定条件之一。",
        "solution": "能，内错角相等，两直线平行。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "判定与性质混用",
        "reason": "“角相等→平行”是判定；“平行→角相等”是性质，逻辑方向不能颠倒。"
      },
      {
        "mistake": "同位角、内错角位置识别错误",
        "reason": "画截线标序号，先定截线，再看角在哪条平行线、截线哪一侧。"
      }
    ]
  },

  'junior-g7-down-c1-s3': {
    "summary": "理解定义、命题、定理、证明的意义，能区分真命题与假命题，会把简单几何结论写成“如果……那么……”的形式。",
    "readingTimeMinutes": 11,
    "concepts": [
      {
        "name": "定义与命题",
        "definition": "定义是对概念含义的明确描述；命题是判断一件事情的语句，常写成“如果 p，那么 q”。",
        "intuition": "定义像词典解释“是什么”；命题像一句可以判对错的陈述。",
        "example": "定义：对顶角是两条直线相交形成的相对的两个角。命题：如果两角是对顶角，那么它们相等。",
        "counterexample": "“画一条直线”不是命题，因为它不能判断真假。"
      },
      {
        "name": "定理与证明",
        "definition": "经过推理证实的真命题叫定理；从已知出发、按逻辑推出结论的过程叫证明。",
        "intuition": "定理是“已经证明为真”的命题；证明像搭积木，每步都要有依据。",
        "formula": "\\text{已知} \\Rightarrow \\text{依据} \\Rightarrow \\text{结论}",
        "example": "定理：对顶角相等。证明时可引用相交线定义与角的关系逐步推理。",
        "counterexample": "“两直线平行，同位角相等”是性质定理，不能当作已知随意使用而不说明依据。"
      }
    ],
    "keyPoints": [
      "命题由条件和结论两部分组成",
      "假命题只需举一个反例",
      "定义不能循环（用待定义概念解释自身）",
      "证明每步要有依据（定义、公理、已证定理）"
    ],
    "typicalProblems": [
      {
        "question": "判断命题“相等的角是对顶角”的真假。",
        "approach": "找反例：两角相等但位置不是对顶角。",
        "solution": "假命题。例如两个独立 60° 的角相等，但不是对顶角。"
      },
      {
        "question": "把“同位角相等，两直线平行”写成“如果……那么……”。",
        "approach": "条件在前，结论在后。",
        "solution": "如果同位角相等，那么两直线平行。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "把定义当作定理直接使用",
        "reason": "定义说明概念，定理需证明；引用时要分清。"
      },
      {
        "mistake": "证明跳步或循环论证",
        "reason": "每步变形须写依据，不能用待证结论作理由。"
      }
    ]
  },

  'junior-g7-down-c1-s4': {
    "summary": "理解图形平移的概念与性质，会在方格纸或坐标系中按给定方向和距离作平移，并应用平移解决简单几何问题。",
    "readingTimeMinutes": 11,
    "concepts": [
      {
        "name": "平移",
        "definition": "在平面内，将一个图形沿某个方向移动一定距离，这样的图形运动叫平移；平移后图形的形状、大小不变。",
        "intuition": "像把一本书在桌面上“推”过去，书还是那本书，只是位置变了。",
        "formula": "A \\xrightarrow{\\text{平移}} A',\\quad AA' \\text{ 平行且相等}",
        "example": "三角形 ABC 向右平移 3 cm 得到 △A'B'C'，对应边平行且相等。",
        "counterexample": "平移会改变方向或大小——错误，平移不改变形状与大小，只改变位置。"
      },
      {
        "name": "平移的性质",
        "definition": "平移前后对应点连线平行（或在同一直线上）且相等；对应线段平行且相等，对应角相等。",
        "intuition": "图形整体“搬家”，每个点移动的距离和方向都一样。",
        "formula": "AA' \\parallel BB',\\quad AA' = BB' = d",
        "example": "点 A 平移到 A'，B 平移到 B'，则 AA'∥BB' 且 AA'=BB'。"
      }
    ],
    "keyPoints": [
      "平移由方向和距离确定",
      "对应点连线平行且相等",
      "平移不改变图形的形状与大小",
      "在方格纸中数格确定平移向量"
    ],
    "formulas": [
      "(x,y) \\xrightarrow{+a,+b} (x+a,\\, y+b)"
    ],
    "typicalProblems": [
      {
        "question": "△ABC 向右平移 4 格、向上平移 2 格，A(1,1) 对应点 A' 坐标是多少？",
        "approach": "横坐标加 4，纵坐标加 2。",
        "solution": "A'(5,3)。"
      },
      {
        "question": "平移后对应线段有什么关系？",
        "approach": "回忆平移性质。",
        "solution": "对应线段平行且相等，对应角相等。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "平移方向或距离搞反",
        "reason": "“向右 3 格”是 x 加 3；“向下 2 格”是 y 减 2，方向要一致。"
      },
      {
        "mistake": "各点移动距离不一致",
        "reason": "同一图形平移时，所有对应点移动距离相同、方向相同。"
      }
    ]
  },

  'junior-g7-down-c2-s1': {
    "summary": "理解平方根的意义，会求简单正数的算术平方根与平方根，知道负数在实数范围内没有平方根。",
    "readingTimeMinutes": 12,
    "concepts": [
      {
        "name": "平方根",
        "definition": "若 $x^2=a$，则 $x$ 叫 $a$ 的平方根；正数有两个平方根，它们互为相反数；0 的平方根是 0。",
        "intuition": "平方根是“乘方”的逆运算：哪个数自乘得到 a？",
        "formula": "x^2 = a \\ (a>0) \\Rightarrow x = \\pm\\sqrt{a}",
        "example": "9 的平方根是 ±3，因为 (±3)²=9。",
        "counterexample": "-4 没有实数平方根，因为任何实数平方都 ≥0。"
      },
      {
        "name": "算术平方根",
        "definition": "正数 $a$ 的正的平方根叫 $a$ 的算术平方根，记作 $\\sqrt{a}$；$\\sqrt{a}\\geq0$。",
        "intuition": "算术平方根只要“正的那个根”，像边长、距离取正值。",
        "formula": "\\sqrt{a} \\geq 0 \\ (a \\geq 0)",
        "example": "$\\sqrt{25}=5$（取正根）；而 25 的平方根是 ±5。",
        "counterexample": "$\\sqrt{(-9)}$ 在实数范围内无意义，不能写成 ±3。"
      }
    ],
    "keyPoints": [
      "正数有两个平方根，算术平方根是其中正的那个",
      "0 的平方根与算术平方根都是 0",
      "被开方数 a≥0 时 $\\sqrt{a}$ 才有实数意义",
      "$(\\sqrt{a})^2=a$，$\\sqrt{a^2}=|a|$"
    ],
    "formulas": [
      "x^2=a \\Rightarrow x=\\pm\\sqrt{a}",
      "\\sqrt{a^2}=|a|",
      "(\\sqrt{a})^2=a"
    ],
    "typicalProblems": [
      {
        "question": "求 49 的平方根与算术平方根。",
        "approach": "找平方等于 49 的数；算术平方根取正。",
        "solution": "平方根 ±7；算术平方根 7。"
      },
      {
        "question": "若 $\\sqrt{x}=5$，求 x。",
        "approach": "两边平方。",
        "solution": "x=25。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "把 $\\sqrt{49}$ 写成 ±7",
        "reason": "$\\sqrt{49}$ 表示算术平方根，结果是 7 不是 ±7。"
      },
      {
        "mistake": "认为负数也有平方根",
        "reason": "实数范围内，负数没有平方根。"
      }
    ]
  },

  'junior-g7-down-c2-s2': {
    "summary": "理解立方根的意义，会求正数、负数和 0 的立方根，知道开立方与立方的互逆关系。",
    "readingTimeMinutes": 11,
    "concepts": [
      {
        "name": "立方根",
        "definition": "若 $x^3=a$，则 $x$ 叫 $a$ 的立方根，记作 $\\sqrt[3]{a}$；任何实数都有唯一的立方根。",
        "intuition": "立方根是“立方”的逆运算：哪个数自乘三次得到 a？",
        "formula": "x^3 = a \\Rightarrow x = \\sqrt[3]{a}",
        "example": "$\\sqrt[3]{8}=2$，因为 2³=8；$\\sqrt[3]{-27}=-3$，因为 (-3)³=-27。",
        "counterexample": "立方根不像平方根有两个值，每个数只有一个立方根。"
      },
      {
        "name": "立方根的性质",
        "definition": "正数的立方根是正数，负数的立方根是负数，0 的立方根是 0。",
        "intuition": "三个相同符号的数相乘，符号不变：正→正，负→负。",
        "formula": "\\sqrt[3]{-a} = -\\sqrt[3]{a}",
        "example": "$\\sqrt[3]{-64}=-4$。"
      }
    ],
    "keyPoints": [
      "任何实数都有唯一立方根",
      "负数的立方根是负数",
      "开立方与立方互为逆运算",
      "被开方数扩大 1000 倍，立方根扩大 10 倍"
    ],
    "formulas": [
      "\\sqrt[3]{a^3}=a",
      "(\\sqrt[3]{a})^3=a",
      "\\sqrt[3]{-a}=-\\sqrt[3]{a}"
    ],
    "typicalProblems": [
      {
        "question": "求 $\\sqrt[3]{-125}$ 的值。",
        "approach": "找三次方等于 -125 的数。",
        "solution": "$\\sqrt[3]{-125}=-5$，因为 (-5)³=-125。"
      },
      {
        "question": "若 $\\sqrt[3]{x}=-2$，求 x。",
        "approach": "两边立方。",
        "solution": "x=(-2)³=-8。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "认为 $\\sqrt[3]{-8}=\\pm2$",
        "reason": "立方根只有一个值，$\\sqrt[3]{-8}=-2$。"
      },
      {
        "mistake": "混淆平方根与立方根的符号规则",
        "reason": "平方根对负数无实数值，立方根对负数仍有意义且为负。"
      }
    ]
  },

  'junior-g7-down-c2-s3': {
    "summary": "认识无理数与实数，理解实数与数轴的一一对应，会进行实数的简单运算与大小比较。",
    "readingTimeMinutes": 13,
    "concepts": [
      {
        "name": "无理数与实数",
        "definition": "无限不循环小数叫无理数，如 $\\pi$、$\\sqrt{2}$；有理数与无理数统称实数。",
        "intuition": "有理数能写成分数，无理数不能；实数填满整条数轴。",
        "formula": "\\text{实数} = \\text{有理数} + \\text{无理数}",
        "example": "$\\sqrt{2}\\approx1.414$ 是无理数；$\\dfrac{3}{4}$ 是有理数。",
        "counterexample": "0.333… 是循环小数，属于有理数，不是无理数。"
      },
      {
        "name": "实数与数轴",
        "definition": "实数与数轴上的点一一对应；实数可以比较大小，正数 > 0 > 负数。",
        "intuition": "数轴上每个点对应一个实数，每个实数也对应数轴上一个点。",
        "formula": "a > b \\Leftrightarrow \\text{数轴上 } a \\text{ 在 } b \\text{ 右边}",
        "example": "$\\sqrt{2}\\approx1.414$，在 1 与 2 之间，比 1.4 大、比 1.5 小。"
      }
    ],
    "keyPoints": [
      "实数包括有理数和无理数",
      "实数与数轴上的点一一对应",
      "无理数不能精确写为有限或循环小数",
      "估算无理数大小可用邻近有理数夹逼"
    ],
    "formulas": [
      "\\sqrt{2}\\approx1.414",
      "\\pi\\approx3.142",
      "-\\sqrt{a}=-\\sqrt{a}"
    ],
    "typicalProblems": [
      {
        "question": "比较 $\\sqrt{5}$ 与 2.2 的大小。",
        "approach": "估算 $\\sqrt{5}$：$2.2^2=4.84<5$。",
        "solution": "$\\sqrt{5}>2.2$，因为 2.2²=4.84<5，而 $\\sqrt{5}^2=5$。"
      },
      {
        "question": "计算 $|1-\\sqrt{2}|+(\\sqrt{2}-1)$。",
        "approach": "注意 $\\sqrt{2}>1$，去绝对值变号。",
        "solution": "$|1-\\sqrt{2}|=\\sqrt{2}-1$，原式 $=(\\sqrt{2}-1)+(\\sqrt{2}-1)=2\\sqrt{2}-2$。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "认为 $\\sqrt{4}$ 是无理数",
        "reason": "$\\sqrt{4}=2$，是整数，属于有理数。"
      },
      {
        "mistake": "实数运算随意合并根号",
        "reason": "只有同类二次根式才能合并，$\\sqrt{2}+\\sqrt{3}$ 不能写成 $\\sqrt{5}$。"
      }
    ]
  },

  'junior-g7-down-c3-s1': {
    "summary": "建立平面直角坐标系，理解点的坐标表示，会在坐标系中描点、读点，掌握各象限点的符号特征。",
    "readingTimeMinutes": 12,
    "concepts": [
      {
        "name": "平面直角坐标系",
        "definition": "两条互相垂直且有公共原点的数轴组成平面直角坐标系；水平的是 x 轴，竖直的是 y 轴，交点是原点 O(0,0)。",
        "intuition": "像地图上的经纬度，需要两个数才能确定平面上一个点的位置。",
        "formula": "P(x,\\, y)",
        "example": "点 A(3,2) 表示向右 3、向上 2；B(-2,-1) 表示向左 2、向下 1。",
        "counterexample": "只给一个数无法确定平面上点的位置，必须有序数对。"
      },
      {
        "name": "象限与坐标符号",
        "definition": "坐标轴把平面分成四个象限；第一象限 (+,+)，第二 (-,+)，第三 (-,-)，第四 (+,-)；点在轴上不属于任何象限。",
        "intuition": "象限像坐标平面被分成四块“房间”，每块房间 x、y 的正负组合不同。",
        "formula": "\\text{I}: (+,+),\\; \\text{II}: (-,+),\\; \\text{III}: (-,-),\\; \\text{IV}: (+,-)",
        "example": "(-3,4) 在第二象限；(-3,-4) 在第三象限。",
        "counterexample": "(0,3) 在 y 轴上，不属于任何象限，不能说“在第二象限”。"
      }
    ],
    "keyPoints": [
      "坐标是有序数对，顺序不能颠倒",
      "原点坐标为 (0,0)",
      "轴上的点至少有一个坐标为 0",
      "描点：先横后纵，对应找位置"
    ],
    "formulas": [
      "P(x,y)",
      "x=0 \\text{ 在 y 轴上}",
      "y=0 \\text{ 在 x 轴上}"
    ],
    "typicalProblems": [
      {
        "question": "点 P(-4,3) 在第几象限？",
        "approach": "x 负 y 正，查符号表。",
        "solution": "第二象限。"
      },
      {
        "question": "描出 A(2,0)、B(0,-3) 并说明位置。",
        "approach": "看哪个坐标为 0。",
        "solution": "A 在 x 轴正半轴；B 在 y 轴负半轴。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "把 (3,2) 与 (2,3) 当作同一点",
        "reason": "坐标是有序数对，顺序不同对应不同点。"
      },
      {
        "mistake": "轴上的点误判象限",
        "reason": "坐标轴不属于任何象限。"
      }
    ]
  },

  'junior-g7-down-c3-s2': {
    "summary": "会用坐标方法表示平移、对称和简单图形，能利用坐标计算长方形、三角形等的面积与周长。",
    "readingTimeMinutes": 12,
    "concepts": [
      {
        "name": "坐标与平移",
        "definition": "点 (x,y) 向右平移 a 个单位变为 (x+a,y)，向上平移 b 个单位变为 (x,y+b)；向左、向下则减。",
        "intuition": "横坐标管左右，纵坐标管上下；平移就是给坐标加或减。",
        "formula": "(x,y) \\xrightarrow{\\text{右 }a} (x+a,\\, y)",
        "example": "A(1,2) 向右 3、向上 1 得 A'(4,3)。",
        "counterexample": "向右平移应改 x 而非 y：向右 3 是 x+3，不是 y+3。"
      },
      {
        "name": "坐标与图形",
        "definition": "在坐标系中，已知顶点坐标可求图形的边长、面积；平行于坐标轴的长方形边长等于坐标差的绝对值。",
        "intuition": "顶点在格点上时，边长就是“数格子”或算坐标差。",
        "formula": "S_{\\text{长方形}} = |x_2-x_1|\\cdot|y_2-y_1|",
        "example": "A(1,1)、B(5,1)、C(5,4)、D(1,4) 构成长方形，长 4、宽 3，面积 12。"
      }
    ],
    "keyPoints": [
      "平移规律：左右改 x，上下改 y",
      "平行于坐标轴的线段长度用坐标差的绝对值",
      "图形平移时各顶点坐标变化相同",
      "利用坐标可解决简单实际定位问题"
    ],
    "formulas": [
      "(x,y)\\to(x+a,y+b)",
      "d=|x_1-x_2| \\text{（水平距离）}"
    ],
    "typicalProblems": [
      {
        "question": "点 M(-2,3) 先向右平移 4 个单位，再向下平移 5 个单位，求最终坐标。",
        "approach": "逐步改变坐标。",
        "solution": "(-2+4, 3-5)=(2,-2)。"
      },
      {
        "question": "长方形顶点 (0,0)、(6,0)、(6,4)、(0,4)，求面积。",
        "approach": "长=6，宽=4。",
        "solution": "S=6×4=24。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "平移方向与坐标变化对应错误",
        "reason": "向右 x 加，向左 x 减；向上 y 加，向下 y 减。"
      },
      {
        "mistake": "算距离时忘记取绝对值",
        "reason": "长度为正，坐标差要取绝对值。"
      }
    ]
  },

  'junior-g7-down-c4-s1': {
    "summary": "理解二元一次方程与二元一次方程组的概念，会判断解，会把实际问题中的数量关系列成方程组。",
    "readingTimeMinutes": 12,
    "concepts": [
      {
        "name": "二元一次方程",
        "definition": "含有两个未知数，且含未知数的项的次数都是 1 的方程，叫二元一次方程；形如 $ax+by=c$（$a,b$ 不全为 0）。",
        "intuition": "有两个未知量，且未知量只出现一次方，没有 xy 相乘这类二次项。",
        "formula": "ax + by = c \\ (a,b \\text{ 不全为 } 0)",
        "example": "2x+3y=7 是二元一次方程；x-y=1 也是。",
        "counterexample": "xy=6 含 xy 二次项，不是二元一次方程；x²+y=3 也不是。"
      },
      {
        "name": "二元一次方程组",
        "definition": "两个二元一次方程联立，组成二元一次方程组；同时满足两个方程的有序数对 (x,y) 叫方程组的解。",
        "intuition": "两个条件同时成立，像找既满足“和为 10”又满足“差为 2”的一对数。",
        "formula": "\\begin{cases} ax+by=c \\\\ dx+ey=f \\end{cases}",
        "example": "$\\begin{cases} x+y=10 \\\\ x-y=2 \\end{cases}$ 的解是 (6,4)。",
        "counterexample": "平行直线对应的方程组无解；重合直线有无穷多解。"
      }
    ],
    "keyPoints": [
      "二元一次方程有无数多解",
      "方程组的解必须同时满足每个方程",
      "列方程组需设两个未知数、找两个等量关系",
      "检验解时代入每个方程"
    ],
    "formulas": [
      "ax+by=c",
      "\\begin{cases} \\cdots \\\\ \\cdots \\end{cases}"
    ],
    "typicalProblems": [
      {
        "question": "判断 (2,1) 是否是 $\\begin{cases} x+y=3 \\\\ 2x-y=3 \\end{cases}$ 的解。",
        "approach": "代入两个方程检验。",
        "solution": "2+1=3✓，2×2-1=3✓，是方程组的解。"
      },
      {
        "question": "买 3 支铅笔、2 块橡皮共 7 元，买 1 支铅笔、4 块橡皮共 5 元，设未知数列方程组。",
        "approach": "设铅笔 x 元、橡皮 y 元，找两个等量关系。",
        "solution": "$\\begin{cases} 3x+2y=7 \\\\ x+4y=5 \\end{cases}$。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "只代入一个方程就判定为方程组的解",
        "reason": "必须同时满足组内每一个方程。"
      },
      {
        "mistake": "列方程时单位或数量关系不对应",
        "reason": "每个方程应对同一组未知数的同一单位量。"
      }
    ]
  },

  'junior-g7-down-c4-s2': {
    "summary": "掌握代入消元法与加减消元法，能解二元一次方程组，并根据系数特点选择合适方法。",
    "readingTimeMinutes": 14,
    "concepts": [
      {
        "name": "代入消元法",
        "definition": "从一个方程中用一个未知数表示另一个未知数，代入另一个方程，消去一个未知数。",
        "intuition": "先“用一个字母换另一个”，把两个未知数的问题变成一个。",
        "formula": "\\begin{cases} y=2x \\\\ x+y=9 \\end{cases} \\Rightarrow x+2x=9",
        "example": "由 y=2x 代入 x+y=9，得 x+2x=9，x=3，y=6。"
      },
      {
        "name": "加减消元法",
        "definition": "将两个方程适当变形后相加或相减，消去一个未知数。",
        "intuition": "像天平两边同加同减，把相同未知数“抵消”掉。",
        "formula": "\\begin{cases} 2x+3y=8 \\\\ 2x-y=4 \\end{cases} \\Rightarrow 4y=4",
        "example": "两式相减：(2x+3y)-(2x-y)=8-4，得 4y=4，y=1，再代回求 x。",
        "counterexample": "系数不同时不能直接相减，须先乘系数使某未知数系数相同或相反。"
      }
    ],
    "keyPoints": [
      "消元目标：化二元为一元",
      "代入法适合某未知数系数为 1 或 -1",
      "加减法适合某未知数系数相同或成倍数",
      "求出一个未知数后代回求另一个，最后检验"
    ],
    "formulas": [
      "\\begin{cases} ax+by=c \\\\ dx+ey=f \\end{cases}"
    ],
    "typicalProblems": [
      {
        "question": "解方程组 $\\begin{cases} x+y=7 \\\\ x-y=3 \\end{cases}$。",
        "approach": "两式相加消 y。",
        "solution": "相加得 2x=10，x=5；代入得 y=2。解为 (5,2)。"
      },
      {
        "question": "解 $\\begin{cases} 2x+3y=12 \\\\ 3x+2y=13 \\end{cases}$。",
        "approach": "加减消元，先使 x 或 y 系数相同。",
        "solution": "①×3-②×2 消 x，得 5y=10，y=2；代入 ① 得 x=3。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "两式相减时符号出错",
        "reason": "减去整式时括号内各项要变号，如 -(a-b)=-a+b。"
      },
      {
        "mistake": "只求一个未知数就停笔",
        "reason": "二元方程组解是有序数对，需求出 x 和 y。"
      }
    ]
  },

  'junior-g7-down-c4-s3': {
    "summary": "能将行程、工程、配套等实际问题转化为二元一次方程组，规范设元、列式、求解并写答语。",
    "readingTimeMinutes": 13,
    "concepts": [
      {
        "name": "列方程组解应用题",
        "definition": "设两个未知数，根据题意找两个等量关系，列二元一次方程组求解。",
        "intuition": "题目里通常藏有两句话可以变成两个等式，比如“总数”和“差值”。",
        "formula": "\\text{设元} \\to \\text{列方程组} \\to \\text{解} \\to \\text{检验} \\to \\text{答}",
        "example": "甲乙两人年龄和 40，甲比乙大 8，设甲 x 岁、乙 y 岁：x+y=40，x-y=8。"
      },
      {
        "name": "常见题型",
        "definition": "配套问题（总量与比例）、行程问题（路程=速度×时间）、利润问题（售价=进价+利润）等。",
        "intuition": "不同场景公式不同，但都需要两个独立等量关系。",
        "example": "配套：30 个螺栓配 2 个螺母，现有螺栓 x、螺母 y，总量与配套比列两个方程。"
      }
    ],
    "keyPoints": [
      "设元要清晰，单位要统一",
      "找两个独立的等量关系",
      "解要符合实际（如人数为正整数）",
      "答语要完整，带单位"
    ],
    "typicalProblems": [
      {
        "question": "甲乙两地相距 450 km，两车同时相向而行，3 小时相遇；同向而行，快车 5 小时追上慢车。求两车速度。",
        "approach": "设速度 v₁、v₂，相向用速度和，同向用速度差。",
        "solution": "设慢车 x km/h，快车 y km/h。$\\begin{cases} 3(x+y)=450 \\\\ 5(y-x)=450 \\end{cases}$，解得 x=30，y=120。"
      },
      {
        "question": "2 大 3 小共 14 元，3 大 2 小共 16 元，求大小杯单价。",
        "approach": "设大杯 x 元、小杯 y 元。",
        "solution": "$\\begin{cases} 2x+3y=14 \\\\ 3x+2y=16 \\end{cases}$，解得 x=4，y=2。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "等量关系找重复，只列出一个独立方程",
        "reason": "需要两个不同的约束，如总数与单价和。"
      },
      {
        "mistake": "行程问题相向、同向关系混用",
        "reason": "相向用速度和×时间，同向用速度差×时间。"
      }
    ]
  },

  'junior-g7-down-c4-s4': {
    "summary": "理解三元一次方程组的概念，会用消元法将其化为二元一次方程组求解，掌握简单的三元应用题。",
    "readingTimeMinutes": 13,
    "concepts": [
      {
        "name": "三元一次方程组",
        "definition": "三个三元一次方程联立，组成三元一次方程组；解是同时满足三个方程的有序数组 (x,y,z)。",
        "intuition": "三个未知数需要三个独立条件，逐步消元降为一元。",
        "formula": "\\begin{cases} a_1x+b_1y+c_1z=d_1 \\\\ a_2x+b_2y+c_2z=d_2 \\\\ a_3x+b_3y+c_3z=d_3 \\end{cases}",
        "example": "求三个数，已知和、第一与第二差、第二与第三差，可列三元一次方程组。"
      },
      {
        "name": "消元策略",
        "definition": "先消去一个未知数化为二元方程组，再消去一个未知数化为一元方程，依次回代。",
        "intuition": "像剥洋葱，一次消掉一个字母，从三元→二元→一元。",
        "formula": "\\text{三元} \\xrightarrow{\\text{消元}} \\text{二元} \\xrightarrow{\\text{消元}} \\text{一元}",
        "example": "由 ①-② 得 y-z=2，与 ③ 联立，逐步消元求 x,y,z。"
      }
    ],
    "keyPoints": [
      "三元方程组需三个独立方程",
      "消元顺序可灵活选择，目标是一次减少一个未知数",
      "回代时按从简到繁",
      "应用题设三个未知数、找三个等量关系"
    ],
    "typicalProblems": [
      {
        "question": "解 $\\begin{cases} x+y+z=6 \\\\ x-y=1 \\\\ y-z=1 \\end{cases}$。",
        "approach": "由后两式用 y 表示 x、z，代入第一式。",
        "solution": "x=y+1，z=y-1，代入得 3y=6，y=2，故 x=3，z=1。"
      },
      {
        "question": "甲、乙、丙三人共有图书 36 本，甲比乙多 2 本，乙比丙多 4 本，求各有多少本。",
        "approach": "设甲 x、乙 y、丙 z 本，列三元方程组。",
        "solution": "$\\begin{cases} x+y+z=36 \\\\ x-y=2 \\\\ y-z=4 \\end{cases}$，解得 x=14，y=12，z=10。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "消元后方程组等价性破坏",
        "reason": "方程乘以 0 或两式相减算错会导致丢解或增解。"
      },
      {
        "mistake": "回代时代错方程",
        "reason": "求出 z 后应代入含 z 最简单的式子求 y，再求 x。"
      }
    ]
  },

  'junior-g7-down-c5-s1': {
    "summary": "理解不等式及其解集的意义，掌握不等式的基本性质，会在数轴上表示不等式的解。",
    "readingTimeMinutes": 12,
    "concepts": [
      {
        "name": "不等式",
        "definition": "用符号 <、>、≤、≥、≠ 连接两个代数式的式子叫不等式；使不等式成立的未知数的值叫不等式的解。",
        "intuition": "等式是“正好相等”，不等式是“谁大谁小或不相等”。",
        "formula": "a > b,\\quad a \\leq b",
        "example": "x+2>5 的解是 x>3；x=4 满足，x=2 不满足。",
        "counterexample": "x²≥0 对所有实数成立，解集是全体实数，不是“无解”。"
      },
      {
        "name": "不等式的性质",
        "definition": "不等式两边同加（减）同一个数，不等号方向不变；同乘（除）同一个正数，方向不变；同乘（除）同一个负数，方向改变。",
        "intuition": "两边同时加减相同量，大小关系不变；乘负数相当于“翻转”大小关系。",
        "formula": "a>b,\\, c>0 \\Rightarrow ac>bc;\\quad a>b,\\, c<0 \\Rightarrow ac<bc",
        "example": "由 -2x>6 两边除以 -2，得 x<-3（变号）。",
        "counterexample": "不等式两边同乘 0 得 0>0，可能不成立，不能随意乘 0。"
      }
    ],
    "keyPoints": [
      "不等式解可能有无数个",
      "性质 3：乘除负数要变号",
      "解集可在数轴上表示，空心圈表示不含端点",
      "≤、≥ 用实心圈表示含端点"
    ],
    "formulas": [
      "a>b \\Rightarrow a+c>b+c",
      "a>b,\\, c<0 \\Rightarrow ac<bc"
    ],
    "typicalProblems": [
      {
        "question": "根据 -3<5，利用性质说明 -3-2 与 5-2 的大小。",
        "approach": "两边同减 2，方向不变。",
        "solution": "-3-2<5-2，即 -5<3。"
      },
      {
        "question": "在数轴上表示 x≥-1。",
        "approach": "-1 处画实心圈，向右画射线。",
        "solution": "点 -1 实心，向右延伸的射线。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "乘除负数时不改变不等号方向",
        "reason": "这是不等式最易错性质，必须变号。"
      },
      {
        "mistake": "数轴端点空心、实心画反",
        "reason": "含等号（≤、≥）用实心；不含（<、>）用空心。"
      }
    ]
  },

  'junior-g7-down-c5-s2': {
    "summary": "掌握一元一次不等式的解法，能解含一个未知数的不等式并在数轴上表示解集，会解简单应用题。",
    "readingTimeMinutes": 13,
    "concepts": [
      {
        "name": "一元一次不等式",
        "definition": "只含一个未知数，且未知数的次数是 1 的不等式；标准形式 $ax+b>0$（或 <、≤、≥）。",
        "intuition": "和一元一次方程类似，只是最后得到的是范围而不是一个数。",
        "formula": "ax + b > 0 \\ (a \\neq 0)",
        "example": "2x-3<7 是一元一次不等式。",
        "counterexample": "x²>4 不是一元一次不等式，因为 x 的次数是 2。"
      },
      {
        "name": "解法步骤",
        "definition": "去分母、去括号、移项、合并同类项、系数化为 1（注意乘除负数变号）。",
        "intuition": "步骤与解方程几乎一样，唯一多记“乘除负数变号”。",
        "formula": "ax > b \\Rightarrow x > \\dfrac{b}{a} \\ (a>0)",
        "example": "2x-3<7 → 2x<10 → x<5。",
        "counterexample": "-2x<6 → x>-3（除以 -2 变号），不能得 x<-3。"
      }
    ],
    "keyPoints": [
      "解法与一元一次方程类似",
      "系数化为 1 时，除以负数必须变号",
      "解集是范围，常需在数轴表示",
      "应用题注意实际意义（如长度为正）"
    ],
    "formulas": [
      "ax>b \\ (a>0) \\Rightarrow x>\\dfrac{b}{a}",
      "ax>b \\ (a<0) \\Rightarrow x<\\dfrac{b}{a}"
    ],
    "typicalProblems": [
      {
        "question": "解不等式 $3(x-1)\\geq2x+4$。",
        "approach": "去括号、移项、合并。",
        "solution": "3x-3≥2x+4，x≥7。"
      },
      {
        "question": "某数的两倍减 3 不大于 5，求该数的范围。",
        "approach": "设数为 x，列不等式。",
        "solution": "2x-3≤5，2x≤8，x≤4。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "去括号时漏乘或符号错",
        "reason": "括号前是负号时，括号内各项都要变号。"
      },
      {
        "mistake": "写解集时把 > 写成 <",
        "reason": "最后一步系数化 1 时变号与否决定方向。"
      }
    ]
  },

  'junior-g7-down-c5-s3': {
    "summary": "理解一元一次不等式组及其解集，会在数轴上求公共部分，能解简单不等式组并解决实际问题。",
    "readingTimeMinutes": 13,
    "concepts": [
      {
        "name": "一元一次不等式组",
        "definition": "几个含有同一未知数的一元一次不等式合在一起，组成一元一次不等式组；各解集的公共部分叫不等式组的解集。",
        "intuition": "同时满足多个条件，解要在每个不等式解集的“重叠区域”。",
        "formula": "\\begin{cases} x > 2 \\\\ x < 5 \\end{cases} \\Rightarrow 2 < x < 5",
        "example": "$\\begin{cases} x>1 \\\\ x<4 \\end{cases}$ 的解集是 1<x<4。",
        "counterexample": "$\\begin{cases} x>3 \\\\ x<2 \\end{cases}$ 无公共部分，解集为空集。"
      },
      {
        "name": "数轴求公共部分",
        "definition": "把每个不等式的解集在数轴上表示，重叠区间即为不等式组的解集。",
        "intuition": "像多条彩带叠在一起，只有都盖住的地方才是最终答案。",
        "formula": "\\text{同大取大，同小取小，大小小大中间找，大大小小无解}",
        "example": "x≥2 且 x≤5，解集 2≤x≤5。"
      }
    ],
    "keyPoints": [
      "口诀帮助判断：同大取大、同小取小、大小小大中间找、大大小小无解",
      "必须在数轴上找公共部分",
      "端点是否取等由 ≤、≥ 决定",
      "应用题解集要符合实际约束"
    ],
    "formulas": [
      "\\begin{cases} x>a \\\\ x>b \\end{cases} \\Rightarrow x>\\max(a,b)"
    ],
    "typicalProblems": [
      {
        "question": "解不等式组 $\\begin{cases} 2x+1>3 \\\\ x-2\\leq4 \\end{cases}$。",
        "approach": "分别求解，再求公共部分。",
        "solution": "① x>1；② x≤6；解集 1<x≤6。"
      },
      {
        "question": "解 $\\begin{cases} x+2>5 \\\\ 2x<4 \\end{cases}$。",
        "approach": "分别得 x>3 与 x<2，找公共部分。",
        "solution": "x>3 且 x<2，无公共部分，不等式组无解。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "把两个解集简单合并写错",
        "reason": "要取公共部分，不是并集（除非题目求“或”）。"
      },
      {
        "mistake": "端点值未检验是否在两个解集中",
        "reason": "边界值需同时满足两个不等式。"
      }
    ]
  },

  'junior-g7-down-c6-s1': {
    "summary": "理解统计调查的基本过程，区分全面调查与抽样调查，会设计简单问卷并认识总体、个体、样本与样本容量。",
    "readingTimeMinutes": 11,
    "concepts": [
      {
        "name": "全面调查与抽样调查",
        "definition": "考察全体对象的调查叫全面调查；从总体中抽取部分个体调查叫抽样调查，抽取的部分叫样本。",
        "intuition": "全面调查像点名全班；抽样调查像尝汤——尝一口就知道整锅咸淡（若搅匀）。",
        "example": "人口普查是全面调查；检测一批灯泡寿命通常抽样，因为破坏性检验。",
        "counterexample": "调查范围很小（如全班身高）时全面调查更合适，不必抽样。"
      },
      {
        "name": "总体、个体、样本",
        "definition": "要考察的全体对象叫总体；总体中每个考察对象叫个体；抽取的部分个体叫样本；样本中个体的数目叫样本容量。",
        "intuition": "总体是“整群羊”，样本是“抽来看的几只羊”，样本容量是“抽了几只”。",
        "formula": "n = \\text{样本容量}",
        "example": "调查 1000 名学生视力，总体是 1000 名学生视力，抽取 100 名，样本容量 n=100。",
        "counterexample": "样本容量是 100，不是“100 名学生”这个集合本身。"
      }
    ],
    "keyPoints": [
      "全面调查准确但费时费力",
      "抽样调查要代表性强、随机抽取",
      "样本容量不含单位",
      "调查过程：设计→收集→整理→描述→分析"
    ],
    "typicalProblems": [
      {
        "question": "检测一批 5000 个零件的质量，宜全面还是抽样？",
        "approach": "考虑是否破坏性、成本与时间。",
        "solution": "宜抽样调查，可随机抽取若干件检验。"
      },
      {
        "question": "从全校 2000 人中随机抽取 200 人调查，样本容量是多少？",
        "approach": "样本容量是样本中个体个数。",
        "solution": "n=200。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "把样本容量写成“200 人”带单位",
        "reason": "样本容量是数目，通常只写数字 200。"
      },
      {
        "mistake": "抽样时不随机导致偏差",
        "reason": "只调查方便接触的对象会使结果不能代表总体。"
      }
    ]
  },

  'junior-g7-down-c6-s2': {
    "summary": "会选择合适的统计图（条形图、扇形图、折线图、直方图）描述数据，能读图获取信息并做简单分析。",
    "readingTimeMinutes": 12,
    "concepts": [
      {
        "name": "常见统计图",
        "definition": "条形图比较各类数量；扇形图显示各部分占整体的百分比；折线图反映变化趋势；直方图展示数据分布。",
        "intuition": "条形图像比高矮；扇形图像切蛋糕；折线图像心电图；直方图像看落在各区间里的个数。",
        "example": "各班人数比较用条形图；全班爱好占比用扇形图；月平均气温变化用折线图。",
        "counterexample": "显示占比时用条形图不如扇形图直观；显示连续数据分布不宜用扇形图。"
      },
      {
        "name": "读图与选图",
        "definition": "读图要看标题、单位、图例；选图要根据目的：比多少、看占比、看趋势还是看分布。",
        "intuition": "先问“想说明什么”，再选最合适的图。",
        "formula": "\\text{扇形圆心角} = 360^\\circ \\times \\dfrac{\\text{频数}}{\\text{总数}}",
        "example": "某部分占 25%，扇形圆心角 360°×25%=90°。"
      }
    ],
    "keyPoints": [
      "条形图：比数量多少",
      "扇形图：看各部分占比",
      "折线图：看变化趋势",
      "直方图：看数据分布，横轴是连续区间"
    ],
    "formulas": [
      "\\text{圆心角} = 360^\\circ \\times \\dfrac{\\text{频数}}{\\text{总数}}",
      "\\text{百分比} = \\dfrac{\\text{部分}}{\\text{总体}} \\times 100\\%"
    ],
    "typicalProblems": [
      {
        "question": "某班 40 人，喜欢足球 10 人，求扇形统计图中足球部分的圆心角。",
        "approach": "圆心角=360°×占比。",
        "solution": "360°×(10/40)=90°。"
      },
      {
        "question": "要记录一周每天气温变化，选哪种统计图？",
        "approach": "变化趋势用折线图。",
        "solution": "折线统计图。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "扇形图圆心角计算不用 360°",
        "reason": "一整圆对应 360°，占比×360°得圆心角。"
      },
      {
        "mistake": "直方图与条形图混淆",
        "reason": "直方图横轴是连续数据分组，条形图横轴是离散类别。"
      }
    ]
  },

  'junior-g8-up-c13-s1': {
    "summary": "理解三角形的定义与分类，掌握按边、按角两种分类方式及它们之间的交叉关系，能识别三角形的基本元素。",
    "readingTimeMinutes": 12,
    "concepts": [
      {
        "name": "三角形的定义",
        "definition": "由不在同一直线上的三条线段首尾顺次相接所组成的图形叫做三角形；组成三角形的线段叫边，相邻两边的公共端点叫顶点，相邻两边所组成的角叫内角。",
        "intuition": "三角形是最简单的封闭多边形，像三脚架一样，三条边互相支撑才能稳定。",
        "formula": "\\triangle ABC \\text{ 有边 } AB,\\ BC,\\ CA",
        "example": "用三根小棒首尾相连，若三棒不在同一直线上，就围成一个三角形。",
        "counterexample": "三条线段长度 1、2、4 首尾相接无法围成三角形，因为 1+2<4。"
      },
      {
        "name": "三角形的分类",
        "definition": "按边分：三边互不相等的叫不等边三角形，有两边相等的叫等腰三角形，三边都相等的叫等边三角形；按角分：三个角都是锐角的叫锐角三角形，有一个角是直角的叫直角三角形，有一个角是钝角的叫钝角三角形。",
        "intuition": "按边看“对称程度”，按角看“最大角长什么样”；两种分类可同时使用，如“等腰直角三角形”。",
        "example": "等边三角形三个角都是 60°，因此它既是等腰三角形，也是锐角三角形。",
        "counterexample": "“有一个角是钝角的三角形一定是钝角三角形”是对的，但“有一个角是锐角的三角形是锐角三角形”是错的——直角三角形也有两个锐角。"
      }
    ],
    "keyPoints": [
      "三角形由三条线段围成，必须满足“不在同一直线上”",
      "按边、按角分类可交叉描述，如等腰钝角三角形",
      "三角形具有稳定性，三边确定则形状唯一",
      "识别边、顶点、内角时要用规范字母或符号标注"
    ],
    "formulas": [
      "a+b>c,\\quad b+c>a,\\quad c+a>b",
      "\\angle A+\\angle B+\\angle C=180^\\circ"
    ],
    "typicalProblems": [
      {
        "question": "已知线段长 3 cm、4 cm、7 cm，能否组成三角形？",
        "approach": "检验三边关系：任意两边之和是否大于第三边。",
        "solution": "3+4=7，不大于 7，故不能组成三角形。"
      },
      {
        "question": "一个三角形有两个角分别是 40° 和 60°，它是哪类三角形？",
        "approach": "先求第三个内角，再按角分类。",
        "solution": "第三角 =180°−40°−60°=80°，三角均为锐角，是锐角三角形。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "只检验两组边长和第三边的关系",
        "reason": "必须检验任意两边之和都大于第三边，漏检一组可能误判。"
      },
      {
        "mistake": "把“有一个锐角”等同于锐角三角形",
        "reason": "直角、钝角三角形同样有两个锐角，应看最大角。"
      }
    ]
  },

  'junior-g8-up-c13-s2': {
    "summary": "掌握三角形三边关系、高、中线、角平分线的定义与画法，理解它们各自的几何意义及交点性质。",
    "readingTimeMinutes": 13,
    "concepts": [
      {
        "name": "三角形三边关系",
        "definition": "三角形任意两边之和大于第三边，任意两边之差小于第三边；反过来，若三条线段满足上述关系，则能组成三角形。",
        "intuition": "走“绕路”总比“直走”长——从 A 到 C 经 B 的路径 AB+BC 一定比 AC 长（当 B 不在 AC 上时）。",
        "formula": "a+b>c,\\quad |a-b|<c",
        "example": "两边长 5 cm 和 8 cm，第三边 x 满足 8−5<x<8+5，即 3<x<13。",
        "counterexample": "x=3 或 x=13 时只能得到退化图形（三点共线），不是三角形。"
      },
      {
        "name": "高、中线与角平分线",
        "definition": "从顶点向对边（或其延长线）作的垂线段叫高；连接顶点与对边中点的线段叫中线；平分内角的射线与对边的交线段叫角平分线。",
        "intuition": "高像“垂直测深度”，中线像“对边的中点拉线”，角平分线像“把角切成两半的折痕”。",
        "example": "在 △ABC 中，AD⊥BC 于 D，则 AD 是 BC 边上的高；若 E 是 BC 中点，则 AE 是中线。",
        "counterexample": "高可能在三角形外部（钝角三角形中，钝角所对边上的高在形外）。"
      }
    ],
    "keyPoints": [
      "三边关系是判断能否构成三角形的核心工具",
      "高、中线、角平分线都是线段，不是直线或射线",
      "钝角三角形至少有两条高在三角形外部",
      "三条中线交于一点（重心），三条角平分线交于一点（内心）"
    ],
    "formulas": [
      "a+b>c",
      "S=\\dfrac{1}{2}ah_a"
    ],
    "typicalProblems": [
      {
        "question": "等腰三角形腰长 6，底边长 2a−1，求 a 的取值范围。",
        "approach": "列三边关系：两腰与底边、底边与腰都要满足不等式。",
        "solution": "6+6>2a−1 得 a<6.5；6+(2a−1)>6 得 a>0.5；|6−(2a−1)|<6 得 −2.5<a<5.5。综合 0.5<a<5.5。"
      },
      {
        "question": "△ABC 中 AD 是 BC 边上的高，AB=5，BD=3，求 AD 的长（已知 △ABD 为直角三角形）。",
        "approach": "在 Rt△ABD 中用勾股定理。",
        "solution": "AD=\\sqrt{5^2−3^2}=4。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "把角平分线与中线混淆",
        "reason": "中线连对边中点，角平分线分内角为两等份，一般不是同一条线。"
      },
      {
        "mistake": "钝角三角形的高一定画在内部",
        "reason": "钝角所对边上的高垂足在三角形外，垂线段仍从顶点向对边作垂线。"
      }
    ]
  },

  'junior-g8-up-c13-s3': {
    "summary": "掌握三角形内角和定理与外角性质，能进行角度计算与简单推理，理解外角与不相邻内角的关系。",
    "readingTimeMinutes": 13,
    "concepts": [
      {
        "name": "三角形内角和",
        "definition": "三角形三个内角的和等于 180°；推论：直角三角形两锐角互余，有两个角互余的三角形是直角三角形。",
        "intuition": "把三个角剪下来拼在一起，刚好铺成一条直线（平角）。",
        "formula": "\\angle A+\\angle B+\\angle C=180^\\circ",
        "example": "已知两角 35° 和 75°，第三角 =180°−110°=70°。",
        "counterexample": "四边形内角和是 360°，不能套用 180°。"
      },
      {
        "name": "三角形的外角",
        "definition": "三角形一边与另一边的延长线组成的角叫外角；任一外角等于与它不相邻的两个内角之和。",
        "intuition": "外角像“把两个远端内角打包成一个角”，比任一不相邻内角都大。",
        "formula": "\\angle ACD=\\angle A+\\angle B",
        "example": "∠A=40°，∠B=55°，则 ∠ACD=95°。",
        "counterexample": "外角不等于相邻内角与另一内角之和，必须取“不相邻”的两个内角。"
      }
    ],
    "keyPoints": [
      "内角和 180° 是三角形最基本的角关系",
      "外角定理常用于把分散的内角“合并”到一个外角上",
      "三角形外角大于任何一个与它不相邻的内角",
      "n 边形内角和为 (n−2)×180°，三角形是 n=3 的特例"
    ],
    "formulas": [
      "\\angle A+\\angle B+\\angle C=180^\\circ",
      "\\angle ACD=\\angle A+\\angle B",
      "n\\text{ 边形内角和}=(n-2)\\times180^\\circ"
    ],
    "typicalProblems": [
      {
        "question": "△ABC 中 ∠A:∠B:∠C=2:3:4，求各内角度数。",
        "approach": "设份数 k，列 2k+3k+4k=180°。",
        "solution": "9k=180°，k=20°；∠A=40°，∠B=60°，∠C=80°。"
      },
      {
        "question": "如图，∠ACD 是 △ABC 的外角，∠A=38°，∠B=47°，求 ∠ACD。",
        "approach": "用外角定理：外角等于两不相邻内角之和。",
        "solution": "∠ACD=38°+47°=85°。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "外角定理取错内角",
        "reason": "外角只等于与它不相邻的两个内角之和，不能把相邻内角也算进去。"
      },
      {
        "mistake": "比例求角时忘记总和 180°",
        "reason": "份数之和必须对应 180°，不是 360°。"
      }
    ]
  },

  'junior-g8-up-c14-s1': {
    "summary": "理解全等图形的概念，掌握全等三角形的表示方法及对应边、对应角相等的性质，能在推理中正确使用。",
    "readingTimeMinutes": 12,
    "concepts": [
      {
        "name": "全等图形",
        "definition": "能够完全重合的两个图形叫做全等图形；全等三角形的对应边相等，对应角相等，周长、面积也相等。",
        "intuition": "像两张完全一样的剪纸，叠在一起每个角、每条边都严丝合缝。",
        "formula": "\\triangle ABC\\cong\\triangle DEF \\Rightarrow AB=DE,\\ \\angle A=\\angle D",
        "example": "若 △ABC≌△DEF 且 A↔D、B↔E，则 BC=EF，∠C=∠F。",
        "counterexample": "面积相等的两个三角形不一定全等，如底高相同但形状不同。"
      },
      {
        "name": "全等三角形的表示",
        "definition": "书写全等时，对应顶点的字母要写在对应位置，如 △ABC≌△DEF 表示 A↔D、B↔E、C↔F。",
        "intuition": "字母顺序就是“配对顺序”，打乱顺序可能把边和角对错人。",
        "example": "已知 △ABC≌△BAD，则 AC=BD，∠ABC=∠BAD。",
        "counterexample": "由 △ABC≌△DEF 不能推出 AB=EF，因为 AB 与 DE 才是对应边。"
      }
    ],
    "keyPoints": [
      "全等意味着完全重合，对应元素一一相等",
      "书写全等式时顶点字母顺序必须对应",
      "全等三角形对应边上的高、中线、角平分线也相等",
      "全等是“形”相同，与位置、方向无关"
    ],
    "formulas": [
      "\\triangle ABC\\cong\\triangle DEF",
      "AB=DE,\\ BC=EF,\\ CA=FD",
      "\\angle A=\\angle D,\\ \\angle B=\\angle E,\\ \\angle C=\\angle F"
    ],
    "typicalProblems": [
      {
        "question": "已知 △ABC≌△DEF，AB=7 cm，∠B=50°，∠C=60°，求 DE 的长和 ∠E、∠F 的度数。",
        "approach": "找对应关系：A↔D，B↔E，C↔F。",
        "solution": "DE=AB=7 cm；∠E=∠B=50°；∠F=∠C=60°。"
      },
      {
        "question": "判断：周长相等的两个三角形一定全等。",
        "approach": "举反例或分析对应边是否都相等。",
        "solution": "错误。反例：三边 3、4、5 与 3、4、5 全等，但 2、6、6 与 4、4、4 周长都是 14 却不一定全等（后者边长不同）。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "全等式中顶点对应关系写错",
        "reason": "对应顶点的字母必须写在相同位置，否则对应边、角会全部配错。"
      },
      {
        "mistake": "把“相似”当成“全等”",
        "reason": "相似只要求角相等、边成比例，全等还要求对应边相等。"
      }
    ]
  },

  'junior-g8-up-c14-s2': {
    "summary": "熟练掌握 SSS、SAS、ASA、AAS、HL 五种全等判定方法，能根据已知条件选择合适判定并规范书写证明。",
    "readingTimeMinutes": 15,
    "concepts": [
      {
        "name": "边边边（SSS）与边角边（SAS）",
        "definition": "三边对应相等的两个三角形全等（SSS）；两边和它们的夹角对应相等的两个三角形全等（SAS）。",
        "intuition": "三条边固定了三角形“骨架”；两边夹角固定则形状唯一（与三角形稳定性一致）。",
        "formula": "AB=DE,\\ BC=EF,\\ CA=FD \\Rightarrow \\triangle ABC\\cong\\triangle DEF",
        "example": "AB=DE，BC=EF，∠B=∠E（夹角），则 △ABC≌△DEF（SAS）。",
        "counterexample": "SSA（两边一对非夹角）一般不能判定全等，存在“两解”歧义。"
      },
      {
        "name": "角边角（ASA）、角角边（AAS）与 HL",
        "definition": "两角和它们的夹边对应相等（ASA），或两角和其中一角的对边对应相等（AAS），两三角形全等；直角三角形中斜边和一条直角边对应相等（HL）也全等。",
        "intuition": "两角确定第三个角，再固定一条边，三角形就被“锁死”了；HL 是直角三角形特有的“斜边+直角边”判定。",
        "example": "∠A=∠D，∠B=∠E，AB=DE ⇒ △ABC≌△DEF（ASA）。",
        "counterexample": "只有三个角对应相等（AAA）不能判定全等，只能判定相似。"
      }
    ],
    "keyPoints": [
      "SAS 中的角必须是两边的夹角",
      "AAS 可由 ASA 与内角和推出，但证明中仍可直接使用",
      "HL 仅适用于直角三角形，且必须是斜边与直角边",
      "证明全等前先明确对应顶点，再选判定依据"
    ],
    "formulas": [
      "\\text{SSS},\\ \\text{SAS},\\ \\text{ASA},\\ \\text{AAS},\\ \\text{HL}"
    ],
    "typicalProblems": [
      {
        "question": "如图，AB=CD，∠ABD=∠CDB，求证 △ABD≌△CDB。",
        "approach": "BD 是公共边，∠ABD 与 ∠CDB 是 AB、BD 与 CD、BD 的夹角，用 SAS。",
        "solution": "在 △ABD 与 △CDB 中，AB=CD，∠ABD=∠CDB，BD=DB，故 △ABD≌△CDB（SAS）。"
      },
      {
        "question": "Rt△ABC 与 Rt△DEF 中，∠C=∠F=90°，AB=DE，AC=DF，求证两三角形全等。",
        "approach": "斜边 AB、DE，直角边 AC、DF，用 HL。",
        "solution": "AB、DE 为斜边，AC、DF 为直角边且 AC=DF，故 Rt△ABC≌Rt△DEF（HL）。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "用 SSA 判定全等",
        "reason": "两边及其中一边的对角对应相等不能唯一确定三角形。"
      },
      {
        "mistake": "SAS 中角不是夹角",
        "reason": "必须是两已知边的夹角，否则不能用 SAS。"
      }
    ]
  },

  'junior-g8-up-c14-s3': {
    "summary": "掌握角平分线的性质与判定定理，理解角平分线上的点到角两边距离相等及其逆命题，并能用于证明与计算。",
    "readingTimeMinutes": 13,
    "concepts": [
      {
        "name": "角平分线的性质",
        "definition": "角的平分线上的点到角的两边的距离相等；在三角形中，三条角平分线交于内心，内心到三边距离相等。",
        "intuition": "角平分线像“对称轴”，线上任意一点到两边“垂足距离”一样远。",
        "formula": "OP\\text{ 在 }\\angle AOB\\text{ 平分线上} \\Rightarrow d(P,OA)=d(P,OB)",
        "example": "P 在 ∠BAC 平分线上，PM⊥AB，PN⊥AC，则 PM=PN。",
        "counterexample": "到角两边距离相等的点不一定在角平分线上——若点在角的外部，可能在外角平分线上。"
      },
      {
        "name": "角平分线的判定",
        "definition": "到角的两边距离相等的点在这个角的平分线上（在角内部时）；三角形角平分线对边所分两段与相邻边成比例（拓展）。",
        "intuition": "距离相等意味着“站中间”，在角内部就只能站在角平分线上。",
        "example": "PM⊥AB，PN⊥AC，PM=PN，P 在 ∠BAC 内部，则 AP 平分 ∠BAC。",
        "counterexample": "若 P 在角外，PM=PN 可能对应外角平分线，需加“点在角内”条件。"
      }
    ],
    "keyPoints": [
      "性质：线上点→到两边距离相等；判定：距离相等→在线上（角内）",
      "距离指垂线段长度，不是斜线长",
      "角平分线性质常用于证明两条垂线段相等",
      "全等证明中常作角平分线上的垂线构造直角三角形"
    ],
    "formulas": [
      "PM=PN\\ (P\\text{ 在角平分线上})",
      "PM=PN \\Rightarrow AP\\text{ 平分 }\\angle BAC\\ (P\\text{ 在}\\angle BAC\\text{ 内})"
    ],
    "typicalProblems": [
      {
        "question": "P 在 ∠MON 平分线上，PA⊥OM 于 A，PB⊥ON 于 B，若 PA=3 cm，求 PB。",
        "approach": "直接用角平分线性质：到两边距离相等。",
        "solution": "PB=PA=3 cm。"
      },
      {
        "question": "△ABC 中 AD 平分 ∠BAC，DE⊥AB，DF⊥AC，DE=DF，求证 BD=CD。",
        "approach": "由 DE=DF 知 AD 为角平分线；或证 Rt△ADE≌Rt△ADF 得 AE=AF，再证 △ABD≌△ACD。",
        "solution": "Rt△ADE≌Rt△ADF（HL），得 AE=AF；AB−AE=AC−AF 即 BE=CF，结合角平分线可推 BD=CD（需补充边关系，标准证法用全等）。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "把“到顶点距离相等”当成角平分线性质",
        "reason": "性质是到两边的垂直距离相等，不是到顶点或顶点的斜距。"
      },
      {
        "mistake": "判定定理忽略“点在角内部”",
        "reason": "角外部也存在到两边垂距相等的点，对应外角平分线。"
      }
    ]
  },

  'junior-g8-up-c15-s1': {
    "summary": "理解轴对称图形与两个图形成轴对称的区别，掌握对称轴的概念及轴对称的基本性质。",
    "readingTimeMinutes": 12,
    "concepts": [
      {
        "name": "轴对称图形",
        "definition": "如果一个图形沿着一条直线对折，直线两旁的部分能够互相重合，这个图形就叫做轴对称图形，这条直线就是它的对称轴。",
        "intuition": "像蝴蝶、字母 A，沿中线折叠后左右（或上下）完全重合。",
        "example": "等腰三角形是轴对称图形，对称轴是顶角平分线所在直线。",
        "counterexample": "平行四边形一般不是轴对称图形（矩形、菱形除外）。"
      },
      {
        "name": "两个图形成轴对称",
        "definition": "把一个图形沿着某一直线折叠，如果它能够与另一个图形重合，那么这两个图形关于这条直线成轴对称；对应点连线被对称轴垂直平分。",
        "intuition": "成轴对称是“两个图形”的关系，像镜子内外各一个；轴对称图形是“一个图形”自身对称。",
        "formula": "AA'\\perp l,\\ AO=OA'\\ (O\\text{ 为 }AA'\\text{ 与 }l\\text{ 交点})",
        "example": "点 A 与 A′ 关于直线 l 对称，则 l 垂直平分 AA′。",
        "counterexample": "两个全等图形不一定成轴对称，位置关系可能不对。"
      }
    ],
    "keyPoints": [
      "轴对称图形是一个图形；成轴对称是两个图形的关系",
      "对应点连线被对称轴垂直平分",
      "对应线段相等，对应角相等",
      "常见轴对称图形：圆、等腰三角形、矩形、菱形等"
    ],
    "formulas": [
      "l\\perp AA',\\ AO=OA'"
    ],
    "typicalProblems": [
      {
        "question": "下列图形中，哪些是轴对称图形？线段、平行四边形、等边三角形。",
        "approach": "逐个尝试找对称轴，对折能否重合。",
        "solution": "线段、等边三角形是轴对称图形；一般平行四边形不是。"
      },
      {
        "question": "点 P(2,5) 关于 x 轴对称的点的坐标是什么？",
        "approach": "关于 x 轴对称：横坐标不变，纵坐标变号。",
        "solution": "P′(2,−5)。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "混淆轴对称图形与成轴对称",
        "reason": "前者是一个图形的性质，后者描述两个图形的位置关系。"
      },
      {
        "mistake": "认为对称轴一定是竖直的",
        "reason": "对称轴可以是任意方向的直线，如 y=x 也可作对称轴。"
      }
    ]
  },

  'junior-g8-up-c15-s2': {
    "summary": "掌握找特殊点关于直线的对称点的方法，会用折纸、尺规或方格纸画出简单图形的轴对称图形。",
    "readingTimeMinutes": 13,
    "concepts": [
      {
        "name": "作对称点",
        "definition": "过已知点作对称轴的垂线，在垂线上截取到对称轴距离相等的点，即为对称点；多个顶点依次作对称点再连线得对称图形。",
        "intuition": "像“翻折”：点到对称轴的距离不变，方向相反。",
        "example": "作 A 关于直线 l 的对称点 A′：过 A 作 l 的垂线，在垂线上取 A′ 使垂足 O 满足 AO=OA′。",
        "counterexample": "只沿对称轴“量一半距离”但不作垂线，点可能不在正确方向上。"
      },
      {
        "name": "画轴对称图形",
        "definition": "找出图形各关键顶点关于对称轴的对称点，按原图顺序连接对称点；在方格纸中可数格确定对称位置。",
        "intuition": "“点对点映射，再连起来”——图形对称本质是顶点全体对称后再连线。",
        "example": "在方格纸上画 △ABC 关于竖直格线的对称图形：每个顶点横向到格线距离相等、方向相反。",
        "counterexample": "把图形整体平移后再翻转，不等于轴对称。"
      }
    ],
    "keyPoints": [
      "作对称点的核心：垂线 + 等距",
      "对称图形的对应边、角与原图形相等",
      "在网格中数格比尺规作图更快捷",
      "对称轴上的点的对称点仍是自身"
    ],
    "formulas": [
      "AO=OA',\\ AA'\\perp l"
    ],
    "typicalProblems": [
      {
        "question": "在方格纸中，△ABC 顶点 A(1,2)、B(4,1)、C(3,4)，画出关于 y 轴对称的 △A′B′C′。",
        "approach": "关于 y 轴对称：x 变号，y 不变。",
        "solution": "A′(−1,2)，B′(−4,1)，C′(−3,4)，顺次连接即可。"
      },
      {
        "question": "已知直线 l 与点 M 在 l 同侧，简述作 M 关于 l 的对称点 N 的步骤。",
        "approach": "垂线、垂足、等距。",
        "solution": "过 M 作 l 的垂线交 l 于 O；在 MO 延长线上截取 ON=OM，N 即为所求。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "对称点不在垂线上",
        "reason": "对应点连线必须垂直于对称轴，否则不是轴对称。"
      },
      {
        "mistake": "方格纸中数格只数一个方向",
        "reason": "到对称轴的垂直距离要相等，横竖方向都要核对。"
      }
    ]
  },

  'junior-g8-up-c15-s3': {
    "summary": "掌握等腰三角形、等边三角形的性质与判定，理解“等边对等角”“三线合一”等核心结论并能灵活运用。",
    "readingTimeMinutes": 14,
    "concepts": [
      {
        "name": "等腰三角形的性质",
        "definition": "等腰三角形两底角相等（等边对等角）；底边上的高、中线、顶角平分线重合（三线合一）。",
        "intuition": "等腰三角形像被竖直切开的一半镜像，左右对称所以两底角相等。",
        "formula": "AB=AC \\Rightarrow \\angle B=\\angle C",
        "example": "△ABC 中 AB=AC，∠A=40°，则 ∠B=∠C=(180°−40°)/2=70°。",
        "counterexample": "“两角相等则两角对边相等”在一般三角形也成立，但“三线合一”仅等腰三角形底边上成立。"
      },
      {
        "name": "等腰与等边三角形的判定",
        "definition": "有两个角相等的三角形是等腰三角形（等角对等边）；三边相等的三角形是等边三角形，其每个角都是 60°。",
        "intuition": "角相等说明两边“对称”，自然有两边相等；三边都等则角也全等。",
        "formula": "\\angle B=\\angle C \\Rightarrow AB=AC;\\quad AB=BC=CA \\Rightarrow \\angle A=\\angle B=\\angle C=60^\\circ",
        "example": "∠B=∠C=55°，则 AB=AC，△ABC 为等腰三角形。"
      }
    ],
    "keyPoints": [
      "等边对等角、等角对等边是互逆关系",
      "“三线合一”指顶角平分线、底边中线、底边高是同一条线",
      "等边三角形是特殊的等腰三角形",
      "等腰三角形对称轴是顶角平分线所在直线"
    ],
    "formulas": [
      "AB=AC \\Leftrightarrow \\angle B=\\angle C",
      "\\angle A+2\\angle B=180^\\circ\\ (AB=AC)",
      "\\text{等边}\\Rightarrow \\angle A=\\angle B=\\angle C=60^\\circ"
    ],
    "typicalProblems": [
      {
        "question": "等腰 △ABC 中 AB=AC，∠BAC=100°，AD⊥BC 于 D，求 ∠BAD。",
        "approach": "三线合一：AD 也是顶角平分线。",
        "solution": "∠BAD=100°/2=50°。"
      },
      {
        "question": "△ABC 中 ∠A=40°，∠B=70°，判断 △ABC 的形状。",
        "approach": "求第三角，看是否有两角相等。",
        "solution": "∠C=70°=∠B，故 AB=AC，为等腰三角形（顶角 ∠A=40°）。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "在非底边上使用“三线合一”",
        "reason": "三线合一中的高、中线、角平分线均指底边上的那条，且从顶点出发。"
      },
      {
        "mistake": "等腰三角形两底角相等写错",
        "reason": "相等的是两底角（两腰所对的角），不是顶角与底角。"
      }
    ]
  },

  'junior-g8-up-c16-s1': {
    "summary": "掌握同底数幂的乘除、幂的乘方与积的乘方运算法则，理解指数运算的化简与互逆关系。",
    "readingTimeMinutes": 13,
    "concepts": [
      {
        "name": "同底数幂的乘除",
        "definition": "同底数幂相乘，底数不变，指数相加：$a^m\\cdot a^n=a^{m+n}$；同底数幂相除，底数不变，指数相减：$a^m\\div a^n=a^{m-n}$（$a\\neq0$）。",
        "intuition": "同底就像“同一种方块”，相乘是堆更高，相除是拆层变矮。",
        "formula": "a^m\\cdot a^n=a^{m+n},\\quad a^m\\div a^n=a^{m-n}",
        "example": "2^3×2^4=2^7=128；5^6÷5^2=5^4=625。",
        "counterexample": "2^3+2^4≠2^7，加法不能合并指数。"
      },
      {
        "name": "幂的乘方与积的乘方",
        "definition": "幂的乘方，底数不变，指数相乘：$(a^m)^n=a^{mn}$；积的乘方等于把积的每一个因式分别乘方：$(ab)^n=a^nb^n$。",
        "intuition": "幂的乘方是“指数再乘一层”；积的乘方是“每个因子都升幂”。",
        "formula": "(a^m)^n=a^{mn},\\quad (ab)^n=a^nb^n",
        "example": "(3^2)^4=3^8；(2x)^3=8x^3。",
        "counterexample": "(a+b)^2≠a^2+b^2，和的乘方不能拆开。"
      }
    ],
    "keyPoints": [
      "同底数幂运算才能直接加减指数",
      "幂的乘方是指数相乘，不是相加",
      "负号、系数要纳入底数或单独处理",
      "结果通常化为最简指数形式"
    ],
    "formulas": [
      "a^m\\cdot a^n=a^{m+n}",
      "a^m\\div a^n=a^{m-n}\\ (a\\neq0)",
      "(a^m)^n=a^{mn}",
      "(ab)^n=a^nb^n"
    ],
    "typicalProblems": [
      {
        "question": "计算 $(-2)^3\\times(-2)^5\\div(-2)^4$。",
        "approach": "同底数幂，先加指数再减指数；注意符号。",
        "solution": "(-2)^{3+5−4}=(-2)^4=16。"
      },
      {
        "question": "化简 $(x^2y^3)^2\\cdot x^4$。",
        "approach": "先积的乘方，再同底数幂相乘。",
        "solution": "x^4y^6·x^4=x^8y^6。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "把幂的乘方当成指数相加",
        "reason": "(a^m)^n 的指数是 m×n，不是 m+n。"
      },
      {
        "mistake": "忽略负底数的奇偶次幂符号",
        "reason": "(-2)^3=-8，(-2)^4=16，奇负偶正。"
      }
    ]
  },

  'junior-g8-up-c16-s2': {
    "summary": "掌握单项式乘除、多项式乘多项式及单项式乘多项式的运算法则，熟练运用分配律与合并同类项。",
    "readingTimeMinutes": 14,
    "concepts": [
      {
        "name": "单项式乘法",
        "definition": "单项式相乘，把它们的系数、同底数幂分别相乘，只在一个因式里含有的字母连同指数作为积的因式。",
        "intuition": "系数乘系数，相同字母的指数相加——像合并同类“资源”。",
        "formula": "(ax^m)(bx^n)=abx^{m+n}",
        "example": "3x^2·(-2x^3y)=-6x^5y。",
        "counterexample": "x^2·x^3≠x^5+x^2，不是加法。"
      },
      {
        "name": "多项式乘法",
        "definition": "多项式乘多项式，用一个多项式的每一项乘另一个多项式的每一项，再把所得的积相加；单项式乘多项式，用单项式乘多项式的每一项。",
        "intuition": "“每一项都要乘到”——像网格交叉相乘，再用分配律展开。",
        "formula": "(a+b)(c+d)=ac+ad+bc+bd",
        "example": "(2x+3)(x−1)=2x^2−2x+3x−3=2x^2+x−3。",
        "counterexample": "(a+b)^2≠a^2+b^2，漏了中间项 2ab。"
      }
    ],
    "keyPoints": [
      "多项式乘法用分配律，注意符号",
      "结果要合并同类项，按降幂排列",
      "单项式除以单项式：系数相除，指数相减",
      "乘方运算优先于乘法"
    ],
    "formulas": [
      "(a+b)(c+d)=ac+ad+bc+bd",
      "a(b+c)=ab+ac"
    ],
    "typicalProblems": [
      {
        "question": "计算 $(3a^2b)(-2ab^3)$。",
        "approach": "系数相乘，同底数幂指数相加。",
        "solution": "−6a^3b^4。"
      },
      {
        "question": "计算 $(x+2)(x^2−x+1)$ 并化简。",
        "approach": "用分配律逐项相乘，再合并同类项。",
        "solution": "x^3−x^2+x+2x^2−2x+2=x^3+x^2−x+2。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "多项式相乘漏项",
        "reason": "m 项乘 n 项应得 mn 项（合并前），需逐项检查。"
      },
      {
        "mistake": "符号错误",
        "reason": "负号要分给每一项，如 −(x−2)=−x+2。"
      }
    ]
  },

  'junior-g8-up-c16-s3': {
    "summary": "熟练运用平方差公式与完全平方公式进行整式乘法与化简，能识别结构并正向、逆向使用。",
    "readingTimeMinutes": 14,
    "concepts": [
      {
        "name": "平方差公式",
        "definition": "两个数的和与这两个数的差的积，等于它们的平方差：$(a+b)(a−b)=a^2−b^2$。",
        "intuition": "交叉项 +ab 与 −ab 正好抵消，只剩平方项。",
        "formula": "(a+b)(a-b)=a^2-b^2",
        "example": "(3x+2y)(3x−2y)=9x^2−4y^2。",
        "counterexample": "(a−b)(b−a)=−(a−b)^2，不是 a^2−b^2，因结构需“同号同、异号异”。"
      },
      {
        "name": "完全平方公式",
        "definition": "两数和（或差）的平方，等于它们的平方和加上（或减去）它们积的 2 倍：$(a±b)^2=a^2±2ab+b^2$。",
        "intuition": "正方形面积 = 两小正方形 + 两个矩形，中间项 2ab 来自两个矩形。",
        "formula": "(a+b)^2=a^2+2ab+b^2,\\quad (a-b)^2=a^2-2ab+b^2",
        "example": "(x−5)^2=x^2−10x+25。",
        "counterexample": "(a+b)^2≠a^2+b^2，缺少 2ab 项。"
      }
    ],
    "keyPoints": [
      "先识别 a、b 是谁，再套公式",
      "完全平方中间项系数是 2ab，符号与公式一致",
      "公式可逆用于因式分解",
      "展开后仍要检查是否还能化简"
    ],
    "formulas": [
      "(a+b)(a-b)=a^2-b^2",
      "(a+b)^2=a^2+2ab+b^2",
      "(a-b)^2=a^2-2ab+b^2"
    ],
    "typicalProblems": [
      {
        "question": "用公式计算 $(998)^2−(1002)^2$。",
        "approach": "识别平方差：a=1000，b=2。",
        "solution": "(1000−2)(1000+2)=1000^2−4=999996。"
      },
      {
        "question": "计算 $(2x−3y)^2$。",
        "approach": "完全平方公式，a=2x，b=3y，用减号公式。",
        "solution": "4x^2−12xy+9y^2。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "完全平方漏掉 2ab",
        "reason": "中间项是 2×第一项×第二项，不是 1 倍。"
      },
      {
        "mistake": "平方差公式中 a、b 识别错误",
        "reason": "两项必须一项全为“和”、一项全为“差”，且对应位置相同。"
      }
    ]
  },

  'junior-g8-up-c17-s1': {
    "summary": "理解因式分解与整式乘法的互逆关系，掌握提公因式法分解多项式，注意提尽与符号处理。",
    "readingTimeMinutes": 12,
    "concepts": [
      {
        "name": "因式分解的意义",
        "definition": "把一个多项式化成几个整式的积的形式，叫做把这个多项式因式分解；它与整式乘法是互逆运算。",
        "intuition": "乘法是把因子“展开成和”，因式分解是把和“拆回因子”。",
        "example": "x^2+5x+6=(x+2)(x+3)，右边展开应还原左边。",
        "counterexample": "x^2+5x+6+1 再分解时不能把 +1 随意并入某一项。"
      },
      {
        "name": "提公因式法",
        "definition": "如果多项式的各项有公因式，可以把它提出来，使多项式化成公因式与另一个因式的乘积：ma+mb+mc=m(a+b+c)。",
        "intuition": "像提取公共“资源”——各项都有的因子提出来，括号里剩“精简版”。",
        "formula": "ma+mb=m(a+b)",
        "example": "6x^2y−9xy^2=3xy(2x−3y)。",
        "counterexample": "x^2+xy=x(x+y) 正确，但 x^2+xy+1 只能提 x 得 x(x+y)+1，不能写成 x(x+y+1)。"
      }
    ],
    "keyPoints": [
      "先提系数，再提字母（取最低次幂）",
      "公因式要提尽，括号内不再含公因式",
      "首项为负时可先提 −1",
      "因式分解结果要乘回去验证"
    ],
    "formulas": [
      "ma+mb=m(a+b)",
      "ma-mb=m(a-b)"
    ],
    "typicalProblems": [
      {
        "question": "分解因式 $4a^2b−8ab^2+12a^2b^2$。",
        "approach": "找系数与字母的公因式 4ab。",
        "solution": "4ab(a−2b+3ab)。"
      },
      {
        "question": "分解 $−3x^2−6x$。",
        "approach": "首项为负，提 −3x。",
        "solution": "−3x(x+2)。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "公因式未提尽",
        "reason": "括号内仍含公因式说明分解未完成。"
      },
      {
        "mistake": "提公因式后括号内项数错",
        "reason": "每项都要除以公因式，漏项或符号错会导致展开不等。"
      }
    ]
  },

  'junior-g8-up-c17-s2': {
    "summary": "运用平方差公式与完全平方公式进行因式分解，能识别多项式结构并选择合适公式。",
    "readingTimeMinutes": 13,
    "concepts": [
      {
        "name": "平方差因式分解",
        "definition": "两项符号相反、且能写成两数平方差的多项式，可分解为 $(a+b)(a−b)$。",
        "intuition": "看见 a²−b² 就想到“和乘差”。",
        "formula": "a^2-b^2=(a+b)(a-b)",
        "example": "9x^2−16=(3x)^2−(4)^2=(3x+4)(3x−4)。",
        "counterexample": "x^2−2 可分解为 (x+√2)(x−√2)，但初中范围内 x^2−2 有时视为不能在有理数范围内分解。"
      },
      {
        "name": "完全平方式因式分解",
        "definition": "三项式若有两项为完全平方且另一项为它们积的 2 倍（符号一致），则为完全平方式，可写成 $(a±b)^2$。",
        "intuition": "看首尾是否平方项，中间是否 ±2ab。",
        "formula": "a^2+2ab+b^2=(a+b)^2,\\quad a^2-2ab+b^2=(a-b)^2",
        "example": "x^2−6x+9=(x−3)^2。",
        "counterexample": "x^2+6x+9 是完全平方式，但 x^2+6x+8 不是，应十字相乘。"
      }
    ],
    "keyPoints": [
      "分解前先提公因式",
      "平方差：两项、异号、平方；完全平方：三项、首尾平方、中间 2ab",
      "系数也要写成平方形式，如 4x^2=(2x)^2",
      "分解后检查能否继续分解"
    ],
    "formulas": [
      "a^2-b^2=(a+b)(a-b)",
      "a^2+2ab+b^2=(a+b)^2",
      "a^2-2ab+b^2=(a-b)^2"
    ],
    "typicalProblems": [
      {
        "question": "分解 $25m^2−49n^2$。",
        "approach": "平方差公式，a=5m，b=7n。",
        "solution": "(5m+7n)(5m−7n)。"
      },
      {
        "question": "分解 $4x^2+12xy+9y^2$。",
        "approach": "识别完全平方式：a=2x，b=3y，中间项 12xy=2·2x·3y。",
        "solution": "(2x+3y)^2。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "把 x^2+9 当平方差分解",
        "reason": "平方差要求两项都是完全平方且为减法，x^2+9 是加法。"
      },
      {
        "mistake": "完全平方中间项系数算错",
        "reason": "中间项必须是 ±2ab，如 (2x+3y)^2 的中间项是 12xy 不是 6xy。"
      }
    ]
  },

  'junior-g8-up-c18-s1': {
    "summary": "理解分式的概念与有意义条件，掌握分式的基本性质及约分、通分的操作方法。",
    "readingTimeMinutes": 13,
    "concepts": [
      {
        "name": "分式的概念",
        "definition": "一般地，如果 A、B 表示整式，且 B 中含有字母，那么式子 $\\dfrac{A}{B}$ 叫做分式；分式有意义的条件是分母 $B\\neq0$。",
        "intuition": "分式像“带字母的分数”，分母不能为 0 这一点和分数一样。",
        "formula": "\\dfrac{A}{B}\\ (B\\neq0)",
        "example": "$\\dfrac{x+1}{x−2}$ 当 x≠2 时有意义。",
        "counterexample": "$\\dfrac{1}{x}$ 当 x=0 无意义；整式 $\\dfrac{3}{5}$ 不含字母，是分数不是分式（按教材定义）。"
      },
      {
        "name": "分式的基本性质",
        "definition": "分式的分子与分母同乘（或同除以）同一个不等于 0 的整式，分式的值不变；用于约分和通分。",
        "intuition": "分子分母同倍或同缩，相当于分数的“等值变形”。",
        "formula": "\\dfrac{A}{B}=\\dfrac{A\\times M}{B\\times M},\\quad \\dfrac{A}{B}=\\dfrac{A\\div M}{B\\div M}\\ (M\\neq0)",
        "example": "$\\dfrac{2x}{4x^2}=\\dfrac{1}{2x}$（x≠0，分子分母同除 2x）。",
        "counterexample": "分子分母只乘一边会改变分式的值。"
      }
    ],
    "keyPoints": [
      "分式有意义 ⟺ 分母不为 0",
      "约分：找分子分母的公因式并约去",
      "通分：化为同分母，通常取最简公分母",
      "基本性质中乘除的整式 M 不能为 0"
    ],
    "formulas": [
      "\\dfrac{A}{B}=\\dfrac{A\\times M}{B\\times M}\\ (M\\neq0)",
      "\\dfrac{x^2-y^2}{x+y}=x-y\\ (x\\neq -y)"
    ],
    "typicalProblems": [
      {
        "question": "当 x 取何值时，分式 $\\dfrac{3}{x-5}$ 有意义？",
        "approach": "分母不为 0。",
        "solution": "x−5≠0，即 x≠5。"
      },
      {
        "question": "约分 $\\dfrac{6x^2-24}{3x+6}$。",
        "approach": "分子因式分解，再约去公因式。",
        "solution": "分子 6(x^2−4)=6(x+2)(x−2)，分母 3(x+2)，约去 3(x+2) 得 2(x−2)=2x−4（x≠−2）。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "约分时漏掉因式",
        "reason": "分子分母要先因式分解，再找公因式，不能只对单项约分。"
      },
      {
        "mistake": "约分后忽略定义域",
        "reason": "约去的因式对应的自变量取值仍须排除，如 x≠−2。"
      }
    ]
  },

  'junior-g8-up-c18-s2': {
    "summary": "掌握分式乘除法的运算法则，理解“分式乘分式，分子乘分子，分母乘分母；除以一个分式等于乘它的倒数”。",
    "readingTimeMinutes": 12,
    "concepts": [
      {
        "name": "分式的乘法",
        "definition": "分式乘分式，用分子的积作积的分子，分母的积作积的分母：$\\dfrac{a}{b}\\cdot\\dfrac{c}{d}=\\dfrac{ac}{bd}$。",
        "intuition": "和分数乘法一样——上面乘上面，下面乘下面。",
        "formula": "\\dfrac{a}{b}\\cdot\\dfrac{c}{d}=\\dfrac{ac}{bd}",
        "example": "$\\dfrac{2x}{3y}\\cdot\\dfrac{9y^2}{4x^2}=\\dfrac{18xy^2}{12x^2y}=\\dfrac{3y}{2x}$（x,y≠0）。",
        "counterexample": "不能先把分母都乘到分子上再相加，乘法与加法法则不同。"
      },
      {
        "name": "分式的除法",
        "definition": "分式除以分式，把除式的分子、分母颠倒位置后，与被除式相乘：$\\dfrac{a}{b}\\div\\dfrac{c}{d}=\\dfrac{a}{b}\\cdot\\dfrac{d}{c}$。",
        "intuition": "“除以分数 = 乘倒数”，分式也一样。",
        "formula": "\\dfrac{a}{b}\\div\\dfrac{c}{d}=\\dfrac{a}{b}\\cdot\\dfrac{d}{c}",
        "example": "$\\dfrac{x^2−1}{2x}\\div\\dfrac{x+1}{4}=\\dfrac{(x+1)(x−1)}{2x}\\cdot\\dfrac{4}{x+1}=\\dfrac{2(x−1)}{x}$。"
      }
    ],
    "keyPoints": [
      "乘除运算前先因式分解，便于约分",
      "除法一律化为乘倒数",
      "结果要化为最简分式",
      "注意自变量使分母为 0 的取值"
    ],
    "formulas": [
      "\\dfrac{a}{b}\\cdot\\dfrac{c}{d}=\\dfrac{ac}{bd}",
      "\\dfrac{a}{b}\\div\\dfrac{c}{d}=\\dfrac{ad}{bc}"
    ],
    "typicalProblems": [
      {
        "question": "计算 $\\dfrac{a^2−b^2}{a+b}\\cdot\\dfrac{2}{a−b}$。",
        "approach": "分子因式分解，先约分再乘。",
        "solution": "$\\dfrac{(a+b)(a−b)}{a+b}\\cdot\\dfrac{2}{a−b}=2$（a≠±b）。"
      },
      {
        "question": "计算 $\\dfrac{3x}{x^2−1}\\div\\dfrac{6x^2}{x−1}$。",
        "approach": "除法变乘法，颠倒除式。",
        "solution": "$\\dfrac{3x}{(x+1)(x−1)}\\cdot\\dfrac{x−1}{6x^2}=\\dfrac{1}{2x(x+1)}$（x≠0,±1）。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "除法忘记颠倒除式",
        "reason": "除以一个分式必须乘它的倒数，分子分母要对调。"
      },
      {
        "mistake": "不约分直接展开",
        "reason": "先因式分解、约分可大幅简化计算并减少错误。"
      }
    ]
  },

  'junior-g8-up-c18-s3': {
    "summary": "掌握异分母分式加减法，熟练通分、合并与化简，理解同分母分式加减可直接加减分子。",
    "readingTimeMinutes": 14,
    "concepts": [
      {
        "name": "同分母分式加减",
        "definition": "同分母分式相加减，分母不变，把分子相加减：$\\dfrac{a}{c}±\\dfrac{b}{c}=\\dfrac{a±b}{c}$。",
        "intuition": "分母相同就像“同单位”，只需合并分子。",
        "formula": "\\dfrac{a}{c}\\pm\\dfrac{b}{c}=\\dfrac{a\\pm b}{c}",
        "example": "$\\dfrac{3x}{x+1}−\\dfrac{x}{x+1}=\\dfrac{2x}{x+1}$。",
        "counterexample": "分母不同不能直接加减分子，如 $\\dfrac{1}{x}+\\dfrac{1}{y}≠\\dfrac{2}{x+y}$。"
      },
      {
        "name": "异分母分式加减",
        "definition": "异分母分式相加减，先通分化为同分母，再加减分子；最简公分母一般是各分母所有因式的最高次幂的积。",
        "intuition": "先统一“单位”（公分母），再合并。",
        "formula": "\\dfrac{a}{b}±\\dfrac{c}{d}=\\dfrac{ad±bc}{bd}",
        "example": "$\\dfrac{1}{x}−\\dfrac{1}{x−1}=\\dfrac{x−1−x}{x(x−1)}=\\dfrac{−1}{x(x−1)}$。"
      }
    ],
    "keyPoints": [
      "加减前检查能否因式分解以便通分",
      "通分取最简公分母，分子要整体相加减",
      "结果化为最简分式",
      "分式混合运算顺序：先乘除后加减"
    ],
    "formulas": [
      "\\dfrac{a}{c}\\pm\\dfrac{b}{c}=\\dfrac{a\\pm b}{c}",
      "\\dfrac{a}{b}\\pm\\dfrac{c}{d}=\\dfrac{ad\\pm bc}{bd}"
    ],
    "typicalProblems": [
      {
        "question": "计算 $\\dfrac{2}{x+2}+\\dfrac{3}{x−2}$。",
        "approach": "通分，公分母 (x+2)(x−2)。",
        "solution": "$\\dfrac{2(x−2)+3(x+2)}{(x+2)(x−2)}=\\dfrac{5x+2}{x^2−4}$。"
      },
      {
        "question": "计算 $\\dfrac{x}{x^2−1}−\\dfrac{1}{x−1}$。",
        "approach": "分母因式分解后通分。",
        "solution": "$\\dfrac{x}{(x+1)(x−1)}−\\dfrac{x+1}{(x+1)(x−1)}=\\dfrac{−1}{(x+1)(x−1)}$（x≠±1）。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "通分后分子只加部分项",
        "reason": "分子相加减时要用括号保证整体运算，如 2(x−2) 不能写成 2x−2。"
      },
      {
        "mistake": "公分母选错",
        "reason": "应取各分母因式最高次幂的积，不能随意相乘。"
      }
    ]
  },

  'junior-g8-up-c18-s4': {
    "summary": "理解零指数幂与负整数指数幂的意义，掌握 a^0=1 与 a^{−n}=1/a^n 的运算法则及科学记数法拓展。",
    "readingTimeMinutes": 13,
    "concepts": [
      {
        "name": "零指数幂",
        "definition": "任何不等于 0 的数的 0 次幂都等于 1，即 $a^0=1$（$a\\neq0$）；0^0 无意义。",
        "intuition": "指数律 a^m÷a^n=a^{m−n}，当 m=n 时左边为 1，右边为 a^0。",
        "formula": "a^0=1\\ (a\\neq0)",
        "example": "(-5)^0=1，(3x^2y)^0=1（3x^2y≠0）。",
        "counterexample": "0^0 在初中范围内视为无意义，不能等于 1。"
      },
      {
        "name": "负整数指数幂",
        "definition": "一般地，$a^{−n}=\\dfrac{1}{a^n}$（$a\\neq0$，n 为正整数）；负指数表示倒数关系。",
        "intuition": "指数“借位”到分母——负几次就是分母上几次。",
        "formula": "a^{-n}=\\dfrac{1}{a^n}\\ (a\\neq0)",
        "example": "2^{−3}=1/8；$\\left(\\dfrac{2}{3}\\right)^{−2}=\\left(\\dfrac{3}{2}\\right)^2=\\dfrac{9}{4}$。",
        "counterexample": "−2^{−2}=−1/4，但 (−2)^{−2}=1/4，底数括号影响结果。"
      }
    ],
    "keyPoints": [
      "a≠0 是零指数与负指数的前提",
      "负指数幂运算仍满足同底数幂法则",
      "结果通常化为正指数或最简分式",
      "科学记数法 a×10^n 中 1≤|a|<10"
    ],
    "formulas": [
      "a^0=1\\ (a\\neq0)",
      "a^{-n}=\\dfrac{1}{a^n}",
      "a^m\\cdot a^n=a^{m+n}"
    ],
    "typicalProblems": [
      {
        "question": "计算 $3^{-2}\\times3^5\\div3^{-1}$。",
        "approach": "同底数幂，指数相加再减。",
        "solution": "3^{−2+5−(−1)}=3^4=81。"
      },
      {
        "question": "将 $0.0000067$ 用科学记数法表示。",
        "approach": "小数点右移到 6.7，数移动位数为指数绝对值。",
        "solution": "6.7×10^{−6}。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "认为 a^0=0",
        "reason": "a≠0 时 a^0=1，不是 0。"
      },
      {
        "mistake": "负指数只变符号不改倒数",
        "reason": "a^{−n} 要把底数取倒数再乘 n 次，不是 −a^n。"
      }
    ]
  },

  'junior-g8-up-c18-s5': {
    "summary": "理解分式方程的概念，掌握去分母化为整式方程、解方程并检验增根的完整流程。",
    "readingTimeMinutes": 15,
    "concepts": [
      {
        "name": "分式方程",
        "definition": "分母中含有未知数的方程叫做分式方程；基本思路是去分母转化为整式方程求解。",
        "intuition": "分母里的 x 让方程“变复杂”，去分母就像统一单位后按整式方程解。",
        "example": "$\\dfrac{2}{x−1}=\\dfrac{3}{x+2}$ 是分式方程。",
        "counterexample": "$\\dfrac{x}{2}+1=3$ 分母不含未知数，是整式方程不是分式方程。"
      },
      {
        "name": "增根与检验",
        "definition": "去分母时可能乘以了使分母为 0 的表达式，所得整式方程的解若使原分式方程分母为 0，则为增根，应舍去。",
        "intuition": "检验就像“回放录像”——把解代回原方程，看分母是否踩雷。",
        "example": "解 $\\dfrac{1}{x−2}=\\dfrac{2}{x−2}$ 得 x=2，但 x=2 使分母为 0，是增根，原方程无解。",
        "counterexample": "不检验可能把增根当正确答案写入。"
      }
    ],
    "keyPoints": [
      "去分母时两边同乘最简公分母",
      "解出整式方程后必须检验",
      "增根使原方程分母为 0",
      "应用题还要检验解的实际意义"
    ],
    "formulas": [
      "\\dfrac{A}{B}=\\dfrac{C}{D}\\ \\Rightarrow\\ AD=BC\\ (B,D\\neq0)"
    ],
    "typicalProblems": [
      {
        "question": "解方程 $\\dfrac{x}{x−1}−\\dfrac{2}{x+1}=\\dfrac{2x}{x^2−1}$。",
        "approach": "公分母 (x+1)(x−1)，去分母，解整式方程，检验。",
        "solution": "去分母：x(x+1)−2(x−1)=2x，化简 x^2−x+2=2x，x^2−3x+2=0，(x−1)(x−2)=0，x=1 或 2。x=1 使分母为 0 是增根，舍去；x=2 检验成立，原方程解为 x=2。"
      },
      {
        "question": "甲做零件比乙少用 2 h，甲 10 h 产量等于乙 12 h 产量，求各自单独完成 120 个的时间（列分式方程思路）。",
        "approach": "设甲需 x h，则乙需 (x+2) h，列效率方程。",
        "solution": "120/x=120/(x+2)×12/10，化简求解并检验 x>0，得甲 6 h、乙 8 h（具体数值依题设）。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "去分母时漏乘某一项",
        "reason": "方程两边每一项都要乘公分母，包括常数项。"
      },
      {
        "mistake": "不检验增根",
        "reason": "分式方程必须代回原方程或检查分母是否为 0。"
      }
    ]
  },

  'junior-g8-down-c16-s1': {
    "summary": "理解二次根式的概念与双重非负性，掌握 $\\sqrt{a}$ 有意义的条件及 $\\sqrt{a^2}=|a|$ 等化简要点。",
    "readingTimeMinutes": 12,
    "concepts": [
      {
        "name": "二次根式",
        "definition": "一般地，形如 $\\sqrt{a}$（$a\\geq0$）的式子叫做二次根式；根号下的数 a 叫被开方数，$a\\geq0$ 时 $\\sqrt{a}$ 才有意义。",
        "intuition": "二次根式是“非负数开平方”的符号表示，结果默认取算术平方根（非负）。",
        "formula": "\\sqrt{a}\\ (a\\geq0),\\quad (\\sqrt{a})^2=a",
        "example": "$\\sqrt{25}=5$；$\\sqrt{(-4)^2}=\\sqrt{16}=4$。",
        "counterexample": "$\\sqrt{-9}$ 在实数范围内无意义。"
      },
      {
        "name": "二次根式的性质",
        "definition": "$\\sqrt{a^2}=|a|$；积的算术平方根 $\\sqrt{ab}=\\sqrt{a}\\sqrt{b}$（$a\\geq0,b\\geq0$）。",
        "intuition": "开方前先保证非负；平方再开方要“脱壳”变绝对值。",
        "formula": "\\sqrt{a^2}=|a|,\\quad \\sqrt{ab}=\\sqrt{a}\\sqrt{b}\\ (a,b\\geq0)",
        "example": "$\\sqrt{(-3)^2}=|-3|=3$；$\\sqrt{4\\times9}=\\sqrt{4}\\times\\sqrt{9}=6$。",
        "counterexample": "$\\sqrt{a+b}≠\\sqrt{a}+\\sqrt{b}$，如 $\\sqrt{9+16}≠\\sqrt{9}+\\sqrt{16}$。"
      }
    ],
    "keyPoints": [
      "被开方数 a≥0 是二次根式有意义的前提",
      "算术平方根结果非负",
      "化简 $\\sqrt{a^2}$ 要写成 |a|",
      "积的平方根性质要求 a、b 均非负"
    ],
    "formulas": [
      "(\\sqrt{a})^2=a\\ (a\\geq0)",
      "\\sqrt{a^2}=|a|",
      "\\sqrt{ab}=\\sqrt{a}\\sqrt{b}\\ (a,b\\geq0)"
    ],
    "typicalProblems": [
      {
        "question": "当 x 取何值时，$\\sqrt{x-3}$ 在实数范围内有意义？",
        "approach": "被开方数非负。",
        "solution": "x−3≥0，即 x≥3。"
      },
      {
        "question": "化简 $\\sqrt{(2-\\pi)^2}$。",
        "approach": "用 $\\sqrt{a^2}=|a|$，注意 2−π<0。",
        "solution": "|2−π|=π−2。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "把 $\\sqrt{a^2}$ 直接写成 a",
        "reason": "应写 |a|，当 a<0 时 $\\sqrt{a^2}=-a$。"
      },
      {
        "mistake": "对 $\\sqrt{a+b}$ 拆成 $\\sqrt{a}+\\sqrt{b}$",
        "reason": "和的平方根不等于平方根的和。"
      }
    ]
  },

  'junior-g8-down-c16-s2': {
    "summary": "掌握二次根式的乘除法则，熟练化简最简二次根式及分母有理化的基本方法。",
    "readingTimeMinutes": 13,
    "concepts": [
      {
        "name": "二次根式的乘法",
        "definition": "$\\sqrt{a}\\cdot\\sqrt{b}=\\sqrt{ab}$（$a\\geq0,b\\geq0$）；系数与系数相乘，被开方数与被开方数相乘。",
        "intuition": "根号内能合并的尽量合并成一个根号，像“同类根式相乘”。",
        "formula": "\\sqrt{a}\\cdot\\sqrt{b}=\\sqrt{ab}\\ (a,b\\geq0)",
        "example": "$2\\sqrt{3}\\times3\\sqrt{6}=6\\sqrt{18}=6\\times3\\sqrt{2}=18\\sqrt{2}$。",
        "counterexample": "$\\sqrt{2}\\times\\sqrt{8}=\\sqrt{16}=4$，不能写成 $\\sqrt{10}$。"
      },
      {
        "name": "二次根式的除法与分母有理化",
        "definition": "$\\dfrac{\\sqrt{a}}{\\sqrt{b}}=\\sqrt{\\dfrac{a}{b}}$（$a\\geq0,b>0$）；分母含根号时，分子分母同乘适当根式消去分母根号叫分母有理化。",
        "intuition": "除法把根号“合并到底下”；有理化像给分母“配平”去掉根号。",
        "formula": "\\dfrac{\\sqrt{a}}{\\sqrt{b}}=\\sqrt{\\dfrac{a}{b}},\\quad \\dfrac{1}{\\sqrt{a}}=\\dfrac{\\sqrt{a}}{a}",
        "example": "$\\dfrac{3}{\\sqrt{5}}=\\dfrac{3\\sqrt{5}}{5}$；$\\dfrac{2}{\\sqrt{3}-1}=\\dfrac{2(\\sqrt{3}+1)}{2}=\\sqrt{3}+1$。"
      }
    ],
    "keyPoints": [
      "结果化为最简二次根式：被开方数不含能开得尽的因数",
      "分母中不含根号",
      "乘除可先合并被开方数再化简",
      "分母有理化常用平方差公式"
    ],
    "formulas": [
      "\\sqrt{a}\\cdot\\sqrt{b}=\\sqrt{ab}",
      "\\dfrac{\\sqrt{a}}{\\sqrt{b}}=\\sqrt{\\dfrac{a}{b}}",
      "\\dfrac{1}{\\sqrt{a}}=\\dfrac{\\sqrt{a}}{a}"
    ],
    "typicalProblems": [
      {
        "question": "计算 $\\sqrt{12}\\div\\sqrt{3}$ 并化简。",
        "approach": "用除法法则或化为 $\\sqrt{12/3}$。",
        "solution": "$\\sqrt{4}=2$。"
      },
      {
        "question": "化简 $\\dfrac{5}{\\sqrt{2}-\\sqrt{3}}$。",
        "approach": "分母有理化，乘 $(\\sqrt{2}+\\sqrt{3})$。",
        "solution": "$\\dfrac{5(\\sqrt{2}+\\sqrt{3})}{(\\sqrt{2})^2-(\\sqrt{3})^2}=\\dfrac{5(\\sqrt{2}+\\sqrt{3})}{-1}=-5(\\sqrt{2}+\\sqrt{3})$。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "乘除后未化为最简二次根式",
        "reason": "被开方数应分解并开尽平方因数，如 $\\sqrt{18}=3\\sqrt{2}$。"
      },
      {
        "mistake": "分母有理化只乘分子",
        "reason": "分子分母必须同乘同一个式子。"
      }
    ]
  },

  'junior-g8-down-c16-s3': {
    "summary": "掌握同类二次根式的识别与合并，理解先化简为最简二次根式再合并同类项的运算顺序。",
    "readingTimeMinutes": 12,
    "concepts": [
      {
        "name": "同类二次根式",
        "definition": "几个二次根式化成最简二次根式后，如果被开方数相同，这几个二次根式叫做同类二次根式。",
        "intuition": "像合并同类项——“根号里字母部分相同”才能加减。",
        "example": "$3\\sqrt{2}$ 与 $5\\sqrt{2}$ 是同类二次根式；$\\sqrt{8}=2\\sqrt{2}$ 与 $\\sqrt{2}$ 同类。",
        "counterexample": "$\\sqrt{2}$ 与 $\\sqrt{3}$ 不是同类二次根式，不能直接相加得 $\\sqrt{5}$。"
      },
      {
        "name": "二次根式的加减",
        "definition": "二次根式加减时，先化为最简二次根式，再合并同类二次根式，系数相加减，根号部分不变。",
        "intuition": "只有“同一种根式”才能合并，不同根式要分开留作多项式。",
        "formula": "a\\sqrt{c}+b\\sqrt{c}=(a+b)\\sqrt{c}",
        "example": "$2\\sqrt{12}+\\sqrt{27}=4\\sqrt{3}+3\\sqrt{3}=7\\sqrt{3}$。",
        "counterexample": "$\\sqrt{2}+\\sqrt{8}≠\\sqrt{10}$，应先化简 $\\sqrt{8}=2\\sqrt{2}$ 得 $3\\sqrt{2}$。"
      }
    ],
    "keyPoints": [
      "加减前必须先化为最简二次根式",
      "只有同类二次根式才能合并",
      "合并时只加减系数，被开方数不变",
      "不同类二次根式要并列写出"
    ],
    "formulas": [
      "a\\sqrt{c}\\pm b\\sqrt{c}=(a\\pm b)\\sqrt{c}"
    ],
    "typicalProblems": [
      {
        "question": "计算 $\\sqrt{18}-\\sqrt{8}+\\sqrt{50}$。",
        "approach": "先化简各项，再合并同类二次根式。",
        "solution": "$3\\sqrt{2}-2\\sqrt{2}+5\\sqrt{2}=6\\sqrt{2}$。"
      },
      {
        "question": "计算 $(\\sqrt{48}-\\sqrt{12})\\times\\sqrt{3}$。",
        "approach": "括号内先化简合并，再乘；或先分配律。",
        "solution": "$(4\\sqrt{3}-2\\sqrt{3})\\times\\sqrt{3}=2\\sqrt{3}\\times\\sqrt{3}=6$。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "把 $\\sqrt{a}+\\sqrt{b}$ 合并成 $\\sqrt{a+b}$",
        "reason": "不同被开方数的二次根式不能合并成一项。"
      },
      {
        "mistake": "未化简就判断是否为同类",
        "reason": "必须先化为最简二次根式再比较被开方数。"
      }
    ]
  },

  'junior-g8-down-c17-s1': {
    "summary": "理解勾股定理的内容与证明思路，能在直角三角形中求边长，并用于简单几何与应用问题。",
    "readingTimeMinutes": 14,
    "concepts": [
      {
        "name": "勾股定理",
        "definition": "直角三角形两直角边的平方和等于斜边的平方；若直角边为 a、b，斜边为 c，则 $a^2+b^2=c^2$。",
        "intuition": "以三边为边作正方形，两个小正方形面积之和等于大正方形面积。",
        "formula": "a^2+b^2=c^2\\ (\\angle C=90^\\circ)",
        "example": "直角边 3、4，则斜边 $c=\\sqrt{3^2+4^2}=5$。",
        "counterexample": "非直角三角形不满足 a²+b²=c²，如 2、3、4 三角形。"
      },
      {
        "name": "勾股定理的应用",
        "definition": "已知两边求第三边；判断三角形是否为直角三角形（需结合逆定理）；解决距离、高度等实际问题。",
        "intuition": "直角结构在工程、地图、折叠问题中反复出现，勾股定理是“测不可直接量的边”的利器。",
        "example": "梯子 5 m 靠墙，墙距 3 m，则梯顶高度 $\\sqrt{5^2−3^2}=4$ m。"
      }
    ],
    "keyPoints": [
      "勾股定理仅适用于直角三角形",
      "斜边是直角所对的边，最长",
      "求边长时注意哪条是斜边",
      "实际问题先抽象出直角三角形模型"
    ],
    "formulas": [
      "a^2+b^2=c^2",
      "c=\\sqrt{a^2+b^2}",
      "a=\\sqrt{c^2-b^2}"
    ],
    "typicalProblems": [
      {
        "question": "Rt△ABC 中 ∠C=90°，AC=6，BC=8，求 AB。",
        "approach": "斜边 AB，用 a²+b²=c²。",
        "solution": "AB=\\sqrt{6^2+8^2}=10。"
      },
      {
        "question": "矩形长 12 cm、宽 5 cm，求对角线长。",
        "approach": "对角线把矩形分成两个直角三角形。",
        "solution": "d=\\sqrt{12^2+5^2}=13 cm。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "在非斜边上误用 c²=a²+b²",
        "reason": "c 必须表示斜边，直角所对的边才是斜边。"
      },
      {
        "mistake": "已知斜边和一直角边求另一直角边时用加法",
        "reason": "应 c²−a²=b²，用减法再开方。"
      }
    ]
  },

  'junior-g8-down-c17-s2': {
    "summary": "掌握勾股定理逆定理：若三角形三边满足 a²+b²=c²，则为直角三角形，并能用于形状判定。",
    "readingTimeMinutes": 13,
    "concepts": [
      {
        "name": "勾股定理逆定理",
        "definition": "如果三角形的三边长 a、b、c 满足 $a^2+b^2=c^2$，那么这个三角形是直角三角形，其中 c 为斜边。",
        "intuition": "三边长度“锁定”了直角——最长边的平方等于另两边平方和，角就必然是 90°。",
        "formula": "a^2+b^2=c^2 \\Rightarrow \\angle C=90^\\circ\\ (c\\text{ 最长})",
        "example": "三边 5、12、13，因 5²+12²=169=13²，故为直角三角形。",
        "counterexample": "5、12、14 中 5²+12²=169≠196=14²，不是直角三角形。"
      },
      {
        "name": "勾股数",
        "definition": "满足 a²+b²=c² 的正整数组 (a,b,c) 叫勾股数，如 (3,4,5)、(5,12,13)、(8,15,17)。",
        "intuition": "常见勾股数可快速判定直角，避免重复计算。",
        "example": "(6,8,10) 是 (3,4,5) 的 2 倍，仍是勾股数。",
        "counterexample": "(2,3,4) 不是勾股数，不能据此判定直角。"
      }
    ],
    "keyPoints": [
      "逆定理用于判定直角，要先确定最长边为 c",
      "三边必须同时满足平方关系",
      "勾股数及其倍数都是直角三角形",
      "定理与逆定理条件不同：一个是直角→平方和，一个是平方和→直角"
    ],
    "formulas": [
      "a^2+b^2=c^2 \\Leftrightarrow \\text{以 }c\\text{ 为斜边的直角三角形}"
    ],
    "typicalProblems": [
      {
        "question": "判断三边 7、24、25 的三角形是否为直角三角形。",
        "approach": "找最长边 25，检验 7²+24² 是否等于 25²。",
        "solution": "49+576=625=25²，是直角三角形。"
      },
      {
        "question": "等腰三角形腰 10，底 12，判断顶角所在三角形是否为直角三角形（求底边上的高）。",
        "approach": "底边高将等腰三角形分成两个 Rt△，底半段 6，腰 10。",
        "solution": "6²+8²=10²（高为 8），底边上的高与半底构成直角，等腰三角形底边上的高垂直于底。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "未把最长边当作 c",
        "reason": "逆定理中 c 必须是三边中最长边，否则等式不成立。"
      },
      {
        "mistake": "只检验两组平方和",
        "reason": "必须验证两较短边的平方和等于最长边的平方。"
      }
    ]
  },

  'junior-g8-down-c18-s1': {
    "summary": "理解平行四边形的定义、性质与判定，掌握对边平行且相等、对角相等、对角线互相平分等核心结论。",
    "readingTimeMinutes": 14,
    "concepts": [
      {
        "name": "平行四边形的性质",
        "definition": "平行四边形对边相等、对角相等、对角线互相平分；周长等于两邻边之和的 2 倍。",
        "intuition": "平行四边形像“推拉门”，对边始终平行且等长，对角线交点是“中心”。",
        "formula": "AB=CD,\\ AD=BC,\\ \\angle A=\\angle C,\\ OA=OC,\\ OB=OD",
        "example": "▱ABCD 中若 AB=5，AD=8，则 CD=5，BC=8，周长 26。",
        "counterexample": "对角线相等的四边形不一定是平行四边形（等腰梯形也可能）。"
      },
      {
        "name": "平行四边形的判定",
        "definition": "两组对边分别平行；或两组对边分别相等；或一组对边平行且相等；或对角线互相平分——满足其一即可判定为平行四边形。",
        "intuition": "判定是性质的“反向钥匙”，从边、角、对角线任一条线索都能“认证身份”。",
        "example": "四边形 ABCD 中 AB∥CD 且 AB=CD，则 ABCD 是平行四边形。"
      }
    ],
    "keyPoints": [
      "性质用“是平行四边形”推结论；判定用条件证“是平行四边形”",
      "对角线互相平分是常用判定",
      "平行四边形是中心对称图形，对称中心为对角线交点",
      "面积 S=底×高"
    ],
    "formulas": [
      "S=ah",
      "AB=CD,\\ AD=BC",
      "OA=OC,\\ OB=OD"
    ],
    "typicalProblems": [
      {
        "question": "▱ABCD 对角线 AC、BD 交于 O，若 AC=12，求 AO 的长。",
        "approach": "对角线互相平分。",
        "solution": "AO=AC/2=6。"
      },
      {
        "question": "四边形 ABCD 中 AB=CD=6，AD=BC=9，且 AB∥CD，求证 ABCD 是平行四边形。",
        "approach": "一组对边平行且相等。",
        "solution": "AB∥CD 且 AB=CD，由判定定理，ABCD 是平行四边形。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "把“一组对边平行”直接当平行四边形",
        "reason": "梯形也仅一组对边平行，还需另一组对边平行或等长等条件。"
      },
      {
        "mistake": "性质与判定条件混用",
        "reason": "已知平行四边形用性质；要证平行四边形用判定。"
      }
    ]
  },

  'junior-g8-down-c18-s2': {
    "summary": "掌握矩形、菱形、正方形的定义、性质与判定，理解特殊平行四边形之间的包含关系。",
    "readingTimeMinutes": 15,
    "concepts": [
      {
        "name": "矩形与菱形",
        "definition": "有一个角是直角的平行四边形是矩形（四个角都是直角，对角线相等）；有一组邻边相等的平行四边形是菱形（四边相等，对角线互相垂直平分）。",
        "intuition": "矩形像“拉正的推拉门”，菱形像“压扁的菱形风筝”。",
        "formula": "矩形:\\ AC=BD;\\quad 菱形:\\ AC\\perp BD",
        "example": "矩形对角线相等；菱形对角线垂直，面积 S=\\dfrac{1}{2}d_1d_2。",
        "counterexample": "对角线相等的平行四边形才是矩形，仅对角线相等不足以判定一般四边形为矩形。"
      },
      {
        "name": "正方形",
        "definition": "有一个角是直角且有一组邻边相等的平行四边形是正方形；既是矩形又是菱形。",
        "intuition": "正方形是“最规矩”的四边形——四边等、四角直、对角线等且垂直。",
        "formula": "AB=BC=CD=DA,\\ \\angle A=90^\\circ,\\ AC=BD,\\ AC\\perp BD",
        "example": "正方形对角线把正方形分成四个全等的等腰直角三角形。"
      }
    ],
    "keyPoints": [
      "矩形、菱形、正方形都是平行四边形的特例",
      "正方形兼具矩形与菱形全部性质",
      "菱形面积也可用 S=底×高",
      "判定时要明确用的是哪种特殊图形的条件"
    ],
    "formulas": [
      "S_{菱形}=\\dfrac{1}{2}d_1d_2",
      "S_{矩形}=ab",
      "S_{正方形}=a^2"
    ],
    "typicalProblems": [
      {
        "question": "矩形 ABCD 中 AB=3，BC=4，求对角线 AC 的长。",
        "approach": "矩形对角线相等，用勾股定理。",
        "solution": "AC=\\sqrt{3^2+4^2}=5。"
      },
      {
        "question": "菱形 ABCD 对角线 AC=8，BD=6，求面积与边长。",
        "approach": "面积用对角线乘积一半；边长用半对角线与勾股定理。",
        "solution": "S=8×6/2=24；半对角线 4 与 3，边长 \\sqrt{4^2+3^2}=5。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "认为菱形四个角都相等",
        "reason": "菱形四角不一定都是 90°，只有正方形才四角均为直角。"
      },
      {
        "mistake": "矩形判定只用“有一个直角”",
        "reason": "该角必须在平行四边形中，或需证四边形为平行四边形后再用矩形判定。"
      }
    ]
  },

  'junior-g8-down-c19-s1': {
    "summary": "理解变量、函数、自变量、函数值等概念，掌握函数的三种表示法及求自变量取值范围的方法。",
    "readingTimeMinutes": 13,
    "concepts": [
      {
        "name": "函数的概念",
        "definition": "在一个变化过程中，如果有两个变量 x 与 y，对于 x 的每一个值，y 都有唯一确定的值与之对应，那么 y 就是 x 的函数，x 叫自变量。",
        "intuition": "函数像“自动售货机”——投一个 x（合法输入），只出一个 y（输出），不能一次出两个价。",
        "formula": "y=f(x)",
        "example": "y=2x+1 中，x=3 时 y=7 唯一确定。",
        "counterexample": "x²+y²=1 中，x=0 时 y=±1，y 不唯一，y 不是 x 的函数（需拆成上下两支单独讨论）。"
      },
      {
        "name": "函数的表示法",
        "definition": "解析式法（公式）、列表法（表格）、图象法（坐标系中的曲线）；三者可互相转化。",
        "intuition": "同一关系三种“语言”——公式精确、表格直观、图象看趋势。",
        "example": "y=|x| 可用列表 x=−2,−1,0,1,2 对应 y=2,1,0,1,2，再描点连线。",
        "counterexample": "只有散点没有规律连不成函数图象时，需确认是否满足函数定义。"
      }
    ],
    "keyPoints": [
      "函数核心：每一个 x 对应唯一 y",
      "自变量取值范围要使式子有意义",
      "图象上每一点的横坐标对应唯一纵坐标",
      "三种表示法各有优劣，可相互补充"
    ],
    "formulas": [
      "y=f(x)"
    ],
    "typicalProblems": [
      {
        "question": "判断 y²=x 是否表示 y 是 x 的函数。",
        "approach": "取 x=4，看 y 是否唯一。",
        "solution": "x=4 时 y=±2，不唯一，y 不是 x 的函数（若写 y=\\sqrt{x} 且 y≥0 则是）。"
      },
      {
        "question": "求函数 y=\\dfrac{1}{x−2} 的自变量取值范围。",
        "approach": "分母不为 0。",
        "solution": "x−2≠0，即 x≠2。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "认为每一个 y 也对应唯一 x 才是函数",
        "reason": "函数定义只要求 x→y 唯一，不要求 y→x 唯一。"
      },
      {
        "mistake": "求定义域时漏掉根式、分式等限制",
        "reason": "要同时考虑分母、被开方数、实际问题等全部条件。"
      }
    ]
  },

  'junior-g8-down-c19-s2': {
    "summary": "理解一次函数 y=kx+b 的概念与图象性质，掌握 k、b 对图象位置与增减性的影响及求解析式方法。",
    "readingTimeMinutes": 15,
    "concepts": [
      {
        "name": "一次函数与正比例函数",
        "definition": "形如 y=kx+b（k、b 常数，k≠0）的函数叫一次函数；k≠0 且 b=0 时 y=kx 叫正比例函数，图象过原点。",
        "intuition": "k 决定“倾斜程度与方向”，b 决定“整体上移或下移”。",
        "formula": "y=kx+b\\ (k\\neq0)",
        "example": "y=−2x+3 中 k=−2<0，函数值随 x 增大而减小。",
        "counterexample": "y=5 不是一次函数（k=0），是常值函数。"
      },
      {
        "name": "一次函数图象性质",
        "definition": "图象是一条直线；k>0 时 y 随 x 增大而增大，k<0 时 y 随 x 增大而减小；与 y 轴交点 (0,b)，与 x 轴交点 (−b/k,0)。",
        "intuition": "画两点定直线——常取 (0,b) 和 (−b/k,0)。",
        "formula": "k>0\\Rightarrow\\text{递增};\\quad k<0\\Rightarrow\\text{递减}",
        "example": "y=2x−4 过 (0,−4)、(2,0)，k=2>0 递增。"
      }
    ],
    "keyPoints": [
      "一次函数图象必为直线，两点确定一条直线",
      "k 的符号决定增减性，|k| 决定倾斜程度",
      "求解析式常用待定系数法",
      "正比例函数是一次函数的特例"
    ],
    "formulas": [
      "y=kx+b\\ (k\\neq0)",
      "y=kx\\ (k\\neq0,\\ b=0)"
    ],
    "typicalProblems": [
      {
        "question": "一次函数过 (1,5)、(−1,1)，求解析式。",
        "approach": "待定系数法列方程组。",
        "solution": "k+b=5，−k+b=1，解得 k=2，b=3，y=2x+3。"
      },
      {
        "question": "比较 y=−3x+2 与 y=−3x−1 图象位置关系。",
        "approach": "k 相同则平行；比较 b 大小看上下。",
        "solution": "k 均为 −3，两直线平行；前者在后者上方（截距 2>−1）。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "把 b 当成 x 轴截距直接写 b",
        "reason": "y 轴截距是 b，x 轴截距是 −b/k（k≠0）。"
      },
      {
        "mistake": "k<0 时仍说 y 随 x 增大而增大",
        "reason": "k 的符号与增减性相反：k<0 递减。"
      }
    ]
  },

  'junior-g8-down-c19-s3': {
    "summary": "运用一次函数模型解决“选择方案”类实际问题，通过比较不同方案的费用或效益作出最优决策。",
    "readingTimeMinutes": 14,
    "concepts": [
      {
        "name": "建立函数模型",
        "definition": "将实际问题中的变量关系抽象为一次函数 y=kx+b，用解析式、图象或不等式比较不同方案。",
        "intuition": "把“怎么更省钱”翻译成“哪条直线在下面”。",
        "example": "出租车 A：起步 10 元 +2 元/km；B：3 元/km。设里程 x km，费用 y_A=10+2x，y_B=3x。",
        "counterexample": "不分段讨论就把所有情况用一个一次函数表示，可能漏掉起步价等条件。"
      },
      {
        "name": "方案比较与决策",
        "definition": "在同一自变量范围内比较两函数值大小，或求交点确定临界值；交点两侧选择更优方案。",
        "intuition": "两直线交点是“盈亏平衡点”，左边谁低选谁，右边再比较。",
        "formula": "y_1=y_2 \\Rightarrow k_1x+b_1=k_2x+b_2",
        "example": "y_A=y_B 时 10+2x=3x，x=10。x<10 时 B 便宜，x>10 时 A 便宜（需验算）。"
      }
    ],
    "keyPoints": [
      "先读懂题意，明确自变量含义与取值范围",
      "每个方案列出一个函数关系",
      "利用图象交点或解方程找临界值",
      "结论要结合实际意义（整数、非负等）"
    ],
    "formulas": [
      "y_1=k_1x+b_1,\\quad y_2=k_2x+b_2",
      "k_1x+b_1=k_2x+b_2"
    ],
    "typicalProblems": [
      {
        "question": "两种上网方案：A 月租 30 元 +0.5 元/h；B 无月租 1.2 元/h。上网多少小时两种费用相同？哪种更合算？",
        "approach": "列 y_A=30+0.5x，y_B=1.2x，求交点再比较。",
        "solution": "30+0.5x=1.2x，x=300/7≈42.9 h 时相同；x<300/7 时 B 便宜，x>300/7 时 A 便宜。"
      },
      {
        "question": "采购笔记本：甲店全场 8 折；乙店满 100 减 20。买 15 本每本 10 元，选哪家？",
        "approach": "分别建立总费用关于本数的函数（注意分段）。",
        "solution": "甲：150×0.8=120 元；乙：150−20=130 元，选甲店。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "只比较函数不看自变量范围",
        "reason": "方案优劣可能随用量变化，必须说明在哪个区间哪个更优。"
      },
      {
        "mistake": "忽视分段计费条件",
        "reason": "满减、起步价等常导致分段函数，不能简单用一个一次函数概括。"
      }
    ]
  },

  'junior-g8-down-c20-s1': {
    "summary": "理解平均数、中位数、众数等集中趋势统计量的意义，能根据数据特点选择合适的代表量。",
    "readingTimeMinutes": 13,
    "concepts": [
      {
        "name": "平均数",
        "definition": "各数据之和除以数据的个数；加权平均数考虑每个数据的“权重”。",
        "intuition": "平均数像“拉平”——所有数据合成一样高。",
        "formula": "\\bar{x}=\\dfrac{x_1+x_2+\\cdots+x_n}{n}",
        "example": "5 个成绩 80、85、90、75、100，平均数 (80+85+90+75+100)/5=86。",
        "counterexample": "极端值（如一个 1000）会大幅拉高平均数，不能代表一般水平。"
      },
      {
        "name": "中位数与众数",
        "definition": "将数据按大小排列，中间位置的数（或中间两数平均）叫中位数；出现次数最多的数据叫众数。",
        "intuition": "中位数是“排队站在中间的人”；众数是“出现最频繁的尺码”。",
        "example": "2,3,3,5,100 的中位数是 3，不受 100 影响；众数是 3。",
        "counterexample": "一组数据可能没有众数（各数出现次数相同），也可能有多个众数。"
      }
    ],
    "keyPoints": [
      "平均数受极端值影响大",
      "中位数对极端值不敏感，适合偏态数据",
      "众数适用于分类数据或找“最常见”水平",
      "应结合实际问题选择代表量"
    ],
    "formulas": [
      "\\bar{x}=\\dfrac{\\sum x_i}{n}",
      "\\bar{x}=\\dfrac{\\sum w_i x_i}{\\sum w_i}"
    ],
    "typicalProblems": [
      {
        "question": "数据 3,5,5,7,9 的平均数、中位数、众数各是多少？",
        "approach": "分别按定义计算。",
        "solution": "平均数 5.8；中位数 5；众数 5。"
      },
      {
        "question": "某员工月薪 5000，经理 20000，求平均工资并说明能否代表一般员工收入。",
        "approach": "算平均数，分析极端值影响。",
        "solution": "若仅两人，平均 12500，明显偏高；中位数 5000 更能代表一般员工。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "偶数个数据的中位数取错",
        "reason": "应取中间两个数的平均数，不是其中一个。"
      },
      {
        "mistake": "任何情况都用平均数",
        "reason": "有极端值或偏态分布时，中位数往往更合理。"
      }
    ]
  },

  'junior-g8-down-c20-s2': {
    "summary": "理解方差、标准差等波动程度统计量的意义，掌握方差的计算及“方差越小越稳定”的解读。",
    "readingTimeMinutes": 14,
    "concepts": [
      {
        "name": "方差",
        "definition": "各数据与平均数差的平方的平均数，反映数据的波动大小；方差越大，数据越分散。",
        "intuition": "先算每条数据离“中心”多远，平方后取平均——离得越远，方差越大。",
        "formula": "s^2=\\dfrac{1}{n}\\sum_{i=1}^{n}(x_i-\\bar{x})^2",
        "example": "甲组 2,4,6 与乙组 4,4,4 平均数都是 4，但甲方差更大，更不稳定。",
        "counterexample": "平均数相同的两组数据，方差可能完全不同。"
      },
      {
        "name": "标准差",
        "definition": "方差的算术平方根叫标准差，记作 s；单位与原数据相同，便于解释。",
        "intuition": "标准差把方差“开方”回到原单位，像“典型偏差有多大”。",
        "formula": "s=\\sqrt{s^2}",
        "example": "身高数据方差 25 cm²，标准差 5 cm，表示典型偏差约 5 cm。"
      }
    ],
    "keyPoints": [
      "方差、标准差衡量波动，不衡量中心位置",
      "方差越小，数据越集中在平均数附近",
      "比较稳定性要在平均数相近或有可比性时进行",
      "计算时先求平均数，再求各偏差平方的平均"
    ],
    "formulas": [
      "s^2=\\dfrac{1}{n}\\sum(x_i-\\bar{x})^2",
      "s=\\sqrt{s^2}"
    ],
    "typicalProblems": [
      {
        "question": "甲、乙两人 5 次射击环数均为 8,9,8,9,8，谁更稳定？",
        "approach": "平均数相同，比较方差。",
        "solution": "两人平均数、数据分布相同，方差相同，同样稳定（或具体计算验证）。"
      },
      {
        "question": "数据 2,4,6,8 的方差是多少？",
        "approach": "先求平均数 5，再算 (9+1+1+9)/4。",
        "solution": "s²=(9+1+1+9)/4=5。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "把方差当成平均数",
        "reason": "方差是偏差平方的平均，反映离散程度不是平均水平。"
      },
      {
        "mistake": "比较方差时忽略平均数差异",
        "reason": "两组数据中心相差很大时，仅比方差意义有限，需结合背景。"
      }
    ]
  },

  'junior-g9-up-c21-s1': {
    "summary": "理解一元二次方程的定义与一般形式，会把实际问题化为一元二次方程，并判断给定方程是否为一元二次方程。",
    "readingTimeMinutes": 13,
    "concepts": [
      {
        "name": "一元二次方程",
        "definition": "只含有一个未知数，且未知数的最高次数是 2 的整式方程，称为一元二次方程。一般形式为 $ax^2+bx+c=0$（$a\\neq0$）。",
        "intuition": "“一元”指只有一个未知数；“二次”指最高次项是平方项，像抛球高度随时间变化的二次关系。",
        "formula": "ax^2+bx+c=0\\quad (a\\neq0)",
        "example": "$3x^2-2x+1=0$、$x^2=9$ 都是一元二次方程；$x^2-4x=0$ 中 $c=0$ 仍是一元二次方程。",
        "counterexample": "$x^2+\\dfrac{1}{x}=3$ 含分式，不是整式方程；$ax^2+bx+c=0$ 当 $a=0$ 时退化为一次方程。"
      },
      {
        "name": "一般形式与系数",
        "definition": "一元二次方程写为 $ax^2+bx+c=0$ 时，$a$ 是二次项系数，$b$ 是一次项系数，$c$ 是常数项；必须保证 $a\\neq0$。",
        "intuition": "先整理成“二次项+一次项+常数=0”的标准样子，才能准确读出 $a,b,c$。",
        "formula": "a\\text{ 为二次项系数},\\; b\\text{ 为一次项系数},\\; c\\text{ 为常数项}",
        "example": "方程 $2x^2=3x-1$ 移项得 $2x^2-3x+1=0$，故 $a=2,b=-3,c=1$。",
        "counterexample": "$(x-1)(x+2)=0$ 需展开整理后才能读系数，不能直接认为 $a=1,b=1,c=-2$。"
      }
    ],
    "keyPoints": [
      "整式方程且未知数最高次数为 2",
      "一般形式 $ax^2+bx+c=0$ 中必须 $a\\neq0$",
      "列方程前先设未知数并找等量关系",
      "移项整理后再识别 $a,b,c$"
    ],
    "formulas": [
      "ax^2+bx+c=0\\ (a\\neq0)",
      "ax^2=0\\Rightarrow a\\neq0",
      "\\Delta=b^2-4ac"
    ],
    "typicalProblems": [
      {
        "question": "判断 $3x^2-5x+2=0$、$x^2=\\dfrac{1}{x}$、$(x+1)^2=4$ 中哪些是一元二次方程。",
        "approach": "看是否为整式方程、未知数个数、最高次数，并能否化为一般形式。",
        "solution": "第一、三个是；第二个含分式不是整式方程。"
      },
      {
        "question": "某矩形长比宽多 2 m，面积 24 m²，求宽。",
        "approach": "设宽为 $x$ m，则长为 $(x+2)$ m，列面积方程。",
        "solution": "$x(x+2)=24$，即 $x^2+2x-24=0$。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "未整理就认定 $a,b,c$",
        "reason": "方程需先化为 $ax^2+bx+c=0$ 的标准形式再读系数。"
      },
      {
        "mistake": "把 $a=0$ 的方程仍当作一元二次方程",
        "reason": "缺少二次项就不是二次方程，最高次数降为 1。"
      }
    ]
  },

  'junior-g9-up-c21-s2': {
    "summary": "掌握直接开平方法、配方法、公式法和因式分解法解一元二次方程，能根据方程特点选择合适解法并检验根。",
    "readingTimeMinutes": 15,
    "concepts": [
      {
        "name": "求根公式与判别式",
        "definition": "方程 $ax^2+bx+c=0$（$a\\neq0$）的求根公式为 $x=\\dfrac{-b\\pm\\sqrt{b^2-4ac}}{2a}$；$\\Delta=b^2-4ac$ 叫判别式。",
        "intuition": "判别式像“体检报告”：$\\Delta>0$ 有两个不等实根，$\\Delta=0$ 有两个相等实根，$\\Delta<0$ 无实根。",
        "formula": "x=\\dfrac{-b\\pm\\sqrt{b^2-4ac}}{2a},\\quad \\Delta=b^2-4ac",
        "example": "解 $x^2-5x+6=0$：$\\Delta=1$，$x=\\dfrac{5\\pm1}{2}$，得 $x_1=3,x_2=2$。",
        "counterexample": "$\\Delta<0$ 时不能写 $x=\\dfrac{-b\\pm\\sqrt{\\Delta}}{2a}$ 为实数解，应说明无实数根。"
      },
      {
        "name": "配方法与因式分解法",
        "definition": "配方法通过配方把方程化为 $(x+m)^2=n$ 再开方；因式分解法将左边分解为两个一次因式乘积等于 0。",
        "intuition": "配方像“凑完全平方”；因式分解利用“$AB=0$ 则 $A=0$ 或 $B=0$”。",
        "formula": "x^2+2mx+m^2=(x+m)^2;\\quad (x-x_1)(x-x_2)=0",
        "example": "解 $x^2-6x+5=0$：$(x-1)(x-5)=0$，得 $x=1$ 或 $x=5$。",
        "counterexample": "左边不能因式分解时强行分解会漏解或出错，应改用公式法或配方法。"
      }
    ],
    "keyPoints": [
      "无一次项优先考虑直接开平方法",
      "左边易分解优先因式分解法",
      "配方和公式法适用面广",
      "解后应代入原方程检验"
    ],
    "formulas": [
      "x=\\dfrac{-b\\pm\\sqrt{b^2-4ac}}{2a}",
      "\\Delta=b^2-4ac",
      "(x+m)^2=n\\ (n\\geq0)"
    ],
    "typicalProblems": [
      {
        "question": "用配方法解 $x^2-4x-5=0$。",
        "approach": "移常数项，配方加一次项系数一半的平方。",
        "solution": "$(x-2)^2=9$，$x-2=\\pm3$，得 $x_1=5,x_2=-1$。"
      },
      {
        "question": "解 $2x^2-3x-2=0$ 并判断根的情况。",
        "approach": "先算 $\\Delta$，再用求根公式。",
        "solution": "$\\Delta=25$，$x=\\dfrac{3\\pm5}{4}$，得 $x_1=2,x_2=-\\dfrac{1}{2}$。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "开平方只写正根",
        "reason": "$(x+m)^2=n$ 应得 $x+m=\\pm\\sqrt{n}$，不能漏负号。"
      },
      {
        "mistake": "配方时一次项系数处理错误",
        "reason": "应加 $(\\dfrac{b}{2a})^2$ 再减同样数值，保持方程等价。"
      }
    ]
  },

  'junior-g9-up-c21-s3': {
    "summary": "会用一元二次方程解决面积、增长率、运动等实际问题，正确设元、列方程、求解并检验是否符合实际意义。",
    "readingTimeMinutes": 14,
    "concepts": [
      {
        "name": "列方程解应用题",
        "definition": "将实际问题中的数量关系用含未知数的一元二次方程表示，求出根后筛选符合题意的解。",
        "intuition": "先找“相等关系”——面积、路程、利润等，再设合适的未知数。",
        "example": "矩形面积问题常设一边为 $x$，另一边用几何关系表示，列 $x\\cdot(\\text{另一边})=\\text{面积}$。",
        "counterexample": "根为负数的长度、时间等要舍去，不能机械地全部保留。"
      },
      {
        "name": "增长率与连续变化",
        "definition": "若原量为 $a$，每次增长率为 $r$，经过一次变化后为 $a(1+r)$；两次连续增长为 $a(1+r)^2$。",
        "intuition": "增长是在原有基础上乘 $(1+r)$，不是简单加 $r$。",
        "formula": "a(1+r)^n",
        "example": "某商品原价 100 元，两次提价 10%，现价为 $100\\times1.1^2=121$ 元。",
        "counterexample": "两次各涨 10% 不等于总共涨 20%，连续变化要用乘法模型。"
      }
    ],
    "keyPoints": [
      "设元要便于表示其他量",
      "列出的方程必须是一元二次方程",
      "解后要检验根的合理性",
      "增长率问题用 $(1+r)^n$ 模型"
    ],
    "formulas": [
      "S=ab",
      "a(1+r)^2",
      "s=vt"
    ],
    "typicalProblems": [
      {
        "question": "长方形场地的长比宽多 4 m，面积 96 m²，求宽。",
        "approach": "设宽 $x$，长 $x+4$，列面积方程。",
        "solution": "$x(x+4)=96$，$x^2+4x-96=0$，$x=8$（舍负根），宽 8 m。"
      },
      {
        "question": "某商品进价 40 元，售价 50 元时每天售 500 件；售价每涨 1 元少售 10 件，求售价使每天利润 5250 元。",
        "approach": "设涨 $x$ 元，销量 $500-10x$，利润=（售价-进价）×销量。",
        "solution": "$(10+x)(500-10x)=5250$，解得 $x=5$ 或 $x=25$，售价 55 或 75 元。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "得到两个正根都保留",
        "reason": "实际问题常有隐含条件，如边长为正、销量非负等。"
      },
      {
        "mistake": "增长率按加法累计",
        "reason": "连续增长应乘 $(1+r)$，不是 $a+ar+ar$ 的简单叠加。"
      }
    ]
  },

  'junior-g9-up-c22-s1': {
    "summary": "理解二次函数 $y=ax^2+bx+c$ 的图象是抛物线，掌握开口方向、对称轴、顶点坐标及增减性，会用配方法求顶点式。",
    "readingTimeMinutes": 14,
    "concepts": [
      {
        "name": "抛物线与基本性质",
        "definition": "二次函数 $y=ax^2+bx+c$（$a\\neq0$）的图象是抛物线；$a>0$ 开口向上，$a<0$ 开口向下。",
        "intuition": "抛出的篮球轨迹、喷泉水柱都近似抛物线；$|a|$ 越大开口越窄。",
        "formula": "y=ax^2+bx+c\\ (a\\neq0)",
        "example": "$y=2x^2$ 开口向上且比 $y=x^2$ 更“瘦”；$y=-x^2+1$ 开口向下，顶点在 $(0,1)$。",
        "counterexample": "$a=0$ 时图象是直线，不是抛物线。"
      },
      {
        "name": "对称轴与顶点",
        "definition": "抛物线对称轴为直线 $x=-\\dfrac{b}{2a}$；顶点坐标为 $\\left(-\\dfrac{b}{2a},\\dfrac{4ac-b^2}{4a}\\right)$。",
        "intuition": "抛物线像对折的曲线，顶点是最高点或最低点。",
        "formula": "x=-\\dfrac{b}{2a},\\quad y=\\dfrac{4ac-b^2}{4a}",
        "example": "$y=x^2-4x+3$ 配方得 $y=(x-2)^2-1$，顶点 $(2,-1)$，对称轴 $x=2$。",
        "counterexample": "对称轴公式仅对 $y=ax^2+bx+c$ 形式直接适用，需先化为一般式。"
      }
    ],
    "keyPoints": [
      "$a$ 的符号决定开口方向",
      "对称轴 $x=-\\dfrac{b}{2a}$",
      "顶点式 $y=a(x-h)^2+k$ 直接读顶点",
      "对称轴两侧增减性相反"
    ],
    "formulas": [
      "y=ax^2+bx+c",
      "x=-\\dfrac{b}{2a}",
      "y=a(x-h)^2+k"
    ],
    "typicalProblems": [
      {
        "question": "求 $y=-2x^2+8x-3$ 的开口方向、对称轴和顶点坐标。",
        "approach": "读 $a,b,c$，代入对称轴与顶点公式或配方。",
        "solution": "开口向下；对称轴 $x=2$；顶点 $(2,5)$。"
      },
      {
        "question": "将 $y=x^2+6x+2$ 化为顶点式并画草图。",
        "approach": "配方：加 $(6/2)^2=9$ 再减 9。",
        "solution": "$y=(x+3)^2-7$，顶点 $(-3,-7)$，开口向上。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "把 $a>0$ 当成开口向下",
        "reason": "$a>0$ 开口向上，$a<0$ 开口向下，与一次函数斜率符号不同。"
      },
      {
        "mistake": "对称轴写成正数忘记负号",
        "reason": "对称轴是 $x=-\\dfrac{b}{2a}$，不是 $\\dfrac{b}{2a}$。"
      }
    ]
  },

  'junior-g9-up-c22-s2': {
    "summary": "理解二次函数图象与 $x$ 轴交点的横坐标就是对应一元二次方程的实根，会用图象和代数方法判断根的情况。",
    "readingTimeMinutes": 13,
    "concepts": [
      {
        "name": "函数与方程的联系",
        "definition": "抛物线 $y=ax^2+bx+c$ 与 $x$ 轴交点的横坐标，就是方程 $ax^2+bx+c=0$ 的实根。",
        "intuition": "交点处 $y=0$，所以横坐标满足二次方程；无交点则无实根。",
        "formula": "ax^2+bx+c=0\\ \\Leftrightarrow\\ y=0",
        "example": "$y=x^2-3x+2$ 与 $x$ 轴交于 $(1,0),(2,0)$，对应方程根为 1 和 2。",
        "counterexample": "与 $y$ 轴交点 $(0,c)$ 的纵坐标不是方程的根，因为此时 $x=0$ 不一定使 $y=0$。"
      },
      {
        "name": "判别式与交点个数",
        "definition": "$\\Delta>0$ 时抛物线与 $x$ 轴有两个交点；$\\Delta=0$ 有一个交点（相切）；$\\Delta<0$ 无交点。",
        "intuition": "图象“碰”到 $x$ 轴几次，就有几个实根（重根算一个交点）。",
        "formula": "\\Delta=b^2-4ac",
        "example": "$y=x^2+1$ 中 $\\Delta=-4<0$，图象在 $x$ 轴上方，无实根。",
        "counterexample": "有交点必 $\\Delta\\geq0$，但 $\\Delta\\geq0$ 还需 $a\\neq0$ 才对应二次函数。"
      }
    ],
    "keyPoints": [
      "交点横坐标=方程实根",
      "$\\Delta$ 决定交点个数",
      "可联立 $y=ax^2+bx+c$ 与 $y=0$ 求根",
      "已知根可写交点式 $y=a(x-x_1)(x-x_2)$"
    ],
    "formulas": [
      "\\Delta=b^2-4ac",
      "y=a(x-x_1)(x-x_2)",
      "ax^2+bx+c=0"
    ],
    "typicalProblems": [
      {
        "question": "不解方程，判断 $y=2x^2-4x+3$ 与 $x$ 轴交点个数。",
        "approach": "计算 $\\Delta$。",
        "solution": "$\\Delta=(-4)^2-4\\cdot2\\cdot3=-8<0$，无交点。"
      },
      {
        "question": "已知抛物线过 $(0,0)$ 与 $(4,0)$，且过 $(2,8)$，求解析式。",
        "approach": "用交点式 $y=ax(x-4)$，代入 $(2,8)$ 求 $a$。",
        "solution": "$8=a\\cdot2\\cdot(-2)$，$a=-2$，故 $y=-2x(x-4)$。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "把与 $y$ 轴交点当作方程的根",
        "reason": "方程的根是使 $y=0$ 的 $x$ 值，即与 $x$ 轴交点。"
      },
      {
        "mistake": "$\\Delta=0$ 时说无交点",
        "reason": "$\\Delta=0$ 时有一个交点（顶点在 $x$ 轴上），有两相等实根。"
      }
    ]
  },

  'junior-g9-up-c22-s3': {
    "summary": "利用二次函数求最大（小）值解决面积、利润等实际问题，建立函数模型并关注自变量的取值范围。",
    "readingTimeMinutes": 14,
    "concepts": [
      {
        "name": "二次函数的最值",
        "definition": "当 $a>0$ 时，抛物线有最小值 $\\dfrac{4ac-b^2}{4a}$；当 $a<0$ 时，有最大值 $\\dfrac{4ac-b^2}{4a}$，均在顶点处取得。",
        "intuition": "开口向上的“碗”有最低点，开口向下的“帽”有最高点。",
        "formula": "y_{\\min/\\max}=\\dfrac{4ac-b^2}{4a}",
        "example": "$y=-x^2+4x+1$ 中 $a<0$，最大值在顶点 $x=2$ 处为 5。",
        "counterexample": "自变量有范围限制时，最值可能在端点而非顶点，需比较端点与顶点函数值。"
      },
      {
        "name": "建立二次函数模型",
        "definition": "将实际问题中的变量关系表示为 $y=ax^2+bx+c$，在允许范围内求最值并解释实际意义。",
        "intuition": "面积、利润等问题常出现“乘积”结构，展开后往往是二次函数。",
        "example": "用 20 m 篱笆围矩形，一边靠墙，设垂直于墙的边为 $x$，面积 $S=x(20-2x)$ 是二次函数。",
        "counterexample": "未考虑 $x$ 的实际范围（如边长为正）可能得到数学上成立但实际无意义的解。"
      }
    ],
    "keyPoints": [
      "先建立二次函数关系式",
      "确定自变量取值范围",
      "比较顶点值与端点值",
      "最大值/最小值要写实际单位"
    ],
    "formulas": [
      "S=x(20-2x)",
      "y_{\\max}=\\dfrac{4ac-b^2}{4a}\\ (a<0)",
      "x=-\\dfrac{b}{2a}"
    ],
    "typicalProblems": [
      {
        "question": "用 24 m 长的篱笆围矩形，一边靠墙（墙足够长），求最大面积。",
        "approach": "设垂直墙边 $x$，平行墙边 $24-2x$，列 $S=x(24-2x)$。",
        "solution": "$S=-2x^2+24x$，顶点 $x=6$，$S_{\\max}=72$ m²。"
      },
      {
        "question": "商品进价 30 元，售价 $x$ 元时销量 $100-2x$ 件，求售价使利润最大。",
        "approach": "利润 $P=(x-30)(100-2x)$，展开为二次函数。",
        "solution": "$P=-2x^2+160x-3000$，顶点 $x=40$，最大利润 200 元。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "忽略自变量范围直接取顶点",
        "reason": "实际问题常有 $x>0$ 等限制，要在允许范围内比较。"
      },
      {
        "mistake": "把最小值问题当成最大值",
        "reason": "看 $a$ 的符号：$a>0$ 求最小，$a<0$ 求最大。"
      }
    ]
  },

  'junior-g9-up-c23-s1': {
    "summary": "理解图形旋转的三要素（旋转中心、旋转角、旋转方向），掌握旋转的性质并能在网格中作旋转图形。",
    "readingTimeMinutes": 13,
    "concepts": [
      {
        "name": "旋转与三要素",
        "definition": "在平面内，把一个图形绕着某一点按某个方向转动一定角度，这样的变换叫旋转；需确定旋转中心、旋转角和旋转方向。",
        "intuition": "像钟表指针绕中心转动，或门绕铰链旋转。",
        "example": "将 $\\triangle ABC$ 绕点 $O$ 逆时针旋转 60°，$A$ 的对应点是 $A'$，$OA=OA'$，$\\angle AOA'=60°$。",
        "counterexample": "只给出旋转角而不说明中心和方向，无法唯一确定旋转结果。"
      },
      {
        "name": "旋转的性质",
        "definition": "旋转前后对应点到旋转中心的距离相等；对应点与旋转中心连线的夹角等于旋转角；图形的形状和大小不变。",
        "intuition": "旋转是“刚体运动”，只改变位置，不改变大小和形状。",
        "formula": "OA=OA',\\quad \\angle AOA'=\\alpha",
        "example": "旋转后对应边相等、对应角相等，周长和面积不变。",
        "counterexample": "旋转会改变图形的位置和方向，不能说“所有点的坐标都不变”。"
      }
    ],
    "keyPoints": [
      "三要素：中心、角、方向",
      "对应点到中心距离相等",
      "对应线段的夹角等于旋转角",
      "旋转不改变图形的形状和大小"
    ],
    "formulas": [
      "OA=OA'",
      "\\angle AOA'=\\alpha",
      "C_{\\text{后}}=C_{\\text{前}}"
    ],
    "typicalProblems": [
      {
        "question": "点 $P(3,1)$ 绕原点逆时针旋转 90°，求 $P'$ 坐标。",
        "approach": "用坐标变换或构造直角三角形。",
        "solution": "$(-1,3)$。"
      },
      {
        "question": "等边 $\\triangle ABC$ 绕顶点 $A$ 旋转 60° 得到 $\\triangle AB'C'$，证明 $\\triangle ACC'$ 是等边三角形。",
        "approach": "利用 $AC=AC'$，$\\angle CAC'=60°$。",
        "solution": "旋转角 60° 且 $AC=AC'$，故 $\\triangle ACC'$ 等边。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "顺时针与逆时针混淆",
        "reason": "旋转方向不同，对应点位置不同，作图前必须明确。"
      },
      {
        "mistake": "旋转角用错",
        "reason": "旋转角是对应点与中心连线之间的夹角，不是任意内角。"
      }
    ]
  },

  'junior-g9-up-c23-s2': {
    "summary": "理解中心对称与中心对称图形的概念，掌握关于点成中心对称的作图性质，能识别常见的中心对称图形。",
    "readingTimeMinutes": 12,
    "concepts": [
      {
        "name": "中心对称",
        "definition": "把一个图形绕着某一点旋转 180°，如果它能与另一个图形重合，则这两个图形关于该点成中心对称，该点叫对称中心。",
        "intuition": "两个图形像“点光源对影”，绕中心转半圈完全重合。",
        "example": "点 $A(2,3)$ 与 $A'(-2,-3)$ 关于原点成中心对称。",
        "counterexample": "成轴对称的两个图形不一定是中心对称，对称方式不同。"
      },
      {
        "name": "中心对称图形",
        "definition": "一个图形绕某一点旋转 180° 后能与自身重合，这个图形就是中心对称图形，该点是对称中心。",
        "intuition": "转半圈看起来和原来一样，如字母 S、平行四边形、圆。",
        "example": "平行四边形、矩形、菱形、圆都是中心对称图形。",
        "counterexample": "等腰三角形一般不是中心对称图形，旋转 180° 不能与原图重合。"
      }
    ],
    "keyPoints": [
      "中心对称是特殊的旋转 180°",
      "对称中心是两条对应点连线的中点",
      "中心对称图形旋转 180° 与自身重合",
      "关于原点对称：$(x,y)\\to(-x,-y)$"
    ],
    "formulas": [
      "(x,y)\\mapsto(-x,-y)",
      "O\\text{ 为 }AA'\\text{ 中点}"
    ],
    "typicalProblems": [
      {
        "question": "点 $M(4,-2)$ 关于点 $P(1,3)$ 的对称点坐标。",
        "approach": "设对称点 $N(x,y)$，$P$ 是 $MN$ 中点。",
        "solution": "$x=1\\times2-4=-2$，$y=3\\times2-(-2)=8$，得 $N(-2,8)$。"
      },
      {
        "question": "判断正六边形、等边三角形、圆是否为中心对称图形。",
        "approach": "能否找到一点使旋转 180° 后重合。",
        "solution": "正六边形和圆是；等边三角形不是。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "中心对称与轴对称混淆",
        "reason": "轴对称是“对折”，中心对称是“绕点转 180°”。"
      },
      {
        "mistake": "对称中心坐标求错",
        "reason": "对称中心是两点中点：$\\left(\\dfrac{x_1+x_2}{2},\\dfrac{y_1+y_2}{2}\\right)$。"
      }
    ]
  },

  'junior-g9-up-c24-s1': {
    "summary": "掌握圆、弦、弧、圆心角、圆周角等基本概念，理解垂径定理及同弧所对圆周角与圆心角的关系。",
    "readingTimeMinutes": 14,
    "concepts": [
      {
        "name": "垂径定理",
        "definition": "垂直于弦的直径平分这条弦，并且平分弦所对的两条弧。",
        "intuition": "直径像“镜子”，垂直于弦时把弦和弧都分成相等的两半。",
        "formula": "CD\\perp AB\\ \\Rightarrow\\ AE=EB,\\ \\widehat{AD}=\\widehat{BD}",
        "example": "半径 5 的圆中，弦长 8，则弦心距 $d=\\sqrt{5^2-4^2}=3$。",
        "counterexample": "“平分弦的直径一定垂直于弦”需附加弦不是直径的条件，否则不总成立。"
      },
      {
        "name": "圆周角定理",
        "definition": "同弧所对的圆周角等于该弧所对圆心角的一半；同弧所对的圆周角相等。",
        "intuition": "圆周角“张”在同一段弧上，圆心角从圆心看同一段弧，角度是圆周角的两倍。",
        "formula": "\\angle ACB=\\dfrac{1}{2}\\angle AOB",
        "example": "若 $\\angle AOB=80°$，则同弧 $\\widehat{AB}$ 上的圆周角为 40°。",
        "counterexample": "不同弧所对的圆周角不一定相等，必须同弧或等弧。"
      }
    ],
    "keyPoints": [
      "垂径定理：垂直⇒平分弦与弧",
      "同弧圆周角=圆心角的一半",
      "直径所对圆周角是直角",
      "在同圆或等圆中研究角与弧"
    ],
    "formulas": [
      "\\angle ACB=\\dfrac{1}{2}\\angle AOB",
      "d^2+(\\dfrac{l}{2})^2=r^2",
      "\\angle AC=90°\\text{（}C\\text{ 在直径上）}"
    ],
    "typicalProblems": [
      {
        "question": "⊙O 半径 13，弦 AB=24，求圆心到 AB 的距离。",
        "approach": "垂径定理，半弦 12，勾股定理。",
        "solution": "$d=\\sqrt{13^2-12^2}=5$。"
      },
      {
        "question": "⊙O 中 $\\angle AOB=100°$，C 在圆上，求 $\\angle ACB$。",
        "approach": "圆周角定理。",
        "solution": "$\\angle ACB=50°$。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "圆周角与圆心角不对应同弧",
        "reason": "必须所对弧相同，角的顶点位置也要正确。"
      },
      {
        "mistake": "垂径定理逆用不加条件",
        "reason": "平分弦的直径垂直于弦，需弦非直径这一前提。"
      }
    ]
  },

  'junior-g9-up-c24-s2': {
    "summary": "掌握点与圆、直线与圆的位置关系，理解切线的判定与性质，会运用切线长定理解决几何问题。",
    "readingTimeMinutes": 14,
    "concepts": [
      {
        "name": "直线与圆的位置关系",
        "definition": "设圆心到直线距离为 $d$，半径为 $r$：$d>r$ 相离，$d=r$ 相切，$d<r$ 相交。",
        "intuition": "圆心到直线的距离像“高度”，与半径比较决定碰不碰到圆。",
        "formula": "d>r\\Leftrightarrow\\text{相离};\\ d=r\\Leftrightarrow\\text{相切};\\ d<r\\Leftrightarrow\\text{相交}",
        "example": "半径 5 的圆，圆心到直线距离 5，则直线与圆相切。",
        "counterexample": "用斜率判断位置关系不如用圆心到直线距离准确。"
      },
      {
        "name": "切线的判定与性质",
        "definition": "经过半径外端且垂直于这条半径的直线是圆的切线；切线垂直于过切点的半径。",
        "intuition": "切线像“刚好擦过”圆，只碰一点，且与半径成直角。",
        "formula": "OA\\perp l\\ \\Rightarrow\\ l\\text{ 为切线};\\ l\\text{ 切于 }A\\ \\Rightarrow\\ OA\\perp l",
        "example": "从圆外一点 P 引两条切线 PA、PB，则 $PA=PB$，$\\angle APO=\\angle BPO$。",
        "counterexample": "直线与圆只有一个公共点，若该点不是“擦过”而是穿过圆内再出来，需验证是否相切（通常 $d=r$）。"
      }
    ],
    "keyPoints": [
      "点与圆：比较 $OP$ 与 $r$",
      "直线与圆：比较 $d$ 与 $r$",
      "切线⊥过切点的半径",
      "切线长定理：从外点引两切线，切线长相等"
    ],
    "formulas": [
      "d=r\\Leftrightarrow\\text{相切}",
      "PA=PB",
      "OA\\perp\\text{切线}"
    ],
    "typicalProblems": [
      {
        "question": "⊙O 半径 3，圆心 O 到直线 l 的距离 4，判断位置关系。",
        "approach": "比较 $d$ 与 $r$。",
        "solution": "$d=4>r=3$，相离。"
      },
      {
        "question": "PA 切 ⊙O 于 A，OA=3，OP=5，求 PA。",
        "approach": "切线垂直半径，用勾股定理。",
        "solution": "$PA=\\sqrt{5^2-3^2}=4$。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "认为“有一个公共点”必相切",
        "reason": "还需圆心到直线距离等于半径，或满足切线判定定理。"
      },
      {
        "mistake": "切线与半径不垂直",
        "reason": "切线性质：切线垂直于过切点的半径，这是关键直角。"
      }
    ]
  },

  'junior-g9-up-c24-s3': {
    "summary": "理解正多边形与圆的关系，掌握正 $n$ 边形的中心角、边心距与半径的关系，会计算正多边形的周长与面积。",
    "readingTimeMinutes": 13,
    "concepts": [
      {
        "name": "正多边形与圆",
        "definition": "各边相等、各角相等的多边形叫正多边形；正 $n$ 边形的外接圆与内切圆是同心圆。",
        "intuition": "正六边形像蜂巢，每个顶点都在同一个圆上，每条边到圆心距离也相等。",
        "formula": "\\text{中心角}=\\dfrac{360°}{n}",
        "example": "正六边形中心角 $360°/6=60°$，可分成 6 个全等等边三角形。",
        "counterexample": "菱形各边相等但角不一定相等，不是正多边形。"
      },
      {
        "name": "边心距与半径",
        "definition": "正 $n$ 边形的半径 $R$ 是外接圆半径，边心距 $r_n$ 是内切圆半径（中心到边的距离）。",
        "intuition": "半径连顶点，边心距垂直于边，两者与半边长构成直角三角形。",
        "formula": "R^2=r_n^2+\\left(\\dfrac{a}{2}\\right)^2",
        "example": "正六边形边长 $a=R$，边心距 $r_6=\\dfrac{\\sqrt{3}}{2}R$。",
        "counterexample": "正 $n$ 边形的“对角线”长度不都相等，不能随意当半径使用。"
      }
    ],
    "keyPoints": [
      "正 $n$ 边形中心角 $=360°/n$",
      "半径、边心距、半边长构成直角三角形",
      "周长 $=na$",
      "面积可化为 $n$ 个全等三角形之和"
    ],
    "formulas": [
      "\\alpha=\\dfrac{360°}{n}",
      "C=na",
      "S=\\dfrac{1}{2}na\\cdot r_n"
    ],
    "typicalProblems": [
      {
        "question": "正八边形半径 4，求边长和边心距。",
        "approach": "中心角 45°，用三角函数或勾股。",
        "solution": "半边长 $=4\\sin22.5°$，边长 $a=8\\sin22.5°$；$r_8=4\\cos22.5°$。"
      },
      {
        "question": "正六边形边长 6，求面积。",
        "approach": "分成 6 个边长 6 的等边三角形。",
        "solution": "每个三角形面积 $\\dfrac{\\sqrt{3}}{4}\\cdot36$，总面积 $54\\sqrt{3}$。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "中心角与内角混淆",
        "reason": "中心角是顶点对中心的两半径夹角；内角是相邻两边夹角。"
      },
      {
        "mistake": "边心距当成半径",
        "reason": "边心距是中心到边的距离，一般小于外接圆半径。"
      }
    ]
  },

  'junior-g9-up-c24-s4': {
    "summary": "掌握弧长与扇形面积公式，能求弓形面积，并解决与圆锥侧面展开图相关的计算问题。",
    "readingTimeMinutes": 13,
    "concepts": [
      {
        "name": "弧长公式",
        "definition": "半径为 $R$、圆心角为 $n°$ 的弧长 $l=\\dfrac{n\\pi R}{180}$。",
        "intuition": "弧长是圆周长的一部分，按圆心角占 360° 的比例截取。",
        "formula": "l=\\dfrac{n\\pi R}{180}",
        "example": "半径 6、圆心角 60° 的弧长 $l=\\dfrac{60\\pi\\cdot6}{180}=2\\pi$。",
        "counterexample": "圆心角必须用度为单位代入 $n$，弧度制公式不在本章范围。"
      },
      {
        "name": "扇形与弓形面积",
        "definition": "扇形面积 $S=\\dfrac{n\\pi R^2}{360}$；弓形面积=扇形面积−对应三角形面积。",
        "intuition": "扇形像“披萨一片”；弓形是扇形去掉三角形后剩下的“月牙”。",
        "formula": "S_{\\text{扇}}=\\dfrac{n\\pi R^2}{360},\\quad S_{\\text{弓}}=S_{\\text{扇}}-S_{\\triangle}",
        "example": "半径 2、圆心角 90° 的扇形面积 $=\\dfrac{90\\pi\\cdot4}{360}=\\pi$。",
        "counterexample": "圆锥侧面展开图的扇形半径是圆锥母线长，不是底面半径。"
      }
    ],
    "keyPoints": [
      "弧长 $l=\\dfrac{n\\pi R}{180}$",
      "扇形面积 $S=\\dfrac{n\\pi R^2}{360}$",
      "弓形=扇形−三角形",
      "圆锥侧面展开：扇形弧长=底面周长"
    ],
    "formulas": [
      "l=\\dfrac{n\\pi R}{180}",
      "S=\\dfrac{n\\pi R^2}{360}",
      "2\\pi r=\\dfrac{n\\pi l}{180}"
    ],
    "typicalProblems": [
      {
        "question": "半径 9 的圆中，60° 弧的弧长与扇形面积。",
        "approach": "直接代入公式。",
        "solution": "$l=3\\pi$，$S=\\dfrac{60\\pi\\cdot81}{360}=\\dfrac{27\\pi}{2}$。"
      },
      {
        "question": "圆锥底面半径 3，母线 5，求侧面展开扇形的圆心角。",
        "approach": "底面周长 $2\\pi\\cdot3$ 等于扇形弧长。",
        "solution": "$6\\pi=\\dfrac{n\\pi\\cdot5}{180}$，$n=216°$。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "圆锥展开图半径用底面半径",
        "reason": "展开扇形半径是母线长 $l$，弧长才是底面周长。"
      },
      {
        "mistake": "弓形面积只算扇形",
        "reason": "弓形需减去以两条半径为腰的三角形面积。"
      }
    ]
  },

  'junior-g9-up-c25-s1': {
    "summary": "理解必然事件、不可能事件与随机事件，掌握概率的定义及基本性质，能在简单情境中求概率。",
    "readingTimeMinutes": 12,
    "concepts": [
      {
        "name": "随机事件与概率",
        "definition": "在一定条件下，可能发生也可能不发生的事件叫随机事件；概率 $P(A)$ 表示事件 $A$ 发生的可能性大小，$0\\leq P(A)\\leq1$。",
        "intuition": "抛硬币正面朝上是不确定的，但长期看大约一半，这就是概率。",
        "formula": "0\\leq P(A)\\leq1,\\quad P(\\text{必然})=1,\\quad P(\\text{不可能})=0",
        "example": "掷一枚均匀骰子，出现 6 点的概率 $P=\\dfrac{1}{6}$。",
        "counterexample": "概率 0.5 不表示“两次必有一次成功”，只描述长期频率趋势。"
      },
      {
        "name": "等可能事件的概率",
        "definition": "若试验有 $n$ 种等可能结果，事件 $A$ 含其中 $m$ 种，则 $P(A)=\\dfrac{m}{n}$。",
        "intuition": "每个结果机会均等时，概率=有利结果数÷全部结果数。",
        "formula": "P(A)=\\dfrac{m}{n}",
        "example": "从 52 张牌中随机抽 1 张是红桃的概率 $\\dfrac{13}{52}=\\dfrac{1}{4}$。",
        "counterexample": "结果不等可能时不能直接用 $\\dfrac{m}{n}$，如射击命中与脱靶若难度不同需加权。"
      }
    ],
    "keyPoints": [
      "三类事件：必然、不可能、随机",
      "$0\\leq P(A)\\leq1$",
      "等可能时用 $P=\\dfrac{m}{n}$",
      "概率大只表示可能性大，不保证发生"
    ],
    "formulas": [
      "P(A)=\\dfrac{m}{n}",
      "P(\\text{必然})=1",
      "P(\\text{不可能})=0"
    ],
    "typicalProblems": [
      {
        "question": "袋中 3 红 2 白球，随机摸 1 个，求摸到红球的概率。",
        "approach": "等可能共 5 种，有利 3 种。",
        "solution": "$P=\\dfrac{3}{5}$。"
      },
      {
        "question": "掷两枚硬币，求至少一枚正面朝上的概率。",
        "approach": "列举 4 种等可能结果：HH,HT,TH,TT。",
        "solution": "有利 3 种，$P=\\dfrac{3}{4}$。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "认为概率 0.5 就是“一半一半必现”",
        "reason": "概率描述可能性，单次试验结果仍不确定。"
      },
      {
        "mistake": "把有利结果数当分母",
        "reason": "分母是全部等可能结果总数 $n$。"
      }
    ]
  },

  'junior-g9-up-c25-s2': {
    "summary": "掌握用列表法和树状图法求较复杂试验的概率，确保不重不漏地列出所有等可能结果。",
    "readingTimeMinutes": 13,
    "concepts": [
      {
        "name": "列表法",
        "definition": "当试验涉及两个因素且每个因素有有限个等可能结果时，用表格列出所有有序结果对，再数有利结果。",
        "intuition": "像乘法表一样，把两个步骤的所有组合排成表格，一目了然。",
        "example": "同时掷两枚骰子，用 6×6 表格列出 36 种等可能结果，求和为 7 的概率 $=\\dfrac{6}{36}=\\dfrac{1}{6}$。",
        "counterexample": "两个因素结果不等可能时，表格中不能简单数格子，需按实际概率加权。"
      },
      {
        "name": "树状图法",
        "definition": "按试验步骤分支画出所有可能路径，每条路径对应一个等可能结果，再统计有利路径数。",
        "intuition": "像树一样不断分叉，每一步的可能性都展开，适合多步骤或有放回抽取。",
        "example": "有放回摸球两次：第一次 3 红 2 白，树状图共 $5\\times5=25$ 种等可能结果。",
        "counterexample": "不放回抽取时，第二次分支概率会变，不能仍按 5 种分支且等可能处理。"
      }
    ],
    "keyPoints": [
      "先判断结果是否等可能",
      "列表法适合两个因素",
      "树状图适合多步骤",
      "“至少”“至多”要仔细数有利结果"
    ],
    "formulas": [
      "P(A)=\\dfrac{\\text{有利结果数}}{\\text{全部结果数}}",
      "n_1\\times n_2\\text{（两因素）}"
    ],
    "typicalProblems": [
      {
        "question": "同时掷两枚均匀骰子，求点数之和为 8 的概率。",
        "approach": "列表 36 种，数和为 8 的有 (2,6)(3,5)(4,4)(5,3)(6,2)。",
        "solution": "$P=\\dfrac{5}{36}$。"
      },
      {
        "question": "甲、乙两人猜拳（石头剪刀布），求平局概率。",
        "approach": "列表 3×3=9 种，平局 3 种。",
        "solution": "$P=\\dfrac{3}{9}=\\dfrac{1}{3}$。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "列表时重复或遗漏",
        "reason": "两枚骰子 (1,2) 与 (2,1) 是不同结果，需有序列举。"
      },
      {
        "mistake": "不放回仍按独立等可能",
        "reason": "第二次摸球后总数和组成变，分支概率不同。"
      }
    ]
  },

  'junior-g9-up-c25-s3': {
    "summary": "理解用频率估计概率的思想，知道大量重复试验中频率会稳定于概率，并能在实验中收集数据估计概率。",
    "readingTimeMinutes": 12,
    "concepts": [
      {
        "name": "频率与概率的关系",
        "definition": "在相同条件下重复试验 $n$ 次，事件 $A$ 发生 $m$ 次，频率 $\\dfrac{m}{n}$ 在 $n$ 很大时接近概率 $P(A)$。",
        "intuition": "试验次数越多，频率越“稳定”，像越来越准的猜测。",
        "formula": "P(A)\\approx\\dfrac{m}{n}\\quad (n\\text{ 充分大})",
        "example": "抛硬币 1000 次，正面 503 次，估计 $P(\\text{正面})\\approx0.503$。",
        "counterexample": "抛 10 次得 7 正面，不能断言硬币不均匀，样本太小波动大。"
      },
      {
        "name": "用频率估计概率",
        "definition": "当无法理论计算概率时，通过大量重复试验，用频率作为概率的估计值。",
        "intuition": "投针、摸球等实验都可以“做实验算概率”。",
        "example": "某路口统计 500 辆车中 75 辆是公交车，估计下一辆是公交车的概率约 0.15。",
        "counterexample": "试验条件改变（如换硬币、换路口）时，旧频率不能代表新情境的概率。"
      }
    ],
    "keyPoints": [
      "频率随试验次数变化",
      "试验次数越大，频率越接近概率",
      "估计值是近似，不是精确值",
      "试验条件须保持一致"
    ],
    "formulas": [
      "f=\\dfrac{m}{n}",
      "P(A)\\approx f"
    ],
    "typicalProblems": [
      {
        "question": "某班 40 名学生做抛硬币试验，共 4000 次，正面 1980 次，估计正面概率。",
        "approach": "用总频率估计。",
        "solution": "$P\\approx\\dfrac{1980}{4000}=0.495$。"
      },
      {
        "question": "说明为什么抛 5 次得 5 个正面不能说明硬币有问题。",
        "approach": "从样本大小与随机波动分析。",
        "solution": "5 次样本太小，极端结果可能出现，需大量试验才能判断。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "用少量试验的频率当精确概率",
        "reason": "小样本波动大，只能作粗略估计。"
      },
      {
        "mistake": "认为频率必须等于理论概率",
        "reason": "即使公平硬币，有限次试验频率也几乎不会恰好 0.5。"
      }
    ]
  },

  'junior-g9-down-c26-s1': {
    "summary": "理解反比例函数 $y=\\dfrac{k}{x}$ 的定义与性质，掌握 $k$ 的符号对图象位置及增减性的影响，会在坐标系中画反比例函数图象。",
    "readingTimeMinutes": 14,
    "concepts": [
      {
        "name": "反比例函数",
        "definition": "形如 $y=\\dfrac{k}{x}$（$k\\neq0$，$x\\neq0$）的函数叫反比例函数；$k$ 叫比例系数。",
        "intuition": "两个量的乘积恒定，如一定体积的气体，压强与体积成反比。",
        "formula": "y=\\dfrac{k}{x}\\quad (k\\neq0)",
        "example": "$y=\\dfrac{6}{x}$ 中，$x=2$ 时 $y=3$；$x=-3$ 时 $y=-2$。",
        "counterexample": "$y=\\dfrac{2}{x+1}$ 不是反比例函数，分母不是单独的 $x$。"
      },
      {
        "name": "图象与性质",
        "definition": "$k>0$ 时图象在一、三象限；$k<0$ 时图象在二、四象限；图象是双曲线，关于原点成中心对称。",
        "intuition": "双曲线两支“远离”坐标轴，无限接近但不相交（渐近）。",
        "formula": "xy=k",
        "example": "$y=-\\dfrac{4}{x}$ 在二、四象限，在每个象限内 $y$ 随 $x$ 增大而增大。",
        "counterexample": "增减性必须限定“在同一象限内”，不能跨象限比较。"
      }
    ],
    "keyPoints": [
      "$k\\neq0$，定义域 $x\\neq0$",
      "$k$ 决定象限",
      "图象是双曲线",
      "同一象限内讨论增减性"
    ],
    "formulas": [
      "y=\\dfrac{k}{x}",
      "xy=k",
      "S=|k|\\text{（矩形面积）}"
    ],
    "typicalProblems": [
      {
        "question": "反比例函数过点 $(2,-3)$，求解析式。",
        "approach": "代入 $y=\\dfrac{k}{x}$ 求 $k$。",
        "solution": "$-3=\\dfrac{k}{2}$，$k=-6$，故 $y=-\\dfrac{6}{x}$。"
      },
      {
        "question": "比较 $y=\\dfrac{3}{x}$ 上 $x_1=-1$ 与 $x_2=-3$ 对应函数值大小。",
        "approach": "同在第三象限，$x$ 越大 $y$ 越大（绝对值越小）。",
        "solution": "$x_1=-1>x_2=-3$，故 $y_1=-3>y_2=-1$。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "说反比例函数在整个定义域单调",
        "reason": "增减性只在同一象限内成立，跨象限不能比。"
      },
      {
        "mistake": "把 $y=\\dfrac{k}{x-1}$ 当反比例函数",
        "reason": "标准形式分母必须是 $x$，不能含 $x$ 的平移。"
      }
    ]
  },

  'junior-g9-down-c26-s2': {
    "summary": "会用反比例函数解决行程、工程、几何面积等实际问题，正确建立 $xy=k$ 模型并注意自变量取值范围。",
    "readingTimeMinutes": 13,
    "concepts": [
      {
        "name": "反比例关系建模",
        "definition": "若两个变量 $x,y$ 满足 $xy=k$（$k$ 为常数），则它们成反比例关系，可用 $y=\\dfrac{k}{x}$ 描述。",
        "intuition": "一个变大、另一个变小，且乘积不变，如固定路程时速度与时间成反比。",
        "formula": "xy=k",
        "example": "100 km 路程，速度 $v$ km/h 与时间 $t$ h 满足 $vt=100$。",
        "counterexample": "$y=\\dfrac{k}{x}+1$ 不是反比例，乘积不恒定。"
      },
      {
        "name": "几何中的反比例",
        "definition": "反比例函数图象上任意一点向两坐标轴作垂线，所围矩形面积等于 $|k|$。",
        "intuition": "$|x|\\cdot|y|=|k|$，矩形面积直接读出 $|k|$。",
        "formula": "S_{\\text{矩形}}=|k|",
        "example": "$y=\\dfrac{12}{x}$ 上点 $(3,4)$，矩形面积 $3\\times4=12=|k|$。",
        "counterexample": "三角形面积不是 $|k|$，需区分矩形与三角形模型。"
      }
    ],
    "keyPoints": [
      "先找乘积为定值的两个量",
      "确定 $k$ 的实际意义与单位",
      "注意自变量实际取值范围",
      "双曲线应用常涉及象限限制"
    ],
    "formulas": [
      "xy=k",
      "vt=s",
      "S=|k|"
    ],
    "typicalProblems": [
      {
        "question": "汽车以 60 km/h 行驶需 4 h，求以 80 km/h 行驶所需时间。",
        "approach": "路程一定，速度与时间成反比。",
        "solution": "$60\\times4=80t$，$t=3$ h。"
      },
      {
        "question": "矩形面积 24，一边长 $x$，另一边 $y$，求 $y$ 关于 $x$ 的函数及 $x=6$ 时 $y$。",
        "approach": "$xy=24$。",
        "solution": "$y=\\dfrac{24}{x}$；$x=6$ 时 $y=4$。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "和成反比的两个量相加为定值",
        "reason": "反比例是乘积为定值，不是和为定值。"
      },
      {
        "mistake": "忽略实际问题中自变量不能为 0",
        "reason": "如时间、边长等必须取正值。"
      }
    ]
  },

  'junior-g9-down-c27-s1': {
    "summary": "理解相似图形的概念与性质，掌握相似比与周长比、面积比的关系，会判定两个多边形是否相似。",
    "readingTimeMinutes": 13,
    "concepts": [
      {
        "name": "相似图形",
        "definition": "两个图形对应角相等、对应边成比例，则它们相似；对应边的比叫相似比 $k$。",
        "intuition": "相似像“放大或缩小的照片”，形状相同，大小可以不同。",
        "formula": "\\dfrac{a'}{a}=\\dfrac{b'}{b}=k",
        "example": "两个正方形必相似；两个矩形长宽比相同才相似。",
        "counterexample": "两个菱形对应角不一定相等，一般不一定相似。"
      },
      {
        "name": "相似比与周长、面积",
        "definition": "相似比为 $k$ 时，周长比为 $k$，面积比为 $k^2$。",
        "intuition": "边长放大 $k$ 倍，周长也放大 $k$ 倍，但面积是二维量，放大 $k^2$ 倍。",
        "formula": "\\dfrac{C'}{C}=k,\\quad \\dfrac{S'}{S}=k^2",
        "example": "相似比 2:3 的两个三角形，面积比 4:9。",
        "counterexample": "体积比是 $k^3$，但本章平面图形不涉及体积。"
      }
    ],
    "keyPoints": [
      "对应角相等、对应边成比例",
      "相似比 $k$=对应边之比",
      "周长比 $=k$，面积比 $=k^2$",
      "全等是相似比为 1 的特殊情况"
    ],
    "formulas": [
      "\\dfrac{a'}{a}=k",
      "\\dfrac{C'}{C}=k",
      "\\dfrac{S'}{S}=k^2"
    ],
    "typicalProblems": [
      {
        "question": "两相似五边形相似比 2:5，小五边形周长 16，求大五边形周长。",
        "approach": "周长比等于相似比。",
        "solution": "$\\dfrac{C}{16}=\\dfrac{5}{2}$，$C=40$。"
      },
      {
        "question": "相似比 3:4 的两三角形，小三角形面积 27，求大三角形面积。",
        "approach": "面积比为相似比平方。",
        "solution": "$\\dfrac{S}{27}=(\\dfrac{4}{3})^2$，$S=48$。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "面积比也等于相似比",
        "reason": "面积比是相似比的平方，不是一次方。"
      },
      {
        "mistake": "对应边匹配错误",
        "reason": "相似比必须是同名对应边之比。"
      }
    ]
  },

  'junior-g9-down-c27-s2': {
    "summary": "掌握相似三角形的判定方法（平行线、两角、两边成比例且夹角、三边成比例），并运用相似求边长和证明线段关系。",
    "readingTimeMinutes": 15,
    "concepts": [
      {
        "name": "相似三角形判定",
        "definition": "① 两角对应相等；② 两边成比例且夹角相等；③ 三边成比例；④ 平行于三角形一边的直线截其他两边（或延长线）所构成的三角形与原三角形相似。",
        "intuition": "角相等决定“形状”，边成比例决定“大小缩放一致”。",
        "formula": "\\angle A=\\angle A',\\ \\angle B=\\angle B'\\ \\Rightarrow\\ \\triangle ABC\\sim\\triangle A'B'C'",
        "example": "DE∥BC 则 $\\triangle ADE\\sim\\triangle ABC$。",
        "counterexample": "两边成比例但夹角不对应相等（SSA）不能判定相似。"
      },
      {
        "name": "相似三角形的性质",
        "definition": "相似三角形对应边成比例、对应角相等；对应高、中线、角平分线之比等于相似比。",
        "intuition": "相似三角形中所有“对应线段”都按同一比例缩放。",
        "formula": "\\dfrac{DE}{BC}=\\dfrac{AD}{AB}=\\dfrac{AE}{AC}",
        "example": "已知 $\\triangle ABC\\sim\\triangle DEF$，相似比 1:2，AB=3，则 DE=6。",
        "counterexample": "非对应边之比不等于相似比，如 AB 与 EF 可能不对应。"
      }
    ],
    "keyPoints": [
      "AA 判定最常用",
      "平行线截三角形得相似",
      "相似比=对应边之比",
      "利用相似列比例式求未知边"
    ],
    "formulas": [
      "\\dfrac{a'}{a}=\\dfrac{b'}{b}=\\dfrac{c'}{c}",
      "DE\\parallel BC\\Rightarrow\\triangle ADE\\sim\\triangle ABC"
    ],
    "typicalProblems": [
      {
        "question": "在 $\\triangle ABC$ 中，DE∥BC，AD=2，DB=3，AE=4，求 EC。",
        "approach": "平行得相似，列比例式。",
        "solution": "$\\dfrac{AD}{AB}=\\dfrac{AE}{AC}$，$\\dfrac{2}{5}=\\dfrac{4}{4+EC}$，$EC=6$。"
      },
      {
        "question": "证明：直角三角形斜边上的高把原三角形分成两个与原三角形相似的三角形。",
        "approach": "用 AA：公共角与互余关系。",
        "solution": "两小三角形各与原三角形有两角对应相等，故相似。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "SSA 误判相似",
        "reason": "两边成比例且夹角相等才成立，角必须是夹角。"
      },
      {
        "mistake": "比例式对应边写错",
        "reason": "必须写同名对应边，如 $\\dfrac{AD}{AB}=\\dfrac{AE}{AC}$。"
      }
    ]
  },

  'junior-g9-down-c27-s3': {
    "summary": "理解位似图形的概念，掌握位似中心、位似比，会在坐标系中作位似图形并解决放大缩小问题。",
    "readingTimeMinutes": 13,
    "concepts": [
      {
        "name": "位似图形",
        "definition": "如果两个图形不仅是相似图形，而且每组对应点所在的直线都经过同一点，则这两个图形叫位似图形，该点叫位似中心。",
        "intuition": "位似像“投影仪”：从一点发出光线，图形被放大或缩小到另一位置。",
        "formula": "\\dfrac{OA'}{OA}=k\\text{（位似比）}",
        "example": "以原点为位似中心，位似比 2，点 $(1,3)$ 的对应点为 $(2,6)$。",
        "counterexample": "相似图形不一定位似，对应点连线不一定交于同一点。"
      },
      {
        "name": "位似比与坐标",
        "definition": "以原点为位似中心、位似比 $k$ 时，点 $(x,y)$ 的对应点为 $(kx,ky)$；$k>0$ 同侧，$k<0$ 异侧。",
        "intuition": "坐标同乘 $k$，正 $k$ 在原点同侧放大，负 $k$ 相当于放大后再关于原点对称。",
        "formula": "(x,y)\\mapsto(kx,ky)",
        "example": "位似比 $-2$，$(2,1)\\to(-4,-2)$，在另一侧且距离放大 2 倍。",
        "counterexample": "位似中心不在原点时，不能直接用坐标乘 $k$，需用向量或作图法。"
      }
    ],
    "keyPoints": [
      "位似是特殊的相似",
      "对应点连线过位似中心",
      "位似比=对应点到位似中心距离之比",
      "原点位似：坐标乘位似比"
    ],
    "formulas": [
      "(x,y)\\mapsto(kx,ky)",
      "\\dfrac{OA'}{OA}=|k|"
    ],
    "typicalProblems": [
      {
        "question": "以原点为位似中心，将 $\\triangle ABC$ 各顶点坐标乘 3，A(1,2) 的对应点。",
        "approach": "坐标乘以位似比。",
        "solution": "$A'(3,6)$。"
      },
      {
        "question": "位似比 2，位似中心 O，OA=3，求 OA'。",
        "approach": "位似比等于对应线段之比。",
        "solution": "$OA'=6$（同侧）或利用定义 $OA'/OA=2$。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "位似比与相似比符号混淆",
        "reason": "位似比 $k$ 可负，表示方向；相似比通常取正值。"
      },
      {
        "mistake": "非原点位似直接乘坐标",
        "reason": "需先平移使位似中心到原点，或用作图/向量方法。"
      }
    ]
  },

  'junior-g9-down-c28-s1': {
    "summary": "理解锐角三角函数 sin、cos、tan 的定义，掌握特殊角 30°、45°、60° 的三角函数值，会在直角三角形中求边与角。",
    "readingTimeMinutes": 14,
    "concepts": [
      {
        "name": "锐角三角函数",
        "definition": "在 Rt△ABC 中，$\\angle C=90°$，$\\angle A$ 为锐角：$\\sin A=\\dfrac{\\text{对边}}{\\text{斜边}}$，$\\cos A=\\dfrac{\\text{邻边}}{\\text{斜边}}$，$\\tan A=\\dfrac{\\text{对边}}{\\text{邻边}}$。",
        "intuition": "固定锐角大小，三角函数值只与角有关，与三角形大小无关。",
        "formula": "\\sin A=\\dfrac{a}{c},\\ \\cos A=\\dfrac{b}{c},\\ \\tan A=\\dfrac{a}{b}",
        "example": "30° 角的对边是斜边的一半，故 $\\sin30°=\\dfrac{1}{2}$。",
        "counterexample": "sin、cos 的分母必须是斜边，不能是对边或邻边。"
      },
      {
        "name": "特殊角的三角函数值",
        "definition": "$\\sin30°=\\dfrac{1}{2}$，$\\cos30°=\\dfrac{\\sqrt{3}}{2}$，$\\tan45°=1$，$\\sin60°=\\dfrac{\\sqrt{3}}{2}$ 等应熟记。",
        "intuition": "30°-60°-90° 和 45°-45°-90° 三角形给出精确值，不需查表。",
        "formula": "\\sin30°=\\dfrac{1}{2},\\ \\tan45°=1,\\ \\sin60°=\\dfrac{\\sqrt{3}}{2}",
        "example": "在等腰 Rt△ 中，两直角边相等，$\\tan45°=1$。",
        "counterexample": "$\\sin60°\\neq\\dfrac{1}{2}$，60° 与 30° 的对调易错。"
      }
    ],
    "keyPoints": [
      "三角函数值与三角形大小无关",
      "分清对边、邻边、斜边",
      "熟记 30°、45°、60° 的值",
      "$\\sin^2A+\\cos^2A=1$（了解）"
    ],
    "formulas": [
      "\\sin A=\\dfrac{a}{c}",
      "\\cos A=\\dfrac{b}{c}",
      "\\tan A=\\dfrac{a}{b}",
      "\\sin30°=\\dfrac{1}{2}"
    ],
    "typicalProblems": [
      {
        "question": "Rt△ 中，$\\angle C=90°$，AB=10，$\\angle A=30°$，求 BC。",
        "approach": "BC 是 $\\angle A$ 的对边，$\\sin30°=BC/AB$。",
        "solution": "$BC=10\\sin30°=5$。"
      },
      {
        "question": "计算 $2\\sin60°\\cdot\\tan45°-\\cos60°$。",
        "approach": "代入特殊角值。",
        "solution": "$2\\cdot\\dfrac{\\sqrt{3}}{2}\\cdot1-\\dfrac{1}{2}=\\sqrt{3}-\\dfrac{1}{2}$。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "对边邻边相对不同角搞混",
        "reason": "对边、邻边是相对某个锐角而言，换角要重新识别。"
      },
      {
        "mistake": "30° 与 60° 三角函数值对调",
        "reason": "应通过标准三角形记忆，不要死记错位。"
      }
    ]
  },

  'junior-g9-down-c28-s2': {
    "summary": "掌握解直角三角形的方法，运用锐角三角函数解决仰角、俯角、坡度等实际测量问题。",
    "readingTimeMinutes": 15,
    "concepts": [
      {
        "name": "解直角三角形",
        "definition": "在直角三角形中，除直角外，已知任意两元素（至少一边），可求其余边和角，这叫解直角三角形。",
        "intuition": "知道一个角和一条边，或两条边，就能“还原”整个三角形。",
        "formula": "a=c\\sin A,\\ b=c\\cos A,\\ a=b\\tan A",
        "example": "已知 $c=10$，$\\angle A=30°$，则 $a=5$，$b=5\\sqrt{3}$。",
        "counterexample": "只知两个角（无边）无法确定三角形大小，不能解。"
      },
      {
        "name": "仰角、俯角与坡度",
        "definition": "仰角是从水平线向上到视线的角；俯角是向下；坡度 $i=\\dfrac{\\text{铅直高度}}{\\text{水平宽度}}$，常写 $1:m$。",
        "intuition": "看楼仰角、看地面俯角；坡度像“每前进 m 米升高 1 米”。",
        "formula": "i=\\dfrac{h}{l}=\\tan\\alpha",
        "example": "坡度 1:2 表示每水平 2 m 升高 1 m，坡角 $\\alpha=\\arctan\\dfrac{1}{2}$。",
        "counterexample": "坡度 1:2 不是坡角 1:2 度，而是高度与水平距离之比。"
      }
    ],
    "keyPoints": [
      "先画示意图标已知量",
      "选合适的三角函数关系",
      "仰角俯角均相对水平线",
      "坡度 $i=\\tan\\alpha$（坡角）"
    ],
    "formulas": [
      "\\sin A=\\dfrac{a}{c}",
      "\\tan\\alpha=\\dfrac{h}{l}",
      "i=1:m"
    ],
    "typicalProblems": [
      {
        "question": "小明测得大厦顶部仰角 30°，后退 20 m 后仰角 15°，求大厦高（同一测点高度忽略）。",
        "approach": "设高 $h$，列两个 $\\tan$ 关系含未知距离。",
        "solution": "设第一次距离 $x$，$h=x\\tan30°$，$h=(x+20)\\tan15°$，解得 $h=10(\\sqrt{3}+1)$ m（近似计算可保留根式）。"
      },
      {
        "question": "斜坡坡度 1:√3，求坡角。",
        "approach": "$\\tan\\alpha=\\dfrac{1}{\\sqrt{3}}$。",
        "solution": "$\\alpha=30°$。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "仰角俯角基准线画错",
        "reason": "仰角、俯角都是与水平线的夹角，不是与铅垂线。"
      },
      {
        "mistake": "坡度分子分母颠倒",
        "reason": "坡度是铅直高度比水平宽度，不是水平比铅直。"
      }
    ]
  },

  'junior-g9-down-c29-s1': {
    "summary": "理解平行投影与中心投影的概念，区分物体的投影与视图，能根据投影关系判断物体与影子的对应关系。",
    "readingTimeMinutes": 12,
    "concepts": [
      {
        "name": "平行投影",
        "definition": "由平行光线形成的投影叫平行投影；在太阳光（近似平行光）下，物体与影子的对应点是沿同一方向投射的。",
        "intuition": "太阳很远，光线近似平行，影子方向在同一时刻基本一致。",
        "example": "同一时刻，不同物体的太阳影方向相同，影长与物体高度和太阳高度角有关。",
        "counterexample": "路灯下的影子方向各不同，不是平行投影，是中心投影。"
      },
      {
        "name": "中心投影",
        "definition": "由同一点（点光源）发出的光线形成的投影叫中心投影；光线从光源呈放射状。",
        "intuition": "台灯、路灯像“一点发光”，离光源越远影子越长，方向也随位置变。",
        "example": "人靠近路灯，影子短；远离路灯，影子长且方向改变。",
        "counterexample": "中心投影中，平行线投影后一般不再平行（除非特殊方向）。"
      }
    ],
    "keyPoints": [
      "太阳光→平行投影",
      "灯光→中心投影",
      "同一时刻太阳影方向相同",
      "投影面可以是地面、墙面等"
    ],
    "formulas": [
      "\\dfrac{h_1}{h_2}=\\dfrac{l_1}{l_2}\\text{（平行投影相似）}"
    ],
    "typicalProblems": [
      {
        "question": "同一时刻，1.8 m 高的竹竿影长 1.2 m，10 m 高的树影长多少？",
        "approach": "平行投影下对应线段成比例。",
        "solution": "$\\dfrac{1.8}{1.2}=\\dfrac{10}{l}$，$l=\\dfrac{20}{3}$ m。"
      },
      {
        "question": "判断：路灯下两人影子的方向一定相同。",
        "approach": "中心投影光线从光源发散。",
        "solution": "不一定，两人位置不同，影子方向一般不同。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "把路灯影当作平行投影",
        "reason": "路灯是点光源，属于中心投影。"
      },
      {
        "mistake": "忽略“同一时刻”条件",
        "reason": "太阳高度角随时间变，影长比例需同一时刻测量。"
      }
    ]
  },

  'junior-g9-down-c29-s2': {
    "summary": "掌握主视图、左视图、俯视图的画法，理解三视图与立体图形的关系，能由视图还原简单几何体。",
    "readingTimeMinutes": 14,
    "concepts": [
      {
        "name": "三视图",
        "definition": "从正面看得到的图叫主视图，从左面看叫左视图，从上面看叫俯视图；可见轮廓线画实线，不可见画虚线。",
        "intuition": "像给立体图形拍三张不同角度的“X光片”，合起来就能还原形状。",
        "example": "圆柱的主视图和左视图是矩形，俯视图是圆。",
        "counterexample": "俯视图不能反映物体高度，必须结合主视图或左视图。"
      },
      {
        "name": "视图与立体图形的对应",
        "definition": "三视图必须长对正、高平齐、宽相等；由三视图判断几何体时，要综合三个方向的信息。",
        "intuition": "“长对正”指主俯视图长度对齐；“高平齐”指主左视图高度对齐。",
        "formula": "\\text{长对正、高平齐、宽相等}",
        "example": "主视图为矩形、俯视图为圆，可判断为圆柱。",
        "counterexample": "仅主视图是矩形可能是长方体、圆柱或棱柱，需看俯视图区分。"
      }
    ],
    "keyPoints": [
      "主视图、左视图、俯视图",
      "长对正、高平齐、宽相等",
      "看不见棱用虚线",
      "由视图还原几何体需三图结合"
    ],
    "formulas": [
      "\\text{长对正、高平齐、宽相等}"
    ],
    "typicalProblems": [
      {
        "question": "画出底面半径 2、高 3 的圆柱的三视图。",
        "approach": "主左为矩形，俯视为圆。",
        "solution": "主视图、左视图：宽 4 高 3 的矩形；俯视图：半径 2 的圆。"
      },
      {
        "question": "主视图和俯视图都是边长 4 的正方形，左视图是宽 4 高 3 的矩形，判断几何体。",
        "approach": "综合三视图，宽相等。",
        "solution": "底面 4×4、高 3 的长方体。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "俯视图按主视图高度画",
        "reason": "俯视图反映长宽，不反映高度。"
      },
      {
        "mistake": "隐藏棱不画虚线",
        "reason": "不可见轮廓线必须用虚线表示，否则无法还原。"
      }
    ]
  },

  'junior-g9-down-c29-s3': {
    "summary": "综合运用三视图与投影知识制作立体模型，理解设计、画视图、裁剪拼接的完整过程，培养空间想象能力。",
    "readingTimeMinutes": 13,
    "concepts": [
      {
        "name": "从视图到模型",
        "definition": "根据三视图确定几何体形状，再选择合适材料按尺寸制作实体模型，是“二维设计→三维实体”的过程。",
        "intuition": "像按图纸做手工：先读懂三视图，再下料、折叠、粘贴。",
        "example": "用厚纸板制作底面为矩形、上部为四棱锥的帐篷模型，需按三视图裁剪各面。",
        "counterexample": "只看一个视图就下料，常做出错误形状，如把圆柱做成棱柱。"
      },
      {
        "name": "展开图与拼接",
        "definition": "立体图形的表面展开图是平面图形，制作模型时常需画出展开图，标注尺寸后裁剪拼接。",
        "intuition": "展开图像“拆盒子”，摊平后便于测量和切割。",
        "example": "正方体展开图有 11 种，制作时需选对相邻面位置，避免拼不成封闭体。",
        "counterexample": "展开图相邻面在立体中必须共棱，随意拼正方形不一定能折成正方体。"
      }
    ],
    "keyPoints": [
      "先画准确三视图再制作",
      "展开图标注真实尺寸",
      "拼接前检查长宽高是否一致",
      "制作后可用视图反检模型"
    ],
    "formulas": [
      "V=abc\\text{（长方体体积检验）}",
      "S=2(ab+bc+ac)\\text{（表面积）}"
    ],
    "typicalProblems": [
      {
        "question": "要制作底面边长 5 cm、高 8 cm 的正四棱柱模型，简述步骤。",
        "approach": "画三视图→画展开图→裁剪→粘贴。",
        "solution": "主视图 5×8 矩形；展开图含两个 5×8 和三个 5×5 面（或等价组合）；按实线裁剪，折棱粘贴。"
      },
      {
        "question": "给出圆柱模型，如何检验其尺寸是否正确？",
        "approach": "测量实体并与三视图、原设计数据对比。",
        "solution": "测底面直径与高度，分别与俯视图直径、主视图高度比较；侧面展开矩形宽应等于底面周长。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "展开图尺寸与三视图不一致",
        "reason": "每个面的边长必须对应视图中标注的尺寸。"
      },
      {
        "mistake": "忽略粘贴边的预留",
        "reason": "实际制作需留搭接口，但数学视图仍按理论尺寸。"
      }
    ]
  }
};

module.exports = { CONTENT_BODIES };
