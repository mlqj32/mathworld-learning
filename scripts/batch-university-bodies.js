/**
 * 大学内容正文 · 146 个小节
 * 与 generate-batch-university.js 配合使用
 */
const CONTENT_BODIES = {
  "uni-calc-up-c1-s1": {
    "summary": "建立映射与函数的基本语言：定义域、值域、复合与反函数，为极限与连续理论提供对象。",
    "readingTimeMinutes": 20,
    "concepts": [
      {
        "name": "映射",
        "definition": "设 $X,Y$ 为非空集合，若法则 $f$ 使每个 $x\\in X$ 唯一对应 $y\\in Y$，则 $f:X\\to Y$ 为映射，$X$ 为定义域，$f(X)$ 为值域。",
        "intuition": "映射是\"输入—唯一输出\"的规则；同一输入不能对应两个输出。",
        "example": "$f(x)=x^2$，$X=\\mathbb{R}$，值域 $[0,+\\infty)$。",
        "counterexample": "“每个 $x$ 对应两个 $y$”不是函数，如 $x^2+y^2=1$ 解出 $\\pm y$。",
        "formula": "f:X\\to Y,\\ x\\mapsto f(x)"
      },
      {
        "name": "函数",
        "definition": "数集 $D\\subset\\mathbb{R}$ 上的映射 $f:D\\to\\mathbb{R}$ 称为一元函数；常见初等函数包括幂、指数、对数、三角及反三角函数及其有限次四则复合。",
        "intuition": "函数是特殊的映射，自变量与因变量均为实数。",
        "example": "$y=\\sin x+\\ln(1+x^2)$ 是初等函数。",
        "counterexample": "分段定义且左右极限不相等的点需单独讨论连续性。"
      }
    ],
    "keyPoints": [
      "明确定义域是讨论极限与连续的前提",
      "复合函数 $f\\circ g$ 要求 $g(x)$ 落在 $f$ 的定义域内",
      "反函数存在当且仅当原函数在区间上严格单调且连续"
    ],
    "formulas": [
      "f\\circ g(x)=f(g(x))",
      "y=f^{-1}(x)\\Leftrightarrow x=f(y)"
    ],
    "typicalProblems": [
      {
        "question": "求 $f(x)=\\dfrac{1}{\\sqrt{x-1}}+\\ln(3-x)$ 的定义域。",
        "approach": "分别求分母、根号、对数条件，再取交集。",
        "solution": "需 $x-1>0$ 且 $3-x>0$，即 $1<x<3$，定义域 $(1,3)$。"
      },
      {
        "question": "设 $f(x)=2x+1$，$g(x)=x^2$，求 $(f\\circ g)(x)$ 与 $(g\\circ f)(x)$。",
        "approach": "按复合定义代入。",
        "solution": "$(f\\circ g)(x)=2x^2+1$；$(g\\circ f)(x)=(2x+1)^2=4x^2+4x+1$。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "忽略复合函数内层定义域",
        "reason": "如 $\\ln(\\sin x)$ 还需 $\\sin x>0$"
      },
      {
        "mistake": "把值域与定义域混淆",
        "reason": "值域是函数实际取到的 $y$ 的集合"
      }
    ]
  },
  "uni-calc-up-c1-s3": {
    "summary": "用 $\\varepsilon$-$\\delta$ 语言严格定义函数极限，掌握单侧极限与极限存在的充要条件。",
    "readingTimeMinutes": 25,
    "concepts": [
      {
        "name": "函数极限（$x\\to x_0$）",
        "definition": "若 $\\forall\\varepsilon>0,\\ \\exists\\delta>0$，当 $0<|x-x_0|<\\delta$ 时 $|f(x)-A|<\\varepsilon$，则 $\\displaystyle\\lim_{x\\to x_0}f(x)=A$。",
        "intuition": "在 $x_0$ 附近（不必取 $x_0$），函数值可任意逼近 $A$。",
        "example": "证明 $\\lim_{x\\to 0}x^2=0$：取 $\\delta=\\sqrt\\varepsilon$。",
        "counterexample": "$\\lim_{x\\to 0}\\sin\\frac1x$ 不存在。",
        "formula": "\\lim_{x\\to x_0}f(x)=A\\Leftrightarrow\\forall\\varepsilon>0,\\exists\\delta>0,\\ 0<|x-x_0|<\\delta\\Rightarrow|f(x)-A|<\\varepsilon"
      },
      {
        "name": "单侧极限",
        "definition": "$\\displaystyle\\lim_{x\\to x_0^-}f(x)=A_1$，$\\displaystyle\\lim_{x\\to x_0^+}f(x)=A_2$；极限存在 $\\Leftrightarrow$ 左右极限存在且相等。",
        "intuition": "从左侧或右侧逼近时函数的趋势可能不同。",
        "example": "$\\lim_{x\\to 0^+}\\ln x=-\\infty$；$\\lim_{x\\to 0}|x|/x$ 左右极限为 $\\pm1$。",
        "counterexample": "左右极限不等则极限不存在。"
      }
    ],
    "keyPoints": [
      "$\\varepsilon$-$\\delta$ 证明核心：由 $|f(x)-A|<\\varepsilon$ 反推 $|x-x_0|<\\delta$",
      "极限与 $f(x_0)$ 是否定义无关",
      "无穷远处极限用 $|x|>M$ 表述"
    ],
    "typicalProblems": [
      {
        "question": "用定义证明 $\\displaystyle\\lim_{x\\to 2}(3x-1)=5$。",
        "approach": "估计 $|3x-1-5|=3|x-2|$，取 $\\delta=\\varepsilon/3$。",
        "solution": "当 $|x-2|<\\delta=\\varepsilon/3$ 时 $|3x-6|<\\varepsilon$。"
      },
      {
        "question": "讨论 $\\displaystyle\\lim_{x\\to 0}\\frac{|x|}{x}$。",
        "approach": "分别求左右极限。",
        "solution": "左极限 $-1$，右极限 $1$，不相等，极限不存在。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "证明时取 $\\delta$ 依赖 $x$ 而非仅依赖 $\\varepsilon$",
        "reason": "应说明对任意 $\\varepsilon$ 存在相应 $\\delta$"
      },
      {
        "mistake": "认为必须 $f(x_0)$ 有定义才有极限",
        "reason": "极限只关心趋近过程"
      }
    ]
  },
  "uni-calc-up-c1-s4": {
    "summary": "掌握无穷小与无穷大的定义、关系及阶的比较，为洛必达与泰勒展开铺垫。",
    "readingTimeMinutes": 20,
    "concepts": [
      {
        "name": "无穷小",
        "definition": "若 $\\displaystyle\\lim f(x)=0$，则 $f(x)$ 为该过程下的无穷小。",
        "intuition": "趋于零的量；有限个无穷小之和仍是无穷小（同过程）。",
        "example": "$x\\to 0$ 时 $x,\\ x^2,\\ \\sin x$ 均为无穷小。",
        "counterexample": "无界量不一定是无穷小，如 $\\sin(1/x)$。",
        "formula": "\\lim f(x)=0\\Rightarrow f(x)=o(1)"
      },
      {
        "name": "无穷大",
        "definition": "若 $\\forall M>0,\\ \\exists\\delta>0$（或 $X>0$），当 $0<|x-x_0|<\\delta$（或 $|x|>X$）时 $|f(x)|>M$，则 $f(x)$ 为无穷大。",
        "intuition": "绝对值可超过任意给定界。",
        "example": "$x\\to 0^+$ 时 $1/x\\to+\\infty$。",
        "counterexample": "振荡无极限的函数不是无穷大。",
        "formula": "\\lim|f|=+\\infty"
      }
    ],
    "keyPoints": [
      "无穷小与无穷大互为倒数（非零无穷小）",
      "高阶无穷小 $\\alpha=o(\\beta)$ 当 $\\alpha/\\beta\\to 0$",
      "有限极限 $\\Leftrightarrow$ 无穷小形式：$f=A+\\alpha$"
    ],
    "formulas": [
      "\\alpha=o(\\beta)\\Leftrightarrow\\lim\\frac\\alpha\\beta=0",
      "f\\sim g\\Leftrightarrow\\lim\\frac f g=1"
    ],
    "typicalProblems": [
      {
        "question": "$x\\to 0$ 时比较 $x$ 与 $\\sin x$ 的阶。",
        "approach": "计算 $\\lim\\sin x/x$。",
        "solution": "$\\lim\\sin x/x=1$，故 $\\sin x\\sim x$，同阶无穷小。"
      },
      {
        "question": "证明 $x\\to+\\infty$ 时 $\\ln x$ 是无穷大但比 $x^\\alpha$（$\\alpha>0$）慢。",
        "approach": "比较 $\\ln x/x^\\alpha$ 的极限。",
        "solution": "$\\lim_{x\\to+\\infty}\\frac{\\ln x}{x^\\alpha}=0$，故 $\\ln x=o(x^\\alpha)$。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "把有界振荡函数当无穷大",
        "reason": "如 $\\sin x$ 有界"
      },
      {
        "mistake": "忽略过程",
        "reason": "同一函数在不同趋向下阶不同"
      }
    ]
  },
  "uni-calc-up-c1-s5": {
    "summary": "熟练运用极限四则运算法则与复合极限法则，注意各极限存在的条件。",
    "readingTimeMinutes": 20,
    "concepts": [
      {
        "name": "四则运算法则",
        "definition": "若 $\\lim f=A,\\ \\lim g=B$，则 $\\lim(f\\pm g)=A\\pm B$，$\\lim(fg)=AB$，$\\lim(f/g)=A/B$（$B\\neq 0$）。",
        "intuition": "极限可分配到和、差、积、商（分母极限非零）。",
        "example": "$\\lim(x^2+\\sin x)=\\lim x^2+\\lim\\sin x$（各自存在时）。",
        "counterexample": "不能对 $\\infty-\\infty$ 或 $0\\cdot\\infty$ 直接套用。"
      },
      {
        "name": "复合极限法则",
        "definition": "若 $\\lim_{x\\to x_0}g(x)=u_0$ 且在 $u_0$ 某去心邻域内 $\\lim_{u\\to u_0}f(u)=A$，且 $g(x)\\neq u_0$，则 $\\lim_{x\\to x_0}f(g(x))=A$。",
        "intuition": "外层极限在内层极限值处取值。",
        "example": "$\\lim_{x\\to 0}\\sin(x^2)=0$。",
        "counterexample": "若外层在 $u_0$ 无极限则不能直接代入。"
      }
    ],
    "keyPoints": [
      "使用法则前必须验证各因子的极限存在",
      "$\\frac00$、$\\frac\\infty\\infty$ 需变形后再算",
      "数列极限法则与函数极限类似"
    ],
    "typicalProblems": [
      {
        "question": "求 $\\displaystyle\\lim_{x\\to 1}\\frac{x^2-1}{x-1}$。",
        "approach": "因式分解或洛必达前先约分。",
        "solution": "$\\frac{(x-1)(x+1)}{x-1}=x+1\\to 2$。"
      },
      {
        "question": "求 $\\displaystyle\\lim_{x\\to 0}\\frac{\\sqrt{1+x}-1}{x}$。",
        "approach": "有理化分子。",
        "solution": "分子乘共轭得 $\\frac1{\\sqrt{1+x}+1}\\to\\frac12$。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "对不存在极限的项强行拆分",
        "reason": "如 $\\lim(\\sin x/x + \\sin(1/x))$"
      },
      {
        "mistake": "复合法则忽略 $g(x)\\neq u_0$",
        "reason": "条件不满足时结论可能错"
      }
    ]
  },
  "uni-calc-up-c1-s6": {
    "summary": "掌握夹逼准则与单调有界准则，熟记两个重要极限 $\\lim\\frac{\\sin x}{x}=1$ 与 $\\lim(1+\\frac1n)^n=e$。",
    "readingTimeMinutes": 20,
    "concepts": [
      {
        "name": "夹逼准则",
        "definition": "若 $g(x)\\leq f(x)\\leq h(x)$ 且 $\\lim g=\\lim h=A$，则 $\\lim f=A$。",
        "intuition": "被夹在中间的两个量同极限，中间量必同极限。",
        "example": "证明 $\\lim\\frac{\\sin x}{x}=1$ 用面积不等式夹逼。",
        "counterexample": "夹逼方向错误或极限不等则无效。",
        "formula": "g\\leq f\\leq h,\\ \\lim g=\\lim h=A\\Rightarrow\\lim f=A"
      },
      {
        "name": "重要极限",
        "definition": "$\\displaystyle\\lim_{x\\to 0}\\frac{\\sin x}{x}=1$；$\\displaystyle\\lim_{n\\to\\infty}(1+\\frac1n)^n=e=\\displaystyle\\lim_{x\\to 0}(1+x)^{1/x}$。",
        "intuition": "第一个联系弧度制三角函数；第二个定义自然常数 $e$。",
        "example": "$\\lim\\frac{\\tan x}{x}=1$；$\\lim(1+\\frac2n)^n=e^2$。",
        "counterexample": "不能随意替换：需变量同时趋于 0 或 $\\infty$ 且形式匹配。"
      }
    ],
    "keyPoints": [
      "夹逼多用于振荡或有界因子",
      "重要极限可推广：$\\sin\\alpha\\sim\\alpha$，$(1+\\alpha)^{1/\\alpha}\\to e$",
      "单调有界数列必收敛"
    ],
    "formulas": [
      "\\lim_{x\\to 0}\\frac{\\sin x}{x}=1",
      "\\lim_{n\\to\\infty}(1+\\frac1n)^n=e"
    ],
    "typicalProblems": [
      {
        "question": "求 $\\displaystyle\\lim_{x\\to 0}\\frac{1-\\cos x}{x^2}$。",
        "approach": "用 $1-\\cos x=2\\sin^2(x/2)$ 或等价无穷小。",
        "solution": "$\\frac{1-\\cos x}{x^2}\\sim\\frac{x^2/2}{x^2}=\\frac12$。"
      },
      {
        "question": "求 $\\displaystyle\\lim_{n\\to\\infty}(1+\\frac{2}{n})^{3n}$。",
        "approach": "化为 $[(1+\\frac2n)^n]^3\\to e^3$。",
        "solution": "极限为 $e^3$。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "重要极限中指数与底数不匹配",
        "reason": "需整体凑 $(1+\\alpha)^{1/\\alpha}$ 形式"
      },
      {
        "mistake": "夹逼时不证两边极限相等",
        "reason": "必须验证 $\\lim(g-h)=0$"
      }
    ]
  },
  "uni-calc-up-c1-s7": {
    "summary": "掌握无穷小的等价关系与替换法则，简化极限计算。",
    "readingTimeMinutes": 20,
    "concepts": [
      {
        "name": "等价无穷小",
        "definition": "$\\alpha\\sim\\beta$ 当 $\\displaystyle\\lim\\frac\\alpha\\beta=1$；常用：$\\sin x\\sim x$，$\\tan x\\sim x$，$1-\\cos x\\sim x^2/2$，$\\ln(1+x)\\sim x$，$e^x-1\\sim x$（$x\\to 0$）。",
        "intuition": "比值极限为 1 时可互相替换（乘除因子中）。",
        "example": "$\\lim\\frac{\\tan x-\\sin x}{x^3}=\\lim\\frac{\\sin x(\\frac1{\\cos x}-1)}{x^3}$。",
        "counterexample": "加减项中一般不能随意替换，需保留足够高阶。"
      },
      {
        "name": "替换定理",
        "definition": "若 $\\alpha\\sim\\alpha'$，$\\beta\\sim\\beta'$，则 $\\lim\\frac\\alpha\\beta=\\lim\\frac{\\alpha'}{\\beta'}$（在相应极限存在时）。",
        "intuition": "乘除结构下可用等价无穷小替换。",
        "example": "$\\lim\\frac{\\sin 3x}{\\tan 2x}=\\lim\\frac{3x}{2x}=\\frac32$。",
        "counterexample": "$\\lim\\frac{\\sin x-x}{x^3}$ 不能将 $\\sin x$ 直接换为 $x$ 得 0。"
      }
    ],
    "keyPoints": [
      "替换仅适用于乘除，加减需Taylor",
      "必须同一趋近过程 $x\\to 0$",
      "高阶无穷小在乘除中可忽略"
    ],
    "formulas": [
      "\\sin x\\sim x,\\ \\tan x\\sim x,\\ 1-\\cos x\\sim\\frac{x^2}{2}",
      "\\ln(1+x)\\sim x,\\ e^x-1\\sim x"
    ],
    "typicalProblems": [
      {
        "question": "求 $\\displaystyle\\lim_{x\\to 0}\\frac{\\sin 5x}{\\ln(1+2x)}$。",
        "approach": "分子分母分别等价替换。",
        "solution": "$\\frac{5x}{2x}=\\frac52$。"
      },
      {
        "question": "求 $\\displaystyle\\lim_{x\\to 0}\\frac{\\sqrt{1+x}-\\sqrt{1-x}}{x}$。",
        "approach": "有理化或用 $(1+x)^\\alpha-1\\sim\\alpha x$。",
        "solution": "分子 $\\sim x$，极限为 1。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "加减中直接等价替换导致错误",
        "reason": "如 $\\sin x-x\\sim 0$ 错"
      },
      {
        "mistake": "不同过程混用",
        "reason": "$x\\to\\infty$ 时需先换元"
      }
    ]
  },
  "uni-calc-up-c1-s8": {
    "summary": "严格定义连续与间断点类型，掌握初等函数连续性与讨论分段函数连续性的方法。",
    "readingTimeMinutes": 25,
    "concepts": [
      {
        "name": "连续",
        "definition": "$f$ 在 $x_0$ 连续 $\\Leftrightarrow$ $\\displaystyle\\lim_{x\\to x_0}f(x)=f(x_0)$，即极限存在且等于函数值。",
        "intuition": "图像在该点不断裂：极限值=函数值。",
        "example": "$f(x)=x^2$ 在 $\\mathbb{R}$ 上连续。",
        "counterexample": "有可去间断点时不连续。",
        "formula": "f\\text{ 在 }x_0\\text{ 连续}\\Leftrightarrow\\lim_{x\\to x_0}f(x)=f(x_0)"
      },
      {
        "name": "间断点分类",
        "definition": "第一类：左右极限都存在（可去、跳跃）；第二类：至少一侧极限不存在（无穷、振荡）。",
        "intuition": "可去间断可\"补定义\"变连续；跳跃无法单点修复。",
        "example": "$y=\\frac{\\sin x}{x}(x\\neq 0)$ 在 $x=0$ 为可去间断。",
        "counterexample": "把振荡型归为第一类是常见错误。"
      }
    ],
    "keyPoints": [
      "讨论分段函数连续性需算左右极限并与函数值比",
      "初等函数在定义域内连续",
      "间断点类型取决于左右极限存在性"
    ],
    "typicalProblems": [
      {
        "question": "讨论 $f(x)=\\begin{cases}x^2,&x\\leq 1\\\\2-x,&x>1\\end{cases}$ 在 $x=1$ 的连续性。",
        "approach": "求 $f(1)$、左极限、右极限。",
        "solution": "$f(1)=1$，左极限 1，右极限 1，连续。"
      },
      {
        "question": "求 $y=\\frac{x^2-1}{x-1}$ 的间断点并分类。",
        "approach": "无定义点 $x=1$，约分后极限为 2。",
        "solution": "可去间断点 $x=1$。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "只验极限存在不验等于函数值",
        "reason": "连续三要素缺一不可"
      },
      {
        "mistake": "第二类间断点细分错误",
        "reason": "需看是否为无穷或振荡"
      }
    ]
  },
  "uni-calc-up-c1-s9": {
    "summary": "连续函数的和、差、积、商（分母非零）仍连续；初等函数在其定义域内连续。",
    "readingTimeMinutes": 20,
    "concepts": [
      {
        "name": "连续函数运算",
        "definition": "若 $f,g$ 在 $x_0$ 连续，则 $f\\pm g$、$fg$、$f/g$（$g(x_0)\\neq 0$）在 $x_0$ 连续；$f\\circ g$ 在 $g(x_0)$ 连续且 $g(x_0)$ 在 $f$ 定义域内时连续。",
        "intuition": "连续类对四则与复合封闭。",
        "example": "$\\sin x+\\ln(1+x^2)$ 在 $(-1,+\\infty)$ 连续。",
        "counterexample": "复合时内层值域必须落在外层定义域。"
      },
      {
        "name": "初等函数连续性",
        "definition": "由基本初等函数经有限次四则与复合得到的函数，在其定义域内连续。",
        "intuition": "不必逐点证明，只需找定义域。",
        "example": "$\\tan x$ 在 $x\\neq\\pi/2+k\\pi$ 处连续。",
        "counterexample": "分段拼接处需单独验证。"
      }
    ],
    "keyPoints": [
      "先确定定义域再谈连续",
      "复合函数连续：内外层均连续",
      "有理函数在分母非零点连续"
    ],
    "typicalProblems": [
      {
        "question": "讨论 $f(x)=\\frac{\\sin x}{x}$ 在 $x=0$ 补充定义后的连续性。",
        "approach": "定义 $f(0)=1$，用重要极限。",
        "solution": "$\\lim_{x\\to 0}f(x)=1=f(0)$，连续。"
      },
      {
        "question": "求 $\\ln(\\sin x)$ 的连续区间。",
        "approach": "需 $\\sin x>0$。",
        "solution": "$(2k\\pi,(2k+1)\\pi)$，$k\\in\\mathbb{Z}$。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "忽略复合内层值域",
        "reason": "如 $\\ln(u)$ 需 $u>0$"
      },
      {
        "mistake": "认为初等函数处处连续",
        "reason": "只在定义域内"
      }
    ]
  },
  "uni-calc-up-c1-s10": {
    "summary": "掌握闭区间上连续函数的零点定理、介值定理与最值定理及其证明思路。",
    "readingTimeMinutes": 25,
    "concepts": [
      {
        "name": "最值定理",
        "definition": "若 $f\\in C[a,b]$，则 $f$ 在 $[a,b]$ 上必取得最大值与最小值。",
        "intuition": "闭区间上连续函数不会\"跑飞\"，必有界且能取到界。",
        "example": "$f(x)=x^2$ 在 $[0,1]$ 上 min=0，max=1。",
        "counterexample": "开区间上不一定有最值，如 $1/x$ 在 $(0,1)$。",
        "formula": "\\exists\\,\\xi,\\eta\\in[a,b],\\ f(\\xi)=\\min f,\\ f(\\eta)=\\max f"
      },
      {
        "name": "零点定理",
        "definition": "若 $f\\in C[a,b]$ 且 $f(a)f(b)<0$，则 $\\exists\\,c\\in(a,b)$ 使 $f(c)=0$。",
        "intuition": "连续曲线从负到正必过横轴。",
        "example": "证 $\\cos x=0$ 在 $(0,\\pi/2)$ 有根。",
        "counterexample": "需端点异号；$f(a)=f(b)=0$ 不能直接用。"
      }
    ],
    "keyPoints": [
      "介值定理：介于 $f(a)$ 与 $f(b)$ 的每个值都能取到",
      "零点定理是介值特例",
      "证明存在性常用不动点/介值"
    ],
    "formulas": [
      "f\\in C[a,b]\\Rightarrow f\\text{ 有界且取到最值}",
      "f(a)f(b)<0\\Rightarrow\\exists c\\in(a,b),\\ f(c)=0"
    ],
    "typicalProblems": [
      {
        "question": "证明方程 $x^3+x-1=0$ 在 $(0,1)$ 有唯一实根。",
        "approach": "令 $f(x)=x^3+x-1$，$f(0)=-1$，$f(1)=1$，用零点定理。",
        "solution": "$f$ 连续且严格增，由零点定理存在根，唯一性由单调性。"
      },
      {
        "question": "设 $f\\in C[0,1]$，$f(0)=f(1)$，证 $\\exists\\,c\\in[0,1/2]$ 使 $f(c)=f(c+1/2)$。",
        "approach": "构造 $g(x)=f(x)-f(x+1/2)$。",
        "solution": "$g(0)+g(1/2)=0$，由介值定理存在零点。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "在非闭或非连续区间用最值定理",
        "reason": "条件 $C[a,b]$ 不可省"
      },
      {
        "mistake": "零点定理要求严格异号",
        "reason": "$f(a)=0$ 时根在端点"
      }
    ]
  },
  "uni-calc-up-c2-s1": {
    "summary": "从变化率引入导数定义，理解可导与连续的关系，掌握导数的几何意义。",
    "readingTimeMinutes": 25,
    "concepts": [
      {
        "name": "导数定义",
        "definition": "若极限 $\\displaystyle f'(x_0)=\\lim_{\\Delta x\\to 0}\\frac{f(x_0+\\Delta x)-f(x_0)}{\\Delta x}$ 存在，则 $f$ 在 $x_0$ 可导，$f'(x_0)$ 为导数。",
        "intuition": "瞬时变化率：平均变化率在 $\\Delta x\\to 0$ 时的极限。",
        "example": "$f(x)=x^2$ 在任意点可导，$f'(x)=2x$。",
        "counterexample": "$f(x)=|x|$ 在 $x=0$ 不可导（左右导数不等）。",
        "formula": "f'(x_0)=\\lim_{h\\to 0}\\frac{f(x_0+h)-f(x_0)}h"
      },
      {
        "name": "可导与连续",
        "definition": "可导 $\\Rightarrow$ 连续；连续 $\\nRightarrow$ 可导。",
        "intuition": "可导意味着没有\"尖角\"或\"竖切\"；连续只要求不断裂。",
        "example": "$f(x)=x^2$ 可导故连续。",
        "counterexample": "$f(x)=\\sqrt{|x|}$ 在 0 连续但不可导。",
        "formula": "f'(x_0)\\text{ 存在 }\\Rightarrow\\lim_{x\\to x_0}f(x)=f(x_0)"
      }
    ],
    "keyPoints": [
      "导数=切线斜率",
      "用定义求导适用于分段点或抽象证明",
      "左导数 $f'_-(x_0)$ 与右导数 $f'_+(x_0)$ 均存在且相等才可导"
    ],
    "formulas": [
      "f'(x_0)=\\lim_{\\Delta x\\to 0}\\frac{\\Delta y}{\\Delta x}",
      "f'(x_0)=\\tan\\alpha\\text{（切线倾角）}"
    ],
    "typicalProblems": [
      {
        "question": "用定义求 $f(x)=x^2$ 在 $x=1$ 的导数。",
        "approach": "写差商 $\\frac{(1+h)^2-1}{h}=2+h\\to 2$。",
        "solution": "$f'(1)=2$。"
      },
      {
        "question": "讨论 $f(x)=|x-1|$ 在 $x=1$ 的可导性。",
        "approach": "分别求左右导数。",
        "solution": "左导 $-1$，右导 $1$，不可导。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "认为连续必可导",
        "reason": "尖点、竖切线处连续不可导"
      },
      {
        "mistake": "求导时忽略定义域",
        "reason": "如 $\\ln x$ 只在 $x>0$ 可导"
      }
    ]
  },
  "uni-calc-up-c2-s2": {
    "summary": "熟练运用基本求导公式、四则求导法则与链式法则（复合函数求导）。",
    "readingTimeMinutes": 20,
    "concepts": [
      {
        "name": "四则求导",
        "definition": "$(u\\pm v)'=u'\\pm v'$；$(uv)'=u'v+uv'$；$\\displaystyle\\left(\\frac uv\\right)'=\\frac{u'v-uv'}{v^2}$（$v\\neq 0$）。",
        "intuition": "积的导数不是导数的积；商的导数用\"上导下不导减上不导下导除下平方\"。",
        "example": "$(x^2\\sin x)'=2x\\sin x+x^2\\cos x$。",
        "counterexample": "$(fg)'\\neq f'g'$。"
      },
      {
        "name": "链式法则",
        "definition": "若 $y=f(u),\\ u=g(x)$ 均可导，则 $\\displaystyle\\frac{dy}{dx}=\\frac{dy}{du}\\cdot\\frac{du}{dx}=f'(g(x))g'(x)$。",
        "intuition": "复合函数求导：外导乘内导。",
        "example": "$\\frac{d}{dx}\\sin(x^2)=\\cos(x^2)\\cdot 2x$。",
        "counterexample": "漏乘内层导数是常见错误。",
        "formula": "\\frac d{dx}f(g(x))=f'(g(x))g'(x)"
      }
    ],
    "keyPoints": [
      "熟记 $(x^n)'=nx^{n-1}$、$(\\sin x)'=\\cos x$、$(e^x)'=e^x$、$(\\ln x)'=1/x$ 等",
      "多层复合逐层求导",
      "隐函数与参数方程另节讨论"
    ],
    "formulas": [
      "(uv)'=u'v+uv'",
      "(\\ln u)'=u'/u",
      "(e^u)'=u'e^u"
    ],
    "typicalProblems": [
      {
        "question": "求 $y=\\ln(1+x^2)+e^{\\sin x}$ 的导数。",
        "approach": "分别用链式法则。",
        "solution": "$y'=\\frac{2x}{1+x^2}+e^{\\sin x}\\cos x$。"
      },
      {
        "question": "求 $y=\\frac{x^2+1}{x-1}$ 的导数。",
        "approach": "用商法则或先化简。",
        "solution": "$y'=\\frac{(2x)(x-1)-(x^2+1)}{(x-1)^2}=\\frac{x^2-2x-1}{(x-1)^2}$。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "链式法则漏乘内导",
        "reason": "如 $(\\sin 2x)'=\\cos 2x$ 错，应为 $2\\cos 2x$"
      },
      {
        "mistake": "商法则分子顺序错",
        "reason": "应为 $u'v-uv'$"
      }
    ]
  },
  "uni-calc-up-c2-s3": {
    "summary": "掌握高阶导数的定义、莱布尼茨公式及常见函数的高阶导数规律。",
    "readingTimeMinutes": 20,
    "concepts": [
      {
        "name": "高阶导数",
        "definition": "$f''(x)=(f'(x)'$ 为二阶导数，依此类推 $f^{(n)}(x)$；表示变化率的变化率。",
        "intuition": "二阶导数反映凹凸与加速度。",
        "example": "$f(x)=x^4$ 则 $f^{(4)}(x)=24$，$f^{(5)}(x)=0$。",
        "counterexample": "并非所有函数有任意阶导数。"
      },
      {
        "name": "莱布尼茨公式",
        "definition": "$(uv)^{(n)}=\\sum_{k=0}^n C_n^k u^{(k)}v^{(n-k)}$，类似二项式展开。",
        "intuition": "两个函数乘积的 $n$ 阶导数展开。",
        "example": "$(x e^x)^{(n)}=n e^x+x e^x$（$u=x$ 高阶导数从某阶起为 0）。",
        "counterexample": "需 $u,v$ 均有 $n$ 阶导数。",
        "formula": "(uv)^{(n)}=\\sum_{k=0}^n\\binom nk u^{(k)}v^{(n-k)}"
      }
    ],
    "keyPoints": [
      "$(\\sin x)^{(n)}=\\sin(x+\\frac{n\\pi}2)$",
      "$(\\ln x)^{(n)}=(-1)^{n-1}(n-1)!/x^n$",
      "参数方程二阶导数需链式法则"
    ],
    "formulas": [
      "(\\sin x)^{(n)}=\\sin(x+\\frac{n\\pi}2)",
      "(uv)^{(n)}=\\sum_{k=0}^n\\binom nk u^{(k)}v^{(n-k)}"
    ],
    "typicalProblems": [
      {
        "question": "求 $y=\\sin 2x$ 的 $n$ 阶导数。",
        "approach": "逐次求导找规律。",
        "solution": "$y^{(n)}=2^n\\sin(2x+\\frac{n\\pi}2)$。"
      },
      {
        "question": "求 $y=x^2 e^x$ 的三阶导数。",
        "approach": "可用莱布尼茨公式。",
        "solution": "$y'''=e^x(x^2+6x+6)$。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "参数方程二阶导数直接对 $t$ 再求导",
        "reason": "需 $\\frac{d^2y}{dx^2}=\\frac{d}{dt}(\\frac{dy}{dx})/\\frac{dx}{dt}$"
      },
      {
        "mistake": "莱布尼茨公式组合数算错",
        "reason": "注意 $C_n^k$ 与求导阶对应"
      }
    ]
  },
  "uni-calc-up-c2-s4": {
    "summary": "掌握隐函数求导、参数方程求导及对数求导法。",
    "readingTimeMinutes": 20,
    "concepts": [
      {
        "name": "隐函数求导",
        "definition": "由 $F(x,y)=0$ 确定 $y=y(x)$，两边对 $x$ 求导，把 $y$ 视为 $x$ 的函数，解出 $y'$。",
        "intuition": "不必显式解出 $y$，直接对恒等式求导。",
        "example": "$x^2+y^2=1$ 求导得 $2x+2yy'=0$，$y'=-x/y$。",
        "counterexample": "需 $F_y\\neq 0$ 保证隐函数存在。"
      },
      {
        "name": "参数方程求导",
        "definition": "若 $x=\\varphi(t),\\ y=\\psi(t)$，则 $\\displaystyle\\frac{dy}{dx}=\\frac{\\psi'(t)}{\\varphi'(t)}$；二阶导 $\\displaystyle\\frac{d^2y}{dx^2}=\\frac{d}{dt}\\big(\\frac{dy}{dx}\\big)/\\varphi'(t)$。",
        "intuition": "消去参数 $t$ 的等价求导途径。",
        "example": "圆 $x=\\cos t,\\ y=\\sin t$ 则 $dy/dx=-\\cot t$。",
        "counterexample": "$\\varphi'(t)=0$ 处切线可能竖直。"
      }
    ],
    "keyPoints": [
      "对数求导法适用于 $y=f(x)^{g(x)}$ 型",
      "隐函数求导注意 $y'$ 的链式法则",
      "参数方程二阶导数公式勿忘除以 $x'(t)$"
    ],
    "formulas": [
      "\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}",
      "F(x,y)=0\\Rightarrow F_x+F_y y'=0"
    ],
    "typicalProblems": [
      {
        "question": "求由 $e^y+xy=e$ 确定的 $y'(0)$。",
        "approach": "代入 $x=0$ 得 $y=1$，两边求导。",
        "solution": "$e^y y'+y+xy'=0$，$y'(0)=-1/e$。"
      },
      {
        "question": "曲线 $x=t^2,\\ y=t^3$ 在 $t=1$ 的切线方程。",
        "approach": "求 $dy/dx|_{t=1}=3t/2t|_{t=1}=3/2$。",
        "solution": "切线 $y-1=\\frac32(x-1)$。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "隐函数求导忘记 $y$ 是 $x$ 的函数",
        "reason": "对 $y^2$ 求导应为 $2yy'$"
      },
      {
        "mistake": "参数二阶导直接 $\\psi''/\\varphi''$",
        "reason": "公式错误"
      }
    ]
  },
  "uni-calc-up-c2-s5": {
    "summary": "理解微分定义、可微与可导等价（一元），掌握微分形式不变性与近似计算。",
    "readingTimeMinutes": 20,
    "concepts": [
      {
        "name": "微分",
        "definition": "若 $\\Delta y=A\\Delta x+o(\\Delta x)$，则 $dy=A\\Delta x$ 为微分；可微 $\\Leftrightarrow$ 可导，$dy=f'(x)dx$。",
        "intuition": "微分是函数增量的线性主部，用于近似。",
        "example": "$d(x^2)=2x\\,dx$；$d(\\sin x)=\\cos x\\,dx$。",
        "counterexample": "不可导则不可微（一元情形）。",
        "formula": "dy=f'(x)dx"
      },
      {
        "name": "形式不变性",
        "definition": "无论 $u$ 是自变量还是中间变量，$dy=f'(u)du$ 形式相同。",
        "intuition": "复合函数微分可直接写 $du$ 形式。",
        "example": "$d(\\sin u)=\\cos u\\,du$ 对 $u=x^2$ 仍成立。",
        "counterexample": "形式不变性是一元特有简化。"
      }
    ],
    "keyPoints": [
      "$\\Delta y\\approx dy=f'(x_0)\\Delta x$ 用于近似",
      "微分四则与导数类似",
      "$dx=\\Delta x$ 当 $x$ 为自变量"
    ],
    "formulas": [
      "dy=f'(x)dx",
      "\\Delta y\\approx dy=f'(x_0)\\Delta x"
    ],
    "typicalProblems": [
      {
        "question": "求 $y=\\sqrt{1+x}$ 在 $x=0$ 处用微分近似 $\\sqrt{1.02}$。",
        "approach": "$dy=\\frac{dx}{2\\sqrt{1+x}}\\big|_{x=0}=0.01$。",
        "solution": "$\\sqrt{1.02}\\approx 1+0.01=1.01$。"
      },
      {
        "question": "验证 $d(uv)=v\\,du+u\\,dv$。",
        "approach": "由 $(uv)'=u'v+uv'$ 两边乘 $dx$。",
        "solution": "$d(uv)=(uv)'dx=u'v\\,dx+uv'dx=v\\,du+u\\,dv$。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "把 $\\Delta y$ 与 $dy$ 等同",
        "reason": "$\\Delta y=dy+o(\\Delta x)$"
      },
      {
        "mistake": "多元情形可微强于偏导存在",
        "reason": "一元可微=可导"
      }
    ]
  },
  "uni-calc-up-c3-s1": {
    "summary": "掌握罗尔、拉格朗日、柯西中值定理的条件与结论，理解证明中辅助函数的构造思想。",
    "readingTimeMinutes": 25,
    "concepts": [
      {
        "name": "罗尔定理",
        "definition": "若 $f\\in C[a,b]$、$(a,b)$ 内可导且 $f(a)=f(b)$，则 $\\exists\\,\\xi\\in(a,b)$ 使 $f'(\\xi)=0$。",
        "intuition": "光滑曲线两端同高，必有水平切线。",
        "example": "$f(x)=x^2-1$ 在 $[-1,1]$，$f'(0)=0$。",
        "counterexample": "缺少 $f(a)=f(b)$ 则结论不一定成立。",
        "formula": "f(a)=f(b)\\Rightarrow\\exists\\xi,\\ f'(\\xi)=0"
      },
      {
        "name": "拉格朗日中值定理",
        "definition": "若 $f\\in C[a,b]$、$(a,b)$ 内可导，则 $\\exists\\,\\xi\\in(a,b)$ 使 $\\displaystyle f'(\\xi)=\\frac{f(b)-f(a)}{b-a}$。",
        "intuition": "存在一点切线平行于割线。",
        "example": "估计 $|\\sin 1-\\sin 0|\\leq |\\cos\\xi|\\cdot 1\\leq 1$。",
        "counterexample": "端点不可导（如 $|x|$）时定理不适用。",
        "formula": "f(b)-f(a)=f'(\\xi)(b-a)"
      }
    ],
    "keyPoints": [
      "柯西中值：$\\frac{f(b)-f(a)}{g(b)-g(a)}=\\frac{f'(\\xi)}{g'(\\xi)}$",
      "证明常构造 $\\varphi(x)=f(x)-kx$",
      "中值定理是单调性、不等式证明的核心工具"
    ],
    "formulas": [
      "f(b)-f(a)=f'(\\xi)(b-a)",
      "\\frac{f(b)-f(a)}{g(b)-g(a)}=\\frac{f'(\\xi)}{g'(\\xi)}"
    ],
    "typicalProblems": [
      {
        "question": "证明 $|\\sin a-\\sin b|\\leq |a-b|$。",
        "approach": "对 $f(x)=\\sin x$ 用拉格朗日。",
        "solution": "$|\\cos\\xi|\\leq 1$ 即得。"
      },
      {
        "question": "设 $f(0)=0,\\ f(1)=1$，$f'\\geq 1$，证 $\\exists\\,x\\in(0,1)$ 使 $f(x)=x$。",
        "approach": "令 $g(x)=f(x)-x$，$g(0)=0,\\ g(1)=0$，罗尔定理。",
        "solution": "$\\exists\\,\\xi$ 使 $g'(\\xi)=0$ 即 $f'(\\xi)=1$。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "未验证闭区间连续、开区间可导",
        "reason": "条件缺一不可"
      },
      {
        "mistake": "罗尔定理中 $\\xi$ 不必唯一",
        "reason": "勿误认为只有一个"
      }
    ]
  },
  "uni-calc-up-c3-s2": {
    "summary": "熟练运用洛必达法则处理 $\\frac00$、$\\frac\\infty\\infty$ 型未定式，并掌握可化为此类型的其他未定式。",
    "readingTimeMinutes": 20,
    "concepts": [
      {
        "name": "洛必达法则（0/0）",
        "definition": "若 $\\lim f=\\lim g=0$，$g'\\neq 0$，$\\lim f'/g'$ 存在（或为 $\\infty$），则 $\\lim f/g=\\lim f'/g'$。",
        "intuition": "分子分母分别求导再取极限，而非整体求导。",
        "example": "$\\lim_{x\\to 0}\\frac{\\sin x}{x}=\\lim\\frac{\\cos x}{1}=1$。",
        "counterexample": "需验证 $\\frac00$ 型；$\\lim f'/g'$ 不存在时法则失效。"
      },
      {
        "name": "其他未定式",
        "definition": "$\\infty-\\infty$ 通分或提取主部；$0\\cdot\\infty$ 化为 $\\frac0\\infty$ 或 $\\frac\\infty\\infty$；$0^0,\\ 1^\\infty,\\ \\infty^0$ 取对数化为 $0\\cdot\\infty$。",
        "intuition": "先变形化为洛必达适用型。",
        "example": "$\\lim x\\ln x=\\lim\\frac{\\ln x}{1/x}=0$。",
        "counterexample": "未化为标准型直接用洛必达会错。"
      }
    ],
    "keyPoints": [
      "每次用洛必达前验证条件",
      "可多次使用直至得到确定值",
      "与等价无穷小结合可简化计算"
    ],
    "formulas": [
      "\\lim\\frac f g=\\lim\\frac{f'}{g'}\\ (\\frac00\\text{或}\\frac\\infty\\infty)",
      "\\ln y=x\\ln x\\text{ 处理幂指型}"
    ],
    "typicalProblems": [
      {
        "question": "求 $\\displaystyle\\lim_{x\\to 0}\\frac{e^x-1-x}{x^2}$。",
        "approach": "两次洛必达或泰勒。",
        "solution": "$\\lim\\frac{e^x-1}{2x}=\\lim\\frac{e^x}{2}=\\frac12$。"
      },
      {
        "question": "求 $\\displaystyle\\lim_{x\\to 0^+}x^x$。",
        "approach": "令 $y=x^x$，$\\ln y=x\\ln x\\to 0$。",
        "solution": "$y\\to e^0=1$。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "对非未定式用洛必达",
        "reason": "如 $\\lim\\frac{x+1}{x}=1$ 不必求导"
      },
      {
        "mistake": "$\\lim f'/g'$ 不存在就认为原极限不存在",
        "reason": "如 $\\lim\\frac{x+\\sin x}{x}$ 不能用洛必达得不存在"
      }
    ]
  },
  "uni-calc-up-c3-s3": {
    "summary": "掌握带佩亚诺余项与拉格朗日余项的泰勒公式，用于近似计算与极限、不等式证明。",
    "readingTimeMinutes": 25,
    "concepts": [
      {
        "name": "泰勒公式（拉格朗日余项）",
        "definition": "若 $f$ 在 $x_0$ 的某邻域有 $n+1$ 阶导数，则 $\\displaystyle f(x)=\\sum_{k=0}^n\\frac{f^{(k)}(x_0)}{k!}(x-x_0)^k+\\frac{f^{(n+1)}(\\xi)}{(n+1)!}(x-x_0)^{n+1}$。",
        "intuition": "用 $n$ 次多项式逼近函数，余项含未知 $\\xi$。",
        "example": "$e^x=1+x+\\frac{x^2}{2!}+\\cdots+\\frac{x^n}{n!}+R_n$。",
        "counterexample": "需 $n+1$ 阶导数存在。",
        "formula": "R_n=\\frac{f^{(n+1)}(\\xi)}{(n+1)!}(x-x_0)^{n+1}"
      },
      {
        "name": "麦克劳林公式",
        "definition": "$x_0=0$ 时的泰勒展开；常用：$\\sin x,\\ \\cos x,\\ e^x,\\ \\ln(1+x),\\ (1+x)^\\alpha$。",
        "intuition": "在零点附近的多项式近似。",
        "example": "$\\ln(1+x)=x-\\frac{x^2}{2}+\\frac{x^3}{3}+o(x^3)$。",
        "counterexample": "展开阶数需匹配问题精度。"
      }
    ],
    "keyPoints": [
      "佩亚诺余项 $R_n=o((x-x_0)^n)$ 用于极限",
      "拉格朗日余项用于误差估计",
      "展开到足够阶数再舍去高阶项"
    ],
    "formulas": [
      "e^x=\\sum_{k=0}^n\\frac{x^k}{k!}+R_n",
      "\\sin x=x-\\frac{x^3}{3!}+\\frac{x^5}{5!}+\\cdots"
    ],
    "typicalProblems": [
      {
        "question": "求 $\\displaystyle\\lim_{x\\to 0}\\frac{\\cos x-1+x^2/2}{x^4}$。",
        "approach": "泰勒展开 $\\cos x=1-x^2/2+x^4/24+o(x^4)$。",
        "solution": "分子 $=x^4/24+o(x^4)$，极限 $1/24$。"
      },
      {
        "question": "估计 $e^{0.1}$ 的误差（用 $n=2$ 麦克劳林）。",
        "approach": "$e^x\\approx 1+x+x^2/2$，$|R_2|\\leq e^{0.1}\\cdot 0.1^3/6$。",
        "solution": "$e^{0.1}\\approx 1.105$，误差 $<10^{-4}$ 量级。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "泰勒展开阶数不够",
        "reason": "极限分母 $x^4$ 需展开到 $x^4$"
      },
      {
        "mistake": "混淆 $o$ 与 $O$ 余项",
        "reason": "佩亚诺余项用于极限，拉格朗日用于估计"
      }
    ]
  },
  "uni-calc-up-c3-s4": {
    "summary": "利用导数判断函数单调性与曲线凹凸性，求拐点。",
    "readingTimeMinutes": 20,
    "concepts": [
      {
        "name": "单调性",
        "definition": "若 $f'(x)>0$ 在 $(a,b)$ 恒成立，则 $f$ 在 $(a,b)$ 严格单调增；$f'<0$ 则单调减。",
        "intuition": "导数符号决定函数升降。",
        "example": "$f(x)=x^3$ 在 $\\mathbb{R}$ 上 $f'=3x^2\\geq 0$，单调增。",
        "counterexample": "$f'\\geq 0$ 不能推出严格单调增（如常数）。",
        "formula": "f'>0\\Rightarrow f\\nearrow"
      },
      {
        "name": "凹凸性与拐点",
        "definition": "若 $f''>0$，曲线凹（下凸）；$f''<0$，曲线凸（下凹）。$f''$ 变号的点 $x_0$ 为拐点。",
        "intuition": "二阶导数反映弯曲方向。",
        "example": "$f(x)=x^3$ 在 $x=0$ 拐点。",
        "counterexample": "需 $f''$ 在 $x_0$ 两侧变号，仅 $f''(x_0)=0$ 不够。"
      }
    ],
    "keyPoints": [
      "求单调区间：解 $f'=0$ 得驻点，列表判符号",
      "拐点需 $f''$ 变号或三阶导非零",
      "可导函数极值点必为驻点（内点）"
    ],
    "formulas": [
      "f'>0\\Rightarrow f\\text{ 增}",
      "f''>0\\Rightarrow\\text{ 凹}"
    ],
    "typicalProblems": [
      {
        "question": "求 $f(x)=x^3-3x^2+1$ 的单调区间与拐点。",
        "approach": "求 $f'=3x(x-2)$，$f''=6(x-1)$。",
        "solution": "增：$(-\\infty,0)\\cup(2,+\\infty)$；减：$(0,2)$；拐点 $(1,-1)$。"
      },
      {
        "question": "证明 $x>0$ 时 $\\ln(1+x)<x$。",
        "approach": "令 $f(x)=x-\\ln(1+x)$，$f'=x/(1+x)>0$。",
        "solution": "$f(x)>f(0)=0$。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "$f''(x_0)=0$ 就判拐点",
        "reason": "还需变号"
      },
      {
        "mistake": "单调区间端点归属",
        "reason": "用开区间表述"
      }
    ]
  },
  "uni-calc-up-c3-s5": {
    "summary": "掌握极值的第一、第二充分条件，会求闭区间上连续函数的最大最小值。",
    "readingTimeMinutes": 20,
    "concepts": [
      {
        "name": "极值必要条件",
        "definition": "若 $f$ 在 $x_0$ 取极值且可导，则 $f'(x_0)=0$（费马定理）。",
        "intuition": "内点极值处切线水平（若可导）。",
        "example": "$f(x)=x^2$ 在 $x=0$ 极小，$f'(0)=0$。",
        "counterexample": "不可导点也可能极值，如 $|x|$ 在 0。"
      },
      {
        "name": "第二充分条件",
        "definition": "若 $f'(x_0)=0$ 且 $f''(x_0)>0$，则 $x_0$ 为极小点；$f''(x_0)<0$ 为极大点。",
        "intuition": "二阶导数符号判极值类型。",
        "example": "$f(x)=x^4$ 在 0 有 $f''(0)=0$，需更高阶或第一判别法。",
        "counterexample": "$f''(x_0)=0$ 时第二判别法失效。"
      }
    ],
    "keyPoints": [
      "闭区间最值：比较驻点、不可导点、端点函数值",
      "实际问题建立目标函数求最值",
      "唯一极值且实际问题必有最值则即所求"
    ],
    "formulas": [
      "f'(x_0)=0\\text{（可导极值必要条件）}",
      "f''(x_0)>0\\Rightarrow\\text{ 极小}"
    ],
    "typicalProblems": [
      {
        "question": "求 $f(x)=x^3-12x+1$ 在 $[-3,3]$ 上的最值。",
        "approach": "驻点 $x=\\pm 2$，算 $f(-3),f(-2),f(2),f(3)$。",
        "solution": "最大 $f(-2)=17$，最小 $f(2)=-15$。"
      },
      {
        "question": "矩形周长固定，求面积最大时的边长比。",
        "approach": "设边 $x,y$，$2(x+y)=L$，$S=xy=x(L/2-x)$。",
        "solution": "$x=L/4$ 时最大，正方形。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "只比较驻点忽略端点",
        "reason": "闭区间最值需全面比较"
      },
      {
        "mistake": "驻点都是极值点",
        "reason": "如 $x^3$ 在 0 非极值"
      }
    ]
  },
  "uni-calc-up-c3-s6": {
    "summary": "综合运用单调性、极值、凹凸性、渐近线描绘函数图形。",
    "readingTimeMinutes": 20,
    "concepts": [
      {
        "name": "渐近线",
        "definition": "铅直：$\\lim_{x\\to x_0}f(x)=\\infty$；水平：$\\lim_{x\\to\\pm\\infty}f(x)=b$；斜：$\\lim_{x\\to\\infty}[f(x)-(kx+b)]=0$。",
        "intuition": "曲线无限接近的直线。",
        "example": "$y=1/x$ 有铅直渐近 $x=0$、水平 $y=0$。",
        "counterexample": "同一方向最多一条斜/水平渐近线。"
      },
      {
        "name": "作图步骤",
        "definition": "定义域→奇偶/周期→$f'=0$ 与 $f''=0$ 点→单调与凹凸→极值与拐点→渐近线→描点。",
        "intuition": "系统化减少遗漏。",
        "example": "$y=\\frac{x^2}{x-1}$ 有斜渐近 $y=x+1$。",
        "counterexample": "忽略定义域间断会画错。"
      }
    ],
    "keyPoints": [
      "斜渐近线：$k=\\lim f/x,\\ b=\\lim(f-kx)$",
      "列表分析 $f'$、$f''$ 符号",
      "结合极值点与拐点描图"
    ],
    "typicalProblems": [
      {
        "question": "作 $f(x)=\\frac{x^2}{x-1}$ 的图形概要。",
        "approach": "求定义域、渐近线、导数。",
        "solution": "斜渐近 $y=x+1$；极值点 $(0,0)$ 极大、$(2,4)$ 极小。"
      },
      {
        "question": "求 $y=\\ln(1+x^2)$ 的凹凸区间。",
        "approach": "$y''=\\frac{2(1-x^2)}{(1+x^2)^2}$。",
        "solution": "凹：$(-1,1)$；凸：$(-\\infty,-1)\\cup(1,+\\infty)$。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "斜渐近线只算 $k$ 不算 $b$",
        "reason": "需验证 $\\lim(f-kx)=b$"
      },
      {
        "mistake": "漏掉铅直渐近线",
        "reason": "分母零点需检查"
      }
    ]
  },
  "uni-calc-up-c3-s7": {
    "summary": "掌握曲率与曲率半径的定义及计算公式，理解几何意义。",
    "readingTimeMinutes": 20,
    "concepts": [
      {
        "name": "曲率",
        "definition": "平面曲线 $y=f(x)$ 在点 $(x,y)$ 的曲率 $\\displaystyle\\kappa=\\frac{|y''|}{(1+y'^2)^{3/2}}$；参数式 $\\kappa=\\frac{|x'y''-y'x''|}{(x'^2+y'^2)^{3/2}}$。",
        "intuition": "弯曲程度：圆半径越小曲率越大。",
        "example": "圆 $x^2+y^2=R^2$ 的曲率 $\\kappa=1/R$。",
        "counterexample": "直线曲率为 0。",
        "formula": "\\kappa=\\frac{|y''|}{(1+y'^2)^{3/2}}"
      },
      {
        "name": "曲率半径",
        "definition": "$\\rho=1/\\kappa$（$\\kappa\\neq 0$）；密切圆半径等于曲率半径。",
        "intuition": "局部用圆近似曲线。",
        "example": "抛物线 $y=x^2$ 在 $(0,0)$ 处 $\\kappa=2$，$\\rho=1/2$。",
        "counterexample": "$\\kappa=0$ 处曲率半径无意义。"
      }
    ],
    "keyPoints": [
      "曲率圆：与曲线同切同向同曲率",
      "参数方程求 $\\kappa$ 用公式",
      "弧长参数下 $\\kappa=|d\\theta/ds|$"
    ],
    "formulas": [
      "\\kappa=\\frac{|y''|}{(1+y'^2)^{3/2}}",
      "\\rho=\\frac1\\kappa"
    ],
    "typicalProblems": [
      {
        "question": "求 $y=\\sin x$ 在 $x=0$ 的曲率。",
        "approach": "$y'=\\cos x,\\ y''=-\\sin x$，代入公式。",
        "solution": "$\\kappa=|{-\\sin 0}|/(1+\\cos^2 0)^{3/2}=0$（拐点处曲率为 0）。"
      },
      {
        "question": "求圆 $x=3\\cos t,\\ y=3\\sin t$ 的曲率。",
        "approach": "参数公式或直接 $\\kappa=1/R$。",
        "solution": "$\\kappa=1/3$。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "曲率公式分母漏 $(1+y'^2)^{3/2}$",
        "reason": "非弧长参数需完整公式"
      },
      {
        "mistake": "曲率与二阶导等同",
        "reason": "还依赖一阶导"
      }
    ]
  },
  "uni-calc-up-c3-s8": {
    "summary": "了解牛顿迭代法求方程近似根的原理与迭代格式。",
    "readingTimeMinutes": 20,
    "concepts": [
      {
        "name": "牛顿迭代法",
        "definition": "求 $f(x)=0$ 的根，迭代 $\\displaystyle x_{n+1}=x_n-\\frac{f(x_n)}{f'(x_n)}$（$f'(x_n)\\neq 0$）。",
        "intuition": "用切线代替曲线，逐步逼近根。",
        "example": "求 $\\sqrt{2}$：$f(x)=x^2-2$，$x_{n+1}=\\frac{x_n+2/x_n}{2}$。",
        "counterexample": "初值不好或 $f'=0$ 可能不收敛。",
        "formula": "x_{n+1}=x_n-f(x_n)/f'(x_n)"
      },
      {
        "name": "收敛条件（概要）",
        "definition": "若 $f$ 在根附近二阶连续可导，$f'(\\xi)\\neq 0$，且初值充分接近单根，则二次收敛。",
        "intuition": "接近根时误差平方级减小。",
        "example": "求 $\\sqrt{2}$ 从 $x_0=1.5$ 快速收敛。",
        "counterexample": "重根处收敛变慢。"
      }
    ],
    "keyPoints": [
      "几何意义：切线与 $x$ 轴交点",
      "每步需计算 $f(x_n)$ 与 $f'(x_n)$",
      "结合零点定理先确定根所在区间"
    ],
    "formulas": [
      "x_{n+1}=x_n-\\frac{f(x_n)}{f'(x_n)}"
    ],
    "typicalProblems": [
      {
        "question": "用牛顿法求 $\\sqrt{3}$（$f(x)=x^2-3$，$x_0=2$），算两步。",
        "approach": "代入 $x_{n+1}=(x_n+3/x_n)/2$。",
        "solution": "$x_1=1.75$，$x_2\\approx 1.73214$。"
      },
      {
        "question": "说明 $f(x)=x^3-x$ 在 $x=0$ 附近牛顿法为何不适用。",
        "approach": "根处 $f'(0)=-1\\neq 0$ 但有多根；初值不当可能收敛到其他根。",
        "solution": "需选初值使迭代进入正确分支。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "$f'(x_n)=0$ 仍迭代",
        "reason": "分母为零"
      },
      {
        "mistake": "认为一定收敛",
        "reason": "需初值接近根"
      }
    ]
  },
  "uni-calc-up-c4-s1": {
    "summary": "理解原函数与不定积分的概念，掌握基本积分公式与线性性质。",
    "readingTimeMinutes": 20,
    "concepts": [
      {
        "name": "原函数与不定积分",
        "definition": "若 $F'(x)=f(x)$，则 $F$ 为 $f$ 的原函数；全体原函数 $F(x)+C$ 记为 $\\int f(x)\\,dx$。",
        "intuition": "积分是微分的逆运算。",
        "example": "$\\int 2x\\,dx=x^2+C$。",
        "counterexample": "连续函数必有原函数，但原函数未必初等。",
        "formula": "\\int f(x)\\,dx=F(x)+C\\Leftrightarrow F'=f"
      },
      {
        "name": "基本积分表",
        "definition": "$\\int x^n dx=\\frac{x^{n+1}}{n+1}+C$（$n\\neq -1$）；$\\int\\frac{dx}{x}=\\ln|x|+C$；$\\int e^x dx=e^x+C$；$\\int\\sin x\\,dx=-\\cos x+C$ 等。",
        "intuition": "由求导公式反推。",
        "example": "$\\int\\cos x\\,dx=\\sin x+C$。",
        "counterexample": "注意绝对值：$\\ln|x|$。"
      }
    ],
    "keyPoints": [
      "$\\int kf\\,dx=k\\int f\\,dx$",
      "逐项积分：和的可积性",
      "检验：对结果求导应得被积函数"
    ],
    "formulas": [
      "\\int x^n dx=\\frac{x^{n+1}}{n+1}+C",
      "\\int f'(x)dx=f(x)+C"
    ],
    "typicalProblems": [
      {
        "question": "求 $\\int(3x^2-2/x+\\cos x)\\,dx$。",
        "approach": "逐项用基本公式。",
        "solution": "$x^3-2\\ln|x|+\\sin x+C$。"
      },
      {
        "question": "求 $\\int\\frac{1+x^2}{x}\\,dx$。",
        "approach": "拆成 $1/x+x$。",
        "solution": "$\\ln|x|+\\frac{x^2}{2}+C$。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "忘记积分常数 $C$",
        "reason": "不定积分是函数族"
      },
      {
        "mistake": "$\\int\\frac{dx}{x}=\\ln x+C$",
        "reason": "应为 $\\ln|x|+C$"
      }
    ]
  },
  "uni-calc-up-c4-s2": {
    "summary": "掌握第一类换元（凑微分）与第二类换元（三角代换、根式代换）积分法。",
    "readingTimeMinutes": 20,
    "concepts": [
      {
        "name": "第一类换元",
        "definition": "$\\int f(\\varphi(x))\\varphi'(x)\\,dx=\\int f(u)\\,du$（$u=\\varphi(x)$）。",
        "intuition": "识别被积函数为复合函数乘内函数导数。",
        "example": "$\\int 2x\\cos(x^2)dx=\\sin(x^2)+C$。",
        "counterexample": "凑微分方向错误导致积分变复杂。"
      },
      {
        "name": "第二类换元",
        "definition": "设 $x=\\varphi(t)$ 可导且 $\\varphi'\\neq 0$，$\\int f(x)dx=\\int f(\\varphi(t))\\varphi'(t)\\,dt$，积分后回代 $t$。",
        "intuition": "化简根式或分式。",
        "example": "$\\sqrt{a^2-x^2}$ 令 $x=a\\sin t$；$\\sqrt{x^2+a^2}$ 令 $x=a\\tan t$。",
        "counterexample": "回代 $t$ 需用原变量表示。"
      }
    ],
    "keyPoints": [
      "凑微分：先找内函数 $u$，再看是否差一个常数因子",
      "三角代换后利用 $\\sin^2+\\cos^2=1$",
      "分式有理化有时需第二类换元"
    ],
    "formulas": [
      "\\int f(\\varphi(x))\\varphi'(x)dx=\\int f(u)du",
      "x=a\\sin t\\text{ 处理 }\\sqrt{a^2-x^2}"
    ],
    "typicalProblems": [
      {
        "question": "求 $\\int x\\sqrt{1-x^2}\\,dx$。",
        "approach": "令 $u=1-x^2$，$du=-2x\\,dx$。",
        "solution": "$-\\frac13(1-x^2)^{3/2}+C$。"
      },
      {
        "question": "求 $\\int\\frac{dx}{\\sqrt{1+x^2}}$。",
        "approach": "令 $x=\\tan t$ 或公式 $\\ln(x+\\sqrt{1+x^2})+C$。",
        "solution": "$\\ln(x+\\sqrt{1+x^2})+C$。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "第二类换元忘记乘 $\\varphi'(t)$",
        "reason": "微分 $dx$ 必须替换"
      },
      {
        "mistake": "三角代换范围不当",
        "reason": "需保证 $x$ 与 $t$ 一一对应"
      }
    ]
  },
  "uni-calc-up-c4-s3": {
    "summary": "熟练运用分部积分公式 $\\int u\\,dv=uv-\\int v\\,du$，掌握 $u$ 的选取次序 LIATE。",
    "readingTimeMinutes": 20,
    "concepts": [
      {
        "name": "分部积分",
        "definition": "$\\int u\\,dv=uv-\\int v\\,du$；等价 $\\int u(x)v'(x)dx=u(x)v(x)-\\int v(x)u'(x)dx$。",
        "intuition": "把一个积分化为另一个（ hopefully 更简单）。",
        "example": "$\\int x e^x dx=x e^x-\\int e^x dx=x e^x-e^x+C$。",
        "counterexample": "选 $u,dv$ 不当可能循环或更复杂。",
        "formula": "\\int u\\,dv=uv-\\int v\\,du"
      },
      {
        "name": "LIATE 选 u",
        "definition": "优先选：Logarithm, Inverse trig, Algebraic, Trigonometric, Exponential 为 $u$。",
        "intuition": "前者求导后变简单。",
        "example": "$\\int x\\ln x\\,dx$ 取 $u=\\ln x$。",
        "counterexample": "有时需多次分部或组合换元。"
      }
    ],
    "keyPoints": [
      "$\\int e^x\\sin x\\,dx$ 需两次分部得递推",
      "定积分分部：代入上下限",
      "表格法可用于重复分部"
    ],
    "formulas": [
      "\\int u\\,dv=uv-\\int v\\,du",
      "\\int e^x\\sin x\\,dx=\\frac{e^x(\\sin x-\\cos x)}2+C"
    ],
    "typicalProblems": [
      {
        "question": "求 $\\int x^2 e^x\\,dx$。",
        "approach": "两次分部，$u=x^2$。",
        "solution": "$e^x(x^2-2x+2)+C$。"
      },
      {
        "question": "求 $\\int\\arctan x\\,dx$。",
        "approach": "$u=\\arctan x,\\ dv=dx$。",
        "solution": "$x\\arctan x-\\frac12\\ln(1+x^2)+C$。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "分部时 $v$ 取错导致 $\\int v\\,du$ 更复杂",
        "reason": "应预判"
      },
      {
        "mistake": "定积分分部忘记代入上下限",
        "reason": "$[uv]_a^b-\\int_a^b v\\,du$"
      }
    ]
  },
  "uni-calc-up-c4-s4": {
    "summary": "掌握有理函数积分：部分分式分解与递推公式。",
    "readingTimeMinutes": 20,
    "concepts": [
      {
        "name": "有理函数积分",
        "definition": "$R(x)=P(x)/Q(x)$，若 $\\deg P<\\deg Q$，可分解为部分分式后逐项积分。",
        "intuition": "真分式才能直接分解。",
        "example": "$\\frac{1}{x^2-1}=\\frac12(\\frac1{x-1}-\\frac1{x+1})$。",
        "counterexample": "假分式需先做多项式除法。"
      },
      {
        "name": "部分分式类型",
        "definition": "单根：$\\frac{A}{x-a}$；重根：$\\frac{A_1}{(x-a)^k}+\\cdots$；不可约二次：$\\frac{Ax+B}{x^2+px+q}$。",
        "intuition": "分母因式分解决定分解形式。",
        "example": "$\\int\\frac{dx}{x^2+1}=\\arctan x+C$。",
        "counterexample": "不可约二次因子需配方或递推。"
      }
    ],
    "keyPoints": [
      "先判假分式做除法",
      "待定系数法求常数",
      "部分分式后多为基本积分"
    ],
    "formulas": [
      "\\frac{P}{Q}=\\text{多项式}+\\sum\\frac{A_i}{(x-a_i)^{k_i}}",
      "\\int\\frac{dx}{x^2+a^2}=\\frac1a\\arctan\\frac xa+C"
    ],
    "typicalProblems": [
      {
        "question": "求 $\\int\\frac{2x+3}{x^2-x-2}\\,dx$。",
        "approach": "分解分母 $(x-2)(x+1)$。",
        "solution": "$\\ln|x-2|+2\\ln|x+1|+C$。"
      },
      {
        "question": "求 $\\int\\frac{dx}{x^2+4x+5}$。",
        "approach": "配方 $(x+2)^2+1$。",
        "solution": "$\\arctan(x+2)+C$。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "假分式直接部分分式",
        "reason": "应先除法"
      },
      {
        "mistake": "重根分解漏项",
        "reason": "重数为 $k$ 需 $k$ 项"
      }
    ]
  },
  "uni-calc-up-c4-s5": {
    "summary": "学会查积分表并验证结果，了解常见积分公式来源。",
    "readingTimeMinutes": 20,
    "concepts": [
      {
        "name": "积分表使用",
        "definition": "积分表按被积函数类型分类；使用时需通过换元、凑微分化为表内形式。",
        "intuition": "表是公式库，不是机械套入。",
        "example": "$\\int\\frac{dx}{\\sqrt{a^2-x^2}}=\\arcsin\\frac xa+C$ 查表后验证。",
        "counterexample": "直接套表忽略常数因子会错。"
      },
      {
        "name": "验证方法",
        "definition": "对积分结果求导，应等于被积函数（忽略常数 $C$）。",
        "intuition": "求导检验是可靠手段。",
        "example": "查得 $\\int\\tan x\\,dx=-\\ln|\\cos x|+C$，验证 $(-\\ln|\\cos x|)'=\\tan x$。",
        "counterexample": "仅查表不验证易抄错符号。"
      }
    ],
    "keyPoints": [
      "先化简、换元再查表",
      "注意公式中的 $a$、系数",
      "组合多个公式分步积分"
    ],
    "typicalProblems": [
      {
        "question": "用积分表求 $\\int\\frac{dx}{x\\sqrt{x^2-1}}$（$x>1$）。",
        "approach": "令 $u=\\sqrt{x^2-1}$ 或查反双曲/对数形式。",
        "solution": "$\\arccos\\frac1x+C$ 或 $\\ln|x+\\sqrt{x^2-1}|-\\ln x+C$（等价形式）。"
      },
      {
        "question": "求 $\\int\\sin^2 x\\,dx$。",
        "approach": "用倍角 $\\sin^2 x=\\frac{1-\\cos 2x}{2}$ 或查递推。",
        "solution": "$\\frac x2-\\frac{\\sin 2x}{4}+C$。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "查表时漏掉 $dx$ 中的因子",
        "reason": "换元后 $dx$ 变 $du$"
      },
      {
        "mistake": "不同表形式认为不等价",
        "reason": "差常数或恒等变形"
      }
    ]
  },
  "uni-calc-up-c5-s1": {
    "summary": "理解定积分的黎曼和定义、可积条件及几何意义（曲边梯形面积）。",
    "readingTimeMinutes": 25,
    "concepts": [
      {
        "name": "定积分定义",
        "definition": "设 $f$ 在 $[a,b]$ 上有界，分割 $[a,b]$，取 $\\xi_i$，黎曼和 $S=\\sum f(\\xi_i)\\Delta x_i$；若 $\\lim S$ 存在且与分割、取点无关，则 $f$ 可积，记 $\\int_a^b f(x)dx$。",
        "intuition": "无限细分下曲边梯形面积的极限。",
        "example": "$\\int_0^1 x\\,dx=\\frac12$。",
        "counterexample": "无界函数在有限区间可能不可积。",
        "formula": "\\int_a^b f(x)dx=\\lim\\sum f(\\xi_i)\\Delta x_i"
      },
      {
        "name": "可积充分条件",
        "definition": "连续函数可积；单调函数可积；有限个间断点的有界函数可积。",
        "intuition": "常见函数在闭区间上可积。",
        "example": "$|x|$ 在 $[-1,1]$ 可积。",
        "counterexample": "无穷间断如 $1/x$ 在含 0 区间不可积。"
      }
    ],
    "keyPoints": [
      "定积分是数，与变量字母无关",
      "线性性、区间可加性",
      "几何意义：代数和面积"
    ],
    "formulas": [
      "\\int_a^b f(x)dx=\\lim\\sum f(\\xi_i)\\Delta x_i",
      "S=\\int_a^b|f(x)|dx\\text{ 为面积}"
    ],
    "typicalProblems": [
      {
        "question": "用定义求 $\\int_0^1 x\\,dx$（等距分割）。",
        "approach": "取 $\\xi_i=\\frac i n$，$S=\\sum\\frac i{n^2}=\\frac{n(n+1)}{2n^2}\\to\\frac12$。",
        "solution": "$\\int_0^1 x\\,dx=\\frac12$。"
      },
      {
        "question": "说明 $f(x)=\\begin{cases}1,&x\\in\\mathbb{Q}\\\\0,&x\\notin\\mathbb{Q}\\end{cases}$ 在 $[0,1]$ 不可积。",
        "approach": "不同取点黎曼和极限不同。",
        "solution": "上、下和不相等，不可积。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "认为所有有界函数可积",
        "reason": "狄利克雷函数反例"
      },
      {
        "mistake": "定积分与不定积分混淆",
        "reason": "定积分是数值"
      }
    ]
  },
  "uni-calc-up-c5-s2": {
    "summary": "掌握积分上限函数与牛顿-莱布尼茨公式，建立微积分基本定理。",
    "readingTimeMinutes": 25,
    "concepts": [
      {
        "name": "积分上限函数",
        "definition": "$\\Phi(x)=\\int_a^x f(t)dt$，则 $\\Phi'(x)=f(x)$（$f$ 连续时）。",
        "intuition": "积分对上限求导得被积函数。",
        "example": "$\\frac d{dx}\\int_0^x e^{t^2}dt=e^{x^2}$。",
        "counterexample": "需 $f$ 连续；端点变限时用链式法则。",
        "formula": "\\Phi'(x)=f(x)"
      },
      {
        "name": "牛顿-莱布尼茨公式",
        "definition": "若 $F'=f$ 且 $f$ 在 $[a,b]$ 可积，则 $\\int_a^b f(x)dx=F(b)-F(a)=F(x)|_a^b$。",
        "intuition": "定积分=原函数在端点之差。",
        "example": "$\\int_0^\\pi\\sin x\\,dx=-\\cos x|_0^\\pi=2$。",
        "counterexample": "需 $f$ 连续或满足可积+原函数存在。"
      }
    ],
    "keyPoints": [
      "变限积分求导：$\\frac d{dx}\\int_{\\alpha(x)}^{\\beta(x)}f= f(\\beta)\\beta'-f(\\alpha)\\alpha'$",
      "NTF 是计算定积分的主要工具",
      "注意原函数选取"
    ],
    "formulas": [
      "\\int_a^b f(x)dx=F(b)-F(a)",
      "\\frac d{dx}\\int_a^x f(t)dt=f(x)"
    ],
    "typicalProblems": [
      {
        "question": "求 $\\frac d{dx}\\int_x^{x^2}\\ln t\\,dt$。",
        "approach": "变限公式。",
        "solution": "$2x\\ln(x^2)-\\ln x=x(2\\ln x-1)$。"
      },
      {
        "question": "求 $\\int_0^2|x-1|\\,dx$。",
        "approach": "分段写原函数。",
        "solution": "$\\int_0^1(1-x)dx+\\int_1^2(x-1)dx=1$。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "NTF 用于不可积函数",
        "reason": "需满足定理条件"
      },
      {
        "mistake": "变限求导忘记链式法则",
        "reason": "$\\beta(x)$ 复合"
      }
    ]
  },
  "uni-calc-up-c5-s3": {
    "summary": "定积分的换元法（须换限）与分部积分法。",
    "readingTimeMinutes": 20,
    "concepts": [
      {
        "name": "定积分换元",
        "definition": "令 $x=\\varphi(t)$，$\\int_a^b f(x)dx=\\int_\\alpha^\\beta f(\\varphi(t))\\varphi'(t)dt$，其中 $\\varphi(\\alpha)=a,\\ \\varphi(\\beta)=b$。",
        "intuition": "换元必换积分限，不必回代。",
        "example": "$\\int_0^1\\sqrt{1-x^2}dx$ 令 $x=\\sin t$，$t\\in[0,\\pi/2]$。",
        "counterexample": "新限对应错误会得负值或错值。"
      },
      {
        "name": "定积分分部",
        "definition": "$\\int_a^b u\\,dv=[uv]_a^b-\\int_a^b v\\,du$。",
        "intuition": "边界项必须代入上下限。",
        "example": "$\\int_0^1 x e^x dx=[x e^x]_0^1-\\int_0^1 e^x dx=e-1-(e-1)=0$？ 重算：$e-1-(e-1)=0$ 错，应为 $e-(e-1)=1$。",
        "counterexample": "边界项计算易错。"
      }
    ],
    "keyPoints": [
      "奇偶函数在对称区间：偶函数 $\\int_{-a}^a=2\\int_0^a$，奇函数积分为 0",
      "周期函数在一个周期上积分",
      "换元注意单调性保证限对应"
    ],
    "formulas": [
      "\\int_a^b f(x)dx=\\int_\\alpha^\\beta f(\\varphi(t))\\varphi'(t)dt",
      "\\int_a^b u\\,dv=[uv]_a^b-\\int_a^b v\\,du"
    ],
    "typicalProblems": [
      {
        "question": "求 $\\int_0^{\\pi/2}\\sin^2 x\\,dx$。",
        "approach": "倍角或递推。",
        "solution": "$\\frac\\pi4$。"
      },
      {
        "question": "求 $\\int_0^1\\arcsin x\\,dx$。",
        "approach": "分部 $u=\\arcsin x$。",
        "solution": "$\\frac\\pi4-\\frac12$。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "定积分换元不换限",
        "reason": "应直接用 $t$ 的限"
      },
      {
        "mistake": "分部边界项符号错",
        "reason": "注意 $[uv]_a^b=u(b)v(b)-u(a)v(a)$"
      }
    ]
  },
  "uni-calc-up-c5-s4": {
    "summary": "理解反常积分（无穷限与瑕积分）的收敛性定义及计算。",
    "readingTimeMinutes": 20,
    "concepts": [
      {
        "name": "无穷限反常积分",
        "definition": "$\\int_a^{+\\infty}f(x)dx=\\lim_{b\\to+\\infty}\\int_a^b f(x)dx$；收敛即极限存在有限。",
        "intuition": "无穷区间上的积分用极限定义。",
        "example": "$\\int_1^{+\\infty}\\frac{dx}{x^2}=1$ 收敛。",
        "counterexample": "$\\int_1^{+\\infty}\\frac{dx}{x}$ 发散。",
        "formula": "\\int_a^{+\\infty}f=\\lim_{b\\to+\\infty}\\int_a^b f"
      },
      {
        "name": "瑕积分",
        "definition": "若 $f$ 在 $x=b$ 无界，$\\int_a^b f=\\lim_{\\varepsilon\\to 0^+}\\int_a^{b-\\varepsilon}f$。",
        "intuition": "奇点处用极限绕过。",
        "example": "$\\int_0^1\\frac{dx}{\\sqrt x}=2$ 收敛。",
        "counterexample": "$\\int_0^1\\frac{dx}{x}$ 发散。"
      }
    ],
    "keyPoints": [
      "$p$-积分：$\\int_1^{+\\infty}\\frac{dx}{x^p}$ 当 $p>1$ 收敛",
      "比较审敛法判敛散",
      "瑕点判敛类似 $p<1$ 收敛"
    ],
    "formulas": [
      "\\int_1^{+\\infty}\\frac{dx}{x^p}\\text{ 收敛}\\Leftrightarrow p>1",
      "\\int_0^1\\frac{dx}{x^p}\\text{ 收敛}\\Leftrightarrow p<1"
    ],
    "typicalProblems": [
      {
        "question": "判断 $\\int_0^{+\\infty}e^{-x}dx$ 的敛散性并求值。",
        "approach": "直接求原函数。",
        "solution": "$[-e^{-x}]_0^{+\\infty}=1$，收敛。"
      },
      {
        "question": "判断 $\\int_0^1\\frac{dx}{x^2}$。",
        "approach": "瑕点在 0。",
        "solution": "$[-1/x]_\\varepsilon^1\\to+\\infty$，发散。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "瑕点未识别",
        "reason": "如 $\\int_{-1}^1\\frac{dx}{x^2}$ 在 0 无界"
      },
      {
        "mistake": "收敛积分必绝对收敛",
        "reason": "$\\int_0^{+\\infty}\\frac{\\sin x}{x}dx$ 条件收敛"
      }
    ]
  },
  "uni-calc-up-c6-s1": {
    "summary": "用定积分求平面图形面积、旋转体体积与平面曲线弧长。",
    "readingTimeMinutes": 20,
    "concepts": [
      {
        "name": "曲边梯形面积",
        "definition": "$S=\\int_a^b|f(x)-g(x)|dx$（$f\\geq g$ 则 $\\int(f-g)dx$）。",
        "intuition": "上曲线减下曲线积分。",
        "example": "圆 $x^2+y^2=1$ 第一象限面积 $\\int_0^1\\sqrt{1-x^2}dx=\\pi/4$。",
        "counterexample": "需确定上下边界。"
      },
      {
        "name": "旋转体体积",
        "definition": "绕 $x$ 轴：$V=\\pi\\int_a^b y^2 dx$（盘法）；绕 $y$ 轴：$V=2\\pi\\int_a^b xy\\,dx$（柱壳法）。",
        "intuition": "垂直于轴的截面为圆盘或柱壳。",
        "example": "$y=x^2$ 绕 $x$ 轴 $[0,1]$：$V=\\pi\\int_0^1 x^4 dx=\\pi/5$。",
        "counterexample": "轴与曲线关系决定公式。"
      }
    ],
    "keyPoints": [
      "极坐标面积 $S=\\frac12\\int_\\alpha^\\beta r^2 d\\theta$",
      "弧长 $L=\\int_a^b\\sqrt{1+y'^2}dx$",
      "对称性可简化积分"
    ],
    "formulas": [
      "S=\\int_a^b|f-g|dx",
      "V_x=\\pi\\int y^2 dx,\\ V_y=2\\pi\\int xy\\,dx"
    ],
    "typicalProblems": [
      {
        "question": "求 $y=x$ 与 $y=x^2$ 围成面积。",
        "approach": "交点 $0,1$，上 $y=x$。",
        "solution": "$\\int_0^1(x-x^2)dx=\\frac16$。"
      },
      {
        "question": "求 $y=\\sqrt x$ 绕 $x$ 轴 $[0,4]$ 旋转体体积。",
        "approach": "盘法 $V=\\pi\\int_0^4 x\\,dx$。",
        "solution": "$V=8\\pi$。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "面积积分忘记取绝对值或确定上下",
        "reason": "交叉处需分段"
      },
      {
        "mistake": "柱壳法 $2\\pi x y\\,dx$ 与盘法混用",
        "reason": "看清绕哪条轴"
      }
    ]
  },
  "uni-calc-up-c6-s2": {
    "summary": "用定积分解决变力做功、液体压力等物理问题。",
    "readingTimeMinutes": 20,
    "concepts": [
      {
        "name": "变力做功",
        "definition": "力 $F(x)$ 沿直线从 $a$ 到 $b$ 做功 $W=\\int_a^b F(x)dx$。",
        "intuition": "将力微元积分。",
        "example": "弹簧 $F=kx$，拉长 $s$：$W=\\frac12 ks^2$。",
        "counterexample": "力方向与位移一致才直接积分。"
      },
      {
        "name": "液体压力",
        "definition": "竖直平板 submerged，深度 $h$ 处压强 $p=\\rho gh$，压力 $P=\\int_a^b \\rho g h(y)\\,w(y)dy$（$w$ 为宽度）。",
        "intuition": "深度随位置变，压强随之变。",
        "example": "矩形池壁一侧压力对深度积分。",
        "counterexample": "坐标原点选在水面或池底影响 $h$ 表达式。"
      }
    ],
    "keyPoints": [
      "微元法：分割→近似→求和→取极限",
      "单位统一（SI）",
      "对称性简化"
    ],
    "formulas": [
      "W=\\int F\\,dx",
      "P=\\int \\rho g h\\,dA"
    ],
    "typicalProblems": [
      {
        "question": "将弹簧从自然长拉长 $0.1\\,\\text{m}$，$k=200\\,\\text{N/m}$，求做功。",
        "approach": "$W=\\int_0^{0.1}kx\\,dx$。",
        "solution": "$W=\\frac12\\cdot 200\\cdot 0.01=1\\,\\text{J}$。"
      },
      {
        "question": "半径 $R$ 竖直圆柱桶满水，求底面所受总压力（设水面与桶顶齐）。",
        "approach": "底面深度 $R$，$P=\\rho g R\\cdot\\pi R^2$。",
        "solution": "$P=\\rho g\\pi R^3$。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "做功积分力与位移方向不一致",
        "reason": "需投影"
      },
      {
        "mistake": "压力微元面积写错",
        "reason": "宽×高微元"
      }
    ]
  },
  "uni-calc-up-c7-s1": {
    "summary": "掌握微分方程的基本概念：阶、解、通解、特解、初值问题。",
    "readingTimeMinutes": 20,
    "concepts": [
      {
        "name": "微分方程",
        "definition": "含有未知函数及其导数的方程；最高阶导数的阶为方程的阶。",
        "intuition": "描述变化规律的方程。",
        "example": "$y'+y=0$ 一阶；$y''+y=0$ 二阶。",
        "counterexample": "偏微分方程含偏导，本节限常微分方程。"
      },
      {
        "name": "通解与特解",
        "definition": "通解含与阶数相同个数的任意常数；满足初值条件的解为特解。",
        "intuition": "常数由初始条件确定。",
        "example": "$y''+y=0$ 通解 $C_1\\cos x+C_2\\sin x$。",
        "counterexample": "特解需给定 $y(x_0),\\ y'(x_0)$ 等。"
      }
    ],
    "keyPoints": [
      "验证解：代入方程看恒成立",
      "初值问题解的存在唯一性（需满足李普希茨等条件）",
      "解的几何意义：积分曲线族"
    ],
    "typicalProblems": [
      {
        "question": "验证 $y=C e^{-x}$ 是 $y'+y=0$ 的通解。",
        "approach": "代入求导。",
        "solution": "$y'=-C e^{-x}$，$y'+y=0$ 成立。"
      },
      {
        "question": "求 $y'=2x$ 满足 $y(0)=1$ 的特解。",
        "approach": "积分 $y=x^2+C$，代入初值。",
        "solution": "$y=x^2+1$。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "通解任意常数个数不对",
        "reason": "二阶方程应有两个"
      },
      {
        "mistake": "未验证解的定义域",
        "reason": "如分母为零处无效"
      }
    ]
  },
  "uni-calc-up-c7-s2": {
    "summary": "掌握可分离变量方程 $\\frac{dy}{dx}=f(x)g(y)$ 的解法。",
    "readingTimeMinutes": 20,
    "concepts": [
      {
        "name": "可分离变量",
        "definition": "若方程可化为 $\\frac{dy}{g(y)}=f(x)dx$，两边积分得隐式通解。",
        "intuition": "将 $x,y$ 分到等式两侧再积分。",
        "example": "$y'=xy$ 化为 $\\frac{dy}{y}=x\\,dx$。",
        "counterexample": "$g(y)=0$ 的常数解可能丢失需单独检验。",
        "formula": "y'=f(x)g(y)\\Rightarrow\\int\\frac{dy}{g(y)}=\\int f(x)dx"
      },
      {
        "name": "齐次型（下节详述）",
        "definition": "可化为 $y'=\\varphi(y/x)$ 的方程用换元 $u=y/x$。",
        "intuition": "本节仅识别可分离型。",
        "example": "$y'=y^2$ 分离 $\\frac{dy}{y^2}=dx$。",
        "counterexample": "并非所有一阶方程可分离。"
      }
    ],
    "keyPoints": [
      "分离时注意 $g(y)=0$ 的特解",
      "积分后尽量解出 $y(x)$",
      "代入初值定 $C$"
    ],
    "formulas": [
      "\\int\\frac{dy}{g(y)}=\\int f(x)dx"
    ],
    "typicalProblems": [
      {
        "question": "求 $y'=y\\sin x$ 的通解。",
        "approach": "分离 $\\frac{dy}{y}=\\sin x\\,dx$。",
        "solution": "$\\ln|y|=-\\cos x+C$，$y=\\pm e^C e^{-\\cos x}$。"
      },
      {
        "question": "解 $y'=y^2,\\ y(0)=1$。",
        "approach": "分离积分。",
        "solution": "$y=1/(1-x)$，在 $x<1$ 有效。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "分离时除以 $y$ 丢解 $y=0$",
        "reason": "需讨论"
      },
      {
        "mistake": "积分常数合并错误",
        "reason": "$\\ln|y|=F(x)+C\\Rightarrow y=\\pm e^C e^{F(x)}$"
      }
    ]
  },
  "uni-calc-up-c7-s3": {
    "summary": "掌握齐次方程 $y'=\\varphi(y/x)$ 的解法（换元 $u=y/x$）。",
    "readingTimeMinutes": 20,
    "concepts": [
      {
        "name": "齐次方程",
        "definition": "$y'=\\varphi(y/x)$ 或 $M(x,y)dx+N(x,y)dy=0$ 且 $M,N$ 同次齐次函数。",
        "intuition": "右端只依赖 $y/x$ 比值。",
        "example": "$y'=\\frac{y}{x}+\\tan\\frac{y}{x}$ 令 $u=y/x$。",
        "counterexample": "与线性齐次方程不同，此处指变量齐次。"
      },
      {
        "name": "换元法",
        "definition": "令 $u=y/x$，$y=ux$，$y'=u+xu'$，代入化为 $u$ 的可分离方程。",
        "intuition": "降阶为一阶可分离。",
        "example": "$y'=\\frac{x+y}{x}=1+\\frac{y}{x}$，$u'=1/u$。",
        "counterexample": "换元后须回代 $u=y/x$。"
      }
    ],
    "keyPoints": [
      "识别 $\\varphi(y/x)$ 形式",
      "也可令 $u=x/y$ 视情形",
      "齐次函数次数判断"
    ],
    "formulas": [
      "u=y/x,\\ y'=u+xu'"
    ],
    "typicalProblems": [
      {
        "question": "求 $y'=\\frac{y}{x}+\\frac{x}{y}$（$x>0$）。",
        "approach": "令 $u=y/x$。",
        "solution": "$u+xu'=u+1/u$，$uu'=1/x$，$u^2=2\\ln|x|+C$，$y^2=2x^2\\ln|x|+Cx^2$。"
      },
      {
        "question": "求 $(x^2+y^2)dx-2xy\\,dy=0$。",
        "approach": "验证齐次，令 $y=ux$。",
        "solution": "化为可分离求 $u$。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "与 $y'+P(x)y=0$ 线性齐次混淆",
        "reason": "概念不同"
      },
      {
        "mistake": "换元后忘记 $y'=u+xu'$",
        "reason": "链式法则"
      }
    ]
  },
  "uni-calc-up-c7-s4": {
    "summary": "掌握一阶线性方程 $y'+P(x)y=Q(x)$ 及常数变易法、积分因子法。",
    "readingTimeMinutes": 20,
    "concepts": [
      {
        "name": "一阶线性方程",
        "definition": "标准形 $y'+P(x)y=Q(x)$；齐次 $Q=0$ 时 $y=Ce^{-\\int P dx}$。",
        "intuition": "未知函数及其导数均为一次。",
        "example": "$y'+y=e^x$ 用积分因子 $e^x$。",
        "counterexample": "须化为标准形再套公式。",
        "formula": "y'+Py=Q"
      },
      {
        "name": "通解公式",
        "definition": "$y=e^{-\\int P dx}\\left(\\int Q e^{\\int P dx}dx+C\\right)$。",
        "intuition": "积分因子 $\\mu=e^{\\int P dx}$ 使 $(\\mu y)'=\\mu Q$。",
        "example": "$y'+\\frac{y}{x}=x^2$ 得 $y=\\frac{x^3}{4}+C/x$。",
        "counterexample": "公式中积分常数处理要一致。"
      }
    ],
    "keyPoints": [
      "常数变易：齐次解 $y_h$ 中常数变 $C(x)$",
      "伯努利方程 $y'+Py=Qy^n$ 令 $u=y^{1-n}$",
      "初值代入定 $C$"
    ],
    "formulas": [
      "y=e^{-\\int P dx}\\left(\\int Q e^{\\int P dx}dx+C\\right)",
      "(\\mu y)'=\\mu Q,\\ \\mu=e^{\\int P dx}"
    ],
    "typicalProblems": [
      {
        "question": "求 $y'+2xy=4x$ 的通解。",
        "approach": "积分因子 $e^{x^2}$。",
        "solution": "$y=2+Ce^{-x^2}$。"
      },
      {
        "question": "求 $xy'+y=\\ln x$（$x>0$）的通解。",
        "approach": "化为 $y'+\\frac1x y=\\frac{\\ln x}{x}$。",
        "solution": "$y=\\frac{\\ln x}{2}-\\frac1{4}+\\frac{C}{x}$。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "未化为标准形 $y'+Py=Q$",
        "reason": "如 $xy'+y=Q$ 需除以 $x$"
      },
      {
        "mistake": "积分因子算错符号",
        "reason": "$\\mu=e^{\\int P dx}$"
      }
    ]
  },
  "uni-calc-up-c7-s5": {
    "summary": "掌握 $y''=f(x,y')$、$y''=f(y,y')$ 等可降阶高阶方程的解法。",
    "readingTimeMinutes": 20,
    "concepts": [
      {
        "name": "$y''=f(x,y')$",
        "definition": "令 $p=y'$，则 $p'=f(x,p)$ 降为一阶。",
        "intuition": "不显含 $y$ 的二阶方程。",
        "example": "$y''=y'+x$ 令 $p=y'$ 得 $p'=p+x$。",
        "counterexample": "降阶后需积分两次。"
      },
      {
        "name": "$y''=f(y,y')$",
        "definition": "令 $p=y'$，则 $y''=p\\frac{dp}{dy}$，化为 $p$ 关于 $y$ 的一阶方程。",
        "intuition": "不显含自变量 $x$。",
        "example": "$y''=y'^2/y$ 用 $p dp/dy$。",
        "counterexample": "需 $y'\\neq 0$ 分段讨论。"
      }
    ],
    "keyPoints": [
      "$y''=f(x)$ 直接积分两次",
      "初值条件逐步定常数",
      "降阶后方程类型决定解法"
    ],
    "formulas": [
      "y''=f(x,y')\\Rightarrow p=y'",
      "y''=f(y,y')\\Rightarrow y''=p\\frac{dp}{dy}"
    ],
    "typicalProblems": [
      {
        "question": "求 $y''=2x$ 满足 $y(0)=0,\\ y'(0)=1$ 的解。",
        "approach": "积分两次。",
        "solution": "$y'=x^2+1$，$y=\\frac{x^3}{3}+x$。"
      },
      {
        "question": "求 $y''=1+(y')^2$ 不显含 $y$。",
        "approach": "令 $p=y'$，$p'=1+p^2$。",
        "solution": "$p=\\tan(x+C_1)$，再积分得 $y$。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "$y''=f(y,y')$ 误令 $p=y'$ 得 $p'=f$",
        "reason": "应为 $p dp/dy$"
      },
      {
        "mistake": "积分常数过早合并",
        "reason": "每步积分保留常数"
      }
    ]
  },
  "uni-calc-up-c7-s6": {
    "summary": "理解高阶线性方程解的结构：齐次通解+非齐次特解，解的叠加性。",
    "readingTimeMinutes": 20,
    "concepts": [
      {
        "name": "线性方程",
        "definition": "$y^{(n)}+a_{n-1}(x)y^{(n-1)}+\\cdots+a_0(x)y=f(x)$；齐次 $f=0$，非齐次 $f\\neq 0$。",
        "intuition": "未知函数及其各阶导数均为一次。",
        "example": "$y''+y=\\sin x$ 非齐次。",
        "counterexample": "系数可变，本节结构对常系数也成立。"
      },
      {
        "name": "解的结构",
        "definition": "齐次 $n$ 阶方程通解 $y_h$ 含 $n$ 个线性无关解；非齐次通解 $y=y_h+y_p$，$y_p$ 为任一特解。",
        "intuition": "特解+齐次通解=全部解。",
        "example": "$y''+y=0$ 通解 $C_1\\cos x+C_2\\sin x$；加特解得非齐次通解。",
        "counterexample": "齐次解必须线性无关。"
      }
    ],
    "keyPoints": [
      "叠加：齐次解的线性组合仍为齐次解",
      "非齐次特解不唯一，差一个齐次解",
      "朗斯基判线性无关"
    ],
    "formulas": [
      "y=y_h+y_p",
      "W(y_1,\\ldots,y_n)\\neq 0\\Rightarrow\\text{ 线性无关}"
    ],
    "typicalProblems": [
      {
        "question": "已知 $y_1,y_2$ 是 $y''+p(x)y'+q(x)y=0$ 的两个解，$W=y_1y_2'-y_1'y_2$ 的意义？",
        "approach": "朗斯基行列式。",
        "solution": "$W$ 恒为零则相关；$W\\neq 0$ 则无关。"
      },
      {
        "question": "$y''+y=\\sin x$，已知齐次通解，如何求特解？",
        "approach": "待定系数或常数变易。",
        "solution": "设 $y_p=A\\sin x+B\\cos x$ 代入（需处理共振）。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "非齐次通解只写特解",
        "reason": "须加齐次通解"
      },
      {
        "mistake": "齐次解线性相关仍作基",
        "reason": "应选无关解"
      }
    ]
  },
  "uni-calc-up-c7-s7": {
    "summary": "掌握常系数齐次线性方程特征方程法。",
    "readingTimeMinutes": 20,
    "concepts": [
      {
        "name": "特征方程",
        "definition": "$y''+py'+qy=0$ 令 $r^2+pr+q=0$，根 $r_1,r_2$ 决定解的形式。",
        "intuition": "用 $e^{rx}$ 试探解。",
        "example": "$r^2+1=0$ 得 $r=\\pm i$，通解含 $\\cos,\\sin$。",
        "counterexample": "重根、共轭复根形式不同。"
      },
      {
        "name": "通解形式",
        "definition": "相异实根 $C_1 e^{r_1 x}+C_2 e^{r_2 x}$；重根 $(C_1+C_2 x)e^{rx}$；复根 $e^{\\alpha x}(C_1\\cos\\beta x+C_2\\sin\\beta x)$。",
        "intuition": "按根的类型选基。",
        "example": "$y''-3y'+2y=0$ 根 1,2。",
        "counterexample": "高阶方程按同样规则扩展。",
        "formula": "r^2+pr+q=0"
      }
    ],
    "keyPoints": [
      "写特征方程对应齐次方程",
      "复根成对出现",
      "重根多乘 $x$ 幂次"
    ],
    "formulas": [
      "r^2+pr+q=0",
      "r=\\alpha\\pm i\\beta\\Rightarrow e^{\\alpha x}(C_1\\cos\\beta x+C_2\\sin\\beta x)"
    ],
    "typicalProblems": [
      {
        "question": "求 $y''+4y'+4y=0$ 的通解。",
        "approach": "特征 $r^2+4r+4=0$，重根 $-2$。",
        "solution": "$y=(C_1+C_2 x)e^{-2x}$。"
      },
      {
        "question": "求 $y''+y=0$ 的通解。",
        "approach": "根 $\\pm i$。",
        "solution": "$y=C_1\\cos x+C_2\\sin x$。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "复根通解写成 $e^{ix}$ 未取实部",
        "reason": "应写三角函数形式"
      },
      {
        "mistake": "重根少乘 $x$",
        "reason": "应为 $(C_1+C_2 x)e^{rx}$"
      }
    ]
  },
  "uni-calc-up-c7-s8": {
    "summary": "掌握常系数非齐次方程待定系数法与常数变易法求特解。",
    "readingTimeMinutes": 20,
    "concepts": [
      {
        "name": "待定系数法",
        "definition": "若 $f(x)=P_m(x)e^{\\alpha x}$ 或 $P_m(x)e^{\\alpha x}\\cos/\\sin\\beta x$，设 $y_p$ 为同类形式乘 $x^k$（$k$ 为特征根重数）。",
        "intuition": "按右端形式猜特解再定系数。",
        "example": "$y''+y=\\sin x$ 设 $y_p=Ax\\cos x+Bx\\sin x$（共振）。",
        "counterexample": "右端不在标准族时需变易法。"
      },
      {
        "name": "共振",
        "definition": "若 $\\alpha$ 是特征根，特解设式乘 $x$；重根 $k$ 则乘 $x^k$。",
        "intuition": "否则代入会矛盾。",
        "example": "$y''+y=\\cos x$ 设 $y_p=x(A\\cos x+B\\sin x)$。",
        "counterexample": "漏乘 $x$ 无法定系数。"
      }
    ],
    "keyPoints": [
      "先求齐次通解",
      "待定系数代入原方程",
      "常数变易：$y_p=\\sum y_i\\int\\frac{W_i}{W}f\\,dx$"
    ],
    "formulas": [
      "y_p\\text{ 形式随 }f(x)\\text{ 与特征根而定}"
    ],
    "typicalProblems": [
      {
        "question": "求 $y''-2y'+y=x e^x$ 的通解。",
        "approach": "特征重根 1，设 $y_p=x^3(Ax+B)e^x$。",
        "solution": "齐次 $(C_1+C_2 x)e^x$，特解待定。"
      },
      {
        "question": "求 $y''+y=x$ 的通解。",
        "approach": "设 $y_p=Ax+B$。",
        "solution": "$y=C_1\\cos x+C_2\\sin x+x$。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "共振未乘 $x$",
        "reason": "特征根与指数因子相同"
      },
      {
        "mistake": "设式次数不够",
        "reason": "$P_m$ 为 $m$ 次多项式"
      }
    ]
  },
  "uni-calc-up-c7-s9": {
    "summary": "掌握欧拉方程 $x^2y''+pxy'+qy=0$ 的解法（令 $x=e^t$ 化为常系数）。",
    "readingTimeMinutes": 20,
    "concepts": [
      {
        "name": "欧拉方程",
        "definition": "$x^2y''+pxy'+qy=0$（$x>0$），令 $x=e^t$ 化为常系数齐次方程。",
        "intuition": "变系数但可化为常系数。",
        "example": "$x^2y''+xy'-y=0$ 令 $t=\\ln x$。",
        "counterexample": "需 $x>0$ 或分 $x<0$ 讨论。"
      },
      {
        "name": "降阶后特征方程",
        "definition": "设 $y=x^r$ 直接得 $r(r-1)+pr+q=0$（指标方程）。",
        "intuition": "幂函数解 $y=x^r$。",
        "example": "重根时加 $\\ln x$ 因子。",
        "counterexample": "与常系数特征法类似。",
        "formula": "r(r-1)+pr+q=0"
      }
    ],
    "keyPoints": [
      "可直接设 $y=x^r$ 求指标方程",
      "复根、重根形式同常系数（用 $\\ln x$ 代替 $x$）",
      "$x=e^t$ 换元理解"
    ],
    "formulas": [
      "x=e^t\\text{ 化欧拉方程为常系数}",
      "r(r-1)+pr+q=0"
    ],
    "typicalProblems": [
      {
        "question": "求 $x^2y''-2xy'+2y=0$（$x>0$）的通解。",
        "approach": "设 $y=x^r$，$r(r-1)-2r+2=0$。",
        "solution": "$r=1,2$，$y=C_1 x+C_2 x^2$。"
      },
      {
        "question": "求 $x^2y''+xy'+y=0$ 的通解。",
        "approach": "指标 $r(r-1)+r+1=0$，$r^2+1=0$。",
        "solution": "$y=C_1\\cos\\ln x+C_2\\sin\\ln x$。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "$x<0$ 直接用 $x^r$",
        "reason": "需令 $x=-e^t$ 或分域"
      },
      {
        "mistake": "重根形式错误",
        "reason": "应为 $x^r(C_1+C_2\\ln x)$"
      }
    ]
  },
  "uni-calc-up-c7-s10": {
    "summary": "了解常系数线性微分方程组的矩阵指数法或消元法求解。",
    "readingTimeMinutes": 20,
    "concepts": [
      {
        "name": "一阶方程组",
        "definition": "$\\mathbf y'=A\\mathbf y+\\mathbf f$，$\\mathbf y=(y_1,\\ldots,y_n)^T$，$A$ 常系数矩阵。",
        "intuition": "多个未知函数联立。",
        "example": "$y_1'=y_2,\\ y_2'=-y_1$ 即 $y''+y=0$ 化为一阶组。",
        "counterexample": "变系数组需其他方法。"
      },
      {
        "name": "特征值法",
        "definition": "齐次 $\\mathbf y'=A\\mathbf y$：求 $A$ 特征值 $\\lambda$、特征向量 $\\mathbf v$，得解 $e^{\\lambda t}\\mathbf v$；实部虚部分离。",
        "intuition": "矩阵对角化求基解。",
        "example": "$A=\\begin{pmatrix}0&1\\\\-1&0\\end{pmatrix}$ 特征值 $\\pm i$。",
        "counterexample": "不可对角化需 Jordan 型。"
      }
    ],
    "keyPoints": [
      "化为标准一阶组",
      "特征值实/复/重根分别处理",
      "非齐次：待定或变易"
    ],
    "formulas": [
      "\\mathbf y'=A\\mathbf y",
      "\\mathbf y=\\sum C_i e^{\\lambda_i t}\\mathbf v_i"
    ],
    "typicalProblems": [
      {
        "question": "解 $\\begin{cases}y_1'=y_2\\\\ y_2'=y_1\\end{cases}$。",
        "approach": "$A=\\begin{pmatrix}0&1\\\\1&0\\end{pmatrix}$，特征值 $\\pm1$。",
        "solution": "$y_1=C_1 e^t+C_2 e^{-t}$，$y_2=C_1 e^t-C_2 e^{-t}$。"
      },
      {
        "question": "将 $y''+2y'+y=0$ 化为一阶组。",
        "approach": "令 $y_1=y,\\ y_2=y'$。",
        "solution": "$y_1'=y_2,\\ y_2'=-2y_2-y_1$。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "复特征值未取实解",
        "reason": "应组合成实函数"
      },
      {
        "mistake": "特征向量计算错误",
        "reason": "验证 $A\\mathbf v=\\lambda\\mathbf v$"
      }
    ]
  },
  "uni-calc-down-c8-s1": {
    "summary": "掌握空间向量的坐标表示、模、方向余弦及线性运算。",
    "readingTimeMinutes": 20,
    "concepts": [
      {
        "name": "空间向量",
        "definition": "$\\vec r=(x,y,z)=x\\vec i+y\\vec j+z\\vec k$；模 $|\\vec r|=\\sqrt{x^2+y^2+z^2}$。",
        "intuition": "既有大小又有方向的量。",
        "example": "$\\vec a=(1,2,2)$，$|\\vec a|=3$。",
        "counterexample": "零向量无确定方向。",
        "formula": "|\\vec r|=\\sqrt{x^2+y^2+z^2}"
      },
      {
        "name": "方向余弦",
        "definition": "$\\cos\\alpha=x/|\\vec r|,\\ \\cos\\beta=y/|\\vec r|,\\ \\cos\\gamma=z/|\\vec r|$，满足 $\\cos^2\\alpha+\\cos^2\\beta+\\cos^2\\gamma=1$。",
        "intuition": "向量与坐标轴夹角的余弦。",
        "example": "单位向量方向余弦即坐标。",
        "counterexample": "方向角与方向余弦一一对应（非零向量）。"
      }
    ],
    "keyPoints": [
      "向量加减对应坐标加减",
      "数乘 $k\\vec a$ 各分量乘 $k$",
      "平行：坐标成比例"
    ],
    "formulas": [
      "\\vec a\\pm\\vec b=(x_1\\pm x_2,y_1\\pm y_2,z_1\\pm z_2)",
      "\\cos^2\\alpha+\\cos^2\\beta+\\cos^2\\gamma=1"
    ],
    "typicalProblems": [
      {
        "question": "设 $|\\vec a|=2,\\ |\\vec b|=\\sqrt2$，夹角 $\\pi/4$，求 $|\\vec a+2\\vec b|$。",
        "approach": "展开 $|\\vec a+2\\vec b|^2$。",
        "solution": "$=4+8+8=20$，模 $2\\sqrt5$。"
      },
      {
        "question": "求与 $\\vec a=(2,-1,2)$ 同向的单位向量。",
        "approach": "除以模。",
        "solution": "$\\vec e=\\frac13(2,-1,2)$。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "向量模与坐标混淆",
        "reason": "模是标量"
      },
      {
        "mistake": "方向余弦不满足平方和为1",
        "reason": "计算错误"
      }
    ]
  },
  "uni-calc-down-c8-s2": {
    "summary": "掌握数量积、向量积、混合积的定义、坐标公式及几何应用。",
    "readingTimeMinutes": 20,
    "concepts": [
      {
        "name": "数量积",
        "definition": "$\\vec a\\cdot\\vec b=|\\vec a||\\vec b|\\cos\\theta=x_1x_2+y_1y_2+z_1z_2$；$\\vec a\\perp\\vec b\\Leftrightarrow\\vec a\\cdot\\vec b=0$。",
        "intuition": "结果是标量；可求夹角、投影。",
        "example": "功 $W=\\vec F\\cdot\\vec s$。",
        "counterexample": "数量积无结合律 $(\\vec a\\cdot\\vec b)\\vec c\\neq\\vec a\\cdot(\\vec b\\cdot\\vec c)$。"
      },
      {
        "name": "向量积",
        "definition": "$\\vec a\\times\\vec b$ 模 $|\\vec a||\\vec b|\\sin\\theta$，方向右手法则；$\\vec a\\parallel\\vec b\\Leftrightarrow\\vec a\\times\\vec b=\\vec 0$。",
        "intuition": "结果是向量，垂直于 $\\vec a,\\vec b$ 张成平面。",
        "example": "面积 $S=\\frac12|\\vec a\\times\\vec b|$。",
        "counterexample": "反交换 $\\vec a\\times\\vec b=-\\vec b\\times\\vec a$。",
        "formula": "\\vec a\\times\\vec b=\\begin{vmatrix}\\vec i&\\vec j&\\vec k\\\\x_1&y_1&z_1\\\\x_2&y_2&z_2\\end{vmatrix}"
      }
    ],
    "keyPoints": [
      "混合积 $(\\vec a\\times\\vec b)\\cdot\\vec c$ 为平行六面体体积",
      "坐标公式用行列式",
      "向量积用于法向量"
    ],
    "formulas": [
      "\\vec a\\cdot\\vec b=x_1x_2+y_1y_2+z_1z_2",
      "(\\vec a\\times\\vec b)\\cdot\\vec c=\\begin{vmatrix}x_1&y_1&z_1\\\\x_2&y_2&z_2\\\\x_3&y_3&z_3\\end{vmatrix}"
    ],
    "typicalProblems": [
      {
        "question": "设 $\\vec a=(1,1,0),\\ \\vec b=(1,0,1)$，求 $\\vec a\\cdot\\vec b$ 与 $\\vec a\\times\\vec b$。",
        "approach": "直接公式。",
        "solution": "$\\vec a\\cdot\\vec b=1$；$\\vec a\\times\\vec b=(1,-1,-1)$。"
      },
      {
        "question": "求以 $(1,0,0),(0,1,0),(0,0,1)$ 为邻边的平行六面体体积。",
        "approach": "混合积绝对值。",
        "solution": "$|(\\vec i\\times\\vec j)\\cdot\\vec k|=1$。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "向量积结果当标量",
        "reason": "是向量"
      },
      {
        "mistake": "行列式展开符号错",
        "reason": "按第一行展开注意正负"
      }
    ]
  },
  "uni-calc-down-c8-s3": {
    "summary": "掌握平面的点法式、一般方程及两平面夹角、距离公式。",
    "readingTimeMinutes": 20,
    "concepts": [
      {
        "name": "平面方程",
        "definition": "点法式 $\\vec n\\cdot(\\vec r-\\vec r_0)=0$；一般式 $Ax+By+Cz+D=0$，法向量 $\\vec n=(A,B,C)$。",
        "intuition": "法向量垂直于平面内任一向量。",
        "example": "过 $(1,0,0)$ 法向 $(1,1,1)$：$x+y+z=1$。",
        "counterexample": "法向量不唯一（可乘非零常数）。",
        "formula": "Ax+By+Cz+D=0"
      },
      {
        "name": "平面夹角",
        "definition": "两平面法向 $\\vec n_1,\\vec n_2$，夹角 $\\cos\\theta=\\frac{|\\vec n_1\\cdot\\vec n_2|}{|\\vec n_1||\\vec n_2|}$。",
        "intuition": "取法向夹角或其补角较小者。",
        "example": "$x+y+z=1$ 与 $x-y=0$ 夹角。",
        "counterexample": "平行 $\\Leftrightarrow$ 法向平行。"
      }
    ],
    "keyPoints": [
      "三点定平面：两向量叉积得法向",
      "点面距离 $d=\\frac{|Ax_0+By_0+Cz_0+D|}{\\sqrt{A^2+B^2+C^2}}$",
      "截距式 $\\frac xa+\\frac yb+\\frac zc=1$"
    ],
    "formulas": [
      "\\vec n\\cdot(\\vec r-\\vec r_0)=0",
      "d=\\frac{|Ax_0+By_0+Cz_0+D|}{\\sqrt{A^2+B^2+C^2}}"
    ],
    "typicalProblems": [
      {
        "question": "求过 $(1,2,3),(2,0,1),(0,1,2)$ 的平面方程。",
        "approach": "两向量叉积得 $\\vec n$。",
        "solution": "法向 $(-1,-3,1)$，方程 $x+3y-z-4=0$。"
      },
      {
        "question": "点 $(1,1,1)$ 到平面 $x+y+z=1$ 的距离。",
        "approach": "点面距离公式。",
        "solution": "$d=\\frac{|1+1+1-1|}{\\sqrt3}=\\frac{2\\sqrt3}{3}$。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "法向量与平面内向量混淆",
        "reason": "法向垂直平面"
      },
      {
        "mistake": "点面距离公式忘记绝对值",
        "reason": "分子取绝对值"
      }
    ]
  },
  "uni-calc-down-c8-s4": {
    "summary": "掌握空间直线对称式、参数式、一般式及线面关系。",
    "readingTimeMinutes": 20,
    "concepts": [
      {
        "name": "直线对称式",
        "definition": "过 $(x_0,y_0,z_0)$ 方向 $\\vec s=(m,n,p)$：$\\frac{x-x_0}{m}=\\frac{y-y_0}{n}=\\frac{z-z_0}{p}$。",
        "intuition": "方向向量确定直线走向。",
        "example": "过原点方向 $(1,2,3)$：$x/1=y/2=z/3$。",
        "counterexample": "$m,n,p$ 为零时写参数式。"
      },
      {
        "name": "线面关系",
        "definition": "直线方向 $\\vec s$，平面法向 $\\vec n$；$\\vec s\\cdot\\vec n=0$ 则平行；$\\vec s\\parallel\\vec n$ 则垂直。",
        "intuition": "向量点积判平行。",
        "example": "求直线与平面交点：代入平面方程。",
        "counterexample": "异面直线距离需混合积。"
      }
    ],
    "keyPoints": [
      "两直线共面 $\\Leftrightarrow$ $(\\vec s_1\\times\\vec s_2)\\cdot\\overrightarrow{M_1M_2}=0$",
      "参数式便于求交点",
      "一般式为两平面交线"
    ],
    "formulas": [
      "\\frac{x-x_0}{m}=\\frac{y-y_0}{n}=\\frac{z-z_0}{p}",
      "d=\\frac{|(\\vec s_1\\times\\vec s_2)\\cdot\\overrightarrow{M_1M_2}|}{|\\vec s_1\\times\\vec s_2|}"
    ],
    "typicalProblems": [
      {
        "question": "求直线 $\\frac{x-1}{2}=\\frac y1=\\frac{z+1}{-1}$ 与平面 $x+y+z=0$ 的交点。",
        "approach": "参数式代入。",
        "solution": "令 $x=2t+1,y=t,z=-t-1$，得 $t=-1/2$，交点 $(0,-1/2,-1/2)$。"
      },
      {
        "question": "判断直线 $x=y=z$ 与 $x=1$ 的关系。",
        "approach": "方向 $(1,1,1)$，平面法向 $(1,0,0)$。",
        "solution": "不平行不垂直，相交。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "对称式分母为零未改写",
        "reason": "用参数式"
      },
      {
        "mistake": "线面平行判错",
        "reason": "看 $\\vec s\\cdot\\vec n$ 是否为零"
      }
    ]
  },
  "uni-calc-down-c8-s5": {
    "summary": "掌握球面、柱面、旋转抛物面等常见曲面方程。",
    "readingTimeMinutes": 20,
    "concepts": [
      {
        "name": "球面",
        "definition": "球心 $(x_0,y_0,z_0)$ 半径 $R$：$(x-x_0)^2+(y-y_0)^2+(z-z_0)^2=R^2$。",
        "intuition": "到定点距离恒为 $R$ 的点集。",
        "example": "$x^2+y^2+z^2=1$ 单位球。",
        "counterexample": "一般二次型需配方。"
      },
      {
        "name": "柱面与旋转面",
        "definition": "柱面：母线平行某轴，准线为平面曲线，如 $x^2+y^2=R^2$（圆柱）；旋转抛物面 $z=x^2+y^2$。",
        "intuition": "沿直线平移或绕轴旋转生成。",
        "example": "$y^2=2px$ 抛物柱面。",
        "counterexample": "区分柱面与二次曲面。"
      }
    ],
    "keyPoints": [
      "椭球 $\\frac{x^2}{a^2}+\\frac{y^2}{b^2}+\\frac{z^2}{c^2}=1$",
      "单/双叶双曲面",
      "锥面 $\\frac{x^2}{a^2}+\\frac{y^2}{b^2}=\\frac{z^2}{c^2}$"
    ],
    "formulas": [
      "(x-x_0)^2+(y-y_0)^2+(z-z_0)^2=R^2",
      "z=x^2+y^2\\text{（旋转抛物面）}"
    ],
    "typicalProblems": [
      {
        "question": "求球心 $(1,-2,2)$ 半径 3 的球面方程。",
        "approach": "标准式。",
        "solution": "$(x-1)^2+(y+2)^2+(z-2)^2=9$。"
      },
      {
        "question": "识别 $z=x^2+y^2$ 的曲面类型。",
        "approach": "旋转抛物面，开口沿 $z$ 正方向。",
        "solution": "顶点在原点，绕 $z$ 轴旋转抛物线 $z=x^2$ 得到。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "球面方程漏平方",
        "reason": "距离平方"
      },
      {
        "mistake": "柱面方程误认为独立变量",
        "reason": "$z$ 任意时 $x^2+y^2=R^2$ 是圆柱"
      }
    ]
  },
  "uni-calc-down-c8-s6": {
    "summary": "掌握空间曲线的一般方程、参数方程及投影曲线。",
    "readingTimeMinutes": 20,
    "concepts": [
      {
        "name": "空间曲线",
        "definition": "两曲面交线 $\\begin{cases}F(x,y,z)=0\\\\G(x,y,z)=0\\end{cases}$；或参数式 $x=x(t),y=y(t),z=z(t)$。",
        "intuition": "曲线是曲面交线或点的轨迹。",
        "example": "圆 $\\begin{cases}x^2+y^2=1\\\\z=0\\end{cases}$。",
        "counterexample": "参数式需 $t$ 范围。"
      },
      {
        "name": "投影曲线",
        "definition": "曲线向坐标面投影：消去相应变量得投影柱面，再与坐标面交。",
        "intuition": "空间曲线在平面上的影子。",
        "example": "螺旋线投影到 $xy$ 平面为圆。",
        "counterexample": "投影可能重叠需参数限制。"
      }
    ],
    "keyPoints": [
      "参数式求切向量 $(x',y',z')$",
      "消元得一般方程",
      "柱面投影：平行于轴的柱面"
    ],
    "formulas": [
      "\\vec T=(x',y',z')",
      "\\text{投影：消去垂直于坐标面的变量}"
    ],
    "typicalProblems": [
      {
        "question": "求曲线 $\\begin{cases}x^2+y^2=1\\\\x+y+z=1\\end{cases}$ 在 $xy$ 平面的投影。",
        "approach": "第一式即投影柱面，$z=0$。",
        "solution": "单位圆 $x^2+y^2=1$（$z=0$）。"
      },
      {
        "question": "螺旋线 $x=\\cos t,\\ y=\\sin t,\\ z=t$ 的切向量在 $t=0$。",
        "approach": "求导。",
        "solution": "$(- \\sin t,\\cos t,1)|_{t=0}=(0,1,1)$。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "投影只写柱面不写曲线",
        "reason": "投影是曲线"
      },
      {
        "mistake": "参数曲线消元丢解",
        "reason": "注意 $t$ 范围"
      }
    ]
  },
  "uni-calc-down-c9-s1": {
    "summary": "掌握多元函数概念、定义域、极限与连续（二元为主）。",
    "readingTimeMinutes": 20,
    "concepts": [
      {
        "name": "二元函数",
        "definition": "$z=f(x,y)$，定义域 $D\\subset\\mathbb{R}^2$；极限 $\\lim_{(x,y)\\to(x_0,y_0)}f(x,y)=A$ 沿任意路径趋近相同。",
        "intuition": "两个自变量确定一个因变量。",
        "example": "$f(x,y)=\\sqrt{1-x^2-y^2}$ 定义域 $x^2+y^2\\leq 1$。",
        "counterexample": "沿不同路径极限不同则极限不存在。"
      },
      {
        "name": "连续",
        "definition": "$\\lim_{(x,y)\\to(x_0,y_0)}f(x,y)=f(x_0,y_0)$。",
        "intuition": "极限值等于函数值。",
        "example": "多项式、有理函数在定义域内连续。",
        "counterexample": "间断点分类类似一元。"
      }
    ],
    "keyPoints": [
      "求定义域：分母非零、根号内非负、对数真数正",
      "极坐标换元讨论极限",
      "有界闭区域上连续函数有最值"
    ],
    "formulas": [
      "\\lim_{(x,y)\\to(x_0,y_0)}f(x,y)=A",
      "f\\text{ 连续}\\Leftrightarrow\\lim f=f(x_0,y_0)"
    ],
    "typicalProblems": [
      {
        "question": "求 $f(x,y)=\\ln(1-x^2-y^2)$ 的定义域。",
        "approach": "$1-x^2-y^2>0$。",
        "solution": "开单位圆盘 $x^2+y^2<1$。"
      },
      {
        "question": "证明 $\\lim_{(x,y)\\to(0,0)}\\frac{xy}{x^2+y^2}$ 不存在。",
        "approach": "沿 $y=kx$ 路径。",
        "solution": "极限 $k/(1+k^2)$ 随 $k$ 变，不存在。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "只沿坐标轴求极限",
        "reason": "需任意路径"
      },
      {
        "mistake": "定义域边界未讨论",
        "reason": "开闭集影响最值"
      }
    ]
  },
  "uni-calc-down-c9-s2": {
    "summary": "掌握偏导数定义、高阶偏导及混合偏导相等条件（Schwarz 定理）。",
    "readingTimeMinutes": 20,
    "concepts": [
      {
        "name": "偏导数",
        "definition": "$\\frac{\\partial f}{\\partial x}=\\lim_{\\Delta x\\to 0}\\frac{f(x+\\Delta x,y)-f(x,y)}{\\Delta x}$；对 $y$ 类似。",
        "intuition": "固定其他变量对一个变量求导。",
        "example": "$f=x^2y$，$f_x=2xy,\\ f_y=x^2$。",
        "counterexample": "偏导存在不一定可微。",
        "formula": "f_x=\\frac{\\partial f}{\\partial x}"
      },
      {
        "name": "混合偏导",
        "definition": "$f_{xy}=\\frac{\\partial^2 f}{\\partial y\\partial x}$；若 $f_{xy},f_{yx}$ 连续则 $f_{xy}=f_{yx}$。",
        "intuition": "求导顺序可交换（条件满足时）。",
        "example": "$f=x^3y^2$，$f_{xy}=f_{yx}=6x^2y$。",
        "counterexample": "不连续时可能不等。"
      }
    ],
    "keyPoints": [
      "偏导几何意义：切线斜率",
      "记号 $\\partial$ 与 $d$ 区别",
      "隐函数求偏导另节"
    ],
    "formulas": [
      "f_x=\\lim_{\\Delta x\\to 0}\\frac{f(x+\\Delta x,y)-f(x,y)}{\\Delta x}",
      "f_{xy}=f_{yx}\\text{（连续时）}"
    ],
    "typicalProblems": [
      {
        "question": "求 $z=x^y$（$x>0$）的 $\\partial z/\\partial x$ 与 $\\partial z/\\partial y$。",
        "approach": "对 $x$ 时 $y$ 常数，反之。",
        "solution": "$z_x=yx^{y-1},\\ z_y=x^y\\ln x$。"
      },
      {
        "question": "求 $f(x,y)=|xy|$ 在 $(0,0)$ 的偏导。",
        "approach": "按定义。",
        "solution": "$f_x(0,0)=\\lim\\frac{|\\Delta x\\cdot 0|}{\\Delta x}=0$，同理 $f_y=0$。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "偏导存在推可微",
        "reason": "二元需更强条件"
      },
      {
        "mistake": "混合偏导顺序随意交换",
        "reason": "需连续性"
      }
    ]
  },
  "uni-calc-down-c9-s3": {
    "summary": "掌握全微分定义、可微条件及全微分形式不变性。",
    "readingTimeMinutes": 20,
    "concepts": [
      {
        "name": "全微分",
        "definition": "若 $\\Delta z=A\\Delta x+B\\Delta y+o(\\rho)$，$\\rho=\\sqrt{\\Delta x^2+\\Delta y^2}$，则 $dz=f_x dx+f_y dy$。",
        "intuition": "函数增量的线性主部。",
        "example": "$d(x^2+y^2)=2x\\,dx+2y\\,dy$。",
        "counterexample": "偏导存在不一定可微。",
        "formula": "dz=f_x dx+f_y dy"
      },
      {
        "name": "可微充分条件",
        "definition": "若 $f_x,f_y$ 在点连续，则 $f$ 在该点可微。",
        "intuition": "连续偏导保证可微。",
        "example": "$f=x^2+y^2$ 处处可微。",
        "counterexample": "偏导存在但间断可能不可微。"
      }
    ],
    "keyPoints": [
      "可微 $\\Rightarrow$ 偏导存在且连续 $\\nRightarrow$ 仅偏导存在",
      "用全微分近似 $\\Delta z\\approx dz$",
      "可微 $\\Rightarrow$ 连续"
    ],
    "formulas": [
      "dz=f_x dx+f_y dy",
      "\\Delta z\\approx dz"
    ],
    "typicalProblems": [
      {
        "question": "求 $z=e^{xy}$ 的全微分。",
        "approach": "求偏导。",
        "solution": "$dz=e^{xy}(y\\,dx+x\\,dy)$。"
      },
      {
        "question": "判断 $f(x,y)=\\frac{xy}{\\sqrt{x^2+y^2}}$ 在 $(0,0)$ 是否可微。",
        "approach": "偏导存在但 $\\Delta z/dz$ 不趋于0。",
        "solution": "不可微（沿 $y=x$ 方向检验）。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "偏导存在即写 $dz$",
        "reason": "需验证可微"
      },
      {
        "mistake": "$dx,dy$ 与 $\\Delta x,\\Delta y$ 混用",
        "reason": "可微时等价"
      }
    ]
  },
  "uni-calc-down-c9-s4": {
    "summary": "掌握多元复合函数链式法则（全导数、偏导数形式）。",
    "readingTimeMinutes": 20,
    "concepts": [
      {
        "name": "链式法则",
        "definition": "若 $z=f(u,v),\\ u=u(x,y),\\ v=v(x,y)$，则 $\\frac{\\partial z}{\\partial x}=\\frac{\\partial f}{\\partial u}\\frac{\\partial u}{\\partial x}+\\frac{\\partial f}{\\partial v}\\frac{\\partial v}{\\partial x}$。",
        "intuition": "每条路径贡献一项。",
        "example": "$z=f(x^2,y^2)$，$z_x=2x f_x+0$。",
        "counterexample": "漏路径或混淆全导与偏导。",
        "formula": "z_x=f_u u_x+f_v v_x"
      },
      {
        "name": "全导数",
        "definition": "若 $z=f(x,y(t),\\ldots)$ 仅 $t$ 为自变量，$\\frac{dz}{dt}=f_x x'+f_y y'+\\cdots$。",
        "intuition": "中间变量均依赖 $t$。",
        "example": "$z=f(x,y),\\ x=x(t),\\ y=y(t)$。",
        "counterexample": "与偏导 $\\partial z/\\partial t$ 在单变量链中相同。"
      }
    ],
    "keyPoints": [
      "画变量依赖树",
      "一元中间变量用 $d/dt$",
      "多中间变量偏导相加"
    ],
    "formulas": [
      "\\frac{\\partial z}{\\partial x}=\\sum\\frac{\\partial f}{\\partial u_i}\\frac{\\partial u_i}{\\partial x}"
    ],
    "typicalProblems": [
      {
        "question": "设 $z=f(x+y,x-y)$，求 $z_x+z_y$。",
        "approach": "令 $u=x+y,v=x-y$。",
        "solution": "$z_x=f_u+f_v$，$z_y=f_u-f_v$，和 $2f_u$。"
      },
      {
        "question": "$z=xy,\\ x=r\\cos\\theta,\\ y=r\\sin\\theta$，求 $z_r$。",
        "approach": "链式法则。",
        "solution": "$z_r=y\\cos\\theta+x\\sin\\theta=2r\\sin\\theta\\cos\\theta=r\\sin 2\\theta$。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "链式法则漏项",
        "reason": "每个自变量路径都要"
      },
      {
        "mistake": "$f_u$ 与 $f_x$ 混淆",
        "reason": "对中间变量求导"
      }
    ]
  },
  "uni-calc-down-c9-s5": {
    "summary": "掌握单方程与方程组确定的隐函数求导公式。",
    "readingTimeMinutes": 20,
    "concepts": [
      {
        "name": "单隐函数",
        "definition": "$F(x,y,z)=0$ 确定 $z=z(x,y)$，$F_z\\neq 0$ 时 $\\frac{\\partial z}{\\partial x}=-\\frac{F_x}{F_z}$，$\\frac{\\partial z}{\\partial y}=-\\frac{F_y}{F_z}$。",
        "intuition": "不必解出 $z$，直接公式。",
        "example": "$x^2+y^2+z^2=1$，$z_x=-x/z$。",
        "counterexample": "需 $F_z\\neq 0$。",
        "formula": "z_x=-F_x/F_z"
      },
      {
        "name": "方程组",
        "definition": "$\\begin{cases}F(x,y,u,v)=0\\\\G(x,y,u,v)=0\\end{cases}$ 确定 $u,v$ 对 $x,y$ 的偏导，用雅可比行列式。",
        "intuition": "多元隐函数组。",
        "example": "参数曲面法向由偏导叉积得。",
        "counterexample": "雅可比非零保证局部可解。"
      }
    ],
    "keyPoints": [
      "也可两边对 $x$ 求导再解",
      "二阶隐函数导数需一阶结果",
      "验证 $F_z\\neq 0$"
    ],
    "formulas": [
      "z_x=-F_x/F_z",
      "z_y=-F_y/F_z"
    ],
    "typicalProblems": [
      {
        "question": "设 $e^z-xyz=0$，求 $\\partial z/\\partial x$。",
        "approach": "公式或两边求导。",
        "solution": "$z_x=\\frac{yz}{1-xy}$（由 $e^z z_x-yz-xyz_x=0$）。"
      },
      {
        "question": "$F(x,y,z)=0$ 在 $(1,1,1)$ 且 $F_z\\neq 0$，$F_x=2,F_y=3,F_z=4$，求 $z_x$。",
        "approach": "公式。",
        "solution": "$z_x=-2/4=-1/2$。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "$F_z=0$ 仍用公式",
        "reason": "隐函数可能不存在"
      },
      {
        "mistake": "求导时忘记 $z$ 是 $x$ 的函数",
        "reason": "链式法则"
      }
    ]
  },
  "uni-calc-down-c9-s6": {
    "summary": "掌握空间曲线的切向量、法平面与曲面的切平面、法线方程。",
    "readingTimeMinutes": 20,
    "concepts": [
      {
        "name": "曲面切平面",
        "definition": "$F(x,y,z)=0$ 在 $(x_0,y_0,z_0)$ 法向 $\\vec n=(F_x,F_y,F_z)$，切平面 $F_x(x-x_0)+F_y(y-y_0)+F_z(z-z_0)=0$。",
        "intuition": "法向垂直切平面。",
        "example": "$x^2+y^2=z$ 在 $(1,1,2)$ 切平面 $2(x-1)+2(y-1)-(z-2)=0$。",
        "counterexample": "需 $F_x,F_y,F_z$ 不全为零。"
      },
      {
        "name": "曲线切向量",
        "definition": "参数曲线 $\\vec r(t)$，切向量 $\\vec r'(t)$；两曲面交线切向量 $\\vec n_1\\times\\vec n_2$。",
        "intuition": "切向量沿曲线方向。",
        "example": "圆 $x=\\cos t,y=\\sin t,z=0$，切向 $(-\\sin t,\\cos t,0)$。",
        "counterexample": "奇点处切向量可能为零。"
      }
    ],
    "keyPoints": [
      "法线方程：过切点沿法向",
      "切平面法向即梯度",
      "可微曲面切平面存在"
    ],
    "formulas": [
      "F_x(x-x_0)+F_y(y-y_0)+F_z(z-z_0)=0",
      "\\vec T=\\vec r'(t)"
    ],
    "typicalProblems": [
      {
        "question": "求 $z=x^2+y^2$ 在 $(1,1,2)$ 的切平面与法线。",
        "approach": "$F=x^2+y^2-z$，法向 $(2,2,-1)$。",
        "solution": "切平面 $2x+2y-z-2=0$；法线 $\\frac{x-1}{2}=\\frac{y-1}{2}=\\frac{z-2}{-1}$。"
      },
      {
        "question": "求螺旋线 $x=\\cos t,y=\\sin t,z=t$ 在 $t=\\pi/4$ 的法平面。",
        "approach": "切向 $(-\\sin t,\\cos t,1)$。",
        "solution": "法平面过点且垂直切向。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "切平面法向用 $(F_x,F_y,F_z)$ 忘记在切点取值",
        "reason": "代入 $(x_0,y_0,z_0)$"
      },
      {
        "mistake": "切向量与法向量混淆",
        "reason": "切向沿曲面，法向垂直"
      }
    ]
  },
  "uni-calc-down-c9-s7": {
    "summary": "掌握方向导数与梯度的定义、几何意义及计算方法。",
    "readingTimeMinutes": 20,
    "concepts": [
      {
        "name": "方向导数",
        "definition": "沿单位向量 $\\vec l=(\\cos\\alpha,\\cos\\beta)$ 的方向导数 $\\frac{\\partial f}{\\partial\\vec l}=f_x\\cos\\alpha+f_y\\cos\\beta$（可微时）。",
        "intuition": "函数沿指定方向的变化率。",
        "example": "$f=x^2+y^2$ 在 $(1,0)$ 沿 $(1,1)/\\sqrt2$ 方向导数 $=2\\cdot\\frac1{\\sqrt2}+0=\\sqrt2$。",
        "counterexample": "需函数可微。",
        "formula": "\\frac{\\partial f}{\\partial\\vec l}=\\nabla f\\cdot\\vec l"
      },
      {
        "name": "梯度",
        "definition": "$\\nabla f=(f_x,f_y,f_z)$；方向导数最大方向为梯度方向，最大值为 $|\\nabla f|$。",
        "intuition": "梯度指向函数增长最快方向。",
        "example": "$f=x^2+y^2$，$\\nabla f=(2x,2y)$，在 $(1,0)$ 为 $(2,0)$。",
        "counterexample": "梯度垂直于等高线。"
      }
    ],
    "keyPoints": [
      "梯度模 $|\\nabla f|=\\sqrt{f_x^2+f_y^2+f_z^2}$",
      "负梯度为最速下降方向",
      "等高线法向为梯度方向"
    ],
    "formulas": [
      "\\frac{\\partial f}{\\partial\\vec l}=\\nabla f\\cdot\\vec l",
      "\\nabla f=(f_x,f_y,f_z)"
    ],
    "typicalProblems": [
      {
        "question": "求 $f(x,y)=xy$ 在 $(1,2)$ 的梯度及沿 $(3,4)/5$ 的方向导数。",
        "approach": "偏导与点积。",
        "solution": "$\\nabla f=(2,1)$，方向导数 $=\\frac{6+4}{5}=2$。"
      },
      {
        "question": "求 $f=x^2+y^2$ 在 $(1,1)$ 沿梯度方向的方向导数。",
        "approach": "应等于 $|\\nabla f|$。",
        "solution": "$|\\nabla f|=2\\sqrt2$。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "方向向量未单位化",
        "reason": "公式中 $\\vec l$ 为单位向量"
      },
      {
        "mistake": "梯度与方向导数方向无关",
        "reason": "方向导数是梯度投影"
      }
    ]
  },
  "uni-calc-down-c9-s8": {
    "summary": "掌握无条件极值的必要条件（驻点）与充分条件（Hessian 判别）。",
    "readingTimeMinutes": 20,
    "concepts": [
      {
        "name": "驻点",
        "definition": "内点极值处 $f_x=f_y=0$（可微时）。",
        "intuition": "切平面水平。",
        "example": "$f=x^2+y^2-2x$，驻点 $(1,0)$。",
        "counterexample": "驻点不一定是极值。"
      },
      {
        "name": "二阶充分条件",
        "definition": "设 $f_x=f_y=0$，$A=f_{xx},B=f_{xy},C=f_{yy}$，$\\Delta=AC-B^2$；$\\Delta>0$ 且 $A>0$ 极小，$A<0$ 极大；$\\Delta<0$  saddle。",
        "intuition": "Hessian 行列式符号判型。",
        "example": "$f=x^2-y^2$ 在 $(0,0)$，$\\Delta<0$ 鞍点。",
        "counterexample": "$\\Delta=0$ 需更高阶判别。",
        "formula": "\\Delta=AC-B^2"
      }
    ],
    "keyPoints": [
      "闭区域最值：比较驻点、边界",
      "拉格朗日乘数法处理约束极值",
      "实际问题建模"
    ],
    "formulas": [
      "f_x=f_y=0",
      "\\Delta=AC-B^2>0,\\ A>0\\Rightarrow\\text{极小}"
    ],
    "typicalProblems": [
      {
        "question": "求 $f(x,y)=x^3+y^3-3xy$ 的极值。",
        "approach": "解 $f_x=f_y=0$。",
        "solution": "驻点 $(0,0)$ 鞍点，$(1,1)$ 极小 $f=-1$。"
      },
      {
        "question": "求 $f=x^2+y^2$ 在 $x+y=1$ 上的最小值。",
        "approach": "拉格朗日或代入。",
        "solution": "最小值 $1/2$ 于 $(1/2,1/2)$。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "$\\Delta=0$ 直接判无极值",
        "reason": "需进一步分析"
      },
      {
        "mistake": "忽略边界上的极值",
        "reason": "闭区域需比较边界"
      }
    ]
  },
  "uni-calc-down-c9-s9": {
    "summary": "掌握二元函数的泰勒公式（二阶展开）及应用。",
    "readingTimeMinutes": 20,
    "concepts": [
      {
        "name": "二元泰勒",
        "definition": "$f(x_0+\\Delta x,y_0+\\Delta y)\\approx f+f_x\\Delta x+f_y\\Delta y+\\frac12(f_{xx}\\Delta x^2+2f_{xy}\\Delta x\\Delta y+f_{yy}\\Delta y^2)$。",
        "intuition": "二阶多项式逼近。",
        "example": "近似 $f(1.1,1.1)$ 当 $f=x^2+y^2$ 在 $(1,1)$。",
        "counterexample": "需二阶偏导连续。"
      },
      {
        "name": "极值判别联系",
        "definition": "上式二次型即 Hessian；正定极小，负定极大，不定 saddle。",
        "intuition": "泰勒展开与极值判别一致。",
        "example": "$f_{xx}=2,f_{yy}=2,f_{xy}=0$ 正定。",
        "counterexample": "展开阶数与问题匹配。"
      }
    ],
    "keyPoints": [
      "全增量 $\\Delta f$ 与全微分 $dz$ 之差为二阶无穷小",
      "用于近似计算",
      "证明极值充分条件"
    ],
    "formulas": [
      "\\Delta f\\approx f_x\\Delta x+f_y\\Delta y+\\frac12\\Delta^T H\\Delta"
    ],
    "typicalProblems": [
      {
        "question": "用泰勒近似 $e^x\\cos y$ 在 $(0,0)$ 到二阶。",
        "approach": "求各阶偏导。",
        "solution": "$1+x+\\frac{x^2}{2}-\\frac{y^2}{2}+\\cdots$。"
      },
      {
        "question": "用 Hessian 判断 $f=x^2-xy+y^2$ 在 $(0,0)$。",
        "approach": "$A=2,B=-1,C=2$，$\\Delta=3>0,A>0$。",
        "solution": "极小值点。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "二元泰勒漏 $2f_{xy}\\Delta x\\Delta y$ 因子",
        "reason": "混合项系数为2"
      },
      {
        "mistake": "仅用一阶近似判极值",
        "reason": "需二阶项"
      }
    ]
  },
  "uni-calc-down-c9-s10": {
    "summary": "了解最小二乘法：线性回归与正规方程。",
    "readingTimeMinutes": 20,
    "concepts": [
      {
        "name": "最小二乘",
        "definition": "给定数据 $(x_i,y_i)$，求 $a,b$ 使 $S=\\sum(y_i-ax_i-b)^2$ 最小。",
        "intuition": "残差平方和最小。",
        "example": "拟合直线 $y=ax+b$。",
        "counterexample": "非线性需线性化或迭代。"
      },
      {
        "name": "正规方程",
        "definition": "令 $\\partial S/\\partial a=\\partial S/\\partial b=0$，得 $\\begin{cases}(\\sum x_i^2)a+(\\sum x_i)b=\\sum x_i y_i\\\\(\\sum x_i)a+nb=\\sum y_i\\end{cases}$。",
        "intuition": "线性方程组求系数。",
        "example": "三点数据拟合。",
        "counterexample": "病态数据需正则化。"
      }
    ],
    "keyPoints": [
      "矩阵形式 $\\mathbf X^T\\mathbf X\\boldsymbol\\beta=\\mathbf X^T\\mathbf y$",
      "相关系数衡量拟合优度",
      "残差分析检验模型"
    ],
    "formulas": [
      "S=\\sum(y_i-ax_i-b)^2",
      "\\mathbf X^T\\mathbf X\\boldsymbol\\beta=\\mathbf X^T\\mathbf y"
    ],
    "typicalProblems": [
      {
        "question": "数据 $(0,1),(1,2),(2,2)$ 求最小二乘直线。",
        "approach": "列正规方程。",
        "solution": "$a=1/2,\\ b=1$（可算得 $y=x/2+1$）。"
      },
      {
        "question": "说明为何最小二乘用平方而非绝对值。",
        "approach": "平方可导，得线性方程；绝对值在零点不可导。",
        "solution": "数学处理方便且惩罚大误差。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "正规方程矩阵写错",
        "reason": "检查求和项"
      },
      {
        "mistake": "外推超出数据范围",
        "reason": "模型可能失效"
      }
    ]
  },
  "uni-calc-down-c10-s1": {
    "summary": "掌握二重积分的定义、性质及直角坐标下的计算（X/Y 型区域）。",
    "readingTimeMinutes": 20,
    "concepts": [
      {
        "name": "二重积分",
        "definition": "$\\iint_D f(x,y)\\,d\\sigma=\\lim\\sum f(\\xi_i,\\eta_i)\\Delta\\sigma_i$；若 $f\\geq 0$ 表示曲顶柱体体积。",
        "intuition": "二元函数在平面区域上的积分。",
        "example": "$\\iint_D 1\\,d\\sigma$ 为区域面积。",
        "counterexample": "无界区域或无穷区域需反常二重积分。",
        "formula": "\\iint_D f\\,d\\sigma"
      },
      {
        "name": "X/Y 型区域",
        "definition": "X 型：$a\\leq x\\leq b,\\ \\varphi_1(x)\\leq y\\leq\\varphi_2(x)$，$\\iint_D f\\,d\\sigma=\\int_a^b dx\\int_{\\varphi_1}^{\\varphi_2}f\\,dy$。",
        "intuition": "先 $y$ 后 $x$ 或反之。",
        "example": "三角形 $D:0\\leq x\\leq 1,\\ 0\\leq y\\leq x$。",
        "counterexample": "积分限写错会算错。"
      }
    ],
    "keyPoints": [
      "区域对称+被积函数奇偶可简化",
      "面积 $S=\\iint_D d\\sigma$",
      "可积充分条件：连续或有界且间断集测度零"
    ],
    "formulas": [
      "\\iint_D f\\,d\\sigma=\\int_a^b dx\\int_{\\varphi_1}^{\\varphi_2}f\\,dy",
      "S=\\iint_D d\\sigma"
    ],
    "typicalProblems": [
      {
        "question": "求 $\\iint_D xy\\,d\\sigma$，$D$ 为 $0\\leq x\\leq 1,\\ 0\\leq y\\leq x$。",
        "approach": "累次积分。",
        "solution": "$\\int_0^1 x\\,dx\\int_0^x y\\,dy=\\int_0^1\\frac{x^3}{2}dx=\\frac18$。"
      },
      {
        "question": "求 $D:x^2+y^2\\leq 1$ 的面积。",
        "approach": "$\\iint_D 1\\,d\\sigma$。",
        "solution": "$\\pi$。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "积分上下限颠倒",
        "reason": "上限应 $\\geq$ 下限"
      },
      {
        "mistake": "X/Y 型判断错误",
        "reason": "画区域草图"
      }
    ]
  },
  "uni-calc-down-c10-s2": {
    "summary": "掌握二重积分极坐标变换 $x=r\\cos\\theta,\\ y=r\\sin\\theta,\\ d\\sigma=r\\,dr\\,d\\theta$。",
    "readingTimeMinutes": 20,
    "concepts": [
      {
        "name": "极坐标变换",
        "definition": "$\\iint_D f(x,y)\\,dxdy=\\iint_{D'} f(r\\cos\\theta,r\\sin\\theta)\\,r\\,dr\\,d\\theta$。",
        "intuition": "圆形、扇形区域常用。",
        "example": "圆 $x^2+y^2\\leq R^2$：$0\\leq r\\leq R,\\ 0\\leq\\theta\\leq 2\\pi$。",
        "counterexample": "勿忘雅可比因子 $r$。",
        "formula": "d\\sigma=r\\,dr\\,d\\theta"
      },
      {
        "name": "换序与换限",
        "definition": "根据区域确定 $r,\\theta$ 范围；有时先 $\\theta$ 后 $r$ 或反之。",
        "intuition": "积分限与区域边界对应。",
        "example": "圆环 $R_1\\leq r\\leq R_2$。",
        "counterexample": "极点在边界上需分段。"
      }
    ],
    "keyPoints": [
      "被积函数含 $x^2+y^2$ 优先考虑极坐标",
      "对称性简化",
      "边界 $r=f(\\theta)$ 型区域"
    ],
    "formulas": [
      "x=r\\cos\\theta,\\ y=r\\sin\\theta",
      "\\iint f\\,d\\sigma=\\iint f(r\\cos\\theta,r\\sin\\theta)r\\,dr\\,d\\theta"
    ],
    "typicalProblems": [
      {
        "question": "求 $\\iint_D e^{-x^2-y^2}d\\sigma$，$D$ 全平面。",
        "approach": "极坐标。",
        "solution": "$\\int_0^{2\\pi}d\\theta\\int_0^\\infty e^{-r^2}r\\,dr=\\pi$。"
      },
      {
        "question": "求 $\\iint_D \\sqrt{x^2+y^2}\\,d\\sigma$，$D:x^2+y^2\\leq 1$。",
        "approach": "极坐标 $r\\cdot r\\,dr\\,d\\theta$。",
        "solution": "$\\int_0^{2\\pi}d\\theta\\int_0^1 r^2 dr=\\frac{2\\pi}{3}$。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "极坐标漏乘 $r$",
        "reason": "雅可比"
      },
      {
        "mistake": "$\\theta$ 范围不足 $2\\pi$ 漏区域",
        "reason": "画全区域"
      }
    ]
  },
  "uni-calc-down-c10-s3": {
    "summary": "掌握三重积分直角坐标、柱面坐标、球面坐标下的计算。",
    "readingTimeMinutes": 20,
    "concepts": [
      {
        "name": "三重积分",
        "definition": "$\\iiint_\\Omega f\\,dv$；体积 $V=\\iiint_\\Omega dv$。",
        "intuition": "三元函数在空间区域的积分。",
        "example": "球 $x^2+y^2+z^2\\leq R^2$ 的体积。",
        "counterexample": "积分限需准确描述 $\\Omega$。"
      },
      {
        "name": "球坐标",
        "definition": "$x=\\rho\\sin\\varphi\\cos\\theta,\\ y=\\rho\\sin\\varphi\\sin\\theta,\\ z=\\rho\\cos\\varphi$，$dv=\\rho^2\\sin\\varphi\\,d\\rho\\,d\\varphi\\,d\\theta$。",
        "intuition": "球对称区域常用。",
        "example": "球体 $0\\leq\\rho\\leq R$。",
        "counterexample": "柱坐标 $x=r\\cos\\theta,y=r\\sin\\theta,z=z$，$dv=r\\,dr\\,d\\theta\\,dz$。"
      }
    ],
    "keyPoints": [
      "先画区域投影再定限",
      "对称性",
      "被积函数形式决定坐标系"
    ],
    "formulas": [
      "dv=r\\,dr\\,d\\theta\\,dz\\text{（柱）}",
      "dv=\\rho^2\\sin\\varphi\\,d\\rho\\,d\\varphi\\,d\\theta\\text{（球）}"
    ],
    "typicalProblems": [
      {
        "question": "求球 $x^2+y^2+z^2\\leq R^2$ 的体积。",
        "approach": "球坐标。",
        "solution": "$\\int_0^{2\\pi}d\\theta\\int_0^\\pi\\sin\\varphi\\,d\\varphi\\int_0^R\\rho^2 d\\rho=\\frac{4\\pi R^3}{3}$。"
      },
      {
        "question": "求 $\\iiint_\\Omega z\\,dv$，$\\Omega$ 为 $x^2+y^2+z^2\\leq 1,z\\geq 0$。",
        "approach": "球坐标或柱坐标。",
        "solution": "对称性+积分计算得 $\\pi/4$。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "球坐标 $dv$ 漏 $\\rho^2\\sin\\varphi$",
        "reason": "完整雅可比"
      },
      {
        "mistake": "积分限描述不全",
        "reason": "上下曲面"
      }
    ]
  },
  "uni-calc-down-c10-s4": {
    "summary": "掌握重积分求体积、质量、质心、转动惯量等应用。",
    "readingTimeMinutes": 20,
    "concepts": [
      {
        "name": "质心",
        "definition": "平面薄片：$\\bar x=\\frac1M\\iint_D x\\rho\\,d\\sigma$，$\\bar y$ 类似，$M=\\iint_D\\rho\\,d\\sigma$。",
        "intuition": "质量加权平均位置。",
        "example": "均匀圆盘质心在对称中心。",
        "counterexample": "密度 $\\rho$ 变时需加权。"
      },
      {
        "name": "转动惯量",
        "definition": "$I_z=\\iiint_\\Omega (x^2+y^2)\\rho\\,dv$ 绕 $z$ 轴。",
        "intuition": "旋转惯性度量。",
        "example": "均匀球体 $I=\\frac{2}{5}MR^2$。",
        "counterexample": "平行轴定理联系不同轴。"
      }
    ],
    "keyPoints": [
      "体积 $V=\\iiint_\\Omega dv$",
      "质量 $M=\\iiint\\rho\\,dv$",
      "对称性确定质心位置"
    ],
    "formulas": [
      "\\bar x=\\frac1M\\iiint x\\rho\\,dv",
      "I=\\iiint r^2\\rho\\,dv"
    ],
    "typicalProblems": [
      {
        "question": "求 $D:x^2+y^2\\leq a^2$ 均匀面密度 1 的质心。",
        "approach": "对称性 $\\bar x=\\bar y=0$。",
        "solution": "质心在原点。"
      },
      {
        "question": "求 $z=x^2+y^2$ 与 $z=4$ 所围立体体积。",
        "approach": "化为 $\\iint_D(4-x^2-y^2)d\\sigma$。",
        "solution": "$V=8\\pi$。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "质心公式分子分母不一致",
        "reason": "均用 $\\iint\\rho$"
      },
      {
        "mistake": "转动惯量半径写错",
        "reason": "到轴距离平方"
      }
    ]
  },
  "uni-calc-down-c10-s5": {
    "summary": "了解含参变量积分的连续性、求导（莱布尼茨法则）与反常积分一致收敛。",
    "readingTimeMinutes": 20,
    "concepts": [
      {
        "name": "含参积分",
        "definition": "$F(x)=\\int_a^b f(x,t)\\,dt$ 或 $F(x)=\\int_{\\alpha(x)}^{\\beta(x)}f(x,t)\\,dt$。",
        "intuition": "积分限或被积函数含参数。",
        "example": "$F(x)=\\int_0^1 xt\\,dt=x/2$。",
        "counterexample": "反常积分需一致收敛才可换序。"
      },
      {
        "name": "莱布尼茨求导",
        "definition": "若 $F(x)=\\int_{\\alpha(x)}^{\\beta(x)}f(x,t)dt$ 满足条件，$F'(x)=\\int f_x dt+f(\\beta)\\beta'-f(\\alpha)\\alpha'$。",
        "intuition": "变限+被积函数含参。",
        "example": "$\\frac d{dx}\\int_0^x e^{-xt}dt$。",
        "counterexample": "需 $f,f_x$ 连续等条件。"
      }
    ],
    "keyPoints": [
      "一致收敛保证极限与积分换序",
      "证明连续性用 $|F(x)-F(x_0)|$ 估计",
      "应用：$\\Gamma$ 函数"
    ],
    "formulas": [
      "F'(x)=\\int f_x dt+f(\\beta)\\beta'-f(\\alpha)\\alpha'"
    ],
    "typicalProblems": [
      {
        "question": "求 $\\frac d{dx}\\int_0^x\\sin(xt)\\,dt$。",
        "approach": "莱布尼茨或换元。",
        "solution": "需计算得 $\\frac{\\sin(x^2)}{x}+\\int_0^x t\\cos(xt)dt$。"
      },
      {
        "question": "$F(x)=\\int_0^1\\frac{x}{1+x^2t^2}dt$，求 $F'(x)$。",
        "approach": "对被积函数求偏导。",
        "solution": "$F'(x)=\\int_0^1\\frac{1-x^2t^2}{(1+x^2t^2)^2}dt$。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "含参积分求导忽略变限项",
        "reason": "完整莱布尼茨公式"
      },
      {
        "mistake": "反常积分换序未验一致收敛",
        "reason": "结论可能错"
      }
    ]
  },
  "uni-calc-down-c11-s1": {
    "summary": "掌握对弧长的曲线积分（第一类）的定义与计算。",
    "readingTimeMinutes": 20,
    "concepts": [
      {
        "name": "第一类曲线积分",
        "definition": "$\\int_L f(x,y)\\,ds=\\int_\\alpha^\\beta f(x(t),y(t))\\sqrt{x'^2+y'^2}\\,dt$；$ds=\\sqrt{dx^2+dy^2}$。",
        "intuition": "对弧长积分，与路径方向无关。",
        "example": "求曲线质量 $M=\\int_L\\rho\\,ds$。",
        "counterexample": "参数化不唯一但积分值相同。",
        "formula": "ds=\\sqrt{x'^2+y'^2}\\,dt"
      },
      {
        "name": "空间曲线",
        "definition": "$\\int_L f\\,ds=\\int f(x,y,z)\\sqrt{x'^2+y'^2+z'^2}\\,dt$。",
        "intuition": "三维弧长元素。",
        "example": "圆周长 $2\\pi R$。",
        "counterexample": "需光滑曲线。"
      }
    ],
    "keyPoints": [
      "弧长 $L=\\int_L ds$",
      "对称性简化",
      "直角坐标 $y=y(x)$ 时 $ds=\\sqrt{1+y'^2}dx$"
    ],
    "formulas": [
      "ds=\\sqrt{dx^2+dy^2}",
      "\\int_L f\\,ds=\\int_\\alpha^\\beta f\\sqrt{x'^2+y'^2}\\,dt"
    ],
    "typicalProblems": [
      {
        "question": "求 $\\int_L (x+y)ds$，$L$ 为 $(0,0)$ 到 $(1,1)$ 直线段。",
        "approach": "参数 $x=t,y=t$。",
        "solution": "$\\sqrt2\\int_0^1 2t\\,dt=\\sqrt2$。"
      },
      {
        "question": "求圆 $x^2+y^2=R^2$ 的周长。",
        "approach": "$\\int_L ds$。",
        "solution": "$2\\pi R$。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "第一类积分带方向",
        "reason": "与方向无关"
      },
      {
        "mistake": "$ds$ 公式漏根号内平方和",
        "reason": "完整弧长元素"
      }
    ]
  },
  "uni-calc-down-c11-s2": {
    "summary": "掌握对坐标的曲线积分（第二类）及路径无关条件。",
    "readingTimeMinutes": 20,
    "concepts": [
      {
        "name": "第二类曲线积分",
        "definition": "$\\int_L P\\,dx+Q\\,dy=\\int_\\alpha^\\beta[Px'+Qy']dt$；与方向有关，$\\int_{L^-}=-\\int_L$。",
        "intuition": "力场做功 $\\int_L\\vec F\\cdot d\\vec r$。",
        "example": "$\\int_L y\\,dx+x\\,dy$ 沿单位圆。",
        "counterexample": "闭曲线方向通常取逆时针。"
      },
      {
        "name": "路径无关",
        "definition": "$\\int_L Pdx+Qdy$ 仅与端点有关 $\\Leftrightarrow$ 存在 $\\varphi$ 使 $d\\varphi=Pdx+Qdy$ 即 $P=\\varphi_x,Q=\\varphi_y$；单连通域还需 $Q_x=P_y$。",
        "intuition": "保守场梯度场。",
        "example": "重力场做功与路径无关。",
        "counterexample": "多连通域需绕洞检查。"
      }
    ],
    "keyPoints": [
      "格林公式联系平面闭曲线与二重积分",
      "验证 $Q_x=P_y$",
      "找原函数 $\\varphi$ 简化计算"
    ],
    "formulas": [
      "\\int_L P\\,dx+Q\\,dy=\\int(Px'+Qy')dt",
      "Q_x=P_y\\Rightarrow\\text{ 路径无关（单连通）}"
    ],
    "typicalProblems": [
      {
        "question": "求 $\\int_L (x^2-y)dx+(y^2-x)dy$，$L$ 为 $(0,0)\\to(1,0)\\to(1,1)$。",
        "approach": "分段参数化。",
        "solution": "逐段积分求和。"
      },
      {
        "question": "验证 $\\int_L y\\,dx+x\\,dy$ 沿 $(0,0)\\to(1,0)\\to(1,1)\\to(0,0)$ 闭路。",
        "approach": "格林公式 $Q_x-P_y=-1-1=-2$。",
        "solution": "积分 $=-\\iint_D(-2)d\\sigma=-2$（面积1）？ 重算：$P=y,Q=x$，$Q_x-P_y=1-1=0$，积分为0。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "第二类积分忽略方向",
        "reason": "方向反则变号"
      },
      {
        "mistake": "非单连通域直接用 $Q_x=P_y$",
        "reason": "需检查绕洞"
      }
    ]
  },
  "uni-calc-down-c11-s3": {
    "summary": "掌握格林公式 $\\oint_L Pdx+Qdy=\\iint_D(Q_x-P_y)d\\sigma$ 及应用。",
    "readingTimeMinutes": 25,
    "concepts": [
      {
        "name": "格林公式",
        "definition": "若 $D$ 单连通，$L$ 为正向边界，$P,Q$ 在 $D$ 上连续可偏导，则 $\\oint_L Pdx+Qdy=\\iint_D\\left(\\frac{\\partial Q}{\\partial x}-\\frac{\\partial P}{\\partial y}\\right)d\\sigma$。",
        "intuition": "闭曲线积分化为区域二重积分。",
        "example": "求面积 $\\frac12\\oint_L xdy-ydx$。",
        "counterexample": "边界方向：逆时针为正。",
        "formula": "\\oint_L Pdx+Qdy=\\iint_D(Q_x-P_y)d\\sigma"
      },
      {
        "name": "应用",
        "definition": "计算闭曲线积分、证明路径无关、求面积。",
        "intuition": "化线积分为重积分。",
        "example": "椭圆面积 $\\pi ab$。",
        "counterexample": "需满足单连通与可偏导条件。"
      }
    ],
    "keyPoints": [
      "正向边界：区域始终在左侧",
      "挖洞处理奇点",
      "面积公式 $S=\\frac12\\oint xdy-ydx$"
    ],
    "formulas": [
      "\\oint_L Pdx+Qdy=\\iint_D(Q_x-P_y)d\\sigma",
      "S=\\frac12\\oint xdy-ydx"
    ],
    "typicalProblems": [
      {
        "question": "用格林公式求 $\\oint_L xdy-ydx$，$L$ 为 $x^2+y^2=R^2$ 逆时针。",
        "approach": "$Q=x,P=-y$，$Q_x-P_y=2$。",
        "solution": "$=2\\pi R^2$。"
      },
      {
        "question": "验证 $\\oint_L\\frac{-y}{x^2+y^2}dx+\\frac{x}{x^2+y^2}dy$ 绕原点。",
        "approach": "原点外 $Q_x-P_y=0$ 但含奇点需挖洞。",
        "solution": "绕原点一圈为 $2\\pi$。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "边界方向反",
        "reason": "结果变号"
      },
      {
        "mistake": "域内有奇点仍用格林",
        "reason": "需挖去奇点"
      }
    ]
  },
  "uni-calc-down-c11-s4": {
    "summary": "掌握对面积的曲面积分（第一类）及投影法计算。",
    "readingTimeMinutes": 20,
    "concepts": [
      {
        "name": "第一类曲面积分",
        "definition": "$\\iint_\\Sigma f(x,y,z)\\,dS$；$dS=\\sqrt{1+z_x^2+z_y^2}\\,dxdy$（$z=z(x,y)$）。",
        "intuition": "对面积积分，与侧无关。",
        "example": "求曲面质量。",
        "counterexample": "参数曲面 $dS=|\\vec r_u\\times\\vec r_v|\\,dudv$。",
        "formula": "dS=\\sqrt{1+z_x^2+z_y^2}\\,dxdy"
      },
      {
        "name": "对称性",
        "definition": "关于坐标面对称时，奇函数积分为零。",
        "intuition": "简化计算。",
        "example": "球面对称取 $8$ 倍第一卦限。",
        "counterexample": "需被积函数与曲面配合。"
      }
    ],
    "keyPoints": [
      "投影到坐标面再积分",
      "参数方程求 $dS$",
      "曲面面积 $S=\\iint_\\Sigma dS$"
    ],
    "formulas": [
      "dS=\\sqrt{1+z_x^2+z_y^2}\\,dxdy",
      "S=\\iint_\\Sigma dS"
    ],
    "typicalProblems": [
      {
        "question": "求 $\\iint_\\Sigma z\\,dS$，$\\Sigma:z=x^2+y^2$ 被 $z=1$ 截部分。",
        "approach": "投影到 $xy$ 平面。",
        "solution": "化为 $\\iint_{x^2+y^2\\leq 1}(x^2+y^2)\\sqrt{1+4(x^2+y^2)}dxdy$，极坐标计算。"
      },
      {
        "question": "求球面 $x^2+y^2+z^2=R^2$ 面积。",
        "approach": "参数或对称。",
        "solution": "$4\\pi R^2$。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "$dS$ 公式用 $dxdy$ 而非 $d\\sigma$",
        "reason": "曲面元素不同"
      },
      {
        "mistake": "投影区域写错",
        "reason": "边界由曲面与平面交线定"
      }
    ]
  },
  "uni-calc-down-c11-s5": {
    "summary": "掌握对坐标的曲面积分（第二类）及侧的概念。",
    "readingTimeMinutes": 20,
    "concepts": [
      {
        "name": "第二类曲面积分",
        "definition": "$\\iint_\\Sigma P\\,dydz+Q\\,dzdx+R\\,dxdy$；表示通量 $\\iint\\vec F\\cdot\\vec n\\,dS$。",
        "intuition": "与曲面侧（法向）有关。",
        "example": "流体通过曲面的流量。",
        "counterexample": "封闭曲面通常取外侧。"
      },
      {
        "name": "计算法",
        "definition": "若 $z=z(x,y)$，$\\iint_\\Sigma R\\,dxdy=\\pm\\iint_D R(x,y,z(x,y))\\,dxdy$（上侧取+）。",
        "intuition": "投影到坐标面。",
        "example": "平面 $z=0$ 上侧 $\\iint R\\,dxdy$。",
        "counterexample": "三个分量分别投影。",
        "formula": "\\iint_\\Sigma\\vec F\\cdot\\vec n\\,dS"
      }
    ],
    "keyPoints": [
      "统一侧：上/外/前",
      "化为三个投影积分",
      "与高斯公式联系"
    ],
    "formulas": [
      "\\Phi=\\iint_\\Sigma\\vec F\\cdot\\vec n\\,dS",
      "\\iint_\\Sigma R\\,dxdy=\\pm\\iint_D R\\,dxdy"
    ],
    "typicalProblems": [
      {
        "question": "求 $\\iint_\\Sigma z\\,dxdy$，$\\Sigma$ 为 $z=x+y$ 在 $x^2+y^2\\leq 1$ 上侧。",
        "approach": "代入 $z=x+y$。",
        "solution": "$\\iint_{x^2+y^2\\leq 1}(x+y)dxdy=0$（对称）。"
      },
      {
        "question": "求 $\\iint_\\Sigma x\\,dydz$，$\\Sigma$ 为 $x=1$ 前侧 $0\\leq y,z\\leq 1$。",
        "approach": "直接积分。",
        "solution": "$\\int_0^1\\int_0^1 1\\,dzdy=1$。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "侧选错符号",
        "reason": "上侧/外侧为正"
      },
      {
        "mistake": "只算一个投影分量",
        "reason": "通量需三分量或统一公式"
      }
    ]
  },
  "uni-calc-down-c11-s6": {
    "summary": "掌握高斯公式（散度定理）$\\oiint_\\Sigma Pdydz+Qdzdx+Rdxdy=\\iiint_\\Omega(P_x+Q_y+R_z)dv$。",
    "readingTimeMinutes": 25,
    "concepts": [
      {
        "name": "高斯公式",
        "definition": "闭曲面 $\\Sigma$ 取外侧，$\\Omega$ 为所围区域，$P,Q,R$ 在 $\\Omega$ 上连续可偏导，则 $\\oiint_\\Sigma\\vec F\\cdot\\vec n\\,dS=\\iiint_\\Omega\\nabla\\cdot\\vec F\\,dv$。",
        "intuition": "闭曲面积分化为体积积分。",
        "example": "求 $\\oiint x\\,dydz+y\\,dzdx+z\\,dxdy$ 球面。",
        "counterexample": "需闭曲面且外侧。",
        "formula": "\\oiint_\\Sigma\\vec F\\cdot\\vec n\\,dS=\\iiint_\\Omega\\text{div}\\,\\vec F\\,dv"
      },
      {
        "name": "散度",
        "definition": "$\\text{div}\\,\\vec F=P_x+Q_y+R_z$；物理意义：源汇强度。",
        "intuition": "向量场发散程度。",
        "example": "不可压缩流 $\\text{div}\\,\\vec v=0$。",
        "counterexample": "散度为零不一定无源（需全局）。"
      }
    ],
    "keyPoints": [
      "外侧法向",
      "挖洞处理奇点",
      "与格林公式是二维特例"
    ],
    "formulas": [
      "\\oiint_\\Sigma\\vec F\\cdot\\vec n\\,dS=\\iiint_\\Omega\\text{div}\\,\\vec F\\,dv",
      "\\text{div}\\,\\vec F=P_x+Q_y+R_z"
    ],
    "typicalProblems": [
      {
        "question": "用高斯公式求 $\\oiint_\\Sigma x^2\\,dydz+y^2\\,dzdx+z^2\\,dxdy$，$\\Sigma$ 为球 $R$ 外侧面。",
        "approach": "$P=x^2,Q=y^2,R=z^2$，$\\text{div}=2(x+y+z)$。",
        "solution": "球对称积分为 0。"
      },
      {
        "question": "求 $\\text{div}(x\\vec i+y\\vec j+z\\vec k)$。",
        "approach": "分别求偏导。",
        "solution": "$3$。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "曲面未封闭",
        "reason": "高斯公式不适用"
      },
      {
        "mistake": "侧选内侧",
        "reason": "散度定理取外侧"
      }
    ]
  },
  "uni-calc-down-c11-s7": {
    "summary": "掌握斯托克斯公式（旋度定理）及环流量与旋度。",
    "readingTimeMinutes": 25,
    "concepts": [
      {
        "name": "斯托克斯公式",
        "definition": "$\\oint_L\\vec F\\cdot d\\vec r=\\iint_\\Sigma(\\nabla\\times\\vec F)\\cdot\\vec n\\,dS$；$L$ 为 $\\Sigma$ 正向边界。",
        "intuition": "环流量等于旋度通量。",
        "example": "与格林公式是斯托克斯特例。",
        "counterexample": "需 $L$ 与 $\\Sigma$ 定向一致。",
        "formula": "\\oint_L\\vec F\\cdot d\\vec r=\\iint_\\Sigma(\\nabla\\times\\vec F)\\cdot\\vec n\\,dS"
      },
      {
        "name": "旋度",
        "definition": "$\\nabla\\times\\vec F=\\begin{vmatrix}\\vec i&\\vec j&\\vec k\\\\\\partial_x&\\partial_y&\\partial_z\\\\P&Q&R\\end{vmatrix}$。",
        "intuition": "向量场旋转强度。",
        "example": "$\\nabla\\times(x\\vec i)=\\vec 0$。",
        "counterexample": "保守场旋度为零（单连通）。"
      }
    ],
    "keyPoints": [
      "右手定则：四指沿 $L$，拇指为 $\\vec n$",
      "计算旋度行列式",
      "应用：法拉第感应定律形式"
    ],
    "formulas": [
      "\\oint_L\\vec F\\cdot d\\vec r=\\iint_\\Sigma(\\nabla\\times\\vec F)\\cdot\\vec n\\,dS",
      "\\nabla\\times\\vec F=\\text{curl}\\,\\vec F"
    ],
    "typicalProblems": [
      {
        "question": "求 $\\nabla\\times(2y\\vec i+3z\\vec j+x\\vec k)$。",
        "approach": "行列式展开。",
        "solution": "$(-3,-1,-2)$。"
      },
      {
        "question": "用斯托克斯验证 $\\oint_L y\\,dx+z\\,dy+x\\,dz$，$L$ 为 $x^2+y^2=1$ 逆时针（$z=0$）。",
        "approach": "算旋度点乘 $dS$。",
        "solution": "可化为二重积分计算。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "$L$ 与 $\\Sigma$ 定向不匹配",
        "reason": "右手定则"
      },
      {
        "mistake": "旋度行列式符号错",
        "reason": "按标准公式"
      }
    ]
  },
  "uni-calc-down-c12-s1": {
    "summary": "掌握常数项级数的定义、收敛与发散、基本性质及几何级数。",
    "readingTimeMinutes": 20,
    "concepts": [
      {
        "name": "级数收敛",
        "definition": "部分和 $S_n=\\sum_{k=1}^n u_k$，若 $\\lim S_n=S$ 存在有限，则 $\\sum u_n$ 收敛于 $S$。",
        "intuition": "无穷项求和的极限。",
        "example": "几何级数 $\\sum ar^n$ 当 $|r|<1$ 收敛于 $a/(1-r)$。",
        "counterexample": "发散级数无和。",
        "formula": "\\sum u_n=S\\Leftrightarrow\\lim S_n=S"
      },
      {
        "name": "必要条件",
        "definition": "收敛级数必有 $\\lim u_n=0$；反之不成立（调和级数反例）。",
        "intuition": "项不趋于零必发散。",
        "example": "$\\sum 1/n$ 发散但 $u_n\\to 0$。",
        "counterexample": "必要条件不可作充分条件。"
      }
    ],
    "keyPoints": [
      "线性性：收敛级数可逐项加减数乘",
      "去掉/添加有限项不改变敛散性",
      "柯西准则：部分和构成柯西列"
    ],
    "formulas": [
      "\\sum_{n=0}^\\infty ar^n=\\frac a{1-r}\\ (|r|<1)",
      "u_n\\not\\to 0\\Rightarrow\\sum u_n\\text{ 发散}"
    ],
    "typicalProblems": [
      {
        "question": "判断 $\\sum_{n=1}^\\infty\\frac1{2^n}$ 的敛散性并求和。",
        "approach": "几何级数 $r=1/2$。",
        "solution": "收敛，和为 1。"
      },
      {
        "question": "证明 $\\sum\\frac1n$ 发散。",
        "approach": "积分判别或分组。",
        "solution": "调和级数发散。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "$u_n\\to 0$ 就判收敛",
        "reason": "调和级数反例"
      },
      {
        "mistake": "收敛级数可任意换序",
        "reason": "绝对收敛才可任意换序"
      }
    ]
  },
  "uni-calc-down-c12-s2": {
    "summary": "掌握正项级数比较、比值、根值审敛法及交错级数莱布尼茨判别法。",
    "readingTimeMinutes": 25,
    "concepts": [
      {
        "name": "比较审敛",
        "definition": "若 $0\\leq u_n\\leq v_n$，$\\sum v_n$ 收敛则 $\\sum u_n$ 收敛；$\\sum u_n$ 发散则 $\\sum v_n$ 发散。",
        "intuition": "与大级数比收敛，小级数比发散。",
        "example": "$\\sum 1/n^2$ 收敛（$p$ 级数 $p=2$）。",
        "counterexample": "需正项。",
        "formula": "u_n\\leq v_n,\\ \\sum v_n\\text{ 收敛}\\Rightarrow\\sum u_n\\text{ 收敛}"
      },
      {
        "name": "比值/根值",
        "definition": "$\\lim\\frac{u_{n+1}}{u_n}=\\rho$：$\\rho<1$ 收敛，$>1$ 发散；$\\lim\\sqrt[n]{u_n}=\\rho$ 同理。",
        "intuition": "适用于含阶乘、指数。",
        "example": "$\\sum n!/n^n$ 比值 $\\to 1/e<1$ 收敛。",
        "counterexample": "$\\rho=1$ 失效需其他法。"
      }
    ],
    "keyPoints": [
      "莱布尼茨：交错 $u_n\\downarrow 0$ 则收敛",
      "绝对收敛 $\\Rightarrow$ 收敛",
      "$p$-级数 $p>1$ 收敛"
    ],
    "formulas": [
      "\\lim\\frac{u_{n+1}}{u_n}=\\rho",
      "\\sum\\frac1{n^p}\\text{ 收敛}\\Leftrightarrow p>1"
    ],
    "typicalProblems": [
      {
        "question": "判断 $\\sum\\frac{n^2}{2^n}$。",
        "approach": "比值审敛。",
        "solution": "$\\rho=\\lim\\frac{(n+1)^2/2^{n+1}}{n^2/2^n}=\\frac12<1$，收敛。"
      },
      {
        "question": "判断 $\\sum(-1)^{n-1}/n$。",
        "approach": "莱布尼茨。",
        "solution": "收敛但非绝对收敛。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "比较级数选不当",
        "reason": "需估计阶"
      },
      {
        "mistake": "$\\rho=1$ 用比值法判发散或收敛",
        "reason": "失效"
      }
    ]
  },
  "uni-calc-down-c12-s3": {
    "summary": "掌握幂级数收敛半径、收敛域及和函数的连续性、逐项求导积分。",
    "readingTimeMinutes": 20,
    "concepts": [
      {
        "name": "幂级数",
        "definition": "$\\sum a_n(x-x_0)^n$；收敛半径 $R=1/\\limsup\\sqrt[n]{|a_n|}$ 或 $R=\\lim|a_n/a_{n+1}|$。",
        "intuition": "在 $(x_0-R,x_0+R)$ 内收敛。",
        "example": "$\\sum x^n/n$ 的 $R=1$。",
        "counterexample": "端点需单独讨论。",
        "formula": "R=1/\\limsup\\sqrt[n]{|a_n|}"
      },
      {
        "name": "和函数性质",
        "definition": "收敛区间内可逐项求导、逐项积分；和函数连续。",
        "intuition": "幂级数是\"好\"的函数。",
        "example": "$\\sum nx^n=x/(1-x)^2$。",
        "counterexample": "端点可能发散但和函数可延拓。"
      }
    ],
    "keyPoints": [
      "先求 $R$ 再判端点",
      "和函数微分积分不改变半径（端点另论）",
      "泰勒级数是特殊幂级数"
    ],
    "formulas": [
      "\\sum_{n=0}^\\infty x^n=\\frac1{1-x}\\ (|x|<1)",
      "R=\\lim|a_n/a_{n+1}|"
    ],
    "typicalProblems": [
      {
        "question": "求 $\\sum n x^{n-1}$ 的和函数（$|x|<1$）。",
        "approach": "逐项积分 $\\sum x^n=1/(1-x)$ 再求导。",
        "solution": "$1/(1-x)^2$。"
      },
      {
        "question": "求 $\\sum x^n/n$ 的收敛域。",
        "approach": "$R=1$，$x=1$ 发散，$x=-1$ 条件收敛。",
        "solution": "$[-1,1)$。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "收敛域漏判端点",
        "reason": "$x=\\pm R$ 单独算"
      },
      {
        "mistake": "逐项求导后收敛半径变小",
        "reason": "一般不变，端点需注意"
      }
    ]
  },
  "uni-calc-down-c12-s4": {
    "summary": "掌握函数展开成幂级数：直接法与间接法（代入、求导、积分）。",
    "readingTimeMinutes": 20,
    "concepts": [
      {
        "name": "泰勒展开",
        "definition": "$f(x)=\\sum\\frac{f^{(n)}(x_0)}{n!}(x-x_0)^n$；麦克劳林 $x_0=0$。",
        "intuition": "系数由各阶导数确定。",
        "example": "$e^x=\\sum x^n/n!$。",
        "counterexample": "需 $f$ 在 $x_0$ 某邻域有各阶导数且余项趋于零。"
      },
      {
        "name": "间接展开",
        "definition": "利用已知展开式通过代入、求导、积分得到新展开。",
        "intuition": "避免重复求高阶导。",
        "example": "$\\ln(1+x)=\\sum(-1)^{n-1}x^n/n$ 由 $\\int 1/(1+x)$ 得。",
        "counterexample": "收敛域可能缩小。"
      }
    ],
    "keyPoints": [
      "常用：$e^x,\\sin x,\\cos x,\\ln(1+x),(1+x)^\\alpha$",
      "奇偶性简化系数",
      "展开阶数与余项"
    ],
    "formulas": [
      "e^x=\\sum\\frac{x^n}{n!}",
      "\\ln(1+x)=\\sum(-1)^{n-1}\\frac{x^n}{n}"
    ],
    "typicalProblems": [
      {
        "question": "将 $1/(1+x^2)$ 展开为 $x$ 的幂级数。",
        "approach": "代入 $-x^2$ 到 $1/(1-u)$。",
        "solution": "$\\sum(-1)^n x^{2n}$，$|x|<1$。"
      },
      {
        "question": "求 $\\sin x$ 的麦克劳林展开至 $x^5$。",
        "approach": "各阶导数在 0 取值。",
        "solution": "$x-x^3/3!+x^5/5!+\\cdots$。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "间接展开忘记收敛域",
        "reason": "代入后域可能变"
      },
      {
        "mistake": "非解析函数强行泰勒",
        "reason": "如 $e^{-1/x^2}$ 在 0"
      }
    ]
  },
  "uni-calc-down-c12-s5": {
    "summary": "掌握幂级数在近似计算、求和、积分中的应用。",
    "readingTimeMinutes": 20,
    "concepts": [
      {
        "name": "近似计算",
        "definition": "用有限项截断幂级数估计函数值并估计余项。",
        "intuition": "拉格朗日余项控制误差。",
        "example": "$\\pi$ 的级数表示。",
        "counterexample": "收敛慢需加速或换级数。"
      },
      {
        "name": "求和",
        "definition": "将数项级数视为幂级数在特殊点的值。",
        "intuition": "$\\sum 1/n^2=\\pi^2/6$ 与 $\\ln(1-x)$ 等联系。",
        "example": "$\\sum n/2^n=2$ 由 $x/(1-x)^2$ 在 $x=1/2$。",
        "counterexample": "需在收敛域内取值。"
      }
    ],
    "keyPoints": [
      "逐项积分求和",
      "微分方程幂级数解",
      "数值计算选快速收敛展开"
    ],
    "formulas": [
      "|R_n|\\leq\\frac{M}{(n+1)!}|x-x_0|^{n+1}",
      "S(x)=\\sum a_n x^n\\Rightarrow\\sum a_n=S(1)"
    ],
    "typicalProblems": [
      {
        "question": "用 $\\ln(1+x)$ 展开近似 $\\ln 1.1$。",
        "approach": "取前几项。",
        "solution": "$\\ln 1.1\\approx 0.1-0.005+\\cdots\\approx 0.0953$。"
      },
      {
        "question": "求 $\\sum_{n=1}^\\infty n/2^n$。",
        "approach": "令 $S(x)=\\sum nx^n=x/(1-x)^2$，$x=1/2$。",
        "solution": "$S(1/2)=2$。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "截断项数过少误差大",
        "reason": "用余项估计"
      },
      {
        "mistake": "在发散点代入级数",
        "reason": "需在收敛域内"
      }
    ]
  },
  "uni-calc-down-c12-s6": {
    "summary": "理解函数项级数一致收敛的定义、判别法（魏尔斯特拉斯 M 判别法）及基本性质。",
    "readingTimeMinutes": 25,
    "concepts": [
      {
        "name": "一致收敛",
        "definition": "若 $\\forall\\varepsilon>0,\\ \\exists N$，$n>N$ 时 $\\sup_x|R_n(x)|<\\varepsilon$，则 $\\sum u_n(x)$ 在 $D$ 上一致收敛。",
        "intuition": "余项对整个域一致小。",
        "example": "$\\sum x^n$ 在 $[-r,r]$（$r<1$）一致收敛。",
        "counterexample": "逐点收敛不一定一致收敛。"
      },
      {
        "name": "M 判别法",
        "definition": "若 $|u_n(x)|\\leq M_n$ 且 $\\sum M_n$ 收敛，则 $\\sum u_n$ 一致收敛。",
        "intuition": "用优级数控制。",
        "example": "$\\sum\\frac{x^n}{n^2}$ 在 $|x|\\leq 1$ 用 $M_n=1/n^2$。",
        "counterexample": "需找到合适的 $M_n$。"
      }
    ],
    "keyPoints": [
      "一致收敛保证逐项积分、连续性和（条件下）逐项求导",
      "幂级数在收敛区间内闭子区间一致收敛",
      "傅里叶级数需讨论收敛性"
    ],
    "formulas": [
      "|u_n(x)|\\leq M_n,\\ \\sum M_n\\text{ 收敛}\\Rightarrow\\text{ 一致收敛}"
    ],
    "typicalProblems": [
      {
        "question": "证明 $\\sum x^n/n^2$ 在 $|x|\\leq 1$ 一致收敛。",
        "approach": "M 判别法 $M_n=1/n^2$。",
        "solution": "$\\sum 1/n^2$ 收敛。"
      },
      {
        "question": "说明 $\\sum x^n$ 在 $(0,1)$ 不一致收敛。",
        "approach": "余项 $x^{n+1}/(1-x)$ 在 $x\\to 1$ 无上界。",
        "solution": "一致收敛需闭区间且 $|x|\\leq r<1$。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "逐点收敛当一致收敛",
        "reason": "需对全体 $x$ 一致"
      },
      {
        "mistake": "逐项求导不验一致收敛",
        "reason": "可能错"
      }
    ]
  },
  "uni-calc-down-c12-s7": {
    "summary": "掌握傅里叶级数的系数公式及 $2\\pi$ 周期函数展开。",
    "readingTimeMinutes": 20,
    "concepts": [
      {
        "name": "傅里叶系数",
        "definition": "$f$ 以 $2\\pi$ 为周期：$a_n=\\frac1\\pi\\int_{-\\pi}^\\pi f(x)\\cos nx\\,dx$，$b_n=\\frac1\\pi\\int_{-\\pi}^\\pi f(x)\\sin nx\\,dx$；$f\\sim\\frac{a_0}{2}+\\sum(a_n\\cos nx+b_n\\sin nx)$。",
        "intuition": "正交基 $\\{1,\\cos nx,\\sin nx\\}$ 展开。",
        "example": "方波、锯齿波展开。",
        "counterexample": "需 $f$ 可积；收敛性另论。",
        "formula": "a_n=\\frac1\\pi\\int f\\cos nx\\,dx"
      },
      {
        "name": "狄利克雷条件",
        "definition": "分段光滑、有限极值点时傅里叶级数收敛于 $\\frac{f(x^+)+f(x^-)}{2}$。",
        "intuition": "间断点收敛于左右平均。",
        "example": "跳跃间断点收敛于中间值。",
        "counterexample": "不满足条件可能发散。"
      }
    ],
    "keyPoints": [
      "奇函数仅正弦项（$a_n=0$）",
      "偶函数仅余弦项",
      "周期 $T$ 时换元 $t=2\\pi x/T$"
    ],
    "formulas": [
      "a_n=\\frac1\\pi\\int_{-\\pi}^\\pi f\\cos nx\\,dx",
      "b_n=\\frac1\\pi\\int_{-\\pi}^\\pi f\\sin nx\\,dx"
    ],
    "typicalProblems": [
      {
        "question": "求 $f(x)=x$（$-\\pi<x<\\pi$）的傅里叶级数。",
        "approach": "奇函数，$b_n=\\frac2\\pi\\int_0^\\pi x\\sin nx\\,dx$。",
        "solution": "$2\\sum(-1)^{n+1}\\frac{\\sin nx}{n}$。"
      },
      {
        "question": "求 $f(x)=|x|$（$-\\pi\\leq x\\leq\\pi$）展开。",
        "approach": "偶函数求 $a_n$。",
        "solution": "仅余弦项。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "积分区间错",
        "reason": "一个周期 $[-\\pi,\\pi]$"
      },
      {
        "mistake": "间断点认为收敛于函数值",
        "reason": "收敛于左右平均"
      }
    ]
  },
  "uni-calc-down-c12-s8": {
    "summary": "掌握一般周期函数的傅里叶级数及复数形式。",
    "readingTimeMinutes": 20,
    "concepts": [
      {
        "name": "一般周期",
        "definition": "周期 $T$，令 $\\omega=2\\pi/T$，$f(x)\\sim\\frac{a_0}{2}+\\sum(a_n\\cos n\\omega x+b_n\\sin n\\omega x)$，系数积分区间长 $T$。",
        "intuition": "任意周期化为标准形。",
        "example": "周期 2 的函数。",
        "counterexample": "公式中 $\\omega$ 与 $T$ 对应。"
      },
      {
        "name": "复数形式",
        "definition": "$f\\sim\\sum c_n e^{in\\omega x}$，$c_n=\\frac1T\\int f e^{-in\\omega x}dx$；$c_{-n}=\\overline{c_n}$（实函数）。",
        "intuition": "指数基展开。",
        "example": "信号处理常用。",
        "counterexample": "需理解共轭对称。"
      }
    ],
    "keyPoints": [
      "先确定周期 $T$ 与 $\\omega$",
      "非 $2\\pi$ 周期换元",
      "帕塞瓦尔等式：能量守恒"
    ],
    "formulas": [
      "\\omega=\\frac{2\\pi}{T}",
      "c_n=\\frac1T\\int f e^{-in\\omega x}dx"
    ],
    "typicalProblems": [
      {
        "question": "求 $f(x)=x$ 在 $(-1,1)$ 周期 2 的傅里叶展开。",
        "approach": "$T=2,\\ \\omega=\\pi$。",
        "solution": "按公式算 $a_n,b_n$。"
      },
      {
        "question": "写出 $\\cos x$ 的复数傅里叶级数。",
        "approach": "欧拉公式 $\\cos x=\\frac{e^{ix}+e^{-ix}}{2}$。",
        "solution": "$c_1=c_{-1}=1/2$，其余为 0。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "周期 $T$ 与 $\\omega$ 混淆",
        "reason": "$\\omega=2\\pi/T$"
      },
      {
        "mistake": "复系数共轭关系错",
        "reason": "实函数 $c_{-n}=\\overline{c_n}$"
      }
    ]
  },
  "uni-la-c1-s1": {
    "summary": "掌握二阶、三阶行列式的定义、对角线法则与展开计算。",
    "readingTimeMinutes": 20,
    "concepts": [
      {
        "name": "二阶行列式",
        "definition": "$\\begin{vmatrix}a&b\\\\c&d\\end{vmatrix}=ad-bc$。",
        "intuition": "主对角线乘积减副对角线乘积。",
        "example": "$\\begin{vmatrix}1&2\\\\3&4\\end{vmatrix}=-2$。",
        "counterexample": "三阶以上不能用对角线法则。",
        "formula": "\\det\\begin{pmatrix}a&b\\\\c&d\\end{pmatrix}=ad-bc"
      },
      {
        "name": "三阶行列式",
        "definition": "按第一行展开：$a_{11}M_{11}-a_{12}M_{12}+a_{13}M_{13}$，或萨鲁斯法则（仅三阶）。",
        "intuition": "代数余子式展开。",
        "example": "$\\begin{vmatrix}1&0&0\\\\0&2&0\\\\0&0&3\\end{vmatrix}=6$。",
        "counterexample": "萨鲁斯法则不能推广到四阶。"
      }
    ],
    "keyPoints": [
      "展开按行（列）选零多的行",
      "符号 $(-1)^{i+j}$",
      "二阶、三阶是 n 阶特例"
    ],
    "formulas": [
      "\\begin{vmatrix}a&b\\\\c&d\\end{vmatrix}=ad-bc",
      "a_{ij}M_{ij}\\text{ 展开}"
    ],
    "typicalProblems": [
      {
        "question": "计算 $\\begin{vmatrix}2&1\\\\-1&3\\end{vmatrix}$。",
        "approach": "公式 $ad-bc$。",
        "solution": "$6+1=7$。"
      },
      {
        "question": "计算 $\\begin{vmatrix}1&2&3\\\\0&1&4\\\\5&6&0\\end{vmatrix}$。",
        "approach": "按第一行展开或化零。",
        "solution": "按第三列展开较简，得 $-5\\cdot\\begin{vmatrix}2&3\\\\1&4\\end{vmatrix}+0=25$。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "四阶用对角线法则",
        "reason": "仅三阶可用萨鲁斯"
      },
      {
        "mistake": "余子式符号错",
        "reason": "$(-1)^{i+j}$"
      }
    ]
  },
  "uni-la-c1-s2": {
    "summary": "掌握 n 阶行列式定义所需的排列、对换与逆序数概念。",
    "readingTimeMinutes": 20,
    "concepts": [
      {
        "name": "排列与逆序数",
        "definition": "$n$ 个不同自然数 $j_1j_2\\cdots j_n$ 的排列；逆序数 $\\tau(j_1\\cdots j_n)$ 为逆序对个数。",
        "intuition": "排列描述下标顺序；逆序数决定符号。",
        "example": "$\\tau(231)=2$。",
        "counterexample": "偶排列 $\\tau$ 为偶，奇排列 $\\tau$ 为奇。"
      },
      {
        "name": "对换",
        "definition": "交换排列中两元素称为对换；对换改变排列奇偶性。",
        "intuition": "任意排列可经对换化为标准排列。",
        "example": "相邻对换与远距对换。",
        "counterexample": "对换次数奇偶性不变。"
      }
    ],
    "keyPoints": [
      "标准排列 $12\\cdots n$ 逆序数为 0",
      "对换奇偶性：$(-1)^{\\text{对换次数}}$",
      "为 n 阶行列式定义铺垫"
    ],
    "typicalProblems": [
      {
        "question": "求排列 41352 的逆序数。",
        "approach": "逐个统计逆序对。",
        "solution": "$\\tau=5$（奇排列）。"
      },
      {
        "question": "证明对换改变排列奇偶性。",
        "approach": "归纳或分析逆序数变化。",
        "solution": "对换使逆序数奇偶性改变。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "逆序数与对换次数混淆",
        "reason": "逆序数是固有量"
      },
      {
        "mistake": "认为任意排列逆序数相同",
        "reason": "不同排列一般不同"
      }
    ]
  },
  "uni-la-c1-s3": {
    "summary": "掌握 n 阶行列式的严格定义及按行（列）展开定理。",
    "readingTimeMinutes": 25,
    "concepts": [
      {
        "name": "n 阶行列式",
        "definition": "$D=\\sum_{j_1\\cdots j_n}(-1)^{\\tau(j_1\\cdots j_n)}a_{1j_1}\\cdots a_{nj_n}$；或归纳定义按第一行展开。",
        "intuition": "所有排列项带符号求和。",
        "example": "对角行列式 $=\\prod a_{ii}$。",
        "counterexample": "定义不依赖展开行选择（需证）。",
        "formula": "D=\\sum_P \\text{sgn}(P)\\prod a_{i,p_i}"
      },
      {
        "name": "按行展开",
        "definition": "$D=\\sum_{j=1}^n a_{ij}A_{ij}$，$A_{ij}=(-1)^{i+j}M_{ij}$ 为代数余子式。",
        "intuition": "降阶计算。",
        "example": "四阶行列式按行展开降为三阶。",
        "counterexample": "必须整行（列）展开。"
      }
    ],
    "keyPoints": [
      "异变零：行倍加不改变行列式",
      "某行全零则 $D=0$",
      "三角行列式 $=$ 对角线乘积"
    ],
    "typicalProblems": [
      {
        "question": "用定义或展开计算 $\\begin{vmatrix}1&0&0&0\\\\2&3&0&0\\\\4&5&6&0\\\\7&8&9&1\\end{vmatrix}$。",
        "approach": "下三角行列式。",
        "solution": "$D=1\\cdot 3\\cdot 6\\cdot 1=18$。"
      },
      {
        "question": "按第二列展开 $\\begin{vmatrix}0&1&2\\\\3&0&1\\\\2&1&0\\end{vmatrix}$。",
        "approach": "选有 0 的列。",
        "solution": "计算得 $3$。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "只展开部分元素",
        "reason": "必须整行或整列"
      },
      {
        "mistake": "代数余子式符号错",
        "reason": "$A_{ij}=(-1)^{i+j}M_{ij}$"
      }
    ]
  },
  "uni-la-c1-s4": {
    "summary": "掌握行列式的性质：转置、行交换、倍加、数乘行及拆分。",
    "readingTimeMinutes": 25,
    "concepts": [
      {
        "name": "基本性质",
        "definition": "$D^T=D$；交换两行变号；某行全零则 $D=0$；行倍加不变；某行公因子可提出。",
        "intuition": "行变换与列变换对称。",
        "example": "上三角化求值。",
        "counterexample": "行倍加不改变行列式是化简关键。"
      },
      {
        "name": "推论",
        "definition": "两行成比例则 $D=0$；$|AB|=|A||B|$（方阵）。",
        "intuition": "线性相关行导致行列式为零。",
        "example": "$|2A|=2^n|A|$（$n$ 阶）。",
        "counterexample": "乘法公式需方阵。",
        "formula": "|AB|=|A||B|"
      }
    ],
    "keyPoints": [
      "化三角形：倍加消元",
      "提取公因子",
      "拆行（列）仅当便于计算"
    ],
    "formulas": [
      "|AB|=|A||B|",
      "|kA|=k^n|A|"
    ],
    "typicalProblems": [
      {
        "question": "计算 $\\begin{vmatrix}1&1&1\\\\1&2&3\\\\1&4&9\\end{vmatrix}$（范德蒙德型）。",
        "approach": "行倍加消元。",
        "solution": "化为上三角得 $2$。"
      },
      {
        "question": "已知 $|A|=2$，求 $|2A|$（$A$ 为三阶）。",
        "approach": "$|2A|=2^3|A|=16$。",
        "solution": "$16$。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "行倍加时忘记不改变行列式",
        "reason": "与矩阵秩变换混淆"
      },
      {
        "mistake": "$|A+B|\\neq|A|+|B|$",
        "reason": "无此公式"
      }
    ]
  },
  "uni-la-c1-s5": {
    "summary": "熟练运用按行（列）展开、范德蒙德行列式及递推计算。",
    "readingTimeMinutes": 20,
    "concepts": [
      {
        "name": "范德蒙德行列式",
        "definition": "$V_n=\\begin{vmatrix}1&1&\\cdots&1\\\\x_1&x_2&\\cdots&x_n\\\\\\vdots&\\vdots&\\ddots&\\vdots\\\\x_1^{n-1}&\\cdots&x_n^{n-1}\\end{vmatrix}=\\prod_{1\\leq i<j\\leq n}(x_j-x_i)$。",
        "intuition": "节点不同时非零。",
        "example": "$V_3=(x_2-x_1)(x_3-x_1)(x_3-x_2)$。",
        "counterexample": "两节点相等则 $V_n=0$。",
        "formula": "V_n=\\prod_{i<j}(x_j-x_i)"
      },
      {
        "name": "递推法",
        "definition": "按行展开建立 $D_n$ 与 $D_{n-1}$ 关系。",
        "intuition": "三对角、爪型行列式常用。",
        "example": "$D_n=aD_{n-1}+bD_{n-2}$。",
        "counterexample": "需正确建立递推。"
      }
    ],
    "keyPoints": [
      "选零多的行（列）展开",
      "先化简再展开",
      "范德蒙德识别"
    ],
    "formulas": [
      "V_n=\\prod_{i<j}(x_j-x_i)"
    ],
    "typicalProblems": [
      {
        "question": "计算 $\\begin{vmatrix}1&1&1\\\\a&b&c\\\\a^2&b^2&c^2\\end{vmatrix}$。",
        "approach": "范德蒙德。",
        "solution": "$(b-a)(c-a)(c-b)$。"
      },
      {
        "question": "计算三对角 $\\begin{vmatrix}2&1&0\\\\1&2&1\\\\0&1&2\\end{vmatrix}$。",
        "approach": "按第一行展开递推。",
        "solution": "$D_3=2D_2-D_1=4$。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "范德蒙德公式顺序错",
        "reason": "$x_j-x_i$ 且 $i<j$"
      },
      {
        "mistake": "递推初值错",
        "reason": "$D_1,D_2$ 需正确"
      }
    ]
  },
  "uni-la-c2-s1": {
    "summary": "掌握矩阵概念、矩阵与线性方程组的关系及矩阵表示。",
    "readingTimeMinutes": 20,
    "concepts": [
      {
        "name": "矩阵",
        "definition": "由 $m\\times n$ 个数排成 $m$ 行 $n$ 列的数表 $A=(a_{ij})$；同型矩阵可加减。",
        "intuition": "线性方程组、变换的紧凑表示。",
        "example": "系数矩阵与增广矩阵。",
        "counterexample": "矩阵乘法不满足交换律。"
      },
      {
        "name": "方程组矩阵形式",
        "definition": "$A\\mathbf x=\\mathbf b$，$\\mathbf x=(x_1,\\ldots,x_n)^T$。",
        "intuition": "解向量满足线性组合。",
        "example": "$\\begin{cases}x+y=1\\\\x-y=0\\end{cases}$ 的 $A=\\begin{pmatrix}1&1\\\\1&-1\\end{pmatrix}$。",
        "counterexample": "列数须等于未知数个数。"
      }
    ],
    "keyPoints": [
      "零矩阵、单位矩阵 $E$",
      "矩阵与行列式不同（方阵才有行列式）",
      "增广矩阵 $(A|\\mathbf b)$ 用于求解"
    ],
    "typicalProblems": [
      {
        "question": "写出方程组 $\\begin{cases}2x-y=3\\\\x+3y=1\\end{cases}$ 的矩阵形式。",
        "approach": "$A\\mathbf x=\\mathbf b$。",
        "solution": "$\\begin{pmatrix}2&-1\\\\1&3\\end{pmatrix}\\begin{pmatrix}x\\\\y\\end{pmatrix}=\\begin{pmatrix}3\\\\1\\end{pmatrix}$。"
      },
      {
        "question": "设 $A=\\begin{pmatrix}1&2\\\\3&4\\end{pmatrix}$，求 $2A-A^T$。",
        "approach": "数乘与转置。",
        "solution": "$\\begin{pmatrix}1&-1\\\\-1&1\\end{pmatrix}$。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "矩阵乘法写错维度",
        "reason": "$A_{m\\times n}B_{n\\times p}$"
      },
      {
        "mistake": "把矩阵当行列式运算",
        "reason": "概念不同"
      }
    ]
  },
  "uni-la-c2-s2": {
    "summary": "掌握矩阵的加法、数乘、乘法、转置及运算律。",
    "readingTimeMinutes": 20,
    "concepts": [
      {
        "name": "矩阵乘法",
        "definition": "$C=AB$，$c_{ij}=\\sum_k a_{ik}b_{kj}$；$A_{m\\times n}B_{n\\times p}=C_{m\\times p}$。",
        "intuition": "左列数=右行数。",
        "example": "$\\begin{pmatrix}1&0\\\\0&1\\end{pmatrix}A=A$。",
        "counterexample": "一般 $AB\\neq BA$。",
        "formula": "c_{ij}=\\sum_k a_{ik}b_{kj}"
      },
      {
        "name": "转置",
        "definition": "$(A^T)_{ij}=a_{ji}$；$(AB)^T=B^TA^T$。",
        "intuition": "行列互换。",
        "example": "对称矩阵 $A^T=A$。",
        "counterexample": "转置与逆可交换（可逆时）。"
      }
    ],
    "keyPoints": [
      "结合律 $(AB)C=A(BC)$",
      "分配律",
      "数乘与乘法可交换"
    ],
    "formulas": [
      "(AB)^T=B^TA^T",
      "(AB)C=A(BC)"
    ],
    "typicalProblems": [
      {
        "question": "计算 $AB$，$A=\\begin{pmatrix}1&2\\\\0&1\\end{pmatrix},\\ B=\\begin{pmatrix}1&1\\\\1&0\\end{pmatrix}$。",
        "approach": "按定义。",
        "solution": "$AB=\\begin{pmatrix}3&1\\\\1&0\\end{pmatrix}$。"
      },
      {
        "question": "验证 $(AB)^T=B^TA^T$。",
        "approach": "取具体矩阵。",
        "solution": "两边计算相等。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "维度不匹配仍相乘",
        "reason": "检查内维"
      },
      {
        "mistake": "$(AB)^{-1}=A^{-1}B^{-1}$",
        "reason": "应为 $B^{-1}A^{-1}$"
      }
    ]
  },
  "uni-la-c2-s3": {
    "summary": "掌握逆矩阵定义、性质及用伴随矩阵、初等变换求逆。",
    "readingTimeMinutes": 25,
    "concepts": [
      {
        "name": "逆矩阵",
        "definition": "若 $AB=BA=E$，则 $B=A^{-1}$ 存在；$A$ 可逆 $\\Leftrightarrow |A|\\neq 0$。",
        "intuition": "方阵的\"倒数\"。",
        "example": "$\\begin{pmatrix}2&0\\\\0&3\\end{pmatrix}^{-1}=\\begin{pmatrix}1/2&0\\\\0&1/3\\end{pmatrix}$。",
        "counterexample": "非方阵无逆矩阵。",
        "formula": "AA^{-1}=A^{-1}A=E"
      },
      {
        "name": "伴随求逆",
        "definition": "$A^{-1}=\\frac1{|A|}A^*$，$A^*$ 为伴随（代数余子式转置）。",
        "intuition": "二阶公式直接。",
        "example": "三阶以上计算量大。",
        "counterexample": "$|A|=0$ 不可逆。",
        "formula": "A^{-1}=\\frac1{|A|}A^*"
      }
    ],
    "keyPoints": [
      "$(AB)^{-1}=B^{-1}A^{-1}$",
      "初等行变换 $(A|E)\\to(E|A^{-1})$",
      "可逆等价于满秩（方阵）"
    ],
    "formulas": [
      "A^{-1}=\\frac1{|A|}A^*",
      "(AB)^{-1}=B^{-1}A^{-1}"
    ],
    "typicalProblems": [
      {
        "question": "求 $A=\\begin{pmatrix}1&2\\\\3&4\\end{pmatrix}$ 的逆。",
        "approach": "二阶公式或伴随。",
        "solution": "$A^{-1}=\\begin{pmatrix}-2&1\\\\3/2&-1/2\\end{pmatrix}$。"
      },
      {
        "question": "判断 $A=\\begin{pmatrix}1&2\\\\2&4\\end{pmatrix}$ 是否可逆。",
        "approach": "$|A|=0$。",
        "solution": "不可逆。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "不可逆矩阵求逆",
        "reason": "先判 $|A|\\neq 0$"
      },
      {
        "mistake": "$(A+B)^{-1}=A^{-1}+B^{-1}$",
        "reason": "一般不成立"
      }
    ]
  },
  "uni-la-c2-s4": {
    "summary": "掌握矩阵分块运算及分块求逆（对角块、三角块）。",
    "readingTimeMinutes": 20,
    "concepts": [
      {
        "name": "分块矩阵",
        "definition": "将矩阵划分为子块，加法对应块相加；乘法按块乘法（维数匹配）。",
        "intuition": "大矩阵分块简化运算。",
        "example": "$\\begin{pmatrix}A&0\\\\0&B\\end{pmatrix}^{-1}=\\begin{pmatrix}A^{-1}&0\\\\0&B^{-1}\\end{pmatrix}$。",
        "counterexample": "块乘法维数须匹配。"
      },
      {
        "name": "分块求逆",
        "definition": "对角块矩阵逆为各块逆；$\\begin{pmatrix}A&C\\\\0&B\\end{pmatrix}^{-1}=\\begin{pmatrix}A^{-1}&-A^{-1}CB^{-1}\\\\0&B^{-1}\\end{pmatrix}$。",
        "intuition": "上三角块逆公式。",
        "example": "分块对角阵求逆。",
        "counterexample": "公式需块可逆。"
      }
    ],
    "keyPoints": [
      "分块转置：块转置且转置",
      "分块用于理论证明",
      "稀疏结构利用分块"
    ],
    "formulas": [
      "\\begin{pmatrix}A&0\\\\0&B\\end{pmatrix}^{-1}=\\begin{pmatrix}A^{-1}&0\\\\0&B^{-1}\\end{pmatrix}"
    ],
    "typicalProblems": [
      {
        "question": "设 $A=\\begin{pmatrix}E&0\\\\C&D\\end{pmatrix}$（$E,D$ 可逆），求 $A^{-1}$。",
        "approach": "分块公式。",
        "solution": "$A^{-1}=\\begin{pmatrix}E&0\\\\-D^{-1}CE&D^{-1}\\end{pmatrix}$。"
      },
      {
        "question": "计算 $\\begin{pmatrix}1&0&2\\\\0&1&0\\\\3&0&1\\end{pmatrix}\\begin{pmatrix}1&1\\\\0&1\\\\1&0\\end{pmatrix}$ 的分块乘法。",
        "approach": "按块划分。",
        "solution": "按块乘法规则计算。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "分块乘法维数不匹配",
        "reason": "左块列=右块行"
      },
      {
        "mistake": "非对角块直接用对角公式",
        "reason": "用正确分块逆公式"
      }
    ]
  },
  "uni-la-c3-s1": {
    "summary": "掌握矩阵的初等变换、初等矩阵及标准形（行阶梯、行最简）。",
    "readingTimeMinutes": 20,
    "concepts": [
      {
        "name": "初等变换",
        "definition": "交换两行、某行乘非零常数、某行倍加另一行；列变换类似。",
        "intuition": "解方程组、求秩、求逆的核心工具。",
        "example": "高斯消元。",
        "counterexample": "变换不改变方程组解集（行变换）。"
      },
      {
        "name": "初等矩阵",
        "definition": "单位阵经一次初等变换得到；左乘 $A$=对 $A$ 作行变换，右乘=列变换。",
        "intuition": "变换的矩阵表示。",
        "example": "$E_{ij}$ 交换行。",
        "counterexample": "初等矩阵均可逆。"
      }
    ],
    "keyPoints": [
      "行最简形：主元为 1，主元列其余为 0",
      "等价标准形不唯一（阶梯形）但秩相同",
      "$(A|E)\\to(E|A^{-1})$"
    ],
    "typicalProblems": [
      {
        "question": "用初等变换化 $\\begin{pmatrix}1&2&3\\\\2&4&6\\\\1&1&1\\end{pmatrix}$ 为行阶梯形。",
        "approach": "倍加消元。",
        "solution": "第二行全零，第三行主元。"
      },
      {
        "question": "求初等矩阵 $E$ 使 $EA$ 交换 $A$ 第一、二行。",
        "approach": "$E=E_{12}$。",
        "solution": "$E=\\begin{pmatrix}0&1&0\\\\1&0&0\\\\0&0&1\\end{pmatrix}$。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "行变换用于行列式时忘记变号/提因子",
        "reason": "交换行变号"
      },
      {
        "mistake": "混淆行最简与阶梯形",
        "reason": "最简要求主元上方也为 0"
      }
    ]
  },
  "uni-la-c3-s2": {
    "summary": "掌握矩阵秩的定义、初等变换求秩及秩的性质。",
    "readingTimeMinutes": 25,
    "concepts": [
      {
        "name": "矩阵的秩",
        "definition": "$R(A)$=行秩=列秩=非零子式的最高阶数；行阶梯形主元个数。",
        "intuition": "线性无关行（列）的最大个数。",
        "example": "$R\\begin{pmatrix}1&2\\\\2&4\\end{pmatrix}=1$。",
        "counterexample": "零矩阵秩为 0。",
        "formula": "R(A)=\\text{行阶梯形主元个数}"
      },
      {
        "name": "秩的性质",
        "definition": "$R(A)=R(A^T)$；$R(AB)\\leq\\min(R(A),R(B))$；$P,Q$ 可逆则 $R(PAQ)=R(A)$。",
        "intuition": "初等变换不改变秩。",
        "example": "满秩方阵可逆。",
        "counterexample": "秩不等式取等需额外条件。"
      }
    ],
    "keyPoints": [
      "求秩：初等行变换化阶梯形",
      "秩=主元个数",
      "与解的结构密切相关"
    ],
    "formulas": [
      "R(A)=R(A^T)",
      "R(AB)\\leq\\min(R(A),R(B))"
    ],
    "typicalProblems": [
      {
        "question": "求 $A=\\begin{pmatrix}1&2&3\\\\2&4&6\\\\1&1&1\\end{pmatrix}$ 的秩。",
        "approach": "行倍加。",
        "solution": "$R(A)=2$。"
      },
      {
        "question": "设 $A$ 三阶，$R(A)=2$，$|A|$ 是否为零？",
        "approach": "秩小于阶则行列式为零。",
        "solution": "$|A|=0$。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "秩=行数或列数",
        "reason": "需看主元个数"
      },
      {
        "mistake": "$R(A+B)\\leq R(A)+R(B)$ 当等号",
        "reason": "一般严格小于"
      }
    ]
  },
  "uni-la-c3-s3": {
    "summary": "掌握线性方程组解的判定（秩）及高斯消元法求解。",
    "readingTimeMinutes": 20,
    "concepts": [
      {
        "name": "解的判定",
        "definition": "设 $R(A)=r,\\ R(A|\\mathbf b)=\\bar r$：$r=\\bar r=n$ 唯一解；$r=\\bar r<n$ 无穷解；$r<\\bar r$ 无解。",
        "intuition": "秩比较是核心。",
        "example": "$n=2,r=\\bar r=2$ 唯一解。",
        "counterexample": "增广矩阵秩需一并计算。",
        "formula": "r=\\bar r=n\\Leftrightarrow\\text{ 唯一解}"
      },
      {
        "name": "高斯消元",
        "definition": "对 $(A|\\mathbf b)$ 行变换化为行最简形，回代或继续化为最简形读解。",
        "intuition": "系统化求解。",
        "example": "自由未知量个数 $=n-r$。",
        "counterexample": "数值计算注意选主元。"
      }
    ],
    "keyPoints": [
      "齐次 $A\\mathbf x=\\mathbf 0$ 总有零解",
      "非齐次无解 $\\Leftrightarrow$ $\\mathbf b$ 不在列空间",
      "克拉默法则：$n$ 元 $n$ 方程且 $|A|\\neq 0$"
    ],
    "formulas": [
      "r=\\bar r=n\\Leftrightarrow\\text{ 唯一解}",
      "r=\\bar r<n\\Leftrightarrow\\text{ 无穷解}"
    ],
    "typicalProblems": [
      {
        "question": "讨论 $\\begin{cases}x+y+z=1\\\\x+2y+3z=2\\\\2x+3y+4z=3\\end{cases}$ 的解。",
        "approach": "化增广矩阵。",
        "solution": "$R(A)=R(A|\\mathbf b)=2<3$，无穷解，1 个自由未知量。"
      },
      {
        "question": "用克拉默法则解 $\\begin{cases}2x-y=3\\\\x+y=1\\end{cases}$。",
        "approach": "$|A|=3\\neq 0$。",
        "solution": "$x=4/3,\\ y=-1/3$。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "只算 $R(A)$ 不算 $R(A|\\mathbf b)$",
        "reason": "需比较两者"
      },
      {
        "mistake": "无穷解只求一个特解",
        "reason": "需通解=特解+齐次通解"
      }
    ]
  },
  "uni-la-c4-s1": {
    "summary": "掌握向量、向量组、线性组合及向量组等价。",
    "readingTimeMinutes": 20,
    "concepts": [
      {
        "name": "线性组合",
        "definition": "$\\mathbf\\beta=k_1\\mathbf\\alpha_1+\\cdots+k_m\\mathbf\\alpha_m$；若存在 $k_i$ 使成立，则 $\\mathbf\\beta$ 可由该组线性表示。",
        "intuition": "向量组的\"混合\"。",
        "example": "$\\mathbf\\beta=(3,1)=2(1,0)+(1,1)$。",
        "counterexample": "零向量可由任意组表示（系数全零）。"
      },
      {
        "name": "向量组等价",
        "definition": "两组可互相线性表示则等价；等价 $\\Leftrightarrow$ 秩相同且一组可由另一组表示。",
        "intuition": "生成相同子空间。",
        "example": "标准基与任意基等价。",
        "counterexample": "等价不意味着向量个数相同。"
      }
    ],
    "keyPoints": [
      "线性表示 $\\Leftrightarrow$ 方程组 $A\\mathbf x=\\mathbf\\beta$ 有解",
      "极大无关组不唯一但秩相同",
      "几何：共面、共线"
    ],
    "typicalProblems": [
      {
        "question": "判断 $\\mathbf\\beta=(5,4,3)$ 能否由 $\\mathbf\\alpha_1=(1,1,0),\\ \\mathbf\\alpha_2=(1,0,1),\\ \\mathbf\\alpha_3=(0,1,1)$ 表示。",
        "approach": "解 $x_1\\mathbf\\alpha_1+x_2\\mathbf\\alpha_2+x_3\\mathbf\\alpha_3=\\mathbf\\beta$。",
        "solution": "方程组有解，可以表示。"
      },
      {
        "question": "说明等价向量组秩相等。",
        "approach": "互相表示则列空间相同。",
        "solution": "秩=生成空间的维数。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "线性组合系数唯一",
        "reason": "可能不唯一"
      },
      {
        "mistake": "向量个数不同不能等价",
        "reason": "可以，如基与扩展组"
      }
    ]
  },
  "uni-la-c4-s2": {
    "summary": "掌握线性相关、线性无关的定义与判定（秩、行列式）。",
    "readingTimeMinutes": 25,
    "concepts": [
      {
        "name": "线性相关",
        "definition": "存在不全为零的 $k_1,\\ldots,k_m$ 使 $k_1\\mathbf\\alpha_1+\\cdots+k_m\\mathbf\\alpha_m=\\mathbf 0$。",
        "intuition": "至少一个向量是其余的组合。",
        "example": "含零向量的组必相关。",
        "counterexample": "单个非零向量无关。"
      },
      {
        "name": "判定",
        "definition": "m 个 n 维向量（$m\\leq n$）组成矩阵 $A$，列相关 $\\Leftrightarrow R(A)<m$；$m=n$ 时相关 $\\Leftrightarrow |A|=0$。",
        "intuition": "秩与行列式判定。",
        "example": "三维中两向量相关 $\\Leftrightarrow$ 共线。",
        "counterexample": "部分相关则整体相关；整体无关则部分无关。"
      }
    ],
    "keyPoints": [
      "无关组延长后仍无关（在未增加依赖时）",
      "相关组缩短后可能无关",
      "几何：共线、共面"
    ],
    "typicalProblems": [
      {
        "question": "判断 $\\mathbf\\alpha_1=(1,2,3),\\ \\mathbf\\alpha_2=(2,4,6),\\ \\mathbf\\alpha_3=(1,0,1)$ 是否相关。",
        "approach": "$\\mathbf\\alpha_2=2\\mathbf\\alpha_1$。",
        "solution": "相关。"
      },
      {
        "question": "证明 $n+1$ 个 $n$ 维向量必线性相关。",
        "approach": "秩不超过 $n$。",
        "solution": "组秩 $\\leq n$ 小于向量个数。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "两向量成比例仍判无关",
        "reason": "成比例则相关"
      },
      {
        "mistake": "部分无关推整体无关",
        "reason": "需全部检验"
      }
    ]
  },
  "uni-la-c4-s3": {
    "summary": "掌握极大无关组、向量组的秩及其求法。",
    "readingTimeMinutes": 20,
    "concepts": [
      {
        "name": "极大无关组",
        "definition": "部分组无关且任意增加组内向量都相关；向量组的秩=极大无关组所含向量个数。",
        "intuition": "最\"精简\"的生成集。",
        "example": "$(1,0,0),(0,1,0)$ 是 $\\mathbb{R}^3$ 中一组的极大无关组。",
        "counterexample": "不唯一但秩唯一。"
      },
      {
        "name": "求法",
        "definition": "将向量组排成矩阵按列（或行）化行最简形，主元列对应原向量构成极大无关组。",
        "intuition": "初等变换不改变列空间秩。",
        "example": "四向量组求秩。",
        "counterexample": "行最简形主元位置对应原列。"
      }
    ],
    "keyPoints": [
      "秩=极大无关组向量个数",
      "等价向量组秩相等",
      "基是极大无关组"
    ],
    "formulas": [
      "R(\\mathbf\\alpha_1,\\ldots,\\mathbf\\alpha_m)\\leq\\min(m,n)"
    ],
    "typicalProblems": [
      {
        "question": "求向量组 $\\mathbf\\alpha_1=(1,1,0),\\ \\mathbf\\alpha_2=(1,0,1),\\ \\mathbf\\alpha_3=(0,1,1),\\ \\mathbf\\alpha_4=(2,1,1)$ 的秩及极大无关组。",
        "approach": "列排矩阵化简。",
        "solution": "秩 3，如 $\\mathbf\\alpha_1,\\mathbf\\alpha_2,\\mathbf\\alpha_3$。"
      },
      {
        "question": "说明向量组秩不超过向量个数和维数。",
        "approach": "$R\\leq\\min(m,n)$。",
        "solution": "矩阵秩的基本界。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "极大无关组向量个数错",
        "reason": "应等于秩"
      },
      {
        "mistake": "非主元列一定可删",
        "reason": "需看具体依赖"
      }
    ]
  },
  "uni-la-c4-s4": {
    "summary": "了解向量空间、子空间及基、维数的概念（与 R^n 联系）。",
    "readingTimeMinutes": 20,
    "concepts": [
      {
        "name": "向量空间",
        "definition": "对加法和数乘封闭的集合（如 $\\mathbb{R}^n$）；子空间是含零且对运算封闭的子集。",
        "intuition": "线性结构的载体。",
        "example": "$\\mathbb{R}^3$ 中过原点的平面是子空间。",
        "counterexample": "不过原点的平面不是子空间。"
      },
      {
        "name": "基与维数",
        "definition": "子空间 $V$ 的基是 $V$ 中极大无关组；维数 $\\dim V$=基中向量个数。",
        "intuition": "坐标化依赖基。",
        "example": "$\\mathbb{R}^3$ 维数为 3。",
        "counterexample": "基不唯一，维数唯一。",
        "formula": "\\dim V=\\text{基向量个数}"
      }
    ],
    "keyPoints": [
      "$\\dim V\\leq n$（$V\\subset\\mathbb{R}^n$）",
      "子空间交与和：$\\dim(V_1+V_2)+\\dim(V_1\\cap V_2)=\\dim V_1+\\dim V_2$",
      "行空间、列空间、零空间"
    ],
    "typicalProblems": [
      {
        "question": "证明 $W=\\{(x,y,z):x+y+z=0\\}$ 是 $\\mathbb{R}^3$ 的子空间并求维数。",
        "approach": "验证封闭性；找基。",
        "solution": "维数 2，基如 $(1,-1,0),(1,0,-1)$。"
      },
      {
        "question": "说明 $\\mathbb{R}^2$ 中 $(1,0),(0,1)$ 是基。",
        "approach": "无关且任意向量可表示。",
        "solution": "是标准基。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "不过原点的集合作子空间",
        "reason": "须含零向量"
      },
      {
        "mistake": "维数=向量个数",
        "reason": "须无关"
      }
    ]
  },
  "uni-la-c4-s5": {
    "summary": "掌握齐次与非齐次线性方程组解的结构定理。",
    "readingTimeMinutes": 20,
    "concepts": [
      {
        "name": "齐次通解",
        "definition": "$A\\mathbf x=\\mathbf 0$，$R(A)=r$，基础解系含 $n-r$ 个解；通解 $\\mathbf x=k_1\\mathbf\\xi_1+\\cdots+k_{n-r}\\mathbf\\xi_{n-r}$。",
        "intuition": "解空间维数 $=n-r$。",
        "example": "$n=3,r=1$ 则基础解系 2 个向量。",
        "counterexample": "基础解系不唯一但个数固定。"
      },
      {
        "name": "非齐次通解",
        "definition": "$\\mathbf x=\\mathbf\\eta+k_1\\mathbf\\xi_1+\\cdots$，$\\mathbf\\eta$ 为特解，$\\mathbf\\xi_i$ 为齐次基础解系。",
        "intuition": "特解+齐次通解。",
        "example": "无穷解时自由未知量赋值得特解。",
        "counterexample": "特解不唯一但差在齐次解中。"
      }
    ],
    "keyPoints": [
      "求基础解系：行最简形读自由未知量",
      "解空间是 $A$ 的零空间",
      "非齐次有解时结构定理成立"
    ],
    "formulas": [
      "\\dim N(A)=n-R(A)",
      "\\mathbf x=\\mathbf\\eta+\\sum k_i\\mathbf\\xi_i"
    ],
    "typicalProblems": [
      {
        "question": "求 $\\begin{cases}x_1+x_2+x_3=0\\\\x_1+2x_2+3x_3=0\\end{cases}$ 的基础解系。",
        "approach": "化系数矩阵。",
        "solution": "$R=2,n=3$，基础解系 1 个向量如 $(1,-2,1)^T$。"
      },
      {
        "question": "非齐次 $\\begin{cases}x+y=1\\\\x-y=0\\end{cases}$ 的通解。",
        "approach": "唯一解即特解。",
        "solution": "$\\mathbf x=(1/2,1/2)^T$。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "基础解系向量个数错",
        "reason": "应为 $n-r$"
      },
      {
        "mistake": "非齐次通解缺齐次部分",
        "reason": "需加基础解系"
      }
    ]
  },
  "uni-la-c5-s1": {
    "summary": "掌握向量的内积、长度、正交及施密特正交化。",
    "readingTimeMinutes": 20,
    "concepts": [
      {
        "name": "内积",
        "definition": "$\\mathbb{R}^n$ 中 $\\mathbf\\alpha\\cdot\\mathbf\\beta=\\sum a_i b_i$；$|\\mathbf\\alpha|=\\sqrt{\\mathbf\\alpha\\cdot\\mathbf\\alpha}$；正交 $\\mathbf\\alpha\\cdot\\mathbf\\beta=0$。",
        "intuition": "长度与夹角基础。",
        "example": "$(1,0)\\cdot(0,1)=0$ 正交。",
        "counterexample": "零向量与任意向量正交。",
        "formula": "|\\mathbf\\alpha|^2=\\mathbf\\alpha\\cdot\\mathbf\\alpha"
      },
      {
        "name": "施密特正交化",
        "definition": "将无关组 $\\mathbf\\alpha_1,\\ldots,\\mathbf\\alpha_m$ 化为正交组 $\\mathbf\\beta_1,\\ldots,\\mathbf\\beta_m$：$\\mathbf\\beta_k=\\mathbf\\alpha_k-\\sum_{j=1}^{k-1}\\frac{\\mathbf\\alpha_k\\cdot\\mathbf\\beta_j}{\\mathbf\\beta_j\\cdot\\mathbf\\beta_j}\\mathbf\\beta_j$。",
        "intuition": "正交化再单位化得标准正交基。",
        "example": "对 $(1,1,0),(1,0,1)$ 正交化。",
        "counterexample": "依赖顺序。"
      }
    ],
    "keyPoints": [
      "柯西-施瓦茨不等式 $|\\mathbf\\alpha\\cdot\\mathbf\\beta|\\leq|\\mathbf\\alpha||\\mathbf\\beta|$",
      "正交向量组无关",
      "标准正交基简化计算"
    ],
    "formulas": [
      "\\mathbf\\alpha\\cdot\\mathbf\\beta=\\sum a_i b_i",
      "\\mathbf\\beta_k=\\mathbf\\alpha_k-\\sum\\frac{\\mathbf\\alpha_k\\cdot\\mathbf\\beta_j}{\\|\\mathbf\\beta_j\\|^2}\\mathbf\\beta_j"
    ],
    "typicalProblems": [
      {
        "question": "将 $\\mathbf\\alpha_1=(1,1,1),\\ \\mathbf\\alpha_2=(1,1,0),\\ \\mathbf\\alpha_3=(1,0,0)$ 施密特正交化。",
        "approach": "逐步公式。",
        "solution": "得正交组如 $(1,1,1),(0,0,-3),(1,-1,0)$（未单位化）。"
      },
      {
        "question": "求 $(3,4)$ 的长度。",
        "approach": "$|\\mathbf\\alpha|=5$。",
        "solution": "$5$。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "正交化后未单位化当标准正交基",
        "reason": "需再除长度"
      },
      {
        "mistake": "施密特顺序不同结果不同",
        "reason": "都正交但向量不同"
      }
    ]
  },
  "uni-la-c5-s2": {
    "summary": "掌握方阵特征值、特征向量的定义及求法。",
    "readingTimeMinutes": 25,
    "concepts": [
      {
        "name": "特征值与特征向量",
        "definition": "若 $A\\mathbf x=\\lambda\\mathbf x$（$\\mathbf x\\neq\\mathbf 0$），则 $\\lambda$ 为特征值，$\\mathbf x$ 为特征向量。",
        "intuition": "变换方向不变的向量。",
        "example": "$A=\\begin{pmatrix}2&0\\\\0&3\\end{pmatrix}$ 特征值 2,3。",
        "counterexample": "特征向量非零；特征值满足 $|A-\\lambda E|=0$。",
        "formula": "A\\mathbf x=\\lambda\\mathbf x"
      },
      {
        "name": "特征多项式",
        "definition": "$|A-\\lambda E|=0$ 的 $n$ 个根（重数计）为特征值。",
        "intuition": "解特征方程。",
        "example": "三阶矩阵特征多项式三次。",
        "counterexample": "复特征值成对（实矩阵）。",
        "formula": "|A-\\lambda E|=0"
      }
    ],
    "keyPoints": [
      "不同特征值对应特征向量无关",
      "求特征向量：解 $(A-\\lambda E)\\mathbf x=\\mathbf 0$",
      "迹=特征值之和，行列式=积"
    ],
    "formulas": [
      "|A-\\lambda E|=0",
      "A\\mathbf x=\\lambda\\mathbf x"
    ],
    "typicalProblems": [
      {
        "question": "求 $A=\\begin{pmatrix}1&2\\\\2&1\\end{pmatrix}$ 的特征值与特征向量。",
        "approach": "特征方程 $\\lambda^2-2\\lambda-3=0$。",
        "solution": "$\\lambda=3,-1$；对应特征向量 $(1,1)^T,(1,-1)^T$。"
      },
      {
        "question": "已知 $\\lambda=2$ 是 $A$ 的特征值，$|A|=6$，三阶矩阵另一特征值积？",
        "approach": "积=6，含因子2。",
        "solution": "需完整特征方程。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "特征向量求零解",
        "reason": "$\\mathbf x\\neq\\mathbf 0$"
      },
      {
        "mistake": "特征值重数与无关特征向量个数混淆",
        "reason": "几何重数 $\\leq$ 代数重数"
      }
    ]
  },
  "uni-la-c5-s3": {
    "summary": "掌握相似矩阵定义、性质及相似对角化的条件。",
    "readingTimeMinutes": 20,
    "concepts": [
      {
        "name": "相似",
        "definition": "若存在可逆 $P$ 使 $P^{-1}AP=B$，则 $A\\sim B$；相似矩阵有相同特征值、秩、行列式。",
        "intuition": "同一线性变换不同基下的矩阵。",
        "example": "对角阵与可对角化矩阵相似。",
        "counterexample": "相似不改变特征值。",
        "formula": "P^{-1}AP=B"
      },
      {
        "name": "相似对角化",
        "definition": "$A$ 与对角阵 $\\Lambda$ 相似 $\\Leftrightarrow$ $A$ 有 $n$ 个线性无关特征向量 $\\Leftrightarrow$ 每个特征值几何重数=代数重数。",
        "intuition": "对角化简化矩阵幂。",
        "example": "$A=P\\Lambda P^{-1}$，$A^k=P\\Lambda^k P^{-1}$。",
        "counterexample": "不可对角化如 $\\begin{pmatrix}1&1\\\\0&1\\end{pmatrix}$。"
      }
    ],
    "keyPoints": [
      "求 $P$：特征向量为列",
      "相似是等价关系",
      "实对称矩阵必可正交对角化"
    ],
    "formulas": [
      "P^{-1}AP=\\Lambda",
      "A=P\\Lambda P^{-1}"
    ],
    "typicalProblems": [
      {
        "question": "判断 $\\begin{pmatrix}1&1\\\\0&1\\end{pmatrix}$ 是否可对角化。",
        "approach": "特征值 1 重数 2，无关特征向量 1 个。",
        "solution": "不可对角化。"
      },
      {
        "question": "若 $A\\sim B$ 且 $\\lambda$ 是 $A$ 的特征值，$B$ 的特征值？",
        "approach": "相似保特征值。",
        "solution": "也是 $\\lambda$。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "有 $n$ 个特征值就可对角化",
        "reason": "需无关特征向量 $n$ 个"
      },
      {
        "mistake": "相似矩阵相同",
        "reason": "是 $P^{-1}AP$"
      }
    ]
  },
  "uni-la-c5-s4": {
    "summary": "掌握实对称矩阵的特征值性质及正交对角化。",
    "readingTimeMinutes": 25,
    "concepts": [
      {
        "name": "实对称矩阵性质",
        "definition": "$A^T=A$ 则特征值全为实数；不同特征值对应的特征向量正交。",
        "intuition": "谱定理保证正交基。",
        "example": "$A=\\begin{pmatrix}1&2\\\\2&1\\end{pmatrix}$ 对称。",
        "counterexample": "非对称矩阵特征向量不一定正交。"
      },
      {
        "name": "正交对角化",
        "definition": "实对称 $A$ 存在正交 $Q$ 使 $Q^TAQ=\\Lambda$；步骤：求特征值→求特征向量→正交化→单位化。",
        "intuition": "$Q^{-1}=Q^T$。",
        "example": "对称矩阵必可正交对角化。",
        "counterexample": "$Q$ 列是标准正交特征向量。",
        "formula": "Q^TAQ=\\Lambda"
      }
    ],
    "keyPoints": [
      "正交矩阵 $Q^TQ=E$",
      "对称矩阵必可对角化",
      "应用：二次型化标准形"
    ],
    "formulas": [
      "Q^TAQ=\\Lambda,\\ Q^TQ=E",
      "A^T=A\\Rightarrow\\lambda\\in\\mathbb{R}"
    ],
    "typicalProblems": [
      {
        "question": "正交对角化 $A=\\begin{pmatrix}2&1\\\\1&2\\end{pmatrix}$。",
        "approach": "特征值 3,1。",
        "solution": "$Q=\\frac1{\\sqrt2}\\begin{pmatrix}1&1\\\\1&-1\\end{pmatrix}$。"
      },
      {
        "question": "证明对称矩阵不同特征值的特征向量正交。",
        "approach": "设 $A\\mathbf x=\\lambda\\mathbf x,\\ A\\mathbf y=\\mu\\mathbf y$。",
        "solution": "$\\lambda\\mathbf x^T\\mathbf y=\\mu\\mathbf x^T\\mathbf y$，$\\lambda\\neq\\mu$ 则正交。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "未正交化就拼 $Q$",
        "reason": "需施密特+单位化"
      },
      {
        "mistake": "认为所有矩阵可正交对角化",
        "reason": "仅实对称"
      }
    ]
  },
  "uni-la-c5-s5": {
    "summary": "掌握二次型及其矩阵表示、合同变换与标准形。",
    "readingTimeMinutes": 25,
    "concepts": [
      {
        "name": "二次型",
        "definition": "$f(\\mathbf x)=\\mathbf x^TA\\mathbf x=\\sum_{i,j}a_{ij}x_ix_j$（$A$ 对称）；线性变换 $\\mathbf x=C\\mathbf y$ 得 $f=\\mathbf y^TB\\mathbf y$，$B=C^TAC$（合同）。",
        "intuition": "齐次二次多项式。",
        "example": "$f=x^2+2xy+y^2=(x+y)^2$。",
        "counterexample": "$A$ 可非唯一但秩相同。",
        "formula": "f=\\mathbf x^TA\\mathbf x"
      },
      {
        "name": "标准形",
        "definition": "只含平方项 $d_1y_1^2+\\cdots+d_ny_n^2$；正惯性指数=标准形中正系数个数（合同不变）。",
        "intuition": "化简二次型。",
        "example": "配方法、正交变换法。",
        "counterexample": "负惯性指数类似。"
      }
    ],
    "keyPoints": [
      "秩=非零系数个数（标准形）",
      "合同变换保惯性指数",
      "二次型分类：正定、负定、不定"
    ],
    "formulas": [
      "f=\\mathbf x^TA\\mathbf x",
      "B=C^TAC"
    ],
    "typicalProblems": [
      {
        "question": "写出 $f=x^2+4xy+y^2$ 的矩阵。",
        "approach": "对称矩阵，对角为平方系数，交叉系数折半。",
        "solution": "$A=\\begin{pmatrix}1&2\\\\2&1\\end{pmatrix}$。"
      },
      {
        "question": "用正交变换化 $f=x_1^2+x_2^2-2x_1x_2$ 为标准形。",
        "approach": "求 $A$ 特征值。",
        "solution": "$\\lambda=0,2$，标准形 $2y_2^2$。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "二次型矩阵不对称",
        "reason": "交叉项系数折半放两边"
      },
      {
        "mistake": "标准形系数=特征值（正交变换）",
        "reason": "配方法系数不一定"
      }
    ]
  },
  "uni-la-c5-s6": {
    "summary": "掌握配方法化二次型为标准形及换元技巧。",
    "readingTimeMinutes": 20,
    "concepts": [
      {
        "name": "配方法",
        "definition": "逐步凑完全平方：$f=\\sum d_i(\\text{线性式})^2+\\cdots$；对含 $x_1$ 的项配方，再对剩余变量配方。",
        "intuition": "代数配方，不需求特征值。",
        "example": "$f=x^2+2xy+y^2=(x+y)^2$。",
        "counterexample": "交叉项需配方消去。"
      },
      {
        "name": "换元",
        "definition": "$\\begin{cases}x_1=y_1\\\\x_2=y_2+ky_1\\end{cases}$ 使 $x_1x_2$ 项消失；保证变换可逆（$C$ 可逆）。",
        "intuition": "配方即线性可逆变换。",
        "example": "拉格朗日配方法。",
        "counterexample": "不可逆换元非法。"
      }
    ],
    "keyPoints": [
      "配方后读正负惯性指数",
      "与矩阵合同变换对应",
      "规范形系数通常取 $\\pm 1,0$"
    ],
    "formulas": [
      "f=\\sum d_i z_i^2\\text{（标准形）}"
    ],
    "typicalProblems": [
      {
        "question": "用配方法化 $f=x_1^2+2x_1x_2+2x_2^2+2x_2x_3+x_3^2$。",
        "approach": "逐变量配方。",
        "solution": "得三个平方项之和（具体系数配方得出）。"
      },
      {
        "question": "配方化 $f=x^2-4xy+5y^2$ 并判正定。",
        "approach": "$f=(x-2y)^2+y^2$。",
        "solution": "正定（两平方项系数正）。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "配方时交叉项系数处理错",
        "reason": "折半或配方系数"
      },
      {
        "mistake": "配方后惯性指数数错",
        "reason": "数正负平方项"
      }
    ]
  },
  "uni-la-c5-s7": {
    "summary": "掌握正定、负定二次型的定义及顺序主子式判别法。",
    "readingTimeMinutes": 20,
    "concepts": [
      {
        "name": "正定",
        "definition": "对任意 $\\mathbf x\\neq\\mathbf 0$，$f(\\mathbf x)=\\mathbf x^TA\\mathbf x>0$；等价于 $A$ 的特征值全正、顺序主子式全正。",
        "intuition": "图形为\"碗形\"。",
        "example": "$f=x^2+y^2$ 正定。",
        "counterexample": "$f=x^2$ 在 $\\mathbb{R}^2$ 半正定非正定。"
      },
      {
        "name": "顺序主子式",
        "definition": "$\\Delta_1=a_{11},\\ \\Delta_2=\\begin{vmatrix}a_{11}&a_{12}\\\\a_{21}&a_{22}\\end{vmatrix},\\ \\ldots$ 全 $>0$ 则正定（对称 $A$）。",
        "intuition": "西尔维斯特准则。",
        "example": "三阶对称阵逐阶主子式。",
        "counterexample": "负定：$(-1)^k\\Delta_k>0$。",
        "formula": "\\Delta_k>0\\Rightarrow\\text{ 正定}"
      }
    ],
    "keyPoints": [
      "正定 $\\Leftrightarrow$ 标准形系数全正",
      "正定矩阵可逆",
      "应用：多元函数极小充分条件"
    ],
    "formulas": [
      "\\Delta_k>0\\ (k=1,\\ldots,n)\\Rightarrow A\\text{ 正定}",
      "f>0\\ \\forall\\mathbf x\\neq\\mathbf 0"
    ],
    "typicalProblems": [
      {
        "question": "判断 $A=\\begin{pmatrix}2&-1\\\\-1&2\\end{pmatrix}$ 是否正定。",
        "approach": "顺序主子式 $2>0,\\ 3>0$。",
        "solution": "正定。"
      },
      {
        "question": "$f=x^2+xy+y^2$ 是否正定？",
        "approach": "矩阵 $\\begin{pmatrix}1&1/2\\\\1/2&1\\end{pmatrix}$，$\\Delta_1=1,\\ \\Delta_2=3/4$。",
        "solution": "正定。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "顺序主子式只对对称阵",
        "reason": "需 $A^T=A$"
      },
      {
        "mistake": "半正定当正定",
        "reason": "$\\geq 0$ vs $>0$"
      }
    ]
  },
  "uni-la-c6-s1": {
    "summary": "掌握线性空间的公理化定义（八条公理）及子空间判定。",
    "readingTimeMinutes": 25,
    "concepts": [
      {
        "name": "线性空间",
        "definition": "集合 $V$ 上定义加法和数乘满足封闭、结合、交换、零元、负元、数乘结合、分配律等八条公理。",
        "intuition": "向量空间的抽象定义。",
        "example": "$\\mathbb{R}^n$、矩阵空间、多项式空间 $P[x]$。",
        "counterexample": "需验证全部公理。"
      },
      {
        "name": "子空间",
        "definition": "$W\\subset V$ 非空且对加法和数乘封闭 $\\Leftrightarrow$ 对任意线性组合封闭。",
        "intuition": "子空间本身也是线性空间。",
        "example": "$P_n[x]$ 是 $P[x]$ 的子空间。",
        "counterexample": "空集不是子空间。"
      }
    ],
    "keyPoints": [
      "线性空间\"元素\"可以是矩阵、函数、多项式",
      "子空间过零元",
      "交与和仍是子空间"
    ],
    "typicalProblems": [
      {
        "question": "证明 $P_2[x]$（次数 $\\leq 2$ 多项式）是线性空间。",
        "approach": "验证八条公理。",
        "solution": "对加数乘封闭，满足公理。"
      },
      {
        "question": "判断 $W=\\{p\\in P[x]:p(1)=1\\}$ 是否为子空间。",
        "approach": "加法封闭？",
        "solution": "不是（和不在 $W$ 中）。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "未验证零元在子集中",
        "reason": "子空间必含零"
      },
      {
        "mistake": "对公理验证不完整",
        "reason": "八条缺一不可"
      }
    ]
  },
  "uni-la-c6-s2": {
    "summary": "掌握维数、基、坐标的概念及有限维空间理论。",
    "readingTimeMinutes": 20,
    "concepts": [
      {
        "name": "基",
        "definition": "线性空间 $V$ 中极大无关组；$V$ 中任一向量唯一表示为基的线性组合。",
        "intuition": "坐标化的参照。",
        "example": "$\\mathbb{R}^3$ 标准基 $\\mathbf e_1,\\mathbf e_2,\\mathbf e_3$。",
        "counterexample": "基不唯一。"
      },
      {
        "name": "坐标",
        "definition": "若 $\\mathbf\\alpha=x_1\\mathbf\\alpha_1+\\cdots+x_n\\mathbf\\alpha_n$，则 $(x_1,\\ldots,x_n)^T$ 为 $\\mathbf\\alpha$ 在基 $\\{\\mathbf\\alpha_i\\}$ 下的坐标。",
        "intuition": "同向量不同基坐标不同。",
        "example": "在标准基下坐标即本身。",
        "counterexample": "维数=基向量个数。",
        "formula": "\\dim V=n"
      }
    ],
    "keyPoints": [
      "有限维：存在有限基",
      "$\\dim V=n$ 则任意 $n+1$ 个向量相关",
      "坐标映射是同构 $\\mathbb{R}^n\\to V$"
    ],
    "typicalProblems": [
      {
        "question": "在基 $\\mathbf\\alpha_1=(1,0),\\ \\mathbf\\alpha_2=(1,1)$ 下求 $\\mathbf\\beta=(2,1)$ 的坐标。",
        "approach": "解 $x_1\\mathbf\\alpha_1+x_2\\mathbf\\alpha_2=\\mathbf\\beta$。",
        "solution": "$(1,1)^T$。"
      },
      {
        "question": "证明 $n$ 维空间任意 $n$ 个无关向量构成基。",
        "approach": "无关且个数=维数。",
        "solution": "是极大无关组。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "坐标与向量本身混淆",
        "reason": "依赖基"
      },
      {
        "mistake": "维数由向量个数而非无关性",
        "reason": "须无关"
      }
    ]
  },
  "uni-la-c6-s3": {
    "summary": "掌握基变换与坐标变换公式。",
    "readingTimeMinutes": 20,
    "concepts": [
      {
        "name": "基变换",
        "definition": "两组基 $\\{\\mathbf\\alpha_i\\}$ 与 $\\{\\mathbf\\beta_j\\}$，过渡矩阵 $C$ 使 $(\\mathbf\\beta_1,\\ldots,\\mathbf\\beta_n)=(\\mathbf\\alpha_1,\\ldots,\\mathbf\\alpha_n)C$；坐标变换 $\\mathbf x=C\\mathbf y$（旧基坐标 $\\mathbf x$，新基 $\\mathbf y$）。",
        "intuition": "换基改变坐标。",
        "example": "标准基到新基的 $C$ 列是新基在标准基下坐标。",
        "counterexample": "$C$ 可逆。",
        "formula": "(\\mathbf\\beta)= (\\mathbf\\alpha)C"
      },
      {
        "name": "坐标公式",
        "definition": "向量在同一基下坐标唯一；换基 $\\mathbf x=C\\mathbf y$，$C$ 第 $j$ 列是 $\\mathbf\\beta_j$ 在 $\\{\\mathbf\\alpha_i\\}$ 下坐标。",
        "intuition": "理解过渡矩阵列的含义。",
        "example": "二维换基。",
        "counterexample": "公式方向易混。"
      }
    ],
    "keyPoints": [
      "求过渡矩阵：将新基向量用旧基表示排成列",
      "坐标变换与基变换互逆关系",
      "正交基间过渡矩阵为正交矩阵"
    ],
    "formulas": [
      "(\\mathbf\\beta)=(\\mathbf\\alpha)C",
      "\\mathbf x=C\\mathbf y"
    ],
    "typicalProblems": [
      {
        "question": "从基 $\\mathbf e_1,\\mathbf e_2$ 到 $\\mathbf\\beta_1=(1,1),\\ \\mathbf\\beta_2=(-1,1)$ 的过渡矩阵。",
        "approach": "列是 $\\mathbf\\beta_j$ 坐标。",
        "solution": "$C=\\begin{pmatrix}1&-1\\\\1&1\\end{pmatrix}$。"
      },
      {
        "question": "若 $\\mathbf x=(1,0)^T$ 在基 $\\{\\mathbf\\alpha_i\\}$ 下，$C=\\begin{pmatrix}1&1\\\\0&1\\end{pmatrix}$，求在 $\\{\\mathbf\\beta_j\\}$ 下坐标 $\\mathbf y$。",
        "approach": "$\\mathbf x=C\\mathbf y$。",
        "solution": "$\\mathbf y=C^{-1}\\mathbf x$。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "过渡矩阵行列表述反",
        "reason": "列是新基在旧基下坐标"
      },
      {
        "mistake": "$\\mathbf x=C\\mathbf y$ 与 $\\mathbf y=C\\mathbf x$ 混淆",
        "reason": "看清定义"
      }
    ]
  },
  "uni-la-c6-s4": {
    "summary": "掌握线性变换的定义、像与核及矩阵表示（预告下节）。",
    "readingTimeMinutes": 20,
    "concepts": [
      {
        "name": "线性变换",
        "definition": "$T:V\\to W$ 满足 $T(\\mathbf\\alpha+\\mathbf\\beta)=T(\\mathbf\\alpha)+T(\\mathbf\\beta)$，$T(k\\mathbf\\alpha)=kT(\\mathbf\\alpha)$。",
        "intuition": "保持线性结构的映射。",
        "example": "旋转、投影、求导（多项式空间）。",
        "counterexample": "非线性如 $T(\\mathbf x)=|\\mathbf x|$。"
      },
      {
        "name": "像与核",
        "definition": "像 $\\text{Im}\\,T=\\{T(\\mathbf\\alpha)\\}$；核 $\\text{Ker}\\,T=\\{\\mathbf\\alpha:T(\\mathbf\\alpha)=\\mathbf 0\\}$；$\\dim\\text{Im}+\\dim\\text{Ker}=\\dim V$（有限维）。",
        "intuition": "秩-零化度定理。",
        "example": "投影核为法向子空间。",
        "counterexample": "核是子空间。",
        "formula": "\\dim\\text{Im}+\\dim\\text{Ker}=\\dim V"
      }
    ],
    "keyPoints": [
      "线性变换由基上像决定",
      "同构 $\\Leftrightarrow$ 双射线性",
      "零变换、恒等变换"
    ],
    "formulas": [
      "\\dim\\text{Im}\\,T+\\dim\\text{Ker}\\,T=\\dim V"
    ],
    "typicalProblems": [
      {
        "question": "设 $T:\\mathbb{R}^2\\to\\mathbb{R}^2$，$T(x,y)=(x+y,x-y)$，求核与像。",
        "approach": "解 $T(\\mathbf x)=\\mathbf 0$。",
        "solution": "核 $\\{\\mathbf 0\\}$，像 $\\mathbb{R}^2$（满射）。"
      },
      {
        "question": "证明 $\\text{Ker}\\,T$ 是子空间。",
        "approach": "验证封闭性。",
        "solution": "对线性组合封闭。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "线性变换必可逆",
        "reason": "如投影不可逆"
      },
      {
        "mistake": "像与核维数之和错",
        "reason": "应为 $\\dim V$"
      }
    ]
  },
  "uni-la-c6-s5": {
    "summary": "掌握线性变换在给定基下的矩阵表示及变换矩阵的换基。",
    "readingTimeMinutes": 20,
    "concepts": [
      {
        "name": "矩阵表示",
        "definition": "基 $\\{\\mathbf\\alpha_j\\}$ 下，$T$ 的矩阵 $A$ 第 $j$ 列是 $T(\\mathbf\\alpha_j)$ 在基下的坐标；$T(\\mathbf\\alpha)=A\\mathbf x$（$\\mathbf x$ 为坐标）。",
        "intuition": "线性变换与矩阵一一对应（固定基）。",
        "example": "旋转矩阵 $\\begin{pmatrix}\\cos\\theta&-\\sin\\theta\\\\\\sin\\theta&\\cos\\theta\\end{pmatrix}$。",
        "counterexample": "换基则矩阵相似。"
      },
      {
        "name": "换基",
        "definition": "旧基矩阵 $A$，新基过渡 $C$，新矩阵 $B=C^{-1}AC$。",
        "intuition": "与相似变换一致。",
        "example": "同一变换不同基下矩阵相似。",
        "counterexample": "$C$ 可逆。",
        "formula": "B=C^{-1}AC"
      }
    ],
    "keyPoints": [
      "求矩阵：先求基向量像再坐标化",
      "复合变换=矩阵乘积",
      "可逆变换 $\\Leftrightarrow$ 矩阵可逆"
    ],
    "formulas": [
      "T(\\mathbf\\alpha)=A\\mathbf x",
      "B=C^{-1}AC"
    ],
    "typicalProblems": [
      {
        "question": "求 $T(x,y)=(2x+y,x-y)$ 在标准基下的矩阵。",
        "approach": "$T(1,0)=(2,1),\\ T(0,1)=(1,-1)$。",
        "solution": "$A=\\begin{pmatrix}2&1\\\\1&-1\\end{pmatrix}$。"
      },
      {
        "question": "若 $B=C^{-1}AC$ 且 $A$ 表示 $T$，$B$ 表示？",
        "approach": "换基后同一变换。",
        "solution": "新基下 $T$ 的矩阵。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "矩阵列写成行",
        "reason": "第 $j$ 列是 $T(\\mathbf\\alpha_j)$ 坐标"
      },
      {
        "mistake": "换基公式方向错",
        "reason": "$B=C^{-1}AC$"
      }
    ]
  },
  "uni-prob-c1-s1": {
    "summary": "理解随机试验的概念：可重复、结果不确定且全体结果已知。",
    "readingTimeMinutes": 20,
    "concepts": [
      {
        "name": "随机试验",
        "definition": "满足：(1) 在相同条件下可重复进行；(2) 每次试验结果不止一个；(3) 试验前不能确定哪一个结果出现，但所有可能结果已知。",
        "intuition": "概率论的研究对象。",
        "example": "抛一枚均匀硬币、掷骰子、抽检产品。",
        "counterexample": "一次性的不可重复事件不是随机试验（如\"明天是否下雨\"有时视为单次）。"
      },
      {
        "name": "样本点与样本空间",
        "definition": "每次试验的一个可能结果 $\\omega$ 为样本点；全体样本点集合 $\\Omega$ 为样本空间。",
        "intuition": "试验的\"所有可能结局\"。",
        "example": "掷骰子 $\\Omega=\\{1,2,3,4,5,6\\}$。",
        "counterexample": "样本空间需完整列出互斥且穷尽的结果。"
      }
    ],
    "keyPoints": [
      "明确试验条件与观测方式",
      "样本空间选择依赖问题建模",
      "为事件与概率定义奠基"
    ],
    "typicalProblems": [
      {
        "question": "写出\"抛两枚硬币\"的样本空间（考虑顺序）。",
        "approach": "每枚 H/T。",
        "solution": "$\\Omega=\\{HH,HT,TH,TT\\}$，共 4 个样本点。"
      },
      {
        "question": "抽检 2 件产品（正品/次品）的样本空间。",
        "approach": "每件 G/D。",
        "solution": "$\\{GG,GD,DG,DD\\}$。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "样本空间不完整",
        "reason": "漏掉可能结果"
      },
      {
        "mistake": "把主观未知当随机试验",
        "reason": "需满足可重复与结果集合已知"
      }
    ]
  },
  "uni-prob-c1-s2": {
    "summary": "掌握样本空间、随机事件、事件的关系与运算（和、积、差、对立）。",
    "readingTimeMinutes": 20,
    "concepts": [
      {
        "name": "随机事件",
        "definition": "样本空间 $\\Omega$ 的子集；单点集为基本事件；$\\Omega$ 为必然事件，$\\varnothing$ 为不可能事件。",
        "intuition": "可能发生的结果集合。",
        "example": "掷骰子\"点数为偶数\" $A=\\{2,4,6\\}$。",
        "counterexample": "事件是集合，可进行集合运算。"
      },
      {
        "name": "事件运算",
        "definition": "$A\\cup B$（和，至少一个发生）；$A\\cap B$（积，同时发生）；$\\overline A$（对立，$A$ 不发生）；$A-B=A\\cap\\overline B$。",
        "intuition": "集合语言描述逻辑关系。",
        "example": "De Morgan：$\\overline{A\\cup B}=\\overline A\\cap\\overline B$。",
        "counterexample": "互斥（不相容）：$AB=\\varnothing$。",
        "formula": "A\\cup B,\\ AB,\\ \\overline A"
      }
    ],
    "keyPoints": [
      "事件关系：包含、相等、互斥、对立（互斥且并=Ω）",
      "用韦恩图辅助",
      "完备事件组：两两互斥且并=Ω"
    ],
    "formulas": [
      "\\overline{A\\cup B}=\\overline A\\cap\\overline B",
      "A\\text{ 与 }B\\text{ 对立}\\Leftrightarrow AB=\\varnothing,\\ A\\cup B=\\Omega"
    ],
    "typicalProblems": [
      {
        "question": "设 $A$=掷骰子得偶数，$B$=得点数>4，求 $AB,\\ A\\cup B$。",
        "approach": "写出集合。",
        "solution": "$AB=\\{6\\}$，$A\\cup B=\\{2,4,5,6\\}$。"
      },
      {
        "question": "证明 $A=B\\Leftrightarrow AB=\\overline A\\,\\overline B$。",
        "approach": "集合恒等变形。",
        "solution": "两边等价于 $A,B$ 互为补集在 $\\Omega$ 中。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "互斥与对立混淆",
        "reason": "对立更强：并=Ω"
      },
      {
        "mistake": "事件运算未化简",
        "reason": "用集合律"
      }
    ]
  },
  "uni-prob-c1-s3": {
    "summary": "理解频率稳定性与概率的公理化定义（三条公理）。",
    "readingTimeMinutes": 25,
    "concepts": [
      {
        "name": "频率",
        "definition": "n 次试验中事件 $A$ 发生次数 $n_A$，频率 $f_n(A)=n_A/n$；大量试验下频率稳定于某常数。",
        "intuition": "经验概率基础。",
        "example": "抛硬币 $n$ 很大时正面频率 $\\approx 0.5$。",
        "counterexample": "有限 $n$ 时频率随机波动。"
      },
      {
        "name": "概率公理",
        "definition": "(1) $P(A)\\geq 0$；(2) $P(\\Omega)=1$；(3) 可列可加：互斥 $A_i$ 则 $P(\\bigcup A_i)=\\sum P(A_i)$。",
        "intuition": "严格概率定义。",
        "example": "由公理推 $P(\\varnothing)=0$，$P(\\overline A)=1-P(A)$。",
        "counterexample": "可列可加不可改为有限可加（一般）。",
        "formula": "P(\\Omega)=1"
      }
    ],
    "keyPoints": [
      "频率稳定→统计定义概率（极限意义）",
      "古典概型是公理特例",
      "概率是测度，满足测度公理"
    ],
    "formulas": [
      "P(A\\cup B)=P(A)+P(B)-P(AB)",
      "P(\\overline A)=1-P(A)"
    ],
    "typicalProblems": [
      {
        "question": "由公理证 $P(\\varnothing)=0$。",
        "approach": "用 $P(\\Omega\\cup\\varnothing)=P(\\Omega)$。",
        "solution": "可列可加得 $P(\\varnothing)=0$。"
      },
      {
        "question": "若 $P(A)=0.3,P(B)=0.5,P(AB)=0.1$，求 $P(A\\cup B)$。",
        "approach": "加法公式。",
        "solution": "$0.3+0.5-0.1=0.7$。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "频率=概率",
        "reason": "频率是随机变量"
      },
      {
        "mistake": "认为 $P(A)=0$ 则 $A$ 不可能",
        "reason": "连续型单点概率为 0 但可能"
      }
    ]
  },
  "uni-prob-c1-s4": {
    "summary": "掌握古典概型：有限样本空间、等可能假设及计数法求概率。",
    "readingTimeMinutes": 20,
    "concepts": [
      {
        "name": "古典概型",
        "definition": "试验样本空间有限 $\\Omega=\\{\\omega_1,\\ldots,\\omega_n\\}$，且每个样本点等可能：$P(A)=|A|/|\\Omega|$。",
        "intuition": "计数问题。",
        "example": "公平骰子 $P(\\text{得6})=1/6$。",
        "counterexample": "等可能假设需验证（对称、随机抽样等）。",
        "formula": "P(A)=\\frac{|A|}{|\\Omega|}"
      },
      {
        "name": "计数原理",
        "definition": "乘法原理、排列 $P_n^m$、组合 $C_n^m$；注意有序与无序。",
        "intuition": "样本点计数技巧。",
        "example": "从 52 张牌抽 5 张组合数 $C_{52}^5$。",
        "counterexample": "重复抽样与不放回计数不同。"
      }
    ],
    "keyPoints": [
      "\"等可能\"是建模假设",
      "复杂事件先化简",
      "补集计数有时更简单"
    ],
    "formulas": [
      "P(A)=\\frac{m}{n}",
      "C_n^m=\\frac{n!}{m!(n-m)!}"
    ],
    "typicalProblems": [
      {
        "question": "从 5 男 3 女中选 3 人，求恰有 1 女的概率。",
        "approach": "超几何型 $C_3^1 C_5^2/C_8^3$。",
        "solution": "$15/56$。"
      },
      {
        "question": "抛 3 枚公平硬币恰 2 正面的概率。",
        "approach": "$\\Omega$ 8 点等可能。",
        "solution": "$C_3^2/8=3/8$。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "样本点不等可能仍用古典公式",
        "reason": "如抛不均匀硬币"
      },
      {
        "mistake": "排列组合用错",
        "reason": "分清有序无序"
      }
    ]
  },
  "uni-prob-c1-s5": {
    "summary": "掌握条件概率 $P(B|A)=P(AB)/P(A)$ 及乘法公式、全概率公式、贝叶斯公式。",
    "readingTimeMinutes": 25,
    "concepts": [
      {
        "name": "条件概率",
        "definition": "$P(B|A)=P(AB)/P(A)$（$P(A)>0$）；表示在 $A$ 已发生下 $B$ 的概率。",
        "intuition": "信息更新改变概率。",
        "example": "不放回抽牌：$P(\\text{第二张A}|\\text{第一张A})=3/51$。",
        "counterexample": "$P(B|A)\\neq P(A|B)$ 一般。",
        "formula": "P(B|A)=\\frac{P(AB)}{P(A)}"
      },
      {
        "name": "贝叶斯公式",
        "definition": "若 $A_1,\\ldots,A_n$ 完备，$P(A_i|B)=\\frac{P(A_i)P(B|A_i)}{\\sum_j P(A_j)P(B|A_j)}$。",
        "intuition": "由结果反推原因概率。",
        "example": "医学检验假阳性问题。",
        "counterexample": "需先验 $P(A_i)$ 与似然 $P(B|A_i)$。"
      }
    ],
    "keyPoints": [
      "乘法：$P(ABC)=P(A)P(B|A)P(C|AB)$",
      "全概率：$P(B)=\\sum P(A_i)P(B|A_i)$",
      "独立时 $P(B|A)=P(B)$"
    ],
    "formulas": [
      "P(B|A)=\\frac{P(AB)}{P(A)}",
      "P(A_i|B)=\\frac{P(A_i)P(B|A_i)}{P(B)}"
    ],
    "typicalProblems": [
      {
        "question": "袋中 3 红 2 白，不放回抽 2 球，求第二球为红的概率。",
        "approach": "全概率或对称性。",
        "solution": "$3/5$。"
      },
      {
        "question": "某病患病率 1%，检测灵敏度 99%、特异度 99%，阳性时患病概率？",
        "approach": "贝叶斯。",
        "solution": "$P(D|+)=\\frac{0.01\\cdot 0.99}{0.01\\cdot 0.99+0.99\\cdot 0.01}\\approx 0.5$。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "条件概率分母用 $P(B)$",
        "reason": "应为 $P(A)$"
      },
      {
        "mistake": "贝叶斯漏全概率分母",
        "reason": "需归一化"
      }
    ]
  },
  "uni-prob-c1-s6": {
    "summary": "掌握事件独立性的定义 $P(AB)=P(A)P(B)$ 及多事件独立。",
    "readingTimeMinutes": 20,
    "concepts": [
      {
        "name": "两事件独立",
        "definition": "$P(AB)=P(A)P(B)$；等价于 $P(B|A)=P(B)$（$P(A)>0$）。",
        "intuition": "一事件是否发生不影响另一事件概率。",
        "example": "有放回抽样的两次结果独立。",
        "counterexample": "互斥且 $P(A),P(B)>0$ 则不独立。",
        "formula": "P(AB)=P(A)P(B)"
      },
      {
        "name": "多事件独立",
        "definition": " $A_1,\\ldots,A_n$ 两两独立且 $P(A_{i_1}\\cdots A_{i_k})=\\prod P(A_{i_j})$ 对任意子集；两两独立不一定相互独立。",
        "intuition": "多个事件同时独立。",
        "example": "抛两硬币：$H_1,H_2$ 独立。",
        "counterexample": "两两独立 $\\nRightarrow$ 相互独立。"
      }
    ],
    "keyPoints": [
      "独立与互斥不同",
      "独立试验重复",
      "独立时乘法公式简化"
    ],
    "formulas": [
      "P(AB)=P(A)P(B)",
      "P(\\bigcap A_i)=\\prod P(A_i)\\text{（相互独立）}"
    ],
    "typicalProblems": [
      {
        "question": "抛两枚公平硬币，$A$=第一枚正面，$B$=第二枚正面，证独立。",
        "approach": "算 $P(AB)=1/4=P(A)P(B)$。",
        "solution": "独立。"
      },
      {
        "question": "设 $P(A)=0.4,P(B)=0.5,P(AB)=0.2$，是否独立？",
        "approach": "比较 $P(A)P(B)=0.2$。",
        "solution": "独立。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "互斥当独立",
        "reason": "互斥且正概率则相关"
      },
      {
        "mistake": "两两独立即相互独立",
        "reason": "需验证高阶交"
      }
    ]
  },
  "uni-prob-c2-s1": {
    "summary": "掌握随机变量概念：将样本点映射到实数的函数 $X(\\omega)$。",
    "readingTimeMinutes": 20,
    "concepts": [
      {
        "name": "随机变量",
        "definition": "定义在样本空间 $\\Omega$ 上的单值实函数 $X(\\omega)$；使随机试验结果数量化。",
        "intuition": "便于用数学分析处理概率。",
        "example": "掷骰子点数 $X=1,\\ldots,6$。",
        "counterexample": "必须是单值函数。"
      },
      {
        "name": "分布函数",
        "definition": "$F(x)=P(X\\leq x)$；单调不减、右连续，$F(-\\infty)=0,F(+\\infty)=1$。",
        "intuition": "完整描述随机变量概率性质。",
        "example": "离散型阶梯函数。",
        "counterexample": "左连续版本教材可能不同，同济取右连续。",
        "formula": "F(x)=P(X\\leq x)"
      }
    ],
    "keyPoints": [
      "随机变量取值随机，分布函数确定",
      "同一分布不同随机变量",
      "离散与连续分类"
    ],
    "formulas": [
      "F(x)=P(X\\leq x)",
      "P(a<X\\leq b)=F(b)-F(a)"
    ],
    "typicalProblems": [
      {
        "question": "掷骰子 $X$ 为点数，求 $F(3.5)$。",
        "approach": "$P(X\\leq 3.5)=P(X\\leq 3)$。",
        "solution": "$3/6=1/2$。"
      },
      {
        "question": "说明 $F(x)$ 右连续。",
        "approach": "从定义 $P(X\\leq x)$。",
        "solution": "右极限等于函数值。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "$F(x)$ 左连续与右连续混用",
        "reason": "同济教材右连续"
      },
      {
        "mistake": "随机变量=随机数",
        "reason": "是函数"
      }
    ]
  },
  "uni-prob-c2-s2": {
    "summary": "掌握离散型随机变量分布律、常见分布（0-1、二项、泊松、几何）。",
    "readingTimeMinutes": 20,
    "concepts": [
      {
        "name": "分布律",
        "definition": "$P(X=x_k)=p_k$，$p_k\\geq 0,\\ \\sum p_k=1$；或表格/公式给出。",
        "intuition": "离散型完整描述。",
        "example": "$X\\sim B(n,p)$：$P(X=k)=C_n^k p^k(1-p)^{n-k}$。",
        "counterexample": "须验证归一化。"
      },
      {
        "name": "泊松分布",
        "definition": "$P(X=k)=\\frac{\\lambda^k e^{-\\lambda}}{k!}$，$k=0,1,\\ldots$；近似二项（$n$ 大 $p$ 小 $\\lambda=np$）。",
        "intuition": "稀有事件计数。",
        "example": "单位时间到达顾客数。",
        "counterexample": "泊松过程背景。",
        "formula": "X\\sim P(\\lambda)"
      }
    ],
    "keyPoints": [
      "0-1 分布：单次试验",
      "几何：首次成功试验次数",
      "泊松可加：独立泊松和仍泊松"
    ],
    "formulas": [
      "P(X=k)=C_n^k p^k(1-p)^{n-k}",
      "P(X=k)=\\frac{\\lambda^k e^{-\\lambda}}{k!}"
    ],
    "typicalProblems": [
      {
        "question": "$X\\sim B(5,0.2)$，求 $P(X=2)$。",
        "approach": "二项公式。",
        "solution": "$C_5^2 0.2^2 0.8^3=0.2048$。"
      },
      {
        "question": "某路口平均每分钟 3 辆车，求 1 分钟内恰 0 辆的概率（泊松）。",
        "approach": "$\\lambda=3$。",
        "solution": "$e^{-3}\\approx 0.05$。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "二项与泊松条件混淆",
        "reason": "泊松：$n$ 大 $p$ 小"
      },
      {
        "mistake": "分布律概率和不为 1",
        "reason": "需检验"
      }
    ]
  },
  "uni-prob-c2-s3": {
    "summary": "掌握连续型随机变量概率密度 $f(x)$ 及均匀、指数、正态分布。",
    "readingTimeMinutes": 20,
    "concepts": [
      {
        "name": "概率密度",
        "definition": "$f(x)\\geq 0$，$\\int_{-\\infty}^{+\\infty}f(x)dx=1$；$P(a<X\\leq b)=\\int_a^b f(x)dx$；$F'(x)=f(x)$（连续点）。",
        "intuition": "连续型无点概率。",
        "example": "$X\\sim U(a,b)$：$f=1/(b-a)$。",
        "counterexample": "$P(X=a)=0$ 不代表不可能。",
        "formula": "P(a<X\\leq b)=\\int_a^b f(x)dx"
      },
      {
        "name": "正态分布",
        "definition": "$X\\sim N(\\mu,\\sigma^2)$，$f(x)=\\frac1{\\sqrt{2\\pi}\\sigma}e^{-\\frac{(x-\\mu)^2}{2\\sigma^2}}$；标准化 $Z=(X-\\mu)/\\sigma\\sim N(0,1)$。",
        "intuition": "最重要的连续分布。",
        "example": "测量误差模型。",
        "counterexample": "对称性 $3\\sigma$ 原则。",
        "formula": "X\\sim N(\\mu,\\sigma^2)"
      }
    ],
    "keyPoints": [
      "指数分布无记忆性",
      "正态查表用 $Z$ 变换",
      "密度非负且积分为 1"
    ],
    "formulas": [
      "f(x)\\geq 0,\\ \\int f=1",
      "X\\sim N(\\mu,\\sigma^2)"
    ],
    "typicalProblems": [
      {
        "question": "$X\\sim N(1,4)$，求 $P(X<3)$。",
        "approach": "$Z=(X-1)/2$，$P(Z<1)$。",
        "solution": "$\\Phi(1)\\approx 0.8413$。"
      },
      {
        "question": "$X\\sim Exp(\\lambda)$，求 $P(X>t)$。",
        "approach": "无记忆或积分。",
        "solution": "$e^{-\\lambda t}$。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "$P(X=a)>0$",
        "reason": "连续型单点概率 0"
      },
      {
        "mistake": "正态标准化忘记减 $\\mu$ 除 $\\sigma$",
        "reason": "$Z=(X-\\mu)/\\sigma$"
      }
    ]
  },
  "uni-prob-c2-s4": {
    "summary": "熟练运用分布函数的性质及离散、连续型分布函数求法。",
    "readingTimeMinutes": 20,
    "concepts": [
      {
        "name": "分布函数性质",
        "definition": "单调不减；右连续；$\\lim_{x\\to-\\infty}F(x)=0,\\ \\lim_{x\\to+\\infty}F(x)=1$。",
        "intuition": "充要条件。",
        "example": "由密度积分得 $F$。",
        "counterexample": "离散型在跳跃点不连续。"
      },
      {
        "name": "由分布律/密度求 $F$",
        "definition": "离散：$F(x)=\\sum_{x_k\\leq x}p_k$；连续：$F(x)=\\int_{-\\infty}^x f(t)dt$。",
        "intuition": "统一框架。",
        "example": "指数分布 $F=1-e^{-\\lambda x}$。",
        "counterexample": "注意积分上下限。"
      }
    ],
    "keyPoints": [
      "$P(a<X\\leq b)=F(b)-F(a)$",
      "已知 $F$ 求 $p_k$ 或 $f$",
      "混合类型分段处理"
    ],
    "formulas": [
      "F(x)=P(X\\leq x)",
      "f(x)=F'(x)"
    ],
    "typicalProblems": [
      {
        "question": "设 $F(x)=0$（$x<0$），$F(x)=1-e^{-x}$（$x\\geq 0$），求密度。",
        "approach": "求导。",
        "solution": "$f(x)=e^{-x},\\ x\\geq 0$。"
      },
      {
        "question": "离散 $X$ 取值 0,1，$P(X=0)=0.3$，求 $F(0.5)$。",
        "approach": "$P(X\\leq 0.5)=P(X=0)$。",
        "solution": "$0.3$。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "分布函数不减性破坏",
        "reason": "检验构造"
      },
      {
        "mistake": "连续点 $F$ 不可导处密度",
        "reason": "几乎处处可导"
      }
    ]
  },
  "uni-prob-c2-s5": {
    "summary": "掌握随机变量函数的分布：离散用分布律，连续用公式法或分布函数法。",
    "readingTimeMinutes": 20,
    "concepts": [
      {
        "name": "离散函数分布",
        "definition": "若 $Y=g(X)$，由 $X$ 分布律逐点映射，合并相同 $Y$ 值概率相加。",
        "intuition": "直接法。",
        "example": "$X\\sim B(1,p)$，$Y=2X+1$ 取值 1,3。",
        "counterexample": "映射可能非一一。"
      },
      {
        "name": "连续单调函数",
        "definition": "若 $y=g(x)$ 严格单调可导，$f_Y(y)=f_X(h(y))|h'(y)|$，$h=g^{-1}$。",
        "intuition": "公式法。",
        "example": "$Y=aX+b$，$f_Y=\\frac1{|a|}f_X(\\frac{y-b}{a})$。",
        "counterexample": "非单调需分区或分布函数法。",
        "formula": "f_Y(y)=f_X(h(y))|h'(y)|"
      }
    ],
    "keyPoints": [
      "分布函数法：$F_Y(y)=P(g(X)\\leq y)$ 化为 $X$ 的范围",
      "正态线性变换仍正态",
      "平方、和等需专门讨论"
    ],
    "formulas": [
      "f_Y(y)=f_X(h(y))|h'(y)|",
      "F_Y(y)=P(Y\\leq y)"
    ],
    "typicalProblems": [
      {
        "question": "$X\\sim U(0,1)$，$Y=-\\ln X$，求 $Y$ 的密度。",
        "approach": "$Y>0$，反解 $x=e^{-y}$。",
        "solution": "$f_Y=e^{-y},\\ y>0$（指数分布）。"
      },
      {
        "question": "$X$ 取值 1,2 等概率，$Y=X^2$，求 $Y$ 分布律。",
        "approach": "映射 1→1，2→4。",
        "solution": "$P(Y=1)=P(Y=4)=0.5$。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "公式法用于非单调函数",
        "reason": "需分区"
      },
      {
        "mistake": "漏掉 Jacobian 绝对值",
        "reason": "$|h'(y)|$"
      }
    ]
  },
  "uni-prob-c3-s1": {
    "summary": "掌握二维随机变量联合分布函数 $F(x,y)=P(X\\leq x,Y\\leq y)$ 及性质。",
    "readingTimeMinutes": 20,
    "concepts": [
      {
        "name": "联合分布函数",
        "definition": "$F(x,y)=P(X\\leq x,Y\\leq y)$；边缘 $F_X(x)=F(x,+\\infty)$。",
        "intuition": "二元随机向量的概率描述。",
        "example": "矩形区域概率 $P(x_1<X\\leq x_2,y_1<Y\\leq y_2)$ 用 $F$ 差分。",
        "counterexample": "需右连续等性质。",
        "formula": "F(x,y)=P(X\\leq x,Y\\leq y)"
      },
      {
        "name": "离散联合分布律",
        "definition": "$p_{ij}=P(X=x_i,Y=y_j)$，$p_{ij}\\geq 0,\\ \\sum\\sum p_{ij}=1$。",
        "intuition": "表格表示。",
        "example": "两骰子点数联合分布。",
        "counterexample": "边缘由行和列求。"
      }
    ],
    "keyPoints": [
      "联合确定边缘",
      "独立时 $F(x,y)=F_X(x)F_Y(y)$",
      "连续型用联合密度"
    ],
    "formulas": [
      "F_X(x)=F(x,+\\infty)",
      "P(x_1<X\\leq x_2,y_1<Y\\leq y_2)=F(x_2,y_2)-\\cdots"
    ],
    "typicalProblems": [
      {
        "question": "设 $(X,Y)$ 等概率取 $(0,0),(0,1),(1,0),(1,1)$，求 $P(X+Y\\leq 1)$。",
        "approach": "数满足条件的点。",
        "solution": "$3/4$。"
      },
      {
        "question": "由 $F(x,y)$ 求 $P(X>1,Y\\leq 2)$。",
        "approach": "用 $F$ 与补事件。",
        "solution": "差分公式计算。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "边缘概率直接等于联合某值",
        "reason": "需求和/积分"
      },
      {
        "mistake": "联合分布函数性质不全",
        "reason": "对 $x,y$ 单调"
      }
    ]
  },
  "uni-prob-c3-s2": {
    "summary": "掌握边缘分布：离散求和、连续积分；由联合求边缘。",
    "readingTimeMinutes": 20,
    "concepts": [
      {
        "name": "边缘分布律",
        "definition": "$p_{i\\cdot}=\\sum_j p_{ij}$，$p_{\\cdot j}=\\sum_i p_{ij}$。",
        "intuition": "忽略另一变量。",
        "example": "表格行和、列和。",
        "counterexample": "边缘不能反推联合（缺依赖信息）。"
      },
      {
        "name": "边缘密度",
        "definition": "$f_X(x)=\\int_{-\\infty}^{+\\infty}f(x,y)dy$，$f_Y(y)=\\int f(x,y)dx$。",
        "intuition": "连续型边缘。",
        "example": "二元正态的边缘仍正态。",
        "counterexample": "积分限需正确。",
        "formula": "f_X(x)=\\int f(x,y)dy"
      }
    ],
    "keyPoints": [
      "联合→边缘：对另一变量求和/积分",
      "边缘分布函数 $F_X(x)=\\lim_{y\\to+\\infty}F(x,y)$",
      "独立时 $f(x,y)=f_X(x)f_Y(y)$"
    ],
    "formulas": [
      "f_X(x)=\\int f(x,y)dy",
      "p_{i\\cdot}=\\sum_j p_{ij}"
    ],
    "typicalProblems": [
      {
        "question": "联合密度 $f(x,y)=e^{-y}$（$0<x<y<+\\infty$），求 $f_X,f_Y$。",
        "approach": "积分确定范围。",
        "solution": "$f_X=e^{-x}$（$x>0$）等（需完整计算）。"
      },
      {
        "question": "离散表格求 $X$ 边缘分布。",
        "approach": "行和。",
        "solution": "对各 $x_i$ 求和 $p_{ij}$。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "边缘积分限错",
        "reason": "画区域"
      },
      {
        "mistake": "认为边缘确定联合",
        "reason": "一般不能"
      }
    ]
  },
  "uni-prob-c3-s3": {
    "summary": "掌握条件分布律、条件密度及条件期望（离散/连续）。",
    "readingTimeMinutes": 20,
    "concepts": [
      {
        "name": "条件分布",
        "definition": "离散：$P(X=x_i|Y=y_j)=p_{ij}/p_{\\cdot j}$（$p_{\\cdot j}>0$）；连续：$f_{X|Y}(x|y)=f(x,y)/f_Y(y)$。",
        "intuition": "已知 $Y=y$ 时 $X$ 的分布。",
        "example": "贝叶斯与条件密度联系。",
        "counterexample": "$P(Y=y)=0$ 时用密度条件。",
        "formula": "f_{X|Y}(x|y)=\\frac{f(x,y)}{f_Y(y)}"
      },
      {
        "name": "条件期望",
        "definition": "$E(X|Y=y)=\\sum x_i p_{X|Y}(x_i|y)$ 或 $\\int x f_{X|Y}(x|y)dx$。",
        "intuition": "已知 $Y$ 时对 $X$ 的平均。",
        "example": "回归函数 $E(Y|X=x)$。",
        "counterexample": "全期望公式 $E(X)=E(E(X|Y))$。"
      }
    ],
    "keyPoints": [
      "条件分布是分布",
      "独立时条件=边缘",
      "全方差公式"
    ],
    "formulas": [
      "f_{X|Y}(x|y)=\\frac{f(x,y)}{f_Y(y)}",
      "E(X)=E(E(X|Y))"
    ],
    "typicalProblems": [
      {
        "question": "$f(x,y)=1$ 在 $0<x<y<1$，求 $f_{X|Y}(x|y)$。",
        "approach": "先 $f_Y=2y$。",
        "solution": "$f_{X|Y}=1/(2y)$（$0<x<y$）。"
      },
      {
        "question": "掷骰子 $(X,Y)$ 独立同均匀，求 $P(X=3|X+Y=8)$。",
        "approach": "条件计数。",
        "solution": "满足 $X+Y=8$ 的 $(2,6),(3,5),(4,4),(5,3),(6,2)$ 中 $X=3$ 一个，$P=1/5$。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "条件密度未归一化",
        "reason": "对 $x$ 积分应为 1"
      },
      {
        "mistake": "离散条件概率分母错",
        "reason": "$p_{\\cdot j}$"
      }
    ]
  },
  "uni-prob-c3-s4": {
    "summary": "掌握随机变量独立的充要条件及判定。",
    "readingTimeMinutes": 20,
    "concepts": [
      {
        "name": "独立",
        "definition": "$F(x,y)=F_X(x)F_Y(y)$；离散 $p_{ij}=p_{i\\cdot}p_{\\cdot j}$；连续 $f(x,y)=f_X(x)f_Y(y)$。",
        "intuition": "联合=边缘之积。",
        "example": "有放回抽样 $X,Y$ 独立。",
        "counterexample": "不相关 $\\nRightarrow$ 独立（除正态等特例）。"
      },
      {
        "name": "判定",
        "definition": "验证乘积分解；或 $f_{X|Y}=f_X$；或 $P(Y|X)=P(Y)$。",
        "intuition": "多种等价形式。",
        "example": "二元正态：不相关等价独立。",
        "counterexample": "函数独立需 $g,h$ 条件。"
      }
    ],
    "keyPoints": [
      "独立和分布：离散卷积，连续卷积积分",
      "独立时 $E(XY)=E(X)E(Y)$",
      "独立时 $D(X+Y)=D(X)+D(Y)$"
    ],
    "formulas": [
      "f(x,y)=f_X(x)f_Y(y)",
      "E(XY)=E(X)E(Y)"
    ],
    "typicalProblems": [
      {
        "question": "设 $f(x,y)=e^{-x-y}$（$x,y>0$），$X,Y$ 是否独立？",
        "approach": "检查是否可分离。",
        "solution": "$f=f_X f_Y=e^{-x}\\cdot e^{-y}$，独立。"
      },
      {
        "question": "$X,Y$ 独立，$D(X)=2,D(Y)=3$，求 $D(X-Y)$。",
        "approach": "独立时方差相加。",
        "solution": "$5$。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "不相关当独立",
        "reason": "仅二阶矩无关"
      },
      {
        "mistake": "边缘独立推联合独立",
        "reason": "需验证乘积"
      }
    ]
  },
  "uni-prob-c3-s5": {
    "summary": "掌握两个随机变量函数的分布：$Z=X+Y$、$M=\\max(X,Y)$ 等。",
    "readingTimeMinutes": 20,
    "concepts": [
      {
        "name": "$Z=X+Y$ 密度",
        "definition": "独立时 $f_Z(z)=\\int f_X(x)f_Y(z-x)dx$（卷积）。",
        "intuition": "和的分布。",
        "example": "正态独立和仍正态。",
        "counterexample": "需独立（或特定结构）。",
        "formula": "f_{X+Y}=f_X*f_Y"
      },
      {
        "name": "极值分布",
        "definition": "$M=\\max(X,Y)$：$F_M(z)=F_X(z)F_Y(z)$（独立）；$N=\\min$：$F_N=1-(1-F_X)(1-F_Y)$。",
        "intuition": "独立极值公式。",
        "example": "系统可靠性。",
        "counterexample": "非独立需一般公式。"
      }
    ],
    "keyPoints": [
      "分布函数法通用",
      "卷积用于独立和",
      "$Z=X/Y$ 用 Jacobian"
    ],
    "formulas": [
      "f_{X+Y}=f_X*f_Y",
      "F_{\\max}=F_X F_Y"
    ],
    "typicalProblems": [
      {
        "question": "$X,Y$ i.i.d. $Exp(\\lambda)$，求 $Z=X+Y$ 密度。",
        "approach": "卷积。",
        "solution": "$f_Z=\\lambda^2 z e^{-\\lambda z}$（$z>0$，Gamma(2,$\\lambda$)）。"
      },
      {
        "question": "独立 $U(0,1)$，求 $M=\\max(X,Y)$ 密度。",
        "approach": "$F_M=z^2$，求导。",
        "solution": "$f_M=2z$（$0<z<1$）。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "卷积用于非独立",
        "reason": "需独立"
      },
      {
        "mistake": "极值公式用错 min/max",
        "reason": "max 用乘积 F"
      }
    ]
  },
  "uni-prob-c4-s1": {
    "summary": "掌握数学期望定义、性质及常见分布的期望。",
    "readingTimeMinutes": 20,
    "concepts": [
      {
        "name": "期望",
        "definition": "离散 $E(X)=\\sum x_k p_k$；连续 $E(X)=\\int xf(x)dx$（绝对收敛）。",
        "intuition": "随机变量的平均（加权）。",
        "example": "$E(X)=np$（二项），$E(X)=\\lambda$（泊松），$E(X)=\\mu$（正态）。",
        "counterexample": "未必存在（如 Cauchy）。",
        "formula": "E(X)=\\sum x_k p_k"
      },
      {
        "name": "性质",
        "definition": "$E(aX+b)=aE(X)+b$；$E(X+Y)=E(X)+E(Y)$；独立时 $E(XY)=E(X)E(Y)$。",
        "intuition": "线性性总成立。",
        "example": "期望算子线性。",
        "counterexample": "独立条件对乘积必要。"
      }
    ],
    "keyPoints": [
      "期望存在需绝对收敛",
      "函数期望 $E(g(X))=\\int g(x)f(x)dx$",
      "全期望公式"
    ],
    "formulas": [
      "E(X)=\\sum x_k p_k",
      "E(aX+b)=aE(X)+b"
    ],
    "typicalProblems": [
      {
        "question": "$X\\sim P(\\lambda)$，求 $E(X^2)$。",
        "approach": "$D(X)=\\lambda$，$E(X^2)=D+E^2$。",
        "solution": "$\\lambda+\\lambda^2$。"
      },
      {
        "question": "密度 $f=2x$（$0<x<1$），求 $E(X)$。",
        "approach": "积分。",
        "solution": "$\\int_0^1 2x^2 dx=2/3$。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "$E(X^2)=E(X)^2$",
        "reason": "一般不等"
      },
      {
        "mistake": "乘积期望无条件分解",
        "reason": "需独立"
      }
    ]
  },
  "uni-prob-c4-s2": {
    "summary": "掌握方差、标准差、切比雪夫不等式及常见分布方差。",
    "readingTimeMinutes": 20,
    "concepts": [
      {
        "name": "方差",
        "definition": "$D(X)=E[(X-E(X))^2]=E(X^2)-[E(X)]^2$；$\\sigma(X)=\\sqrt{D(X)}$。",
        "intuition": "离散程度。",
        "example": "$D(X)=np(1-p)$（二项），$D(X)=\\lambda$（泊松），$D(X)=\\sigma^2$（正态）。",
        "counterexample": "方差非负。",
        "formula": "D(X)=E(X^2)-[E(X)]^2"
      },
      {
        "name": "切比雪夫",
        "definition": "$P(|X-E(X)|\\geq\\varepsilon)\\leq D(X)/\\varepsilon^2$。",
        "intuition": "大偏差概率上界。",
        "example": "弱大数定律证明工具。",
        "counterexample": "需 $D(X)<\\infty$。"
      }
    ],
    "keyPoints": [
      "$D(aX+b)=a^2D(X)$",
      "独立时 $D(X\\pm Y)=D(X)+D(Y)$",
      "协方差引入下节"
    ],
    "formulas": [
      "D(X)=E(X^2)-[E(X)]^2",
      "P(|X-\\mu|\\geq k\\sigma)\\leq 1/k^2"
    ],
    "typicalProblems": [
      {
        "question": "$X\\sim B(n,p)$，求 $D(X)$。",
        "approach": "公式或定义。",
        "solution": "$np(1-p)$。"
      },
      {
        "question": "用切比雪夫估计 $P(|X-\\mu|\\geq 3\\sigma)$ 上界。",
        "approach": "$\\leq 1/9$。",
        "solution": "$\\leq 1/9$。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "$D(X+Y)=D(X)+D(Y)$ 无独立条件",
        "reason": "一般需协方差项"
      },
      {
        "mistake": "标准差 $D(X)$ 开方忘",
        "reason": "$\\sigma=\\sqrt D$"
      }
    ]
  },
  "uni-prob-c4-s3": {
    "summary": "掌握协方差、相关系数及不相关与独立的关系。",
    "readingTimeMinutes": 20,
    "concepts": [
      {
        "name": "协方差",
        "definition": "$\\text{Cov}(X,Y)=E[(X-E(X))(Y-E(Y))]=E(XY)-E(X)E(Y)$。",
        "intuition": "线性相关程度。",
        "example": "$\\text{Cov}(X,X)=D(X)$。",
        "counterexample": "协方差为零不相关。"
      },
      {
        "name": "相关系数",
        "definition": "$\\rho_{XY}=\\frac{\\text{Cov}(X,Y)}{\\sigma_X\\sigma_Y}$；$|\\rho|\\leq 1$；$|\\rho|=1$ 当且仅当线性关系 a.e.。",
        "intuition": "标准化协方差。",
        "example": "完全线性相关时 $|\\rho|=1$。",
        "counterexample": "不相关 $\\Leftrightarrow\\rho=0$。",
        "formula": "\\rho=\\frac{\\text{Cov}(X,Y)}{\\sigma_X\\sigma_Y}"
      }
    ],
    "keyPoints": [
      "$D(X+Y)=D(X)+D(Y)+2\\text{Cov}(X,Y)$",
      "独立 $\\Rightarrow$ 不相关",
      "反例：$X,Y$ 不相关但不独立"
    ],
    "formulas": [
      "\\text{Cov}(X,Y)=E(XY)-E(X)E(Y)",
      "\\rho=\\frac{\\text{Cov}}{\\sigma_X\\sigma_Y}"
    ],
    "typicalProblems": [
      {
        "question": "设 $\\text{Cov}(X,Y)=2,D(X)=4,D(Y)=9$，求 $\\rho$。",
        "approach": "公式。",
        "solution": "$\\rho=2/(2\\cdot 3)=1/3$。"
      },
      {
        "question": "构造不相关但不独立的 $X,Y$。",
        "approach": "如 $X$ 均匀 $(-1,1)$，$Y=X^2$。",
        "solution": "$\\text{Cov}=0$ 但 $Y$ 完全由 $X$ 决定。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "不相关即独立",
        "reason": "仅线性无关"
      },
      {
        "mistake": "$\\rho$ 超 1",
        "reason": "计算错误"
      }
    ]
  },
  "uni-prob-c4-s4": {
    "summary": "了解原点矩、中心矩及协方差矩阵。",
    "readingTimeMinutes": 20,
    "concepts": [
      {
        "name": "矩",
        "definition": "原点矩 $\\nu_k=E(X^k)$；中心矩 $\\mu_k=E[(X-E(X))^k]$；$\\mu_2=D(X)$。",
        "intuition": "分布形状描述。",
        "example": "偏度 $\\mu_3/\\mu_2^{3/2}$。",
        "counterexample": "高阶矩存在性。"
      },
      {
        "name": "协方差矩阵",
        "definition": "$\\mathbf\\Sigma=(\\text{Cov}(X_i,X_j))$ 对称半正定；多元正态完全由均值向量与协方差矩阵决定。",
        "intuition": "多维扩展。",
        "example": "二维正态 $\\mathbf\\Sigma$。",
        "counterexample": "须对称半正定。"
      }
    ],
    "keyPoints": [
      "样本矩估计总体矩",
      "协方差矩阵特征值主成分",
      "正定协方差矩阵可 Cholesky"
    ],
    "formulas": [
      "\\mu_k=E[(X-E(X))^k]",
      "\\text{Cov}(\\mathbf X)=E[(\\mathbf X-\\boldsymbol\\mu)(\\mathbf X-\\boldsymbol\\mu)^T]"
    ],
    "typicalProblems": [
      {
        "question": "求 $X\\sim N(0,1)$ 的四阶中心矩。",
        "approach": "正态四阶矩 3（超额峰度 0）。",
        "solution": "$\\mu_4=3$。"
      },
      {
        "question": "二维 $(X,Y)$ 协方差矩阵 $\\begin{pmatrix}1&\\rho\\\\\\rho&1\\end{pmatrix}$ 何时半正定？",
        "approach": "特征值 $1\\pm\\rho\\geq 0$。",
        "solution": "$|\\rho|\\leq 1$。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "协方差矩阵不对称",
        "reason": "应 $\\Sigma^T=\\Sigma$"
      },
      {
        "mistake": "矩存在性未说明",
        "reason": "高阶矩可能不存在"
      }
    ]
  },
  "uni-prob-c5-s1": {
    "summary": "掌握切比雪夫大数定律与伯努利大数定律及其意义。",
    "readingTimeMinutes": 25,
    "concepts": [
      {
        "name": "依概率收敛",
        "definition": "$X_n\\xrightarrow{P}a$：$\\forall\\varepsilon>0,\\ P(|X_n-a|<\\varepsilon)\\to 1$。",
        "intuition": "大数定律的收敛模式。",
        "example": "样本均值收敛总体均值。",
        "counterexample": "与几乎必然收敛不同。"
      },
      {
        "name": "切比雪夫大数定律",
        "definition": "设 $X_i$ 两两不相关，$D(X_i)\\leq C$，则 $\\bar X_n=\\frac1n\\sum X_i\\xrightarrow{P}\\frac1n\\sum E(X_i)$。",
        "intuition": "平均稳定于期望平均。",
        "example": "伯努利：频率→概率。",
        "counterexample": "条件可减弱（如 i.i.d. 弱大数）。",
        "formula": "\\bar X_n\\xrightarrow{P}\\mu"
      }
    ],
    "keyPoints": [
      "大数定律解释频率稳定性",
      "蒙特卡洛估计期望",
      "样本量增大精度提高"
    ],
    "formulas": [
      "\\bar X_n\\xrightarrow{P}\\mu",
      "P(|\\bar X_n-\\mu|\\geq\\varepsilon)\\leq\\frac{\\sigma^2}{n\\varepsilon^2}"
    ],
    "typicalProblems": [
      {
        "question": "说明伯努利大数定律与古典概率定义的联系。",
        "approach": "$n_A/n\\xrightarrow{P}p$。",
        "solution": "频率稳定于 $p$。"
      },
      {
        "question": "若 $D(X_i)=\\sigma^2$ 有限 i.i.d.，$\\bar X_n$ 收敛什么？",
        "approach": "切比雪夫或辛钦。",
        "solution": "$E(X_i)=\\mu$。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "大数定律说有限样本等于均值",
        "reason": "是极限/概率意义"
      },
      {
        "mistake": "不相关条件忽略",
        "reason": "需方差一致有界等"
      }
    ]
  },
  "uni-prob-c5-s2": {
    "summary": "掌握独立同分布中心极限定理及正态近似应用。",
    "readingTimeMinutes": 25,
    "concepts": [
      {
        "name": "中心极限定理",
        "definition": "设 $X_i$ i.i.d.，$E(X_i)=\\mu,D(X_i)=\\sigma^2>0$，则 $\\frac{\\sum X_i-n\\mu}{\\sqrt{n}\\sigma}\\xrightarrow{d}N(0,1)$。",
        "intuition": "和（均值）近似正态。",
        "example": "$n$ 足够大时 $\\bar X_n\\approx N(\\mu,\\sigma^2/n)$。",
        "counterexample": "需 i.i.d. 与有限方差（林德伯格等推广）。",
        "formula": "\\frac{\\bar X_n-\\mu}{\\sigma/\\sqrt n}\\approx N(0,1)"
      },
      {
        "name": "应用",
        "definition": "二项 $B(n,p)$ 当 $n$ 大：$X\\approx N(np,np(1-p))$；连续性修正。",
        "intuition": "近似计算概率。",
        "example": "选举预测、质量控制。",
        "counterexample": "需 $np,n(1-p)$ 不太小。"
      }
    ],
    "keyPoints": [
      "CLT 不依赖原分布形状",
      "标准化后极限标准正态",
      "与 LLN 互补"
    ],
    "formulas": [
      "\\frac{\\sum X_i-n\\mu}{\\sqrt n\\sigma}\\xrightarrow d N(0,1)",
      "X\\approx N(np,np(1-p))"
    ],
    "typicalProblems": [
      {
        "question": "$X\\sim B(100,0.5)$，用正态近似 $P(X\\leq 55)$。",
        "approach": "连续性修正 $P(X\\leq 55.5)$。",
        "solution": "$Z=(55.5-50)/5=1.1$，$\\Phi(1.1)\\approx 0.864$。"
      },
      {
        "question": "解释为何 $\\bar X_n$ 的分布随 $n$ 变窄。",
        "approach": "$D(\\bar X_n)=\\sigma^2/n$。",
        "solution": "方差随 $n$ 减小。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "小样本用正态近似",
        "reason": "需 $n$ 足够大"
      },
      {
        "mistake": "忘记连续性修正",
        "reason": "离散→连续"
      }
    ]
  },
  "uni-prob-c6-s1": {
    "summary": "掌握总体、样本、简单随机样本及统计量概念。",
    "readingTimeMinutes": 20,
    "concepts": [
      {
        "name": "总体与样本",
        "definition": "总体 $X$ 的分布 $F$；样本 $X_1,\\ldots,X_n$ 来自总体；简单随机样本：i.i.d. 同 $F$。",
        "intuition": "推断的基础。",
        "example": "测量值 $x_1,\\ldots,x_n$ 是样本观测。",
        "counterexample": "有限总体无放回抽样近似独立需条件。"
      },
      {
        "name": "统计量",
        "definition": "不含未知参数的样本函数 $g(X_1,\\ldots,X_n)$；如 $\\bar X,S^2$。",
        "intuition": "用于推断。",
        "example": "样本均值、方差、顺序统计量。",
        "counterexample": "统计量本身是随机变量。"
      }
    ],
    "keyPoints": [
      "样本反映总体",
      "大样本推断更可靠",
      "抽样方法影响独立性"
    ],
    "formulas": [
      "\\bar X=\\frac1n\\sum X_i",
      "S^2=\\frac1{n-1}\\sum(X_i-\\bar X)^2"
    ],
    "typicalProblems": [
      {
        "question": "说明 $\\bar X$ 是 $\\mu$ 的无偏估计。",
        "approach": "$E(\\bar X)=\\mu$。",
        "solution": "期望等于总体均值。"
      },
      {
        "question": "$(X_1,X_2)$ 来自 $N(\\mu,\\sigma^2)$，$X_1+X_2$ 是统计量吗？",
        "approach": "不含未知参数。",
        "solution": "是统计量。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "样本=总体",
        "reason": "样本是随机"
      },
      {
        "mistake": "含未知参数的函数是统计量",
        "reason": "如 $X_1-\\mu$ 不是"
      }
    ]
  },
  "uni-prob-c6-s2": {
    "summary": "掌握样本均值、样本方差的分布；$\\chi^2$、$t$、$F$ 分布及分位点。",
    "readingTimeMinutes": 20,
    "concepts": [
      {
        "name": "$\\chi^2$ 分布",
        "definition": "若 $Z_i\\sim N(0,1)$ i.i.d.，$\\chi^2(n)=\\sum Z_i^2$；$E=n,D=2n$。",
        "intuition": "正态样本方差的基础。",
        "example": "$(n-1)S^2/\\sigma^2\\sim\\chi^2(n-1)$（正态总体）。",
        "counterexample": "可加性。",
        "formula": "\\chi^2(n)"
      },
      {
        "name": "$t$ 与 $F$",
        "definition": "$t(n)=Z/\\sqrt{\\chi^2(n)/n}$；$F(n_1,n_2)=\\frac{\\chi^2(n_1)/n_1}{\\chi^2(n_2)/n_2}$；用于均值、方差检验。",
        "intuition": "小样本推断。",
        "example": "$\\frac{\\bar X-\\mu}{S/\\sqrt n}\\sim t(n-1)$。",
        "counterexample": "分位点查表。",
        "formula": "t(n),\\ F(n_1,n_2)"
      }
    ],
    "keyPoints": [
      "正态总体下精确分布",
      "大样本用正态近似",
      "分位点 $t_\\alpha(n)$ 定义"
    ],
    "formulas": [
      "\\frac{(n-1)S^2}{\\sigma^2}\\sim\\chi^2(n-1)",
      "\\frac{\\bar X-\\mu}{S/\\sqrt n}\\sim t(n-1)"
    ],
    "typicalProblems": [
      {
        "question": "设 $X\\sim N(0,1)$，$Y\\sim\\chi^2(5)$ 独立，求 $\\frac{X}{\\sqrt{Y/5}}$ 的分布。",
        "approach": "$t(5)$。",
        "solution": "$t(5)$。"
      },
      {
        "question": "$(n-1)S^2/\\sigma^2$ 的自由度？",
        "approach": "正态总体。",
        "solution": "$n-1$。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "$S^2$ 用 $n$ 除而非 $n-1$",
        "reason": "无偏用 $n-1$"
      },
      {
        "mistake": "$t$ 与正态混淆",
        "reason": "小样本用 $t$"
      }
    ]
  },
  "uni-prob-c7-s1": {
    "summary": "掌握矩估计法、最大似然估计法及估计量的无偏性、有效性。",
    "readingTimeMinutes": 25,
    "concepts": [
      {
        "name": "矩估计",
        "definition": "令样本矩=总体矩：$\\bar X=E(X)$，$\\frac1n\\sum X_i^2=E(X^2)$ 等，解未知参数。",
        "intuition": "简单直观。",
        "example": "指数分布 $\\lambda=1/\\bar X$。",
        "counterexample": "可能有多解需选低阶矩。"
      },
      {
        "name": "最大似然",
        "definition": "似然 $L(\\theta)=\\prod f(x_i;\\theta)$，取 $\\hat\\theta$ 使 $L$ 最大；常取 $\\ln L$ 求导。",
        "intuition": "概率最大原则。",
        "example": "正态 $\\mu=\\bar X,\\ \\hat\\sigma^2=\\frac1n\\sum(X_i-\\bar X)^2$（MLE）。",
        "counterexample": "需解似然方程。",
        "formula": "\\hat\\theta=\\arg\\max L(\\theta)"
      }
    ],
    "keyPoints": [
      "无偏：$E(\\hat\\theta)=\\theta$",
      "有效：方差最小",
      "一致性：$n\\to\\infty$ 收敛真值"
    ],
    "formulas": [
      "\\hat\\lambda=\\bar X\\text{（泊松）}",
      "\\hat\\theta=\\arg\\max\\ln L"
    ],
    "typicalProblems": [
      {
        "question": "$X\\sim Poisson(\\lambda)$，矩估计与 MLE。",
        "approach": "均 $\\hat\\lambda=\\bar X$。",
        "solution": "$\\hat\\lambda=\\bar X$。"
      },
      {
        "question": "$X\\sim U(0,\\theta)$，MLE 是什么？",
        "approach": "$L$ 随 $\\theta$ 减，$\\hat\\theta=\\max X_i$。",
        "solution": "$\\hat\\theta=X_{(n)}$。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "MLE 必无偏",
        "reason": "如 $\\sigma^2$ MLE 用 $n$"
      },
      {
        "mistake": "矩估计方程写错",
        "reason": "阶数对应"
      }
    ]
  },
  "uni-prob-c7-s2": {
    "summary": "了解截尾样本的最大似然估计（指数、正态等）。",
    "readingTimeMinutes": 20,
    "concepts": [
      {
        "name": "截尾数据",
        "definition": "仅观测到部分寿命/数据：固定时刻截尾或固定个数截尾；似然需按观测形式写。",
        "intuition": "可靠性试验常见。",
        "example": "$n$ 个产品试验到 $r$ 个失效。",
        "counterexample": "删失数据 MLE 不同完整数据。"
      },
      {
        "name": "指数截尾 MLE",
        "definition": "完整样本 $\\hat\\lambda=1/\\bar X$；I 型截尾（时间 $T$）似然含存活因子 $e^{-\\lambda T}$。",
        "intuition": "右删失处理。",
        "example": "寿命分析。",
        "counterexample": "需指定截尾机制。"
      }
    ],
    "keyPoints": [
      "似然=密度乘积×生存函数",
      "截尾减少信息",
      "渐近性质类似"
    ],
    "typicalProblems": [
      {
        "question": "指数分布 $n$ 个样本 $r$ 个在时间 $T$ 前失效，写出似然概要。",
        "approach": "失效用密度，存活用 $S(T)$。",
        "solution": "$L\\propto\\lambda^r e^{-\\lambda(\\sum t_i+(n-r)T)}$。"
      },
      {
        "question": "说明截尾为何 MLE 不同于完整样本。",
        "approach": "似然函数不同。",
        "solution": "未观测到完整数据。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "截尾数据当完整数据求 MLE",
        "reason": "似然错误"
      },
      {
        "mistake": "忽略删失机制",
        "reason": "I 型 vs II 型"
      }
    ]
  },
  "uni-prob-c7-s3": {
    "summary": "掌握置信区间的概念及正态总体均值、方差的区间估计。",
    "readingTimeMinutes": 20,
    "concepts": [
      {
        "name": "置信区间",
        "definition": "随机区间 $[\\hat\\theta_L,\\hat\\theta_U]$ 满足 $P(\\hat\\theta_L<\\theta<\\hat\\theta_U)=1-\\alpha$；$1-\\alpha$ 为置信水平。",
        "intuition": "区间估计。",
        "example": "$\\mu$ 的 95% 区间 $\\bar X\\pm t_{0.025}(n-1)S/\\sqrt n$（$\\sigma^2$ 未知）。",
        "counterexample": "区间随机，参数固定。"
      },
      {
        "name": "枢轴量法",
        "definition": "构造 $G(\\bar X,S,\\mu)\\sim$ 已知分布不依赖未知参数，反解 $\\mu$ 的范围。",
        "intuition": "标准方法。",
        "example": "$\\frac{\\bar X-\\mu}{S/\\sqrt n}\\sim t(n-1)$。",
        "counterexample": "枢轴量需精确分布。"
      }
    ],
    "keyPoints": [
      "双侧 vs 单侧",
      "$\\sigma^2$ 已知用 $u$，未知用 $t$",
      "样本量影响区间宽度"
    ],
    "formulas": [
      "\\bar X\\pm u_{\\alpha/2}\\frac\\sigma{\\sqrt n}",
      "\\bar X\\pm t_{\\alpha/2}(n-1)\\frac S{\\sqrt n}"
    ],
    "typicalProblems": [
      {
        "question": "正态总体，$n=16,\\ \\bar x=10,\\ s=2$，求 $\\mu$ 的 95% 置信区间。",
        "approach": "$t_{0.025}(15)=2.13$。",
        "solution": "$10\\pm 2.13\\cdot 2/4=10\\pm 1.065$。"
      },
      {
        "question": "解释\"95%置信\"含义。",
        "approach": "长期重复抽样 95% 区间含 $\\mu$。",
        "solution": "不是 $\\mu$ 落入固定区间的概率。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "说 $\\mu$ 以 95% 概率在区间内",
        "reason": "参数非随机"
      },
      {
        "mistake": "$\\sigma$ 未知仍用 $u$ 分布",
        "reason": "应用 $t$"
      }
    ]
  },
  "uni-prob-c7-s4": {
    "summary": "掌握单侧置信区间的构造及应用。",
    "readingTimeMinutes": 20,
    "concepts": [
      {
        "name": "单侧置信区间",
        "definition": "$P(\\theta>\\hat\\theta_L)=1-\\alpha$ 或 $P(\\theta<\\hat\\theta_U)=1-\\alpha$；分位点用 $u_\\alpha$ 或 $t_\\alpha(n-1)$。",
        "intuition": "上限或下限估计。",
        "example": "寿命下限、杂质含量上限。",
        "counterexample": "与双侧分位点不同。"
      },
      {
        "name": "构造",
        "definition": "枢轴量单侧不等式；如 $\\frac{\\bar X-\\mu}{S/\\sqrt n}<t_\\alpha(n-1)$ 得 $\\mu>\\bar X-t_\\alpha S/\\sqrt n$。",
        "intuition": "注意不等号方向。",
        "example": "方差上限 $\\sigma^2<(n-1)S^2/\\chi^2_{1-\\alpha}(n-1)$。",
        "counterexample": "与假设检验单侧对应。"
      }
    ],
    "keyPoints": [
      "实际问题选单侧",
      "分位点 $\\alpha$ vs $\\alpha/2$",
      "与双侧不可混用解释"
    ],
    "formulas": [
      "\\mu>\\bar X-t_\\alpha(n-1)S/\\sqrt n",
      "\\sigma^2<(n-1)S^2/\\chi^2_{1-\\alpha}(n-1)"
    ],
    "typicalProblems": [
      {
        "question": "求 $\\mu$ 的 95% 单侧下限（$\\sigma$ 未知）。",
        "approach": "$\\mu>\\bar X-t_{0.05}(n-1)S/\\sqrt n$。",
        "solution": "公式代入。"
      },
      {
        "question": "何时用单侧区间？",
        "approach": "只关心上界或下界。",
        "solution": "如含量不超过某值。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "单侧仍用 $\\alpha/2$ 分位点",
        "reason": "应用 $\\alpha$"
      },
      {
        "mistake": "置信下限高于点估计误解",
        "reason": "随机区间"
      }
    ]
  },
  "uni-prob-c8-s1": {
    "summary": "掌握假设检验的基本思想、原假设、备择假设及拒绝域。",
    "readingTimeMinutes": 25,
    "concepts": [
      {
        "name": "假设检验",
        "definition": "原假设 $H_0$（待否定），备择 $H_1$；检验统计量，显著性水平 $\\alpha$；$P\\leq\\alpha$ 拒绝 $H_0$。",
        "intuition": "反证法思想。",
        "example": "$H_0:\\mu=\\mu_0$ vs $H_1:\\mu\\neq\\mu_0$。",
        "counterexample": "小概率事件原理。"
      },
      {
        "name": "拒绝域",
        "definition": "使 $H_0$ 被拒绝的样本值集合；双尾/单尾由 $H_1$ 决定。",
        "intuition": "临界值划分。",
        "example": "$|t|>t_{\\alpha/2}(n-1)$ 双尾。",
        "counterexample": "拒绝域由 $\\alpha$ 控制。"
      }
    ],
    "keyPoints": [
      "$H_0$ 总是含等号",
      "检验统计量不含未知参数（或用估计）",
      "与置信区间对偶"
    ],
    "formulas": [
      "\\alpha=P(\\text{拒 }H_0|H_0\\text{ 真})"
    ],
    "typicalProblems": [
      {
        "question": "叙述检验 $H_0:p=0.5$ vs $H_1:p\\neq 0.5$ 的步骤。",
        "approach": "建立、统计量、拒绝域、结论。",
        "solution": "二项或正态近似，双尾。"
      },
      {
        "question": "显著性水平 $\\alpha=0.05$ 含义？",
        "approach": "犯第一类错误概率上限。",
        "solution": "真 $H_0$ 时错误拒绝概率 $\\leq 0.05$。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "$H_0$ 设为想证的命题",
        "reason": "应设想否定的"
      },
      {
        "mistake": "接受 $H_0$ 等于证明 $H_0$",
        "reason": "只是不拒绝"
      }
    ]
  },
  "uni-prob-c8-s2": {
    "summary": "掌握两类错误、功效函数及样本量与 $\\alpha,\\beta$ 的关系。",
    "readingTimeMinutes": 20,
    "concepts": [
      {
        "name": "两类错误",
        "definition": "第一类 $\\alpha=P(\\text{拒 }H_0|H_0\\text{ 真})$；第二类 $\\beta=P(\\text{不拒 }H_0|H_1\\text{ 真})$；功效 $1-\\beta$。",
        "intuition": "决策风险。",
        "example": "医学诊断假阳性/假阴性。",
        "counterexample": "$\\alpha,\\beta$ 此消彼长（固定 $n$）。"
      },
      {
        "name": "OC 曲线",
        "definition": "展示不同真实参数下拒绝 $H_0$ 的概率。",
        "intuition": "评价检验性能。",
        "example": "样本增大 $\\beta$ 减小。",
        "counterexample": "功效越大越好。"
      }
    ],
    "keyPoints": [
      "控制 $\\alpha$ 再减小 $\\beta$（增大 $n$）",
      "贝叶斯决策不同框架",
      "p 值是最小 $\\alpha$ 使拒绝"
    ],
    "formulas": [
      "\\alpha=P(\\text{I 型错误})",
      "\\beta=P(\\text{II 型错误})"
    ],
    "typicalProblems": [
      {
        "question": "$\\alpha=0.05,\\ \\beta=0.2$ 含义？",
        "approach": "两类错误概率。",
        "solution": "真 $H_0$ 错拒 5%；真 $H_1$ 漏检 20%。"
      },
      {
        "question": "如何同时减小 $\\alpha$ 和 $\\beta$？",
        "approach": "增大样本量。",
        "solution": "增加 $n$。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "$\\alpha+\\beta=1$",
        "reason": "一般不成立"
      },
      {
        "mistake": "p 值是 $H_0$ 成立概率",
        "reason": "是在 $H_0$ 下至少如此极端的概率"
      }
    ]
  },
  "uni-prob-c8-s3": {
    "summary": "掌握正态总体均值、方差的假设检验（$u$ 检验、$t$ 检验、$\\chi^2$ 检验、$F$ 检验）。",
    "readingTimeMinutes": 25,
    "concepts": [
      {
        "name": "$t$ 检验",
        "definition": "$H_0:\\mu=\\mu_0$，$\\sigma^2$ 未知：$t=\\frac{\\bar X-\\mu_0}{S/\\sqrt n}\\sim t(n-1)$。",
        "intuition": "单样本均值。",
        "example": "双尾 $|t|>t_{\\alpha/2}$。",
        "counterexample": "$\\sigma^2$ 已知用 $u$ 检验。"
      },
      {
        "name": "$\\chi^2$ 与 $F$",
        "definition": "$H_0:\\sigma^2=\\sigma_0^2$：$\\chi^2=\\frac{(n-1)S^2}{\\sigma_0^2}$；两总体方差比 $F=S_1^2/S_2^2\\sim F(n_1-1,n_2-1)$。",
        "intuition": "方差检验。",
        "example": "方差齐性检验。",
        "counterexample": "需正态总体。"
      }
    ],
    "keyPoints": [
      "检验条件：正态、独立",
      "配对 $t$ 用差值",
      "两样本 $t$ 需方差齐或 Welch"
    ],
    "formulas": [
      "t=\\frac{\\bar X-\\mu_0}{S/\\sqrt n}",
      "\\chi^2=\\frac{(n-1)S^2}{\\sigma_0^2}"
    ],
    "typicalProblems": [
      {
        "question": "$n=25,\\ \\bar x=10.5,\\ s=2,\\ H_0:\\mu=10$，$\\alpha=0.05$ 双尾检验。",
        "approach": "$t=0.5/(2/5)=1.25$。",
        "solution": "$|t|<t_{0.025}(24)=2.064$，不拒绝 $H_0$。"
      },
      {
        "question": "$H_0:\\sigma^2=4$，$n=16,\\ s^2=6$，$\\alpha=0.05$ 检验。",
        "approach": "$\\chi^2=15\\cdot 6/4=22.5$。",
        "solution": "与 $\\chi^2_{0.025}(15),\\chi^2_{0.975}(15)$ 比较。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "$\\sigma$ 未知用 $u$ 检验",
        "reason": "应用 $t$"
      },
      {
        "mistake": "两样本 $t$ 忽略方差齐性",
        "reason": "先 $F$ 检验或 Welch"
      }
    ]
  },
  "uni-prob-c8-s4": {
    "summary": "理解置信区间与假设检验的对偶关系。",
    "readingTimeMinutes": 20,
    "concepts": [
      {
        "name": "对偶性",
        "definition": "$H_0:\\theta=\\theta_0$ 双尾检验 $\\alpha$ 不拒绝 $\\Leftrightarrow$ $\\theta_0$ 在 $1-\\alpha$ 置信区间内。",
        "intuition": "区间与检验等价。",
        "example": "$\\mu$ 的 $t$ 检验与 $t$ 区间。",
        "counterexample": "单侧对应单侧。"
      },
      {
        "name": "应用",
        "definition": "区间估计可代替检验；报告 CI 比仅 p 值信息更丰富。",
        "intuition": "推断统一视角。",
        "example": "CI 不含 $\\mu_0$ 则拒绝。",
        "counterexample": "对偶需同一模型假设。"
      }
    ],
    "keyPoints": [
      "双尾检验↔双尾 CI",
      "拒绝域与区间补集",
      "p 值与 CI 一致结论"
    ],
    "formulas": [
      "\\text{不拒 }H_0:\\theta=\\theta_0\\Leftrightarrow\\theta_0\\in CI_{1-\\alpha}"
    ],
    "typicalProblems": [
      {
        "question": "95% CI 为 $(9.2,10.8)$，检验 $H_0:\\mu=10$（$\\alpha=0.05$）？",
        "approach": "10 在区间内。",
        "solution": "不拒绝 $H_0$。"
      },
      {
        "question": "说明对偶为何成立。",
        "approach": "枢轴量同一。",
        "solution": "$P(\\theta_0\\in\\text{区间})=1-\\alpha$ 等价于检验。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "CI 与检验结论矛盾",
        "reason": "应一致"
      },
      {
        "mistake": "不同 $\\alpha$ 混用",
        "reason": "0.05 检验对 95% CI"
      }
    ]
  },
  "uni-prob-c8-s5": {
    "summary": "了解秩和检验（Wilcoxon 等）非参数假设检验思想。",
    "readingTimeMinutes": 20,
    "concepts": [
      {
        "name": "非参数检验",
        "definition": "不假设总体分布具体形式；基于秩、符号等。",
        "intuition": "稳健性。",
        "example": "Wilcoxon 符号秩检验（配对）。",
        "counterexample": "功效可能低于参数检验（正态时）。"
      },
      {
        "name": "Wilcoxon 秩和",
        "definition": "两独立样本：合并样本秩，比较两组秩和；检验分布位置是否相同。",
        "intuition": "Mann-Whitney U。",
        "example": "非正态小样本比较。",
        "counterexample": "需连续分布等条件。"
      }
    ],
    "keyPoints": [
      "秩：从小到大编号",
      "结（tie）取平均秩",
      "大样本近似正态"
    ],
    "typicalProblems": [
      {
        "question": "配对数据差值符号检验思想？",
        "approach": "只看得失号。",
        "solution": "符号检验：正号比例 vs 0.5。"
      },
      {
        "question": "何时用秩和检验代替 $t$ 检验？",
        "approach": "非正态、有序数据。",
        "solution": "分布未知或偏态严重时。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "秩和检验比较均值",
        "reason": "一般比较分布/位置"
      },
      {
        "mistake": "忽略结的处理",
        "reason": "取平均秩"
      }
    ]
  },
  "uni-prob-c8-s6": {
    "summary": "掌握假设检验 p 值法的定义、计算与解释。",
    "readingTimeMinutes": 20,
    "concepts": [
      {
        "name": "p 值",
        "definition": "在 $H_0$ 成立下，检验统计量至少达到观测值极端程度的概率；$p\\leq\\alpha$ 拒绝 $H_0$。",
        "intuition": "证据强度度量。",
        "example": "双尾 $p=2P(T>|t_{\\text{obs}}|)$。",
        "counterexample": "p 值不是 $H_0$ 成立概率。"
      },
      {
        "name": "解释",
        "definition": "p 小→数据与 $H_0$ 不一致；p 大→不足以拒绝 $H_0$；与效应大小无关。",
        "intuition": "统计显著≠实际显著。",
        "example": "p=0.03 在 $\\alpha=0.05$ 拒绝。",
        "counterexample": "多重比较需校正。"
      }
    ],
    "keyPoints": [
      "报告 p 值优于仅说显著/不显著",
      "与 CI 互补",
      "模拟可算精确 p"
    ],
    "formulas": [
      "p=P(T\\geq t_{\\text{obs}}|H_0)\\text{（单尾）}"
    ],
    "typicalProblems": [
      {
        "question": "$t=2.5,\\ df=20$ 双尾，p 值范围？",
        "approach": "查表 $t_{0.025}(20)\\approx 2.086$。",
        "solution": "$p<0.05$（约 0.02）。"
      },
      {
        "question": "p=0.5 能否拒绝 $H_0$（$\\alpha=0.05$）？",
        "approach": "比较 $\\alpha$。",
        "solution": "不能拒绝。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "p 值是 $P(H_0|数据)$",
        "reason": "是 $P(数据|H_0)$"
      },
      {
        "mistake": "p 越小效应越大",
        "reason": "还取决于样本量"
      }
    ]
  },
  "uni-prob-c9-s1": {
    "summary": "掌握单因素方差分析模型、平方和分解及 $F$ 检验。",
    "readingTimeMinutes": 20,
    "concepts": [
      {
        "name": "单因素 ANOVA",
        "definition": "因子 $A$ 有 $k$ 水平，模型 $X_{ij}=\\mu_i+\\varepsilon_{ij}$；$H_0:\\mu_1=\\cdots=\\mu_k$。",
        "intuition": "比较多组均值。",
        "example": "三种肥料产量比较。",
        "counterexample": "需正态、方差齐、独立。"
      },
      {
        "name": "$F$ 检验",
        "definition": "$F=\\frac{MS_A}{MS_E}=\\frac{SS_A/(k-1)}{SS_E/(n-k)}\\sim F(k-1,n-k)$（$H_0$ 真）。",
        "intuition": "组间/组内均方比。",
        "example": "方差分析表。",
        "counterexample": "显著后需多重比较。",
        "formula": "F=MS_A/MS_E"
      }
    ],
    "keyPoints": [
      "$SS_T=SS_A+SS_E$",
      "组间变异 vs 随机误差",
      "平衡设计每水平样本量相同"
    ],
    "formulas": [
      "F=\\frac{SS_A/(k-1)}{SS_E/(n-k)}",
      "SS_T=SS_A+SS_E"
    ],
    "typicalProblems": [
      {
        "question": "3 组数据，$SS_A=60,\\ SS_E=40,\\ n=15,\\ k=3$，求 $F$。",
        "approach": "$MS_A=30,\\ MS_E=10/3$？ 重算：$SS_E$ df=12，$MS_E=40/12$。",
        "solution": "$F=30/(40/12)=9$。"
      },
      {
        "question": "ANOVA 显著说明什么？",
        "approach": "至少两均值不等。",
        "solution": "不指明哪两组。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "ANOVA 显著即各组都不同",
        "reason": "需事后检验"
      },
      {
        "mistake": "忽略方差齐性",
        "reason": "先 Levene 检验"
      }
    ]
  },
  "uni-prob-c9-s2": {
    "summary": "了解双因素方差分析（无交互/有交互）模型。",
    "readingTimeMinutes": 20,
    "concepts": [
      {
        "name": "双因素",
        "definition": "因子 $A$（$a$ 水平）、$B$（$b$ 水平）；$X_{ijk}=\\mu+\\alpha_i+\\beta_j+(\\alpha\\beta)_{ij}+\\varepsilon_{ijk}$。",
        "intuition": "两因子影响。",
        "example": "温度×湿度试验。",
        "counterexample": "每组合至少一观测（有交互需重复）。"
      },
      {
        "name": "交互作用",
        "definition": "$(\\alpha\\beta)_{ij}$ 显著表示 $A$ 效应依赖 $B$ 水平；无重复数据无法检验交互。",
        "intuition": "因子效应不可加。",
        "example": "交互图交叉。",
        "counterexample": "主效应解释需看交互。"
      }
    ],
    "keyPoints": [
      "平方和 $SS_A,SS_B,SS_{AB},SS_E$",
      "分别 $F$ 检验",
      "平衡设计简化"
    ],
    "formulas": [
      "X_{ijk}=\\mu+\\alpha_i+\\beta_j+(\\alpha\\beta)_{ij}+\\varepsilon_{ijk}"
    ],
    "typicalProblems": [
      {
        "question": "说明主效应与交互效应区别。",
        "approach": "主效应：边际平均；交互：组合效应。",
        "solution": "交互显著时主效应解释需谨慎。"
      },
      {
        "question": "无重复双因素能否检验交互？",
        "approach": "误差自由度不足。",
        "solution": "一般不能，需重复试验。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "忽略交互直接看主效应",
        "reason": "先看交互显著性"
      },
      {
        "mistake": "非平衡设计用标准公式",
        "reason": "需一般线性模型"
      }
    ]
  },
  "uni-prob-c9-s3": {
    "summary": "掌握一元线性回归模型、最小二乘估计及显著性检验。",
    "readingTimeMinutes": 20,
    "concepts": [
      {
        "name": "模型",
        "definition": "$Y=\\beta_0+\\beta_1 x+\\varepsilon,\\ \\varepsilon\\sim N(0,\\sigma^2)$；$\\hat\\beta_1=\\frac{\\sum(x_i-\\bar x)(y_i-\\bar y)}{\\sum(x_i-\\bar x)^2}$，$\\hat\\beta_0=\\bar y-\\hat\\beta_1\\bar x$。",
        "intuition": "线性关系建模。",
        "example": "身高-体重回归。",
        "counterexample": "需线性、独立、正态、同方差。"
      },
      {
        "name": "检验",
        "definition": "$H_0:\\beta_1=0$：$t=\\hat\\beta_1/SE(\\hat\\beta_1)\\sim t(n-2)$；$R^2$ 决定系数。",
        "intuition": "斜率显著性。",
        "example": "$R^2$ 解释变异比例。",
        "counterexample": "相关 $\\neq$ 因果。",
        "formula": "\\hat Y=\\hat\\beta_0+\\hat\\beta_1 x"
      }
    ],
    "keyPoints": [
      "残差 $e_i=y_i-\\hat y_i$ 诊断",
      "预测区间 vs 置信区间",
      "离群点影响大"
    ],
    "formulas": [
      "\\hat\\beta_1=\\frac{S_{xy}}{S_{xx}}",
      "R^2=1-\\frac{SS_E}{SS_T}"
    ],
    "typicalProblems": [
      {
        "question": "数据 $(1,2),(2,4),(3,5)$ 求 $\\hat\\beta_1$。",
        "approach": "公式或计算器。",
        "solution": "约 1.4（可精确算）。"
      },
      {
        "question": "$R^2=0.81$ 含义？",
        "approach": "81% 的 $y$ 变异由 $x$ 线性解释。",
        "solution": "拟合优度。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "外推超出 $x$ 范围",
        "reason": "模型可能失效"
      },
      {
        "mistake": "相关当因果",
        "reason": "需领域知识"
      }
    ]
  },
  "uni-prob-c9-s4": {
    "summary": "了解多元线性回归、矩阵形式及多重共线性。",
    "readingTimeMinutes": 20,
    "concepts": [
      {
        "name": "多元回归",
        "definition": "$Y=\\beta_0+\\beta_1 x_1+\\cdots+\\beta_p x_p+\\varepsilon$；矩阵 $\\mathbf Y=\\mathbf X\\boldsymbol\\beta+\\boldsymbol\\varepsilon$，$\\hat{\\boldsymbol\\beta}=(\\mathbf X^T\\mathbf X)^{-1}\\mathbf X^T\\mathbf Y$。",
        "intuition": "多自变量。",
        "example": "房价与面积、房龄等。",
        "counterexample": "需 $\\mathbf X^T\\mathbf X$ 可逆。"
      },
      {
        "name": "多重共线性",
        "definition": "自变量高度相关，$\\hat\\beta_i$ 不稳定、标准误大；VIF 诊断。",
        "intuition": "解释困难。",
        "example": "身高体重同时预测。",
        "counterexample": "岭回归等处理。"
      }
    ],
    "keyPoints": [
      "调整 $R^2$ 惩罚变量数",
      "F 检验整体显著",
      "残差分析同单变量"
    ],
    "formulas": [
      "\\hat{\\boldsymbol\\beta}=(\\mathbf X^T\\mathbf X)^{-1}\\mathbf X^T\\mathbf Y"
    ],
    "typicalProblems": [
      {
        "question": "写出二元回归矩阵 $\\mathbf X$ 结构（含截距）。",
        "approach": "第一列 1。",
        "solution": "$\\mathbf X=[\\mathbf 1,\\mathbf x_1,\\mathbf x_2]$。"
      },
      {
        "question": "共线性对 $\\hat\\beta$ 的影响？",
        "approach": "方差膨胀。",
        "solution": "估计不稳定，符号可能反常。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "变量越多越好",
        "reason": "过拟合"
      },
      {
        "mistake": "忽略共线性直接解释系数",
        "reason": "需 VIF"
      }
    ]
  }
};

module.exports = { CONTENT_BODIES };
