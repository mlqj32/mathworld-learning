const { body, def, prob, mistake } = require('../lib/body-helpers');

module.exports = {
  'uni-calc-up-c1-s1': body(
    '建立映射与函数的基本语言：定义域、值域、复合与反函数，为极限与连续理论提供对象。',
    [
      def('映射', '设 $X,Y$ 为非空集合，若法则 $f$ 使每个 $x\\in X$ 唯一对应 $y\\in Y$，则 $f:X\\to Y$ 为映射，$X$ 为定义域，$f(X)$ 为值域。', '映射是"输入—唯一输出"的规则；同一输入不能对应两个输出。', '$f(x)=x^2$，$X=\\mathbb{R}$，值域 $[0,+\\infty)$。', '“每个 $x$ 对应两个 $y$”不是函数，如 $x^2+y^2=1$ 解出 $\\pm y$。', 'f:X\\to Y,\\ x\\mapsto f(x)'),
      def('函数', '数集 $D\\subset\\mathbb{R}$ 上的映射 $f:D\\to\\mathbb{R}$ 称为一元函数；常见初等函数包括幂、指数、对数、三角及反三角函数及其有限次四则复合。', '函数是特殊的映射，自变量与因变量均为实数。', '$y=\\sin x+\\ln(1+x^2)$ 是初等函数。', '分段定义且左右极限不相等的点需单独讨论连续性。'),
    ],
    ['明确定义域是讨论极限与连续的前提', '复合函数 $f\\circ g$ 要求 $g(x)$ 落在 $f$ 的定义域内', '反函数存在当且仅当原函数在区间上严格单调且连续'],
    [prob('求 $f(x)=\\dfrac{1}{\\sqrt{x-1}}+\\ln(3-x)$ 的定义域。', '分别求分母、根号、对数条件，再取交集。', '需 $x-1>0$ 且 $3-x>0$，即 $1<x<3$，定义域 $(1,3)$。'), prob('设 $f(x)=2x+1$，$g(x)=x^2$，求 $(f\\circ g)(x)$ 与 $(g\\circ f)(x)$。', '按复合定义代入。', '$(f\\circ g)(x)=2x^2+1$；$(g\\circ f)(x)=(2x+1)^2=4x^2+4x+1$。')],
    [mistake('忽略复合函数内层定义域', '如 $\\ln(\\sin x)$ 还需 $\\sin x>0$'), mistake('把值域与定义域混淆', '值域是函数实际取到的 $y$ 的集合')],
    { formulas: ['f\\circ g(x)=f(g(x))', 'y=f^{-1}(x)\\Leftrightarrow x=f(y)'] },
  ),

  'uni-calc-up-c1-s3': body(
    '用 $\\varepsilon$-$\\delta$ 语言严格定义函数极限，掌握单侧极限与极限存在的充要条件。',
    [
      def('函数极限（$x\\to x_0$）', '若 $\\forall\\varepsilon>0,\\ \\exists\\delta>0$，当 $0<|x-x_0|<\\delta$ 时 $|f(x)-A|<\\varepsilon$，则 $\\displaystyle\\lim_{x\\to x_0}f(x)=A$。', '在 $x_0$ 附近（不必取 $x_0$），函数值可任意逼近 $A$。', '证明 $\\lim_{x\\to 0}x^2=0$：取 $\\delta=\\sqrt\\varepsilon$。', '$\\lim_{x\\to 0}\\sin\\frac1x$ 不存在。', '\\lim_{x\\to x_0}f(x)=A\\Leftrightarrow\\forall\\varepsilon>0,\\exists\\delta>0,\\ 0<|x-x_0|<\\delta\\Rightarrow|f(x)-A|<\\varepsilon'),
      def('单侧极限', '$\\displaystyle\\lim_{x\\to x_0^-}f(x)=A_1$，$\\displaystyle\\lim_{x\\to x_0^+}f(x)=A_2$；极限存在 $\\Leftrightarrow$ 左右极限存在且相等。', '从左侧或右侧逼近时函数的趋势可能不同。', '$\\lim_{x\\to 0^+}\\ln x=-\\infty$；$\\lim_{x\\to 0}|x|/x$ 左右极限为 $\\pm1$。', '左右极限不等则极限不存在。'),
    ],
    ['$\\varepsilon$-$\\delta$ 证明核心：由 $|f(x)-A|<\\varepsilon$ 反推 $|x-x_0|<\\delta$', '极限与 $f(x_0)$ 是否定义无关', '无穷远处极限用 $|x|>M$ 表述'],
    [prob('用定义证明 $\\displaystyle\\lim_{x\\to 2}(3x-1)=5$。', '估计 $|3x-1-5|=3|x-2|$，取 $\\delta=\\varepsilon/3$。', '当 $|x-2|<\\delta=\\varepsilon/3$ 时 $|3x-6|<\\varepsilon$。'), prob('讨论 $\\displaystyle\\lim_{x\\to 0}\\frac{|x|}{x}$。', '分别求左右极限。', '左极限 $-1$，右极限 $1$，不相等，极限不存在。')],
    [mistake('证明时取 $\\delta$ 依赖 $x$ 而非仅依赖 $\\varepsilon$', '应说明对任意 $\\varepsilon$ 存在相应 $\\delta$'), mistake('认为必须 $f(x_0)$ 有定义才有极限', '极限只关心趋近过程')],
    { difficultyHint: 5 },
  ),

  'uni-calc-up-c1-s4': body(
    '掌握无穷小与无穷大的定义、关系及阶的比较，为洛必达与泰勒展开铺垫。',
    [
      def('无穷小', '若 $\\displaystyle\\lim f(x)=0$，则 $f(x)$ 为该过程下的无穷小。', '趋于零的量；有限个无穷小之和仍是无穷小（同过程）。', '$x\\to 0$ 时 $x,\\ x^2,\\ \\sin x$ 均为无穷小。', '无界量不一定是无穷小，如 $\\sin(1/x)$。', '\\lim f(x)=0\\Rightarrow f(x)=o(1)'),
      def('无穷大', '若 $\\forall M>0,\\ \\exists\\delta>0$（或 $X>0$），当 $0<|x-x_0|<\\delta$（或 $|x|>X$）时 $|f(x)|>M$，则 $f(x)$ 为无穷大。', '绝对值可超过任意给定界。', '$x\\to 0^+$ 时 $1/x\\to+\\infty$。', '振荡无极限的函数不是无穷大。', '\\lim|f|=+\\infty'),
    ],
    ['无穷小与无穷大互为倒数（非零无穷小）', '高阶无穷小 $\\alpha=o(\\beta)$ 当 $\\alpha/\\beta\\to 0$', '有限极限 $\\Leftrightarrow$ 无穷小形式：$f=A+\\alpha$'],
    [prob('$x\\to 0$ 时比较 $x$ 与 $\\sin x$ 的阶。', '计算 $\\lim\\sin x/x$。', '$\\lim\\sin x/x=1$，故 $\\sin x\\sim x$，同阶无穷小。'), prob('证明 $x\\to+\\infty$ 时 $\\ln x$ 是无穷大但比 $x^\\alpha$（$\\alpha>0$）慢。', '比较 $\\ln x/x^\\alpha$ 的极限。', '$\\lim_{x\\to+\\infty}\\frac{\\ln x}{x^\\alpha}=0$，故 $\\ln x=o(x^\\alpha)$。')],
    [mistake('把有界振荡函数当无穷大', '如 $\\sin x$ 有界'), mistake('忽略过程', '同一函数在不同趋向下阶不同')],
    { formulas: ['\\alpha=o(\\beta)\\Leftrightarrow\\lim\\frac\\alpha\\beta=0', 'f\\sim g\\Leftrightarrow\\lim\\frac f g=1'] },
  ),

  'uni-calc-up-c1-s5': body(
    '熟练运用极限四则运算法则与复合极限法则，注意各极限存在的条件。',
    [
      def('四则运算法则', '若 $\\lim f=A,\\ \\lim g=B$，则 $\\lim(f\\pm g)=A\\pm B$，$\\lim(fg)=AB$，$\\lim(f/g)=A/B$（$B\\neq 0$）。', '极限可分配到和、差、积、商（分母极限非零）。', '$\\lim(x^2+\\sin x)=\\lim x^2+\\lim\\sin x$（各自存在时）。', '不能对 $\\infty-\\infty$ 或 $0\\cdot\\infty$ 直接套用。'),
      def('复合极限法则', '若 $\\lim_{x\\to x_0}g(x)=u_0$ 且在 $u_0$ 某去心邻域内 $\\lim_{u\\to u_0}f(u)=A$，且 $g(x)\\neq u_0$，则 $\\lim_{x\\to x_0}f(g(x))=A$。', '外层极限在内层极限值处取值。', '$\\lim_{x\\to 0}\\sin(x^2)=0$。', '若外层在 $u_0$ 无极限则不能直接代入。'),
    ],
    ['使用法则前必须验证各因子的极限存在', '$\\frac00$、$\\frac\\infty\\infty$ 需变形后再算', '数列极限法则与函数极限类似'],
    [prob('求 $\\displaystyle\\lim_{x\\to 1}\\frac{x^2-1}{x-1}$。', '因式分解或洛必达前先约分。', '$\\frac{(x-1)(x+1)}{x-1}=x+1\\to 2$。'), prob('求 $\\displaystyle\\lim_{x\\to 0}\\frac{\\sqrt{1+x}-1}{x}$。', '有理化分子。', '分子乘共轭得 $\\frac1{\\sqrt{1+x}+1}\\to\\frac12$。')],
    [mistake('对不存在极限的项强行拆分', '如 $\\lim(\\sin x/x + \\sin(1/x))$'), mistake('复合法则忽略 $g(x)\\neq u_0$', '条件不满足时结论可能错')],
  ),

  'uni-calc-up-c1-s6': body(
    '掌握夹逼准则与单调有界准则，熟记两个重要极限 $\\lim\\frac{\\sin x}{x}=1$ 与 $\\lim(1+\\frac1n)^n=e$。',
    [
      def('夹逼准则', '若 $g(x)\\leq f(x)\\leq h(x)$ 且 $\\lim g=\\lim h=A$，则 $\\lim f=A$。', '被夹在中间的两个量同极限，中间量必同极限。', '证明 $\\lim\\frac{\\sin x}{x}=1$ 用面积不等式夹逼。', '夹逼方向错误或极限不等则无效。', 'g\\leq f\\leq h,\\ \\lim g=\\lim h=A\\Rightarrow\\lim f=A'),
      def('重要极限', '$\\displaystyle\\lim_{x\\to 0}\\frac{\\sin x}{x}=1$；$\\displaystyle\\lim_{n\\to\\infty}(1+\\frac1n)^n=e=\\displaystyle\\lim_{x\\to 0}(1+x)^{1/x}$。', '第一个联系弧度制三角函数；第二个定义自然常数 $e$。', '$\\lim\\frac{\\tan x}{x}=1$；$\\lim(1+\\frac2n)^n=e^2$。', '不能随意替换：需变量同时趋于 0 或 $\\infty$ 且形式匹配。'),
    ],
    ['夹逼多用于振荡或有界因子', '重要极限可推广：$\\sin\\alpha\\sim\\alpha$，$(1+\\alpha)^{1/\\alpha}\\to e$', '单调有界数列必收敛'],
    [prob('求 $\\displaystyle\\lim_{x\\to 0}\\frac{1-\\cos x}{x^2}$。', '用 $1-\\cos x=2\\sin^2(x/2)$ 或等价无穷小。', '$\\frac{1-\\cos x}{x^2}\\sim\\frac{x^2/2}{x^2}=\\frac12$。'), prob('求 $\\displaystyle\\lim_{n\\to\\infty}(1+\\frac{2}{n})^{3n}$。', '化为 $[(1+\\frac2n)^n]^3\\to e^3$。', '极限为 $e^3$。')],
    [mistake('重要极限中指数与底数不匹配', '需整体凑 $(1+\\alpha)^{1/\\alpha}$ 形式'), mistake('夹逼时不证两边极限相等', '必须验证 $\\lim(g-h)=0$')],
    { formulas: ['\\lim_{x\\to 0}\\frac{\\sin x}{x}=1', '\\lim_{n\\to\\infty}(1+\\frac1n)^n=e'] },
  ),

  'uni-calc-up-c1-s7': body(
    '掌握无穷小的等价关系与替换法则，简化极限计算。',
    [
      def('等价无穷小', '$\\alpha\\sim\\beta$ 当 $\\displaystyle\\lim\\frac\\alpha\\beta=1$；常用：$\\sin x\\sim x$，$\\tan x\\sim x$，$1-\\cos x\\sim x^2/2$，$\\ln(1+x)\\sim x$，$e^x-1\\sim x$（$x\\to 0$）。', '比值极限为 1 时可互相替换（乘除因子中）。', '$\\lim\\frac{\\tan x-\\sin x}{x^3}=\\lim\\frac{\\sin x(\\frac1{\\cos x}-1)}{x^3}$。', '加减项中一般不能随意替换，需保留足够高阶。'),
      def('替换定理', '若 $\\alpha\\sim\\alpha\'$，$\\beta\\sim\\beta\'$，则 $\\lim\\frac\\alpha\\beta=\\lim\\frac{\\alpha\'}{\\beta\'}$（在相应极限存在时）。', '乘除结构下可用等价无穷小替换。', '$\\lim\\frac{\\sin 3x}{\\tan 2x}=\\lim\\frac{3x}{2x}=\\frac32$。', '$\\lim\\frac{\\sin x-x}{x^3}$ 不能将 $\\sin x$ 直接换为 $x$ 得 0。'),
    ],
    ['替换仅适用于乘除，加减需Taylor', '必须同一趋近过程 $x\\to 0$', '高阶无穷小在乘除中可忽略'],
    [prob('求 $\\displaystyle\\lim_{x\\to 0}\\frac{\\sin 5x}{\\ln(1+2x)}$。', '分子分母分别等价替换。', '$\\frac{5x}{2x}=\\frac52$。'), prob('求 $\\displaystyle\\lim_{x\\to 0}\\frac{\\sqrt{1+x}-\\sqrt{1-x}}{x}$。', '有理化或用 $(1+x)^\\alpha-1\\sim\\alpha x$。', '分子 $\\sim x$，极限为 1。')],
    [mistake('加减中直接等价替换导致错误', '如 $\\sin x-x\\sim 0$ 错'), mistake('不同过程混用', '$x\\to\\infty$ 时需先换元')],
    { formulas: ['\\sin x\\sim x,\\ \\tan x\\sim x,\\ 1-\\cos x\\sim\\frac{x^2}{2}', '\\ln(1+x)\\sim x,\\ e^x-1\\sim x'] },
  ),

  'uni-calc-up-c1-s8': body(
    '严格定义连续与间断点类型，掌握初等函数连续性与讨论分段函数连续性的方法。',
    [
      def('连续', '$f$ 在 $x_0$ 连续 $\\Leftrightarrow$ $\\displaystyle\\lim_{x\\to x_0}f(x)=f(x_0)$，即极限存在且等于函数值。', '图像在该点不断裂：极限值=函数值。', '$f(x)=x^2$ 在 $\\mathbb{R}$ 上连续。', '有可去间断点时不连续。', 'f\\text{ 在 }x_0\\text{ 连续}\\Leftrightarrow\\lim_{x\\to x_0}f(x)=f(x_0)'),
      def('间断点分类', '第一类：左右极限都存在（可去、跳跃）；第二类：至少一侧极限不存在（无穷、振荡）。', '可去间断可"补定义"变连续；跳跃无法单点修复。', '$y=\\frac{\\sin x}{x}(x\\neq 0)$ 在 $x=0$ 为可去间断。', '把振荡型归为第一类是常见错误。'),
    ],
    ['讨论分段函数连续性需算左右极限并与函数值比', '初等函数在定义域内连续', '间断点类型取决于左右极限存在性'],
    [prob('讨论 $f(x)=\\begin{cases}x^2,&x\\leq 1\\\\2-x,&x>1\\end{cases}$ 在 $x=1$ 的连续性。', '求 $f(1)$、左极限、右极限。', '$f(1)=1$，左极限 1，右极限 1，连续。'), prob('求 $y=\\frac{x^2-1}{x-1}$ 的间断点并分类。', '无定义点 $x=1$，约分后极限为 2。', '可去间断点 $x=1$。')],
    [mistake('只验极限存在不验等于函数值', '连续三要素缺一不可'), mistake('第二类间断点细分错误', '需看是否为无穷或振荡')],
    { difficultyHint: 5 },
  ),

  'uni-calc-up-c1-s9': body(
    '连续函数的和、差、积、商（分母非零）仍连续；初等函数在其定义域内连续。',
    [
      def('连续函数运算', '若 $f,g$ 在 $x_0$ 连续，则 $f\\pm g$、$fg$、$f/g$（$g(x_0)\\neq 0$）在 $x_0$ 连续；$f\\circ g$ 在 $g(x_0)$ 连续且 $g(x_0)$ 在 $f$ 定义域内时连续。', '连续类对四则与复合封闭。', '$\\sin x+\\ln(1+x^2)$ 在 $(-1,+\\infty)$ 连续。', '复合时内层值域必须落在外层定义域。'),
      def('初等函数连续性', '由基本初等函数经有限次四则与复合得到的函数，在其定义域内连续。', '不必逐点证明，只需找定义域。', '$\\tan x$ 在 $x\\neq\\pi/2+k\\pi$ 处连续。', '分段拼接处需单独验证。'),
    ],
    ['先确定定义域再谈连续', '复合函数连续：内外层均连续', '有理函数在分母非零点连续'],
    [prob('讨论 $f(x)=\\frac{\\sin x}{x}$ 在 $x=0$ 补充定义后的连续性。', '定义 $f(0)=1$，用重要极限。', '$\\lim_{x\\to 0}f(x)=1=f(0)$，连续。'), prob('求 $\\ln(\\sin x)$ 的连续区间。', '需 $\\sin x>0$。', '$(2k\\pi,(2k+1)\\pi)$，$k\\in\\mathbb{Z}$。')],
    [mistake('忽略复合内层值域', '如 $\\ln(u)$ 需 $u>0$'), mistake('认为初等函数处处连续', '只在定义域内')],
  ),

  'uni-calc-up-c1-s10': body(
    '掌握闭区间上连续函数的零点定理、介值定理与最值定理及其证明思路。',
    [
      def('最值定理', '若 $f\\in C[a,b]$，则 $f$ 在 $[a,b]$ 上必取得最大值与最小值。', '闭区间上连续函数不会"跑飞"，必有界且能取到界。', '$f(x)=x^2$ 在 $[0,1]$ 上 min=0，max=1。', '开区间上不一定有最值，如 $1/x$ 在 $(0,1)$。', '\\exists\\,\\xi,\\eta\\in[a,b],\\ f(\\xi)=\\min f,\\ f(\\eta)=\\max f'),
      def('零点定理', '若 $f\\in C[a,b]$ 且 $f(a)f(b)<0$，则 $\\exists\\,c\\in(a,b)$ 使 $f(c)=0$。', '连续曲线从负到正必过横轴。', '证 $\\cos x=0$ 在 $(0,\\pi/2)$ 有根。', '需端点异号；$f(a)=f(b)=0$ 不能直接用。'),
    ],
    ['介值定理：介于 $f(a)$ 与 $f(b)$ 的每个值都能取到', '零点定理是介值特例', '证明存在性常用不动点/介值'],
    [prob('证明方程 $x^3+x-1=0$ 在 $(0,1)$ 有唯一实根。', '令 $f(x)=x^3+x-1$，$f(0)=-1$，$f(1)=1$，用零点定理。', '$f$ 连续且严格增，由零点定理存在根，唯一性由单调性。'), prob('设 $f\\in C[0,1]$，$f(0)=f(1)$，证 $\\exists\\,c\\in[0,1/2]$ 使 $f(c)=f(c+1/2)$。', '构造 $g(x)=f(x)-f(x+1/2)$。', '$g(0)+g(1/2)=0$，由介值定理存在零点。')],
    [mistake('在非闭或非连续区间用最值定理', '条件 $C[a,b]$ 不可省'), mistake('零点定理要求严格异号', '$f(a)=0$ 时根在端点')],
    { difficultyHint: 5, formulas: ['f\\in C[a,b]\\Rightarrow f\\text{ 有界且取到最值}', 'f(a)f(b)<0\\Rightarrow\\exists c\\in(a,b),\\ f(c)=0'] },
  ),

  'uni-calc-up-c2-s1': body(
    '从变化率引入导数定义，理解可导与连续的关系，掌握导数的几何意义。',
    [
      def('导数定义', '若极限 $\\displaystyle f\'(x_0)=\\lim_{\\Delta x\\to 0}\\frac{f(x_0+\\Delta x)-f(x_0)}{\\Delta x}$ 存在，则 $f$ 在 $x_0$ 可导，$f\'(x_0)$ 为导数。', '瞬时变化率：平均变化率在 $\\Delta x\\to 0$ 时的极限。', '$f(x)=x^2$ 在任意点可导，$f\'(x)=2x$。', '$f(x)=|x|$ 在 $x=0$ 不可导（左右导数不等）。', 'f\'(x_0)=\\lim_{h\\to 0}\\frac{f(x_0+h)-f(x_0)}h'),
      def('可导与连续', '可导 $\\Rightarrow$ 连续；连续 $\\nRightarrow$ 可导。', '可导意味着没有"尖角"或"竖切"；连续只要求不断裂。', '$f(x)=x^2$ 可导故连续。', '$f(x)=\\sqrt{|x|}$ 在 0 连续但不可导。', 'f\'(x_0)\\text{ 存在 }\\Rightarrow\\lim_{x\\to x_0}f(x)=f(x_0)'),
    ],
    ['导数=切线斜率', '用定义求导适用于分段点或抽象证明', '左导数 $f\'_-(x_0)$ 与右导数 $f\'_+(x_0)$ 均存在且相等才可导'],
    [prob('用定义求 $f(x)=x^2$ 在 $x=1$ 的导数。', '写差商 $\\frac{(1+h)^2-1}{h}=2+h\\to 2$。', '$f\'(1)=2$。'), prob('讨论 $f(x)=|x-1|$ 在 $x=1$ 的可导性。', '分别求左右导数。', '左导 $-1$，右导 $1$，不可导。')],
    [mistake('认为连续必可导', '尖点、竖切线处连续不可导'), mistake('求导时忽略定义域', '如 $\\ln x$ 只在 $x>0$ 可导')],
    { difficultyHint: 5, formulas: ['f\'(x_0)=\\lim_{\\Delta x\\to 0}\\frac{\\Delta y}{\\Delta x}', 'f\'(x_0)=\\tan\\alpha\\text{（切线倾角）}'] },
  ),

  'uni-calc-up-c2-s2': body(
    '熟练运用基本求导公式、四则求导法则与链式法则（复合函数求导）。',
    [
      def('四则求导', '$(u\\pm v)\'=u\'\\pm v\'$；$(uv)\'=u\'v+uv\'$；$\\displaystyle\\left(\\frac uv\\right)\'=\\frac{u\'v-uv\'}{v^2}$（$v\\neq 0$）。', '积的导数不是导数的积；商的导数用"上导下不导减上不导下导除下平方"。', '$(x^2\\sin x)\'=2x\\sin x+x^2\\cos x$。', '$(fg)\'\\neq f\'g\'$。'),
      def('链式法则', '若 $y=f(u),\\ u=g(x)$ 均可导，则 $\\displaystyle\\frac{dy}{dx}=\\frac{dy}{du}\\cdot\\frac{du}{dx}=f\'(g(x))g\'(x)$。', '复合函数求导：外导乘内导。', '$\\frac{d}{dx}\\sin(x^2)=\\cos(x^2)\\cdot 2x$。', '漏乘内层导数是常见错误。', '\\frac d{dx}f(g(x))=f\'(g(x))g\'(x)'),
    ],
    ['熟记 $(x^n)\'=nx^{n-1}$、$(\\sin x)\'=\\cos x$、$(e^x)\'=e^x$、$(\\ln x)\'=1/x$ 等', '多层复合逐层求导', '隐函数与参数方程另节讨论'],
    [prob('求 $y=\\ln(1+x^2)+e^{\\sin x}$ 的导数。', '分别用链式法则。', '$y\'=\\frac{2x}{1+x^2}+e^{\\sin x}\\cos x$。'), prob('求 $y=\\frac{x^2+1}{x-1}$ 的导数。', '用商法则或先化简。', '$y\'=\\frac{(2x)(x-1)-(x^2+1)}{(x-1)^2}=\\frac{x^2-2x-1}{(x-1)^2}$。')],
    [mistake('链式法则漏乘内导', '如 $(\\sin 2x)\'=\\cos 2x$ 错，应为 $2\\cos 2x$'), mistake('商法则分子顺序错', '应为 $u\'v-uv\'$')],
    { formulas: ['(uv)\'=u\'v+uv\'', '(\\ln u)\'=u\'/u', '(e^u)\'=u\'e^u'] },
  ),

  'uni-calc-up-c2-s3': body(
    '掌握高阶导数的定义、莱布尼茨公式及常见函数的高阶导数规律。',
    [
      def('高阶导数', '$f\'\'(x)=(f\'(x)\'$ 为二阶导数，依此类推 $f^{(n)}(x)$；表示变化率的变化率。', '二阶导数反映凹凸与加速度。', '$f(x)=x^4$ 则 $f^{(4)}(x)=24$，$f^{(5)}(x)=0$。', '并非所有函数有任意阶导数。'),
      def('莱布尼茨公式', '$(uv)^{(n)}=\\sum_{k=0}^n C_n^k u^{(k)}v^{(n-k)}$，类似二项式展开。', '两个函数乘积的 $n$ 阶导数展开。', '$(x e^x)^{(n)}=n e^x+x e^x$（$u=x$ 高阶导数从某阶起为 0）。', '需 $u,v$ 均有 $n$ 阶导数。', '(uv)^{(n)}=\\sum_{k=0}^n\\binom nk u^{(k)}v^{(n-k)}'),
    ],
    ['$(\\sin x)^{(n)}=\\sin(x+\\frac{n\\pi}2)$', '$(\\ln x)^{(n)}=(-1)^{n-1}(n-1)!/x^n$', '参数方程二阶导数需链式法则'],
    [prob('求 $y=\\sin 2x$ 的 $n$ 阶导数。', '逐次求导找规律。', '$y^{(n)}=2^n\\sin(2x+\\frac{n\\pi}2)$。'), prob('求 $y=x^2 e^x$ 的三阶导数。', '可用莱布尼茨公式。', '$y\'\'\'=e^x(x^2+6x+6)$。')],
    [mistake('参数方程二阶导数直接对 $t$ 再求导', '需 $\\frac{d^2y}{dx^2}=\\frac{d}{dt}(\\frac{dy}{dx})/\\frac{dx}{dt}$'), mistake('莱布尼茨公式组合数算错', '注意 $C_n^k$ 与求导阶对应')],
    { formulas: ['(\\sin x)^{(n)}=\\sin(x+\\frac{n\\pi}2)', '(uv)^{(n)}=\\sum_{k=0}^n\\binom nk u^{(k)}v^{(n-k)}'] },
  ),

  'uni-calc-up-c2-s4': body(
    '掌握隐函数求导、参数方程求导及对数求导法。',
    [
      def('隐函数求导', '由 $F(x,y)=0$ 确定 $y=y(x)$，两边对 $x$ 求导，把 $y$ 视为 $x$ 的函数，解出 $y\'$。', '不必显式解出 $y$，直接对恒等式求导。', '$x^2+y^2=1$ 求导得 $2x+2yy\'=0$，$y\'=-x/y$。', '需 $F_y\\neq 0$ 保证隐函数存在。'),
      def('参数方程求导', '若 $x=\\varphi(t),\\ y=\\psi(t)$，则 $\\displaystyle\\frac{dy}{dx}=\\frac{\\psi\'(t)}{\\varphi\'(t)}$；二阶导 $\\displaystyle\\frac{d^2y}{dx^2}=\\frac{d}{dt}\\big(\\frac{dy}{dx}\\big)/\\varphi\'(t)$。', '消去参数 $t$ 的等价求导途径。', '圆 $x=\\cos t,\\ y=\\sin t$ 则 $dy/dx=-\\cot t$。', '$\\varphi\'(t)=0$ 处切线可能竖直。'),
    ],
    ['对数求导法适用于 $y=f(x)^{g(x)}$ 型', '隐函数求导注意 $y\'$ 的链式法则', '参数方程二阶导数公式勿忘除以 $x\'(t)$'],
    [prob('求由 $e^y+xy=e$ 确定的 $y\'(0)$。', '代入 $x=0$ 得 $y=1$，两边求导。', '$e^y y\'+y+xy\'=0$，$y\'(0)=-1/e$。'), prob('曲线 $x=t^2,\\ y=t^3$ 在 $t=1$ 的切线方程。', '求 $dy/dx|_{t=1}=3t/2t|_{t=1}=3/2$。', '切线 $y-1=\\frac32(x-1)$。')],
    [mistake('隐函数求导忘记 $y$ 是 $x$ 的函数', '对 $y^2$ 求导应为 $2yy\'$'), mistake('参数二阶导直接 $\\psi\'\'/\\varphi\'\'$', '公式错误')],
    { formulas: ['\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}', 'F(x,y)=0\\Rightarrow F_x+F_y y\'=0'] },
  ),

  'uni-calc-up-c2-s5': body(
    '理解微分定义、可微与可导等价（一元），掌握微分形式不变性与近似计算。',
    [
      def('微分', '若 $\\Delta y=A\\Delta x+o(\\Delta x)$，则 $dy=A\\Delta x$ 为微分；可微 $\\Leftrightarrow$ 可导，$dy=f\'(x)dx$。', '微分是函数增量的线性主部，用于近似。', '$d(x^2)=2x\\,dx$；$d(\\sin x)=\\cos x\\,dx$。', '不可导则不可微（一元情形）。', 'dy=f\'(x)dx'),
      def('形式不变性', '无论 $u$ 是自变量还是中间变量，$dy=f\'(u)du$ 形式相同。', '复合函数微分可直接写 $du$ 形式。', '$d(\\sin u)=\\cos u\\,du$ 对 $u=x^2$ 仍成立。', '形式不变性是一元特有简化。'),
    ],
    ['$\\Delta y\\approx dy=f\'(x_0)\\Delta x$ 用于近似', '微分四则与导数类似', '$dx=\\Delta x$ 当 $x$ 为自变量'],
    [prob('求 $y=\\sqrt{1+x}$ 在 $x=0$ 处用微分近似 $\\sqrt{1.02}$。', '$dy=\\frac{dx}{2\\sqrt{1+x}}\\big|_{x=0}=0.01$。', '$\\sqrt{1.02}\\approx 1+0.01=1.01$。'), prob('验证 $d(uv)=v\\,du+u\\,dv$。', '由 $(uv)\'=u\'v+uv\'$ 两边乘 $dx$。', '$d(uv)=(uv)\'dx=u\'v\\,dx+uv\'dx=v\\,du+u\\,dv$。')],
    [mistake('把 $\\Delta y$ 与 $dy$ 等同', '$\\Delta y=dy+o(\\Delta x)$'), mistake('多元情形可微强于偏导存在', '一元可微=可导')],
    { formulas: ['dy=f\'(x)dx', '\\Delta y\\approx dy=f\'(x_0)\\Delta x'] },
  ),
};
