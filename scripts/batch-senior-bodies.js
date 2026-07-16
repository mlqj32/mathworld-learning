/**
 * 高中全册 · 内容正文（72 个小节，不含 senior-bx1-c2-s3）
 * 与 generate-batch-senior.js 配合使用
 */
const CONTENT_BODIES = {
  "senior-bx1-c1-s1": {    summary: "理解集合、元素与集合的表示方法，掌握元素与集合的关系及集合中元素的三大特性，为后续集合运算与逻辑推理奠定基础。",
    readingTimeMinutes: 14,
    concepts: [
      {
        name: "集合与元素",
        definition: "把一些确定的、不同的对象看成一个整体，这个整体叫作集合；组成集合的每个对象叫作元素。常用大写字母 $A,B,C$ 表示集合，小写字母 $a,b,c$ 表示元素。",
        intuition: "集合像“篮子”，元素是篮子里互不相同的物体；同一物体不能重复放入。",
        formula: "a \\in A \\text{ 表示 } a \\text{ 是 } A \\text{ 的元素}",
        example: "全体正整数构成的集合可记为 $\\{1,2,3,\\ldots\\}$，$3\\in\\mathbb{N}^*$。",
        counterexample: "“所有很大的数”不能构成集合，因为“很大”没有明确标准，对象不确定。",
      },
      {
        name: "集合的表示",
        definition: "列举法：$\\{a_1,a_2,\\ldots\\}$；描述法：$\\{x\\in I\\mid p(x)\\}$，其中 $I$ 为论域，$p(x)$ 为元素 $x$ 满足的性质。",
        intuition: "列举法适合元素少且明确；描述法适合有共同性质的一大类元素。",
        example: "偶数集：$\\{x\\mid x=2k,\\ k\\in\\mathbb{Z}\\}$。",
        counterexample: "$\\{1,1,2\\}$ 与 $\\{1,2\\}$ 表示同一集合，因元素互异。",
      },
    ],
    keyPoints: [
      "元素三大特性：确定性、互异性、无序性",
      "区分 $\\in$（属于）与 $\\subseteq$（包含于）",
      "描述法中“|”前写元素类型，后写性质",
    ],
    formulas: [
      "A=\\{x\\mid p(x)\\}",
      "a\\in A \\Leftrightarrow a \\text{ 是 } A \\text{ 的元素}",
    ],
    typicalProblems: [
      {
        question: "判断 $\\{x\\mid x^2=4\\}$ 用列举法如何表示？",
        approach: "解方程求元素。",
        solution: "$\\{x\\mid x^2=4\\}=\\{-2,2\\}$。",
      },
      {
        question: "下列能否构成集合：所有接近 0 的实数？",
        approach: "检验确定性。",
        solution: "不能，“接近 0”标准不明确，对象不确定。",
      },
    ],
    commonMistakes: [
      {
        mistake: "把 $\\{0\\}$ 与 $\\varnothing$ 混淆",
        reason: "$\\{0\\}$ 含一个元素 0；空集不含任何元素。",
      },
      {
        mistake: "描述法中忘记写论域",
        reason: "如 $\\{x\\mid x>0\\}$ 在实数与整数中含义不同。",
      },
    ],
  },
  "senior-bx1-c1-s2": {    summary: "掌握子集、真子集、集合相等的定义与符号，理解空集的特殊性质，会用 Venn 图判断集合间的包含关系。",
    readingTimeMinutes: 14,
    concepts: [
      {
        name: "子集与真子集",
        definition: "若任意 $x\\in A$ 都有 $x\\in B$，则 $A\\subseteq B$；若 $A\\subseteq B$ 且 $A\\neq B$，则 $A\\subsetneqq B$。",
        intuition: "子集像“小圈在大圈里”；真子集是“小圈在大圈里但不重合”。",
        formula: "A\\subseteq B \\Leftrightarrow (\\forall x)(x\\in A \\Rightarrow x\\in B)",
        example: "$\\{1,2\\}\\subsetneqq\\{1,2,3\\}$。",
        counterexample: "任何集合都是自身的子集，但不是自身的真子集。",
      },
      {
        name: "空集的性质",
        definition: "不含任何元素的集合 $\\varnothing$ 是任何集合的子集，是任何非空集合的真子集。",
        intuition: "空集是“最小的子集”，处处可包含却无可包含者。",
        example: "$\\varnothing\\subseteq\\{1\\}$，$\\varnothing\\subsetneqq\\{1\\}$。",
      },
    ],
    keyPoints: [
      "$n$ 元集合有 $2^n$ 个子集，其中 $2^n-1$ 个真子集",
      "空集是任何集合的子集",
      "集合相等需双向包含：$A=B\\Leftrightarrow A\\subseteq B$ 且 $B\\subseteq A$",
    ],
    formulas: [
      "\\varnothing\\subseteq A",
      "A=B \\Leftrightarrow A\\subseteq B \\land B\\subseteq A",
      "n\\text{ 元集子集个数 }=2^n",
    ],
    typicalProblems: [
      {
        question: "集合 $\\{a,b\\}$ 有多少个子集？",
        approach: "用 $2^n$ 公式或逐一列举。",
        solution: "$2^2=4$ 个：$\\varnothing,\\{a\\},\\{b\\},\\{a,b\\}$。",
      },
      {
        question: "若 $A\\subsetneqq B$ 且 $B\\subsetneqq A$ 能否成立？",
        approach: "分析真子集定义。",
        solution: "不能，否则 $A=B$，与真子集矛盾。",
      },
    ],
    commonMistakes: [
      {
        mistake: "认为空集没有子集",
        reason: "空集有且仅有一个子集——它自身。",
      },
      {
        mistake: "真子集与不等号方向记反",
        reason: "子集符号开口朝向“更大的”集合。",
      },
    ],
  },
  "senior-bx1-c1-s3": {    summary: "掌握并集、交集、补集的定义与运算律，能结合 Venn 图与数轴解决含参数的集合运算问题。",
    readingTimeMinutes: 15,
    concepts: [
      {
        name: "并集与交集",
        definition: "$A\\cup B=\\{x\\mid x\\in A\\text{ 或 }x\\in B\\}$；$A\\cap B=\\{x\\mid x\\in A\\text{ 且 }x\\in B\\}$。",
        intuition: "并集是“至少属于一个”，交集是“同时属于两个”。",
        formula: "A\\cup B,\\quad A\\cap B",
        example: "$\\{1,2\\}\\cup\\{2,3\\}=\\{1,2,3\\}$，$\\{1,2\\}\\cap\\{2,3\\}=\\{2\\}$。",
      },
      {
        name: "补集",
        definition: "设 $U$ 为全集，$A\\subseteq U$，则 $\\complement_U A=\\{x\\in U\\mid x\\notin A\\}$。",
        intuition: "补集是“在全集中去掉 A 剩下的部分”。",
        formula: "\\complement_U A = U\\setminus A",
        example: "若 $U=\\mathbb{R},\\ A=\\{x\\mid x>0\\}$，则 $\\complement_U A=\\{x\\mid x\\leq0\\}$。",
      },
    ],
    keyPoints: [
      "运算律：交换律、结合律、分配律、德摩根律",
      "含参问题先画数轴/Venn 图",
      "注意空集参与运算的结果",
    ],
    formulas: [
      "\\complement_U(A\\cup B)=\\complement_U A\\cap\\complement_U B",
      "A\\cap(A\\cup B)=A",
      "A\\cup\\varnothing=A",
    ],
    typicalProblems: [
      {
        question: "设 $U=\\{1,2,3,4\\},\\ A=\\{1,2\\},\\ B=\\{2,3\\}$，求 $A\\cup B$ 与 $\\complement_U(A\\cap B)$。",
        approach: "先求交并，再求补。",
        solution: "$A\\cup B=\\{1,2,3\\}$；$A\\cap B=\\{2\\}$，补集为 $\\{1,3,4\\}$。",
      },
      {
        question: "已知 $A\\cap B=\\{2\\},\\ A\\cup B=\\{1,2,3\\}$，列举可能的 $A,B$。",
        approach: "2 必在两边，1、3 至少各属一边。",
        solution: "如 $A=\\{1,2\\},B=\\{2,3\\}$ 或 $A=\\{2,3\\},B=\\{1,2\\}$ 等。",
      },
    ],
    commonMistakes: [
      {
        mistake: "并集写成“且”条件",
        reason: "并对应“或”，交对应“且”。",
      },
      {
        mistake: "求补集时忘记先确定全集",
        reason: "同一集合在不同全集中补集不同。",
      },
    ],
  },
  "senior-bx1-c1-s4": {    summary: "理解充分条件、必要条件与充要条件的逻辑含义，会将命题间的推出关系与集合包含关系相互转化。",
    readingTimeMinutes: 15,
    concepts: [
      {
        name: "充分与必要条件",
        definition: "若 $p\\Rightarrow q$，则 $p$ 是 $q$ 的充分条件，$q$ 是 $p$ 的必要条件；若 $p\\Leftrightarrow q$，则 $p$ 是 $q$ 的充要条件。",
        intuition: "有 $p$ 就够推出 $q$ 叫充分；缺 $q$ 就不行叫必要。",
        formula: "p\\Rightarrow q \\Leftrightarrow P\\subseteq Q",
        example: "$x>2\\Rightarrow x>1$，故 $x>2$ 是 $x>1$ 的充分非必要条件。",
        counterexample: "$x>1\\Rightarrow x^2>1$ 成立，但 $x^2>1\\not\\Rightarrow x>1$（如 $x=-2$）。",
      },
      {
        name: "集合视角",
        definition: "设 $p,q$ 对应集合 $P,Q$，则 $p\\Rightarrow q\\Leftrightarrow P\\subseteq Q$；$p\\Leftrightarrow q\\Leftrightarrow P=Q$。",
        intuition: "条件范围越小越“充分”，范围越大越“必要”。",
      },
    ],
    keyPoints: [
      "小范围推出大范围 → 充分；大范围推出小范围 → 必要",
      "充要条件等价于两集合相等",
      "证明充要条件需证双向推出",
    ],
    formulas: [
      "p\\Rightarrow q \\Leftrightarrow P\\subseteq Q",
      "p\\Leftrightarrow q \\Leftrightarrow P=Q",
    ],
    typicalProblems: [
      {
        question: "“$x=1$”是“$x^2=1$”的什么条件？",
        approach: "分别判断 $p\\Rightarrow q$ 与 $q\\Rightarrow p$。",
        solution: "$x=1\\Rightarrow x^2=1$ 成立；$x^2=1\\not\\Rightarrow x=1$，故充分非必要。",
      },
      {
        question: "若 $A\\subsetneqq B$，则“$x\\in A$”是“$x\\in B$”的什么条件？",
        approach: "用集合包含转化。",
        solution: "充分非必要条件。",
      },
    ],
    commonMistakes: [
      {
        mistake: "把充分与必要方向记反",
        reason: "箭头从充分指向必要：$p\\Rightarrow q$。",
      },
      {
        mistake: "只看单向成立就断言充要",
        reason: "充要需双向推出均成立。",
      },
    ],
  },
  "senior-bx1-c1-s5": {    summary: "掌握全称量词 $\\forall$ 与存在量词 $\\exists$ 的命题结构，理解命题的否定规则，能写出含一个量词的命题的否定。",
    readingTimeMinutes: 13,
    concepts: [
      {
        name: "全称量词命题",
        definition: "形如 $\\forall x\\in M,\\ p(x)$ 的命题，意为对 $M$ 中每个 $x$，$p(x)$ 都成立。",
        intuition: "“所有的都满足”——一个反例即可否定。",
        formula: "\\forall x\\in M,\\ p(x)",
        example: "$\\forall x\\in\\mathbb{R},\\ x^2\\geq0$ 为真命题。",
        counterexample: "$\\forall x\\in\\mathbb{R},\\ x^2>0$ 为假（$x=0$ 反例）。",
      },
      {
        name: "命题的否定",
        definition: "$\\neg(\\forall x\\in M,\\ p(x))\\Leftrightarrow \\exists x\\in M,\\ \\neg p(x)$；$\\neg(\\exists x\\in M,\\ p(x))\\Leftrightarrow \\forall x\\in M,\\ \\neg p(x)$。",
        intuition: "否定“全部”变“存在一个不满足”；否定“存在”变“全部不满足”。",
        formula: "\\neg(\\forall x,p(x))\\equiv\\exists x,\\neg p(x)",
      },
    ],
    keyPoints: [
      "量词否定：互换 $\\forall$ 与 $\\exists$，再否定谓词",
      "写否定时论域不变",
      "区分命题否定与命题的否命题",
    ],
    formulas: [
      "\\neg(\\forall x,p(x))\\Leftrightarrow\\exists x,\\neg p(x)",
      "\\neg(\\exists x,p(x))\\Leftrightarrow\\forall x,\\neg p(x)",
    ],
    typicalProblems: [
      {
        question: "写出“$\\forall x\\in\\mathbb{R},\\ x^2\\geq x$”的否定。",
        approach: "全称改存在，再否定谓词。",
        solution: "$\\exists x\\in\\mathbb{R},\\ x^2<x$。",
      },
      {
        question: "判断“$\\exists x\\in\\mathbb{Z},\\ x^2=2$”的真假。",
        approach: "检验是否存在整数解。",
        solution: "假命题，$\\sqrt2$ 不是整数。",
      },
    ],
    commonMistakes: [
      {
        mistake: "否定全称命题时仍用 $\\forall$",
        reason: "应改为 $\\exists$ 并否定 $p(x)$。",
      },
      {
        mistake: "只否定谓词不换量词",
        reason: "量词与谓词需同时按规则变换。",
      },
    ],
  },
  "senior-bx1-c2-s1": {    summary: "掌握等式与不等式的基本性质，理解作差比较法与作商比较法，会用不等式性质证明与求解简单不等式。",
    readingTimeMinutes: 14,
    concepts: [
      {
        name: "不等式基本性质",
        definition: "传递性：$a>b,\\ b>c\\Rightarrow a>c$；可加性：$a>b\\Rightarrow a+c>b+c$；同向正数可乘：$a>b>0,\\ c>d>0\\Rightarrow ac>bd$。",
        intuition: "不等式像天平：同加同减不变向；同乘负数要变向。",
        formula: "a>b,c>0 \\Rightarrow ac>bc;\\ a>b,c<0 \\Rightarrow ac<bc",
        example: "由 $3>2$ 得 $3+5>2+5$。",
        counterexample: "$a>b,\\ c<0$ 时 $ac<bc$，不能保持方向。",
      },
      {
        name: "作差比较法",
        definition: "判断 $a$ 与 $b$ 大小，考察 $a-b$ 的符号：$a-b>0\\Leftrightarrow a>b$。",
        intuition: "比较差值正负，比直接比较更系统。",
        example: "比较 $a^2+1$ 与 $2a$：$a^2+1-2a=(a-1)^2\\geq0$，故 $a^2+1\\geq2a$。",
      },
    ],
    keyPoints: [
      "乘除负数时不等号反向",
      "同向不等式可相加；异向不可随意相减",
      "作差法是证明不等式的基本工具",
    ],
    formulas: [
      "a-b>0 \\Leftrightarrow a>b",
      "a>b,c<0 \\Rightarrow ac<bc",
      "a>b>0 \\Rightarrow \\dfrac1a<\\dfrac1b",
    ],
    typicalProblems: [
      {
        question: "已知 $a>b$，$c<0$，比较 $ac$ 与 $bc$。",
        approach: "两边同乘负数变号。",
        solution: "$c<0$，故 $ac<bc$。",
      },
      {
        question: "证明：$a^2+b^2\\geq2ab$。",
        approach: "作差配方。",
        solution: "$a^2+b^2-2ab=(a-b)^2\\geq0$，故成立。",
      },
    ],
    commonMistakes: [
      {
        mistake: "不等式两边同乘未知符号的数不变号",
        reason: "需分 $c>0$ 与 $c<0$ 讨论。",
      },
      {
        mistake: "异向不等式直接相减",
        reason: "应转化为同向后再运算。",
      },
    ],
  },
  "senior-bx1-c2-s2": {    summary: "理解算术平均数与几何平均数的关系，掌握基本不等式 $a+b\\geq2\\sqrt{ab}$（$a,b>0$）及其应用，会求最值。",
    readingTimeMinutes: 16,
    concepts: [
      {
        name: "基本不等式",
        definition: "若 $a,b>0$，则 $\\dfrac{a+b}{2}\\geq\\sqrt{ab}$，当且仅当 $a=b$ 时取等号。",
        intuition: "两个正数的算术平均不小于几何平均，“和定积最大，积定和最小”。",
        formula: "a+b\\geq2\\sqrt{ab}\\quad(a,b>0)",
        example: "$x+\\dfrac1x\\geq2\\sqrt{x\\cdot\\frac1x}=2$（$x>0$），当 $x=1$ 取等。",
        counterexample: "$a,b$ 不都为正时不能直接套用，需先变形或讨论。",
      },
      {
        name: "最值应用",
        definition: "积定求和最小：若 $ab=P$ 定，则 $a+b\\geq2\\sqrt P$；和定求积最大：若 $a+b=S$ 定，则 $ab\\leq\\left(\\dfrac S2\\right)^2$。",
        intuition: "先凑“定值”，再看不等式能否取等。",
      },
    ],
    keyPoints: [
      "使用前提：一正、二定、三相等",
      "配凑定值是技巧关键",
      "多次使用时每次都要验证取等条件能否同时满足",
    ],
    formulas: [
      "a+b\\geq2\\sqrt{ab}",
      "ab\\leq\\left(\\dfrac{a+b}{2}\\right)^2",
      "\\dfrac{a+b}{2}\\geq\\sqrt{ab}",
    ],
    typicalProblems: [
      {
        question: "已知 $x>0$，求 $x+\\dfrac{4}{x}$ 的最小值。",
        approach: "积定 $x\\cdot\\frac4x=4$。",
        solution: "$x+\\dfrac4x\\geq2\\sqrt4=4$，当 $x=2$ 取等，最小值为 4。",
      },
      {
        question: "已知 $x,y>0$，$x+y=1$，求 $xy$ 最大值。",
        approach: "和定求积。",
        solution: "$xy\\leq\\left(\\dfrac{x+y}{2}\\right)^2=\\dfrac14$，当 $x=y=\\dfrac12$ 取等。",
      },
    ],
    commonMistakes: [
      {
        mistake: "忽略 $a,b>0$ 的前提",
        reason: "如 $x+\\dfrac1x$ 需 $x>0$ 才能用基本不等式。",
      },
      {
        mistake: "未验证取等条件",
        reason: "最值题必须说明等号何时成立。",
      },
    ],
  },
  "senior-bx1-c3-s1": {    summary: "理解函数的定义域、值域与对应法则三要素，掌握函数的三种表示法（解析法、图象法、列表法），会求简单函数的定义域。",
    readingTimeMinutes: 16,
    concepts: [
      {
        name: "函数的概念",
        definition: "设 $A,B$ 是非空数集，若对 $A$ 中每个 $x$，按某种对应法则 $f$ 在 $B$ 中有唯一确定的 $y$ 与之对应，则称 $f:A\\to B$ 为函数，记 $y=f(x)$。",
        intuition: "函数像一台机器：输入 $x$，按规则输出唯一 $y$。",
        formula: "y=f(x),\\ x\\in D",
        example: "$f(x)=x^2$，$x\\in\\mathbb{R}$，则 $f(3)=9$。",
        counterexample: "一个 $x$ 对应两个 $y$（如 $y^2=x$）不是函数，除非限定 $y$ 的取值。",
      },
      {
        name: "定义域与值域",
        definition: "定义域 $D$ 是自变量 $x$ 的取值范围；值域是函数值 $f(x)$ 的集合。",
        intuition: "定义域是“允许输入的范围”，值域是“实际输出的范围”。",
        example: "$f(x)=\\dfrac1x$ 的定义域为 $\\{x\\mid x\\neq0\\}$。",
      },
    ],
    keyPoints: [
      "函数三要素：定义域、值域、对应法则",
      "同一函数需定义域与对应法则均相同",
      "求定义域：分母 $\\neq0$，偶次根下 $\\geq0$，对数真数 $>0$",
    ],
    formulas: [
      "f(x)=x^2",
      "D_f=\\{x\\mid \\text{使 }f(x)\\text{ 有意义的 }x\\}",
      "y=f(x)\\Leftrightarrow x\\mapsto f(x)",
    ],
    typicalProblems: [
      {
        question: "求 $f(x)=\\sqrt{x-1}+\\dfrac1{x-2}$ 的定义域。",
        approach: "根式与分式分别限制。",
        solution: "$x-1\\geq0$ 且 $x\\neq2$，定义域 $[1,2)\\cup(2,+\\infty)$。",
      },
      {
        question: "判断 $f(x)=x$ 与 $g(t)=t$ 是否为同一函数。",
        approach: "比较定义域与法则。",
        solution: "是，均为 $\\mathbb{R}$ 上的恒等对应。",
      },
    ],
    commonMistakes: [
      {
        mistake: "求定义域时只考虑分母忽略根式",
        reason: "多种限制需取交集。",
      },
      {
        mistake: "认为 $f(x)=x$ 与 $f(x)=x,x\\in[0,1]$ 相同",
        reason: "定义域不同则不是同一函数。",
      },
    ],
  },
  "senior-bx1-c3-s2": {    summary: "掌握函数的单调性、奇偶性定义与判定方法，理解最值与值域的关系，会结合图象与代数方法分析函数性质。",
    readingTimeMinutes: 16,
    concepts: [
      {
        name: "单调性",
        definition: "若 $x_1<x_2$ 时都有 $f(x_1)<f(x_2)$，则 $f$ 在区间上单调递增；若 $f(x_1)>f(x_2)$，则单调递减。",
        intuition: "图象从左到右上升为增，下降为减。",
        formula: "x_1<x_2 \\Rightarrow f(x_1)<f(x_2) \\text{（增）}",
        example: "$f(x)=2x+1$ 在 $\\mathbb{R}$ 上单调递增。",
      },
      {
        name: "奇偶性",
        definition: "若 $f(-x)=f(x)$，则 $f$ 为偶函数，图象关于 $y$ 轴对称；若 $f(-x)=-f(x)$，则 $f$ 为奇函数，图象关于原点对称。",
        intuition: "偶函数左右镜像，奇函数旋转 180° 重合。",
        example: "$f(x)=x^2$ 为偶函数；$f(x)=x^3$ 为奇函数。",
        counterexample: "$f(x)=x^2,x\\in[-1,2]$ 非奇非偶（定义域不对称）。",
      },
    ],
    keyPoints: [
      "证明单调性：设 $x_1<x_2$，作差 $f(x_1)-f(x_2)$",
      "奇偶性先检验定义域是否关于原点对称",
      "单调区间用区间写法，不用并集跨越断点",
    ],
    formulas: [
      "f(-x)=f(x) \\text{（偶）}",
      "f(-x)=-f(x) \\text{（奇）}",
      "f(a)=f(b) \\not\\Rightarrow a=b \\text{（非单调时）}",
    ],
    typicalProblems: [
      {
        question: "证明 $f(x)=x+\\dfrac1x$ 在 $(0,1]$ 上单调递减。",
        approach: "设 $0<x_1<x_2\\leq1$，作差。",
        solution: "$f(x_1)-f(x_2)=(x_1-x_2)\\left(1-\\dfrac1{x_1x_2}\\right)>0$，故递减。",
      },
      {
        question: "判断 $f(x)=\\dfrac{x^2-1}{x}$ 的奇偶性。",
        approach: "先化简再算 $f(-x)$。",
        solution: "$f(x)=x-\\dfrac1x$，$f(-x)=-x+\\dfrac1x=-f(x)$，为奇函数。",
      },
    ],
    commonMistakes: [
      {
        mistake: "不检验定义域对称性就判奇偶",
        reason: "定义域必须关于原点对称。",
      },
      {
        mistake: "把单调区间写成 $(-\\infty,0)\\cup(0,+\\infty)$ 作为一个区间",
        reason: "应分开写两个区间。",
      },
    ],
  },
  "senior-bx1-c3-s3": {    summary: "理解幂函数 $y=x^\\alpha$ 的定义与图象特征，掌握常见指数 $\\alpha$ 下的单调性与过定点 $(1,1)$ 的性质。",
    readingTimeMinutes: 14,
    concepts: [
      {
        name: "幂函数",
        definition: "形如 $y=x^\\alpha$（$\\alpha\\in\\mathbb{R}$）的函数称为幂函数，定义域随 $\\alpha$ 变化。",
        intuition: "指数固定、底数为自变量；不同 $\\alpha$ 图象差异大。",
        formula: "y=x^\\alpha",
        example: "$y=x^2$ 为抛物线，$y=x^{1/2}=\\sqrt x$ 为半抛物线。",
      },
      {
        name: "图象与性质",
        definition: "所有幂函数过点 $(1,1)$；$\\alpha>0$ 时在 $(0,+\\infty)$ 上增；$\\alpha<0$ 时在 $(0,+\\infty)$ 上减。",
        intuition: "在第一象限，指数越大增长越快（$x>1$ 时）。",
        example: "比较 $2^{0.3},\\ 0.3^{0.2},\\ \\log_{0.3}2$ 大小需分别与 1 比较。",
      },
    ],
    keyPoints: [
      "幂函数 $y=x^\\alpha$ 与指数函数 $y=a^x$ 自变量位置不同",
      "第一象限图象可记“1、增、过(1,1)”",
      "比较幂大小常化为同底或同指数",
    ],
    formulas: [
      "y=x^\\alpha",
      "(1,1)\\text{ 在图象上}",
      "\\alpha>0 \\Rightarrow \\text{在 }(0,+\\infty)\\text{ 增}",
    ],
    typicalProblems: [
      {
        question: "幂函数 $y=f(x)$ 过点 $(2,\\sqrt2)$，求 $f(x)$。",
        approach: "设 $f(x)=x^\\alpha$，代入求 $\\alpha$。",
        solution: "$2^\\alpha=\\sqrt2=2^{1/2}$，$\\alpha=\\dfrac12$，$f(x)=\\sqrt x$。",
      },
      {
        question: "比较 $0.3^{0.2}$ 与 $0.2^{0.3}$ 的大小。",
        approach: "取对数或利用单调性。",
        solution: "均小于 1；可证 $0.3^{0.2}>0.2^{0.3}$（取对数比较）。",
      },
    ],
    commonMistakes: [
      {
        mistake: "把 $y=2x^2$ 当作幂函数",
        reason: "系数必须为 1，$y=2x^2$ 是二次函数。",
      },
      {
        mistake: "认为所有幂函数定义域均为 $\\mathbb{R}$",
        reason: "如 $y=x^{-1/2}=1/\\sqrt x$ 定义域为 $(0,+\\infty)$。",
      },
    ],
  },
  "senior-bx1-c3-s4": {    summary: "学会建立函数模型解决实际增长、分段计费等问题，理解函数思想在求最值与方案比较中的应用。",
    readingTimeMinutes: 15,
    concepts: [
      {
        name: "函数建模",
        definition: "将实际问题中的变量关系抽象为函数 $y=f(x)$，用定义域、单调性、最值等工具求解。",
        intuition: "先找自变量与因变量，再写关系式，最后按数学方法求解。",
        example: "矩形周长 20，设一边为 $x$，面积 $S=x(10-x)=-x^2+10x$，求最大面积。",
      },
      {
        name: "分段函数",
        definition: "自变量在不同区间对应不同解析式的函数，需逐段讨论。",
        intuition: "像阶梯电价：用量不同，单价规则不同。",
        example: "出租车费：起步 10 元（3 km 内），超出每 km 2 元，需分段写函数。",
      },
    ],
    keyPoints: [
      "建模步骤：审题→设元→建函数→求定义域→求最值/解方程",
      "分段函数求值先判 $x$ 所在区间",
      "实际答案需检验合理性（整数、正数等）",
    ],
    formulas: [
      "S=x(10-x)",
      "f(x)=\\begin{cases}g_1(x),&x\\in I_1\\\\g_2(x),&x\\in I_2\\end{cases}",
    ],
    typicalProblems: [
      {
        question: "用 40 m 篱笆围矩形菜园，一边靠墙，求最大面积。",
        approach: "设宽 $x$，长 $40-2x$，求 $S(x)$ 最大值。",
        solution: "$S=x(40-2x)=-2x^2+40x$，当 $x=10$ 时 $S_{\\max}=200\\text{ m}^2$。",
      },
      {
        question: "某商品进价 20 元，售价 $p$ 元时销量 $100-2p$ 件，求利润最大时的售价。",
        approach: "利润 $L=(p-20)(100-2p)$。",
        solution: "$L=-2p^2+140p-2000$，顶点 $p=35$，最大利润 450 元。",
      },
    ],
    commonMistakes: [
      {
        mistake: "忽略实际定义域（如长度为正）",
        reason: "数学解需与实际情况取交集。",
      },
      {
        mistake: "分段函数写漏区间端点",
        reason: "各段区间应覆盖整个定义域且不重叠。",
      },
    ],
  },
  "senior-bx1-c4-s1": {    summary: "掌握整数指数幂与有理数指数幂的运算法则，理解根式与分数指数幂的互化，会化简含指数的式子。",
    readingTimeMinutes: 14,
    concepts: [
      {
        name: "指数幂运算法则",
        definition: "$a^m\\cdot a^n=a^{m+n}$；$(a^m)^n=a^{mn}$；$(ab)^n=a^nb^n$（$a,b>0,\\ m,n\\in\\mathbb{Q}$）。",
        intuition: "同底相乘指数加，乘方再乘方指数乘。",
        formula: "a^m\\cdot a^n=a^{m+n}",
        example: "$2^3\\cdot2^4=2^7=128$。",
        counterexample: "$a^m+a^n\\neq a^{m+n}$，指数法则仅适用于乘除乘方。",
      },
      {
        name: "根式与分数指数",
        definition: "$a^{m/n}=\\sqrt[n]{a^m}=(\\sqrt[n]a)^m$（$a>0$）。",
        intuition: "分数指数：分母是根指数，分子是幂指数。",
        example: "$8^{2/3}=(\\sqrt[3]8)^2=2^2=4$。",
      },
    ],
    keyPoints: [
      "底数为正才能任意扩展指数到有理数",
      "化简时统一化为同底或提取公因式",
      "注意 $(-2)^4=2^4$ 但 $(-2)^{3/2}$ 在实数范围内无意义",
    ],
    formulas: [
      "a^{m/n}=\\sqrt[n]{a^m}",
      "a^m\\cdot a^n=a^{m+n}",
      "(a^m)^n=a^{mn}",
    ],
    typicalProblems: [
      {
        question: "化简 $\\dfrac{a^{2/3}b^{-1/2}}{a^{1/3}b^{1/2}}$（$a,b>0$）。",
        approach: "同底指数相减。",
        solution: "$a^{1/3}b^{-1}$。",
      },
      {
        question: "求 $27^{2/3}$ 的值。",
        approach: "先开立方再平方。",
        solution: "$(\\sqrt[3]{27})^2=3^2=9$。",
      },
    ],
    commonMistakes: [
      {
        mistake: "把 $a^0$ 当作 0",
        reason: "$a^0=1$（$a\\neq0$）。",
      },
      {
        mistake: "负指数只变底数符号",
        reason: "$a^{-n}=\\dfrac1{a^n}$，不是 $(-a)^n$。",
      },
    ],
  },
  "senior-bx1-c4-s2": {    summary: "理解指数函数 $y=a^x$（$a>0,\\ a\\neq1$）的定义、图象与性质，会解简单指数方程与不等式。",
    readingTimeMinutes: 15,
    concepts: [
      {
        name: "指数函数",
        definition: "形如 $y=a^x$（$a>0,\\ a\\neq1$）的函数，定义域 $\\mathbb{R}$，值域 $(0,+\\infty)$。",
        intuition: "$a>1$ 时爆炸式增长；$0<a<1$ 时衰减趋零。",
        formula: "y=a^x",
        example: "$y=2^x$ 过 $(0,1)$，单调递增。",
        counterexample: "$y=(-2)^x$ 不是指数函数，底数须为正。",
      },
      {
        name: "单调性与应用",
        definition: "$a>1$ 时单调增；$0<a<1$ 时单调减。解 $a^{f(x)}>a^{g(x)}$ 可化为比较 $f(x)$ 与 $g(x)$（注意底数方向）。",
        intuition: "底数大于 1 时不等号同向；底数小于 1 时不等号反向。",
      },
    ],
    keyPoints: [
      "指数函数恒过 $(0,1)$",
      "底数 $a$ 决定增减，与幂函数相反",
      "指数方程常取对数或化为同底",
    ],
    formulas: [
      "y=a^x,\\ a>0,a\\neq1",
      "a>1 \\Rightarrow \\text{增};\\ 0<a<1 \\Rightarrow \\text{减}",
      "a^0=1",
    ],
    typicalProblems: [
      {
        question: "比较 $2^{0.3}$ 与 $2^{0.4}$ 的大小。",
        approach: "$a=2>1$，指数大则值大。",
        solution: "$2^{0.3}<2^{0.4}$。",
      },
      {
        question: "解 $4^x=8$。",
        approach: "化为同底 $2$。",
        solution: "$2^{2x}=2^3$，$x=\\dfrac32$。",
      },
    ],
    commonMistakes: [
      {
        mistake: "解指数不等式时不看底数是否小于 1",
        reason: "$0<a<1$ 时不等号反向。",
      },
      {
        mistake: "认为指数函数值域为 $\\mathbb{R}$",
        reason: "$a^x>0$ 恒成立。",
      },
    ],
  },
  "senior-bx1-c4-s3": {    summary: "理解对数的定义与恒等式 $a^{\\log_a N}=N$，掌握对数运算法则及换底公式，会化简与求值。",
    readingTimeMinutes: 15,
    concepts: [
      {
        name: "对数的定义",
        definition: "若 $a^x=N$（$a>0,a\\neq1,N>0$），则 $x=\\log_a N$；常用 $\\lg N=\\log_{10}N$，$\\ln N=\\log_e N$。",
        intuition: "对数是指数的逆运算：问“$a$ 的几次方等于 $N$”。",
        formula: "\\log_a N = x \\Leftrightarrow a^x = N",
        example: "$\\log_2 8=3$，因 $2^3=8$。",
        counterexample: "$\\log_{-2}4$ 无意义，底数须为正且不等于 1。",
      },
      {
        name: "运算法则",
        definition: "$\\log_a(MN)=\\log_a M+\\log_a N$；$\\log_a\\dfrac MN=\\log_a M-\\log_a N$；$\\log_a M^n=n\\log_a M$。",
        intuition: "乘变加，除变减，幂变乘——与指数法则对应。",
        formula: "\\log_a M^n = n\\log_a M",
      },
    ],
    keyPoints: [
      "真数 $N>0$，底数 $a>0$ 且 $a\\neq1$",
      "换底：$\\log_a b=\\dfrac{\\log_c b}{\\log_c a}$",
      "恒等式 $a^{\\log_a N}=N$",
    ],
    formulas: [
      "\\log_a(MN)=\\log_a M+\\log_a N",
      "a^{\\log_a N}=N",
      "\\log_a b=\\dfrac{\\ln b}{\\ln a}",
    ],
    typicalProblems: [
      {
        question: "计算 $\\log_2 16+\\log_2 4$。",
        approach: "同底对数相加。",
        solution: "$\\log_2(16\\cdot4)=\\log_2 64=6$。",
      },
      {
        question: "已知 $\\log_3 2=a$，求 $\\log_9 8$。",
        approach: "换底或幂法则。",
        solution: "$\\log_9 8=\\dfrac{\\log_3 8}{\\log_3 9}=\\dfrac{3a}{2}$。",
      },
    ],
    commonMistakes: [
      {
        mistake: "$\\log_a(M+N)\\neq\\log_a M+\\log_a N$",
        reason: "只有乘除才有加减法则。",
      },
      {
        mistake: "忘记真数必须为正",
        reason: "如 $\\log_2(-3)$ 无意义。",
      },
    ],
  },
  "senior-bx1-c4-s4": {    summary: "掌握对数函数 $y=\\log_a x$ 的图象与性质，理解与指数函数互为反函数，会解对数方程与不等式。",
    readingTimeMinutes: 15,
    concepts: [
      {
        name: "对数函数",
        definition: "形如 $y=\\log_a x$（$a>0,a\\neq1$）的函数，定义域 $(0,+\\infty)$，值域 $\\mathbb{R}$，恒过 $(1,0)$。",
        intuition: "$a>1$ 时缓慢增长；$0<a<1$ 时递减趋负无穷。",
        formula: "y=\\log_a x",
        example: "$y=\\ln x$ 即 $a=e$ 的情形。",
      },
      {
        name: "与指数函数关系",
        definition: "$y=a^x$ 与 $y=\\log_a x$ 关于直线 $y=x$ 对称，互为反函数。",
        intuition: "一个“指数增长”，一个“问指数是多少”。",
        formula: "y=a^x \\Leftrightarrow x=\\log_a y",
      },
    ],
    keyPoints: [
      "定义域 $(0,+\\infty)$，真数大于 0",
      "$a>1$ 增，$0<a<1$ 减",
      "解对数不等式先定定义域再比大小",
    ],
    formulas: [
      "y=\\log_a x",
      "a>1 \\Rightarrow \\text{增}",
      "0<a<1 \\Rightarrow \\text{减}",
    ],
    typicalProblems: [
      {
        question: "解 $\\log_2(x-1)=3$。",
        approach: "化为指数式。",
        solution: "$x-1=2^3=8$，$x=9$（检验 $x-1>0$）。",
      },
      {
        question: "比较 $\\log_3 5$ 与 $\\log_3 2$。",
        approach: "同底对数，底 $>1$ 时真数大则值大。",
        solution: "$\\log_3 5>\\log_3 2$。",
      },
    ],
    commonMistakes: [
      {
        mistake: "解对数方程不验定义域",
        reason: "增根可能使真数 $\\leq0$。",
      },
      {
        mistake: "对数函数与对数运算混淆",
        reason: "$\\log_a x$ 是函数，$\\log_a M$ 是数值。",
      },
    ],
  },
  "senior-bx1-c4-s5": {    summary: "综合运用指数、对数函数建立增长与衰减模型，理解二分法求方程近似解的思想，会分析函数零点。",
    readingTimeMinutes: 16,
    concepts: [
      {
        name: "增长与衰减模型",
        definition: "指数增长 $y=ka^x$（$a>1$）；指数衰减 $y=ka^{-x}$ 或 $y=ke^{-\\lambda x}$；对数模型 $y=a\\log x+b$ 描述缓慢增长。",
        intuition: "人口、放射性衰变常用指数；感官强度常用对数。",
        example: "半衰期 $T$：$N=N_0\\left(\\dfrac12\\right)^{t/T}$。",
      },
      {
        name: "零点与二分法",
        definition: "若 $f(a)f(b)<0$ 且 $f$ 在 $[a,b]$ 连续，则 $(a,b)$ 内至少有一零点；二分法反复取中点缩小区间求近似解。",
        intuition: "端点异号说明中间必过零点，像“猜数游戏”不断折半。",
        formula: "f(a)\\cdot f(b)<0 \\Rightarrow \\exists c\\in(a,b),\\ f(c)=0",
      },
    ],
    keyPoints: [
      "指数模型看底数与初始量",
      "二分法需 $f(a)f(b)<0$ 且连续",
      "零点个数结合单调性与最值分析",
    ],
    formulas: [
      "N=N_0 a^t",
      "f(a)f(b)<0",
      "c=\\dfrac{a+b}{2}",
    ],
    typicalProblems: [
      {
        question: "某细菌每小时翻倍，初始 100 个，$t$ 小时后数量？",
        approach: "指数增长 $N=100\\cdot2^t$。",
        solution: "$N(t)=100\\cdot2^t$。",
      },
      {
        question: "用二分法思想说明 $x^3-x-1=0$ 在 $(1,2)$ 有根。",
        approach: "算 $f(1),f(2)$ 符号。",
        solution: "$f(1)=-1<0$，$f(2)=5>0$，由零点存在定理有根。",
      },
    ],
    commonMistakes: [
      {
        mistake: "二分法区间端点同号仍使用",
        reason: "必须 $f(a)f(b)<0$。",
      },
      {
        mistake: "增长模型选错（线性 vs 指数）",
        reason: "需根据“按比例增长”还是“按固定量增长”判断。",
      },
    ],
  },
  "senior-bx1-c5-s1": {    summary: "理解任意角、象限角与终边相同的角，掌握弧度制与角度制互化及弧长、扇形面积公式。",
    readingTimeMinutes: 14,
    concepts: [
      {
        name: "任意角与弧度制",
        definition: "角可由终边旋转形成；$180^\\circ=\\pi$ rad；$|\\alpha|=\\dfrac{l}{r}$（$l$ 为弧长，$r$ 为半径）。",
        intuition: "弧度是“弧长等于半径时的圆心角”，约 57°。",
        formula: "|\\alpha|=\\dfrac{l}{r},\\quad S=\\dfrac12 r^2|\\alpha|",
        example: "$60^\\circ=\\dfrac{\\pi}{3}$ rad。",
      },
      {
        name: "终边相同的角",
        definition: "与角 $\\alpha$ 终边相同的角可记为 $\\beta=\\alpha+k\\cdot360^\\circ$ 或 $\\alpha+2k\\pi$（$k\\in\\mathbb{Z}$）。",
        intuition: "多转几圈终边位置不变。",
        example: "$390^\\circ$ 与 $30^\\circ$ 终边相同。",
      },
    ],
    keyPoints: [
      "弧度制公式中角必须用弧度",
      "终边相同角用 $+2k\\pi$ 表示",
      "象限角看终边位置，与旋转方向有关",
    ],
    formulas: [
      "180^\\circ=\\pi\\text{ rad}",
      "l=r|\\alpha|",
      "S=\\dfrac12 r^2|\\alpha|",
    ],
    typicalProblems: [
      {
        question: "把 $\\dfrac{5\\pi}{6}$ 化为角度。",
        approach: "$\\times\\dfrac{180^\\circ}{\\pi}$。",
        solution: "$150^\\circ$。",
      },
      {
        question: "半径 2 的圆中，圆心角 $\\dfrac{\\pi}{3}$ 所对弧长？",
        approach: "$l=r|\\alpha|$。",
        solution: "$l=2\\cdot\\dfrac{\\pi}{3}=\\dfrac{2\\pi}{3}$。",
      },
    ],
    commonMistakes: [
      {
        mistake: "弧长公式用角度制代入",
        reason: "必须用弧度：$l=r|\\alpha|$。",
      },
      {
        mistake: "终边相同角写成一个值",
        reason: "应加 $2k\\pi$ 或 $k\\cdot360^\\circ$。",
      },
    ],
  },
  "senior-bx1-c5-s2": {    summary: "掌握任意角三角函数的定义（单位圆/终边上点），理解同角三角函数基本关系式，会求各象限三角函数值。",
    readingTimeMinutes: 16,
    concepts: [
      {
        name: "三角函数定义",
        definition: "设角 $\\alpha$ 终边上点 $P(x,y)$，$r=\\sqrt{x^2+y^2}$，则 $\\sin\\alpha=\\dfrac yr$，$\\cos\\alpha=\\dfrac xr$，$\\tan\\alpha=\\dfrac yx$（$x\\neq0$）。",
        intuition: "正弦是纵坐标比，余弦是横坐标比，正切是纵比横。",
        formula: "\\sin\\alpha=\\dfrac{y}{r},\\ \\cos\\alpha=\\dfrac{x}{r},\\ \\tan\\alpha=\\dfrac{y}{x}",
        example: "终边过 $(3,4)$，$r=5$，$\\sin\\alpha=\\dfrac45$，$\\cos\\alpha=\\dfrac35$。",
      },
      {
        name: "基本关系",
        definition: "$\\sin^2\\alpha+\\cos^2\\alpha=1$；$\\tan\\alpha=\\dfrac{\\sin\\alpha}{\\cos\\alpha}$（$\\cos\\alpha\\neq0$）。",
        intuition: "单位圆上 $x^2+y^2=1$ 的自然结果。",
        formula: "\\sin^2\\alpha+\\cos^2\\alpha=1",
      },
    ],
    keyPoints: [
      "符号看象限：一全正、二正弦、三正切、四余弦",
      "已知一个三角函数值求其他需考虑象限",
      "$\\tan\\alpha$ 在终边垂直 $x$ 轴时无定义",
    ],
    formulas: [
      "\\sin^2\\alpha+\\cos^2\\alpha=1",
      "\\tan\\alpha=\\dfrac{\\sin\\alpha}{\\cos\\alpha}",
      "r=\\sqrt{x^2+y^2}",
    ],
    typicalProblems: [
      {
        question: "已知 $\\sin\\alpha=\\dfrac35$，$\\alpha$ 在第二象限，求 $\\cos\\alpha$。",
        approach: "平方关系+象限符号。",
        solution: "$\\cos\\alpha=-\\dfrac45$（第二象限余弦负）。",
      },
      {
        question: "终边过 $(-1,-1)$，求 $\\tan\\alpha$。",
        approach: "$\\tan\\alpha=y/x$。",
        solution: "$\\tan\\alpha=1$。",
      },
    ],
    commonMistakes: [
      {
        mistake: "忽略象限定符号",
        reason: "平方关系只给绝对值，象限决定正负。",
      },
      {
        mistake: "用终边过原点点求三角函数",
        reason: "终边不能与原点重合。",
      },
    ],
  },
  "senior-bx1-c5-s3": {    summary: "掌握诱导公式“奇变偶不变，符号看象限”的推导与应用，会将任意角三角函数化为锐角三角函数。",
    readingTimeMinutes: 15,
    concepts: [
      {
        name: "诱导公式",
        definition: "形如 $\\sin(2k\\pi+\\alpha)=\\sin\\alpha$；$\\sin(\\pi-\\alpha)=\\sin\\alpha$；$\\sin(\\dfrac\\pi2-\\alpha)=\\cos\\alpha$ 等，统一将角化到 $0\\sim2\\pi$ 或锐角。",
        intuition: "看 $\\alpha$ 视为锐角时，原角在哪个象限，函数取该象限符号。",
        formula: "\\sin(\\pi-\\alpha)=\\sin\\alpha,\\ \\cos(\\pi+\\alpha)=-\\cos\\alpha",
        example: "$\\sin\\dfrac{5\\pi}{6}=\\sin(\\pi-\\dfrac\\pi6)=\\sin\\dfrac\\pi6=\\dfrac12$。",
      },
      {
        name: "奇变偶不变",
        definition: "形如 $\\sin(\\dfrac{k\\pi}{2}\\pm\\alpha)$：$k$ 为奇数时函数名互换（sin↔cos），$k$ 为偶数时不变；符号由象限定。",
        intuition: "“$dfrac\\pi2$ 的奇数倍”换名，“偶数倍”不换名。",
      },
    ],
    keyPoints: [
      "先化到 $0\\sim2\\pi$ 再用公式",
      "“符号看象限”中 $\\alpha$ 一律当锐角",
      "注意 $\\tan$ 的周期为 $\\pi$",
    ],
    formulas: [
      "\\sin(2k\\pi+\\alpha)=\\sin\\alpha",
      "\\sin(\\dfrac\\pi2+\\alpha)=\\cos\\alpha",
      "\\cos(\\pi-\\alpha)=-\\cos\\alpha",
    ],
    typicalProblems: [
      {
        question: "求 $\\cos\\dfrac{7\\pi}{4}$。",
        approach: "$\\dfrac{7\\pi}{4}=2\\pi-\\dfrac\\pi4$。",
        solution: "$\\cos\\dfrac{7\\pi}{4}=\\cos(-\\dfrac\\pi4)=\\cos\\dfrac\\pi4=\\dfrac{\\sqrt2}{2}$。",
      },
      {
        question: "化简 $\\sin(\\pi+\\alpha)$。",
        approach: "诱导公式。",
        solution: "$-\\sin\\alpha$。",
      },
    ],
    commonMistakes: [
      {
        mistake: "奇变偶不变用错 $k$",
        reason: "看 $\\dfrac{k\\pi}{2}$ 中 $k$ 的奇偶，不是看整个角。",
      },
      {
        mistake: "符号看象限时把 $\\alpha$ 当钝角",
        reason: "一律假设 $\\alpha$ 为锐角。",
      },
    ],
  },
  "senior-bx1-c5-s4": {    summary: "掌握正弦、余弦、正切函数的图象与周期性、单调性、奇偶性、最值，理解 $y=A\\sin(\\omega x+\\varphi)$ 中参数的几何意义。",
    readingTimeMinutes: 17,
    concepts: [
      {
        name: "正弦与余弦图象",
        definition: "$y=\\sin x$ 周期 $2\\pi$，值域 $[-1,1]$，奇函数；$y=\\cos x$ 周期 $2\\pi$，值域 $[-1,1]$，偶函数。",
        intuition: "正弦从原点起波，余弦从最高点起波；都是波浪形重复。",
        formula: "T=\\dfrac{2\\pi}{|\\omega|}\\text{（对 }\\sin(\\omega x+\\varphi)\\text{）}",
        example: "$y=\\sin x$ 在 $[-\\frac\\pi2,\\frac\\pi2]$ 上增。",
      },
      {
        name: "正切函数",
        definition: "$y=\\tan x$ 定义域 $\\{x\\mid x\\neq\\dfrac\\pi2+k\\pi\\}$，周期 $\\pi$，奇函数，在每个 $(-\\dfrac\\pi2+k\\pi,\\dfrac\\pi2+k\\pi)$ 上单调增。",
        intuition: "正切图象有多条渐近线，周期比正弦短一半。",
      },
    ],
    keyPoints: [
      "五点法画 $y=A\\sin(\\omega x+\\varphi)$：看周期、振幅、相位",
      "求单调区间在一个周期内解不等式再平移",
      "对称轴/对称中心从图象读",
    ],
    formulas: [
      "y=A\\sin(\\omega x+\\varphi),\\ |A|\\text{ 为振幅}",
      "T=\\dfrac{2\\pi}{\\omega}",
      "y=\\tan x,\\ T=\\pi",
    ],
    typicalProblems: [
      {
        question: "求 $y=2\\sin(3x+\\dfrac\\pi4)$ 的周期与振幅。",
        approach: "对照标准形。",
        solution: "振幅 2，周期 $T=\\dfrac{2\\pi}{3}$。",
      },
      {
        question: "求 $y=\\cos x$ 在 $[0,\\pi]$ 上的单调减区间。",
        approach: "看余弦图象。",
        solution: "$[0,\\pi]$ 上单调递减。",
      },
    ],
    commonMistakes: [
      {
        mistake: "正切周期写成 $2\\pi$",
        reason: "$\\tan x$ 周期为 $\\pi$。",
      },
      {
        mistake: "振幅写成 $|A|/2$",
        reason: "振幅就是 $|A|$。",
      },
    ],
  },
  "senior-bx1-c5-s5": {    summary: "熟练运用两角和差、二倍角、半角公式及辅助角公式进行三角恒等变换，化简与求值。",
    readingTimeMinutes: 18,
    concepts: [
      {
        name: "和差与二倍角",
        definition: "$\\sin(\\alpha\\pm\\beta)=\\sin\\alpha\\cos\\beta\\pm\\cos\\alpha\\sin\\beta$；$\\cos2\\alpha=\\cos^2\\alpha-\\sin^2\\alpha=2\\cos^2\\alpha-1=1-2\\sin^2\\alpha$。",
        intuition: "和差公式把“复杂角”拆成“简单角”；二倍角是特例。",
        formula: "\\sin2\\alpha=2\\sin\\alpha\\cos\\alpha",
        example: "$\\sin75^\\circ=\\sin(45^\\circ+30^\\circ)$ 用和角公式展开。",
      },
      {
        name: "辅助角公式",
        definition: "$a\\sin x+b\\cos x=\\sqrt{a^2+b^2}\\sin(x+\\varphi)$，其中 $\\tan\\varphi=\\dfrac ba$（需讨论象限）。",
        intuition: "把两个三角函数合并成一个，便于求最值与周期。",
        formula: "a\\sin x+b\\cos x=\\sqrt{a^2+b^2}\\sin(x+\\varphi)",
      },
    ],
    keyPoints: [
      "化简方向：切化弦、统一角、统一函数名",
      "二倍角公式三个形式按题目选用",
      "证明恒等式从复杂侧向简单侧化",
    ],
    formulas: [
      "\\sin(\\alpha\\pm\\beta)=\\sin\\alpha\\cos\\beta\\pm\\cos\\alpha\\sin\\beta",
      "\\cos2\\alpha=1-2\\sin^2\\alpha",
      "a\\sin x+b\\cos x=\\sqrt{a^2+b^2}\\sin(x+\\varphi)",
    ],
    typicalProblems: [
      {
        question: "已知 $\\sin\\alpha=\\dfrac35$，$\\alpha\\in(\\dfrac\\pi2,\\pi)$，求 $\\sin2\\alpha$。",
        approach: "先求 $\\cos\\alpha$，再用二倍角。",
        solution: "$\\cos\\alpha=-\\dfrac45$，$\\sin2\\alpha=2\\cdot\\dfrac35\\cdot(-\\dfrac45)=-\\dfrac{24}{25}$。",
      },
      {
        question: "化简 $\\sin x+\\sqrt3\\cos x$。",
        approach: "辅助角公式。",
        solution: "$2\\sin(x+\\dfrac\\pi3)$。",
      },
    ],
    commonMistakes: [
      {
        mistake: "和角公式符号记错",
        reason: "余弦和角：$\\cos(\\alpha+\\beta)=\\cos\\alpha\\cos\\beta-\\sin\\alpha\\sin\\beta$。",
      },
      {
        mistake: "辅助角公式中 $\\varphi$ 象限判断错误",
        reason: "需根据 $a,b$ 符号确定 $\\varphi$ 所在象限。",
      },
    ],
  },
  "senior-bx1-c5-s6": {    summary: "深入理解 $y=A\\sin(\\omega x+\\varphi)+B$ 中 $A,\\omega,\\varphi,B$ 对图象的影响，会由图象求解析式及性质。",
    readingTimeMinutes: 16,
    concepts: [
      {
        name: "参数意义",
        definition: "$|A|$ 为振幅；$T=\\dfrac{2\\pi}{|\\omega|}$ 为周期；$\\varphi$ 为初相；$B$ 为竖直平移（值域中心）。",
        intuition: "$A$ 拉高拉矮，$\\omega$ 加快减慢，$\\varphi$ 左右平移，$B$ 整体上移下移。",
        formula: "y=A\\sin(\\omega x+\\varphi)+B",
        example: "$y=3\\sin(2x-\\dfrac\\pi3)+1$ 振幅 3，周期 $\\pi$，值域 $[-2,4]$。",
      },
      {
        name: "图象变换",
        definition: "$y=\\sin x\\to y=\\sin(\\omega x+\\varphi)$：先平移 $\\varphi/\\omega$ 再伸缩；或先伸缩再平移（顺序影响平移量）。",
        intuition: "“左加右减”针对 $x$ 本身，对 $\\omega x+\\varphi$ 要提出 $\\omega$。",
      },
    ],
    keyPoints: [
      "由图象求式：读 $A,B,T$ 定 $\\omega$，读起点定 $\\varphi$",
      "平移量 $\\varphi/\\omega$（对 $\\sin(\\omega x+\\varphi)$）",
      "值域 $[B-|A|,B+|A|]$",
    ],
    formulas: [
      "T=\\dfrac{2\\pi}{\\omega}",
      "y=A\\sin(\\omega x+\\varphi)+B",
      "x_0=-\\dfrac{\\varphi}{\\omega}\\text{（相位零点）}",
    ],
    typicalProblems: [
      {
        question: "将 $y=\\sin x$ 左移 $\\dfrac\\pi3$ 得何函数？",
        approach: "替换 $x\\to x+\\dfrac\\pi3$。",
        solution: "$y=\\sin(x+\\dfrac\\pi3)$。",
      },
      {
        question: "$y=\\sin(2x-\\dfrac\\pi4)$ 的最小正周期？",
        approach: "$T=2\\pi/\\omega$。",
        solution: "$T=\\pi$。",
      },
    ],
    commonMistakes: [
      {
        mistake: "左移 $\\varphi$ 写成 $\\sin(x-\\varphi)$",
        reason: "左加右减：左移 $\\varphi$ 为 $\\sin(x+\\varphi)$。",
      },
      {
        mistake: "忽略竖直平移 $B$ 求值域",
        reason: "值域以 $B$ 为中心上下 $|A|$。",
      },
    ],
  },
  "senior-bx1-c5-s7": {    summary: "运用三角函数模型描述周期现象（简谐振动、潮汐、交流电等），会建立函数关系并解决实际问题。",
    readingTimeMinutes: 15,
    concepts: [
      {
        name: "三角函数模型",
        definition: "周期现象常用 $y=A\\sin(\\omega t+\\varphi)+B$ 或余弦型描述，$t$ 为时间，$T=\\dfrac{2\\pi}{\\omega}$ 为周期。",
        intuition: "来回重复的现象——季节、波浪、心跳——背后常有正弦波。",
        example: "简谐振动位移 $x=A\\sin(\\omega t+\\varphi)$，$A$ 为振幅，$\\omega$ 为角频率。",
      },
      {
        name: "建模步骤",
        definition: "读题找周期、振幅、初相、平衡位置，写出 $y=A\\sin(\\omega x+\\varphi)+B$，利用条件求参数。",
        intuition: "先抓“最大值、最小值、周期、起点”四个量。",
      },
    ],
    keyPoints: [
      "周期 $T$ 与角频率 $\\omega$：$\\omega=\\dfrac{2\\pi}{T}$",
      "平衡位置 $B=\\dfrac{y_{\\max}+y_{\\min}}{2}$",
      "振幅 $A=\\dfrac{y_{\\max}-y_{\\min}}{2}$",
    ],
    formulas: [
      "y=A\\sin(\\omega t+\\varphi)+B",
      "T=\\dfrac{2\\pi}{\\omega}",
      "A=\\dfrac{y_{\\max}-y_{\\min}}{2}",
    ],
    typicalProblems: [
      {
        question: "某地区月平均气温模型 $T=15+10\\sin\\dfrac{\\pi t}{6}$（$t$ 为月份），求最高温和周期。",
        approach: "读振幅与 $\\omega$。",
        solution: "最高 $15+10=25$°C；$T=\\dfrac{2\\pi}{\\pi/6}=12$ 月。",
      },
      {
        question: "弹簧振动 $y=5\\sin(4t+\\dfrac\\pi2)$ 的振幅与周期？",
        approach: "对照标准形。",
        solution: "振幅 5，$T=\\dfrac{2\\pi}{4}=\\dfrac\\pi2$ s。",
      },
    ],
    commonMistakes: [
      {
        mistake: "把 $B$ 当作振幅",
        reason: "$B$ 是平衡线，$A$ 才是振幅。",
      },
      {
        mistake: "周期与频率混淆",
        reason: "$T=1/f$，$\\omega=2\\pi f$。",
      },
    ],
  },
  "senior-bx2-c6-s1": {    summary: "理解平面向量的概念、几何表示与模，掌握相等向量与平行（共线）向量的判定，区分向量与有向线段。",
    readingTimeMinutes: 14,
    concepts: [
      {
        name: "向量的概念",
        definition: "既有大小又有方向的量称为向量，记作 $\\vec a$ 或 $\\overrightarrow{AB}$；只有大小没有方向的量称为数量。",
        intuition: "向量像带箭头的位移，方向与长度都重要。",
        formula: "|\\vec a|=\\sqrt{x^2+y^2}",
        example: "位移 $\\overrightarrow{AB}$ 与 $\\overrightarrow{BA}$ 大小相等方向相反。",
        counterexample: "温度是数量，不是向量。",
      },
      {
        name: "相等与共线",
        definition: "长度相等且方向相同的向量相等；方向相同或相反的非零向量共线，零向量与任意向量共线。",
        intuition: "相等向量可平移重合；共线向量在同一直线方向上。",
        example: "$\\vec a=(2,3)$ 与 $\\vec b=(2,3)$ 相等。",
      },
    ],
    keyPoints: [
      "向量由大小与方向确定，与起点无关",
      "零向量长度为 0，方向任意",
      "共线向量 $\\vec b=\\lambda\\vec a$（$\\vec a\\neq\\vec 0$）",
    ],
    formulas: [
      "|\\vec a|=\\sqrt{x^2+y^2}",
      "\\vec a=\\vec b \\Leftrightarrow |\\vec a|=|\\vec b| \\land \\text{同向}",
      "\\vec a\\parallel\\vec b \\Leftrightarrow \\vec a=\\lambda\\vec b",
    ],
    typicalProblems: [
      {
        question: "正方形 ABCD 中，$\\overrightarrow{AB}$ 与 $\\overrightarrow{DC}$ 有何关系？",
        approach: "看方向与长度。",
        solution: "相等向量（同向同长）。",
      },
      {
        question: "$|\\vec a|=3$，$\\vec a$ 与 $\\vec b$ 共线，$|\\vec b|=6$，求 $\\vec b=\\lambda\\vec a$ 中 $\\lambda$ 的可能值。",
        approach: "共线则 $\\vec b=\\lambda\\vec a$，$|\\lambda|=2$。",
        solution: "$\\lambda=\\pm2$。",
      },
    ],
    commonMistakes: [
      {
        mistake: "认为向量有固定起点",
        reason: "自由向量可平移，相等看方向与模。",
      },
      {
        mistake: "零向量与任意向量不共线",
        reason: "零向量与任意向量都共线。",
      },
    ],
  },
  "senior-bx2-c6-s2": {    summary: "掌握向量加法（三角形法则、平行四边形法则）、减法、数乘运算及其几何意义，理解共线向量定理。",
    readingTimeMinutes: 16,
    concepts: [
      {
        name: "向量加减法",
        definition: "$\\vec a+\\vec b$：首尾相接或平行四边形对角线；$\\vec a-\\vec b=\\vec a+(-\\vec b)$，指向被减向量终点。",
        intuition: "加法像连续位移；减法“从同起点看差”。",
        formula: "\\overrightarrow{AB}+\\overrightarrow{BC}=\\overrightarrow{AC}",
        example: "平行四边形中 $\\vec a+\\vec b$ 为对角线。",
      },
      {
        name: "数乘与共线定理",
        definition: "实数 $\\lambda$ 与 $\\vec a$ 的积 $\\lambda\\vec a$ 仍为向量；$\\vec b\\parallel\\vec a\\ (\\vec a\\neq\\vec 0)\\Leftrightarrow\\exists\\lambda,\\ \\vec b=\\lambda\\vec a$。",
        intuition: "数乘改变长度，可能反向；共线即成比例。",
        formula: "\\vec b=\\lambda\\vec a \\Leftrightarrow x_1y_2-x_2y_1=0",
      },
    ],
    keyPoints: [
      "加法满足交换律、结合律",
      "减法转化为加负向量",
      "三点共线 $\\Leftrightarrow\\overrightarrow{AB}=\\lambda\\overrightarrow{AC}$",
    ],
    formulas: [
      "\\vec a+\\vec b=\\vec b+\\vec a",
      "\\lambda(\\vec a+\\vec b)=\\lambda\\vec a+\\lambda\\vec b",
      "\\overrightarrow{AB}-\\overrightarrow{AC}=\\overrightarrow{CB}",
    ],
    typicalProblems: [
      {
        question: "化简 $\\overrightarrow{AB}+\\overrightarrow{BC}+\\overrightarrow{CA}$。",
        approach: "首尾相接。",
        solution: "$\\overrightarrow{AA}=\\vec 0$。",
      },
      {
        question: "已知 $\\vec a=(1,2),\\ \\vec b=(3,6)$，判断共线并求 $\\lambda$。",
        approach: "看是否成比例。",
        solution: "$\\vec b=3\\vec a$，共线，$\\lambda=3$。",
      },
    ],
    commonMistakes: [
      {
        mistake: "向量加法用“同起点”法则",
        reason: "加法用首尾相接或平行四边形，减法才常用同起点。",
      },
      {
        mistake: "数乘后方向不变",
        reason: "$\\lambda<0$ 时方向相反。",
      },
    ],
  },
  "senior-bx2-c6-s3": {    summary: "理解平面向量基本定理，掌握向量的坐标表示与坐标运算，会用坐标判断共线、求模与夹角。",
    readingTimeMinutes: 16,
    concepts: [
      {
        name: "基本定理",
        definition: "若 $\\vec e_1,\\vec e_2$ 不共线，则对任意 $\\vec p$ 存在唯一实数 $(x,y)$ 使 $\\vec p=x\\vec e_1+y\\vec e_2$。",
        intuition: "两个不共线方向可“张成”整个平面。",
        formula: "\\vec p=x\\vec e_1+y\\vec e_2",
        example: "标准基 $\\vec i=(1,0),\\ \\vec j=(0,1)$ 下 $\\vec p=(x,y)=x\\vec i+y\\vec j$。",
      },
      {
        name: "坐标运算",
        definition: "$\\vec a=(x_1,y_1),\\ \\vec b=(x_2,y_2)$，则 $\\vec a\\pm\\vec b=(x_1\\pm x_2,y_1\\pm y_2)$，$\\lambda\\vec a=(\\lambda x_1,\\lambda y_1)$，$|\\vec a|=\\sqrt{x_1^2+y_1^2}$。",
        intuition: "坐标运算分量分别加减乘。",
        formula: "|\\vec a|=\\sqrt{x^2+y^2}",
      },
    ],
    keyPoints: [
      "基底必须不共线",
      "坐标运算转化为代数运算",
      "共线 $\\Leftrightarrow x_1y_2-x_2y_1=0$",
    ],
    formulas: [
      "\\vec a=(x_1,y_1),\\ \\vec b=(x_2,y_2)",
      "\\vec a\\cdot\\vec b=x_1x_2+y_1y_2",
      "x_1y_2-x_2y_1=0 \\Leftrightarrow \\text{共线}",
    ],
    typicalProblems: [
      {
        question: "已知 $A(1,2),B(4,6)$，求 $\\overrightarrow{AB}$ 的坐标与模。",
        approach: "终点减起点。",
        solution: "$\\overrightarrow{AB}=(3,4)$，$|\\overrightarrow{AB}|=5$。",
      },
      {
        question: "若 $\\vec a=(2,1),\\ \\vec b=(k,3)$ 共线，求 $k$。",
        approach: "交叉相乘。",
        solution: "$2\\cdot3-1\\cdot k=0$，$k=6$。",
      },
    ],
    commonMistakes: [
      {
        mistake: "向量坐标用起点减终点",
        reason: "$\\overrightarrow{AB}=(x_B-x_A,y_B-y_A)$。",
      },
      {
        mistake: "任意两个向量都可作基底",
        reason: "基底必须不共线。",
      },
    ],
  },
  "senior-bx2-c6-s4": {    summary: "掌握数量积的定义、坐标公式与性质，会用向量解决平面几何中的长度、夹角、垂直与投影问题。",
    readingTimeMinutes: 17,
    concepts: [
      {
        name: "数量积",
        definition: "$\\vec a\\cdot\\vec b=|\\vec a||\\vec b|\\cos\\theta$；坐标形式 $\\vec a\\cdot\\vec b=x_1x_2+y_1y_2$；$\\vec a\\perp\\vec b\\Leftrightarrow\\vec a\\cdot\\vec b=0$。",
        intuition: "数量积衡量“同向程度”，垂直时为零。",
        formula: "\\cos\\theta=\\dfrac{\\vec a\\cdot\\vec b}{|\\vec a||\\vec b|}",
        example: "$\\vec i\\cdot\\vec j=0$。",
      },
      {
        name: "向量应用",
        definition: "用向量法证平行、垂直、求角；物理中功 $W=\\vec F\\cdot\\vec s$。",
        intuition: "把几何关系翻译成向量运算。",
        example: "证明中线互相平分可用向量表示各点。",
      },
    ],
    keyPoints: [
      "数量积结果是数量不是向量",
      "求夹角先算数量积再除以模长",
      "投影向量 $\\text{proj}_{\\vec b}\\vec a=\\dfrac{\\vec a\\cdot\\vec b}{|\\vec b|^2}\\vec b$",
    ],
    formulas: [
      "\\vec a\\cdot\\vec b=|\\vec a||\\vec b|\\cos\\theta",
      "\\vec a\\cdot\\vec b=x_1x_2+y_1y_2",
      "\\vec a\\perp\\vec b \\Leftrightarrow \\vec a\\cdot\\vec b=0",
    ],
    typicalProblems: [
      {
        question: "已知 $|\\vec a|=3,|\\vec b|=4$，夹角 $60^\\circ$，求 $\\vec a\\cdot\\vec b$。",
        approach: "定义公式。",
        solution: "$3\\cdot4\\cdot\\cos60^\\circ=6$。",
      },
      {
        question: "证明：菱形的对角线互相垂直。",
        approach: "设 $\\overrightarrow{AB}=\\vec a,\\overrightarrow{AD}=\\vec b$，$|\\vec a|=|\\vec b|$。",
        solution: "$\\overrightarrow{AC}\\cdot\\overrightarrow{BD}=(\\vec a+\\vec b)\\cdot(\\vec b-\\vec a)=|\\vec b|^2-|\\vec a|^2=0$。",
      },
    ],
    commonMistakes: [
      {
        mistake: "数量积写成向量",
        reason: "$\\vec a\\cdot\\vec b$ 是实数。",
      },
      {
        mistake: "$\\vec a\\cdot\\vec b=0$ 就推出 $\\vec a=\\vec 0$ 或 $\\vec b=\\vec 0$",
        reason: "还可能是垂直的非零向量。",
      },
    ],
  },
  "senior-bx2-c7-s1": {    summary: "理解虚数单位 $i$ 与复数的代数形式 $a+bi$，掌握复数集与实数集的关系及复数的几何意义。",
    readingTimeMinutes: 14,
    concepts: [
      {
        name: "复数的概念",
        definition: "形如 $z=a+bi$（$a,b\\in\\mathbb{R}$）的数称为复数，$a$ 为实部，$b$ 为虚部；$i^2=-1$。",
        intuition: "复数扩展实数，使 $x^2+1=0$ 有解。",
        formula: "z=a+bi,\\ i^2=-1",
        example: "$3+2i$ 实部 3，虚部 2。",
        counterexample: "$2i$ 实部为 0 不是 2。",
      },
      {
        name: "复数分类",
        definition: "$b=0$ 为实数；$a=0,b\\neq0$ 为纯虚数；$b\\neq0$ 为虚数。",
        intuition: "实数轴嵌入复平面横轴，纯虚数在纵轴。",
        example: "$\\mathbb{R}\\subset\\mathbb{C}$。",
      },
    ],
    keyPoints: [
      "虚部 $b$ 是实数，不含 $i$",
      "复数相等：实部虚部分别相等",
      "复平面：横轴实部，纵轴虚部",
    ],
    formulas: [
      "i^2=-1",
      "z=a+bi",
      "a+bi=c+di \\Leftrightarrow a=c \\land b=d",
    ],
    typicalProblems: [
      {
        question: "若 $(1+2i)+(a+bi)=3+4i$，求 $a,b$。",
        approach: "实部虚部分别相等。",
        solution: "$a=2,\\ b=2$。",
      },
      {
        question: "判断 $z=\\sqrt2\\,i$ 的类型。",
        approach: "看实部虚部。",
        solution: "纯虚数（实部 0，虚部 $\\sqrt2$）。",
      },
    ],
    commonMistakes: [
      {
        mistake: "把 $a+bi$ 的虚部写成 $bi$",
        reason: "虚部是实数 $b$。",
      },
      {
        mistake: "认为虚数不能比较大小",
        reason: "虚数确实无大小顺序，但可比较模 $|z|$。",
      },
    ],
  },
  "senior-bx2-c7-s2": {    summary: "掌握复数加减乘除运算法则，理解共轭复数性质，会进行分母实数化的除法运算。",
    readingTimeMinutes: 15,
    concepts: [
      {
        name: "四则运算",
        definition: "加减：实部虚部分别运算；乘法按多项式展开并用 $i^2=-1$；除法分子分母同乘共轭。",
        intuition: "复数运算像含 $i$ 的多项式，记住 $i^2=-1$。",
        formula: "(a+bi)(c+di)=(ac-bd)+(ad+bc)i",
        example: "$(1+i)^2=1+2i+i^2=2i$。",
      },
      {
        name: "共轭复数",
        definition: "$z=a+bi$ 的共轭 $\\bar z=a-bi$；$z\\bar z=a^2+b^2=|z|^2$。",
        intuition: "关于实轴对称，乘积为实数。",
        formula: "z\\bar z=|z|^2",
      },
    ],
    keyPoints: [
      "除法必做分母实数化",
      "$\\bar z$ 用于化简与求模",
      "幂运算可用二项式或棣莫弗（后续）",
    ],
    formulas: [
      "(a+bi)(a-bi)=a^2+b^2",
      "z\\bar z=|z|^2",
      "\\dfrac{1}{a+bi}=\\dfrac{a-bi}{a^2+b^2}",
    ],
    typicalProblems: [
      {
        question: "计算 $\\dfrac{1}{1+i}$。",
        approach: "乘共轭。",
        solution: "$\\dfrac{1-i}{2}=\\dfrac12-\\dfrac i2$。",
      },
      {
        question: "求 $(2+3i)(2-3i)$。",
        approach: "平方差。",
        solution: "$4+9=13$。",
      },
    ],
    commonMistakes: [
      {
        mistake: "除法忘记分母实数化",
        reason: "结果需化为 $a+bi$ 形式。",
      },
      {
        mistake: "$i^{2024}$ 计算错误",
        reason: "$i$ 的幂周期为 4：$i^{4k}=1$。",
      },
    ],
  },
  "senior-bx2-c7-s3": {    summary: "理解复数的模与辐角，掌握三角形式 $r(\\cos\\theta+i\\sin\\theta)$ 及棣莫弗定理，会进行乘除运算。",
    readingTimeMinutes: 16,
    concepts: [
      {
        name: "三角形式",
        definition: "$z=r(\\cos\\theta+i\\sin\\theta)$，$r=|z|=\\sqrt{a^2+b^2}$，$\\theta$ 为辐角；$r_1(\\cos\\theta_1+i\\sin\\theta_1)\\cdot r_2(\\cos\\theta_2+i\\sin\\theta_2)=r_1r_2[\\cos(\\theta_1+\\theta_2)+i\\sin(\\theta_1+\\theta_2)]$。",
        intuition: "模相乘，辐角相加——像旋转与伸缩。",
        formula: "z=r(\\cos\\theta+i\\sin\\theta)",
        example: "$1+i=\\sqrt2(\\cos\\dfrac\\pi4+i\\sin\\dfrac\\pi4)$。",
      },
      {
        name: "棣莫弗定理",
        definition: "$[r(\\cos\\theta+i\\sin\\theta)]^n=r^n(\\cos n\\theta+i\\sin n\\theta)$。",
        intuition: "乘方：模 $n$ 次方，角 $n$ 倍。",
        formula: "(\\cos\\theta+i\\sin\\theta)^n=\\cos n\\theta+i\\sin n\\theta",
      },
    ],
    keyPoints: [
      "辐角 $\\theta+2k\\pi$ 等价",
      "三角形式便于乘除与乘方",
      "代数形式与三角形式可互化",
    ],
    formulas: [
      "|z|=\\sqrt{a^2+b^2}",
      "z_1z_2: r=r_1r_2,\\ \\theta=\\theta_1+\\theta_2",
      "[r(\\cos\\theta+i\\sin\\theta)]^n=r^n(\\cos n\\theta+i\\sin n\\theta)",
    ],
    typicalProblems: [
      {
        question: "将 $1+\\sqrt3\\,i$ 化为三角形式。",
        approach: "求 $r,\\theta$。",
        solution: "$r=2,\\ \\theta=\\dfrac\\pi3$，即 $2(\\cos\\dfrac\\pi3+i\\sin\\dfrac\\pi3)$。",
      },
      {
        question: "计算 $(1+i)^4$。",
        approach: "棣莫弗或代数。",
        solution: "$(\\sqrt2\\,\\cis\\dfrac\\pi4)^4=4\\cis\\pi=-4$。",
      },
    ],
    commonMistakes: [
      {
        mistake: "辐角只用主值忘记讨论",
        reason: "乘除中辐角可相差 $2k\\pi$。",
      },
      {
        mistake: "三角形式加法直接模相加",
        reason: "加法需转代数形式。",
      },
    ],
  },
  "senior-bx2-c8-s1": {    summary: "认识棱柱、棱锥、棱台、圆柱、圆锥、圆台、球等基本立体图形，理解结构与命名。",
    readingTimeMinutes: 13,
    concepts: [
      {
        name: "多面体",
        definition: "棱柱：两底面平行且全等的多边形，侧面为平行四边形；棱锥：一个底面，侧面为共顶点的三角形；棱台：用平行于底面的平面截棱锥所得。",
        intuition: "棱柱像柱子，棱锥像塔尖，棱台像截去尖的塔。",
        example: "三棱柱、四棱锥、五棱台。",
      },
      {
        name: "旋转体",
        definition: "圆柱、圆锥、圆台由矩形、直角三角形、直角梯形绕轴旋转；球为半圆绕直径旋转。",
        intuition: "旋转体由平面图形“转”出来。",
        example: "圆锥由直角三角形绕一条直角边旋转得到。",
      },
    ],
    keyPoints: [
      "棱柱按侧棱与底面关系分直棱柱、斜棱柱",
      "正棱锥底面为正多边形，顶点在底面中心上方",
      "旋转轴与图形关系决定类型",
    ],
    formulas: [
      "V_{\\text{柱}}=Sh",
      "V_{\\text{锥}}=\\dfrac13 Sh",
      "V_{\\text{球}}=\\dfrac43\\pi R^3",
    ],
    typicalProblems: [
      {
        question: "正六棱柱有几个面、棱、顶点？",
        approach: "欧拉公式或直接数。",
        solution: "8 面，18 棱，12 顶点。",
      },
      {
        question: "直角梯形绕其直角腰旋转得什么图形？",
        approach: "看旋转面。",
        solution: "圆台。",
      },
    ],
    commonMistakes: [
      {
        mistake: "棱台与棱锥混淆",
        reason: "棱台两底面平行且相似，棱锥只有一个底面。",
      },
      {
        mistake: "正棱柱与直棱柱等同",
        reason: "正棱柱是底面为正多边形的直棱柱。",
      },
    ],
  },
  "senior-bx2-c8-s2": {    summary: "掌握斜二测画法画水平放置的平面图形直观图，理解平行线段与垂直线段在直观图中的表现。",
    readingTimeMinutes: 13,
    concepts: [
      {
        name: "斜二测画法",
        definition: "$x$ 轴与 $y$ 轴成 $45^\\circ$（或 $135^\\circ$）；$x$ 轴方向长度不变，$y$ 轴方向长度变为原来一半；平行于坐标轴的线段仍平行。",
        intuition: "像从斜上方看桌面，深度方向被压缩。",
        example: "正方形直观图一般为平行四边形。",
      },
      {
        name: "画法步骤",
        definition: "画轴→画线→成图→擦辅助线；平行于 $x$ 轴的线段长度不变，平行于 $y$ 轴的减半。",
        intuition: "先定坐标系，再按规则画各边。",
      },
    ],
    keyPoints: [
      "$y$ 轴方向长度减半",
      "平行关系保持不变",
      "圆的水平直观图一般为椭圆",
    ],
    formulas: [
      "x'\\text{ 轴与 }y'\\text{ 轴夹角 }45^\\circ",
      "y'\\text{ 方向长度}=\\dfrac12 y",
      "\\text{平行线段仍平行}",
    ],
    typicalProblems: [
      {
        question: "用斜二测画底面边长 4 的正方形，直观图 $y$ 方向边长？",
        approach: "y 方向减半。",
        solution: "2。",
      },
      {
        question: "水平圆的直观图是什么？",
        approach: "记规则。",
        solution: "椭圆。",
      },
    ],
    commonMistakes: [
      {
        mistake: "两方向长度都减半",
        reason: "仅 $y$ 轴方向减半。",
      },
      {
        mistake: "直观图面积与原图相等",
        reason: "直观图一般不等价于原面积。",
      },
    ],
  },
  "senior-bx2-c8-s3": {    summary: "掌握柱体、锥体、台体、球的表面积与体积公式，会解决组合体的表面积与体积问题。",
    readingTimeMinutes: 16,
    concepts: [
      {
        name: "表面积",
        definition: "柱体 $S=2S_{底}+S_{侧}$，$S_{侧}=Ch$（$C$ 底面周长）；锥体 $S=S_{底}+S_{侧}$；球 $S=4\\pi R^2$。",
        intuition: "表面积是“外皮”面积，侧面积常展开为矩形或扇形。",
        formula: "S_{\\text{球}}=4\\pi R^2",
        example: "圆柱侧面积 $2\\pi rh$。",
      },
      {
        name: "体积",
        definition: "$V_{柱}=Sh$；$V_{锥}=\\dfrac13 Sh$；$V_{台}=\\dfrac h3(S_1+\\sqrt{S_1S_2}+S_2)$；$V_{球}=\\dfrac43\\pi R^3$。",
        intuition: "同底等高柱锥体积比 3:1。",
        formula: "V_{\\text{锥}}=\\dfrac13 Sh",
      },
    ],
    keyPoints: [
      "组合体：割补或分解",
      "台体公式可退化为柱、锥",
      "单位统一（长度→面积→体积）",
    ],
    formulas: [
      "V_{\\text{柱}}=Sh",
      "V_{\\text{锥}}=\\dfrac13 Sh",
      "V_{\\text{球}}=\\dfrac43\\pi R^3",
      "S_{\\text{球}}=4\\pi R^2",
    ],
    typicalProblems: [
      {
        question: "圆锥底面半径 3，高 4，求体积。",
        approach: "$V=\\dfrac13\\pi r^2 h$。",
        solution: "$V=12\\pi$。",
      },
      {
        question: "半球体积与表面积（含底面）？",
        approach: "球公式的一半加底圆。",
        solution: "$V=\\dfrac23\\pi R^3$；$S=2\\pi R^2+\\pi R^2=3\\pi R^2$。",
      },
    ],
    commonMistakes: [
      {
        mistake: "锥体体积忘乘 $\\dfrac13$",
        reason: "锥体是同底等高柱体的 $\\dfrac13$。",
      },
      {
        mistake: "半球表面积只算曲面",
        reason: "需明确是否含底面。",
      },
    ],
  },
  "senior-bx2-c8-s4": {    summary: "理解空间中点、直线、平面的位置关系，掌握符号表示与基本事实（公理），会用符号语言描述几何关系。",
    readingTimeMinutes: 15,
    concepts: [
      {
        name: "位置关系",
        definition: "点与直线：点在直线上或不在；直线与直线：相交、平行、异面；直线与平面：在平面内、相交、平行；平面与平面：平行、相交。",
        intuition: "异面直线是“既不相交也不平行”的两条直线。",
        example: "长方体中棱 $AB$ 与棱 $CC_1$ 异面。",
      },
      {
        name: "基本事实",
        definition: "过不在一条直线上的三点，有且只有一个平面；若一条直线上的两点在一个平面内，则整条直线在此平面内；两平面有公共点则公共点为一条直线。",
        intuition: "三个公理确定“平面”的基本性质。",
      },
    ],
    keyPoints: [
      "异面直线：不同在任一平面内且不相交",
      "符号：$\\subset,\\ \\in,\\ \\parallel,\\ \\cap$",
      "确定平面：不共线三点、直线+外一点等",
    ],
    formulas: [
      "A\\in\\alpha,\\ B\\in\\alpha \\Rightarrow AB\\subset\\alpha",
      "l\\parallel\\alpha \\Leftrightarrow l\\text{ 与 }\\alpha\\text{ 无公共点}",
      "\\alpha\\cap\\beta=l",
    ],
    typicalProblems: [
      {
        question: "长方体中，与棱 $AB$ 异面的棱有几条？",
        approach: "逐一分析。",
        solution: "4 条（如 $CC_1,DD_1,C_1D_1,D_1C_1$ 等需具体标图）。",
      },
      {
        question: "两平面有三个公共点，它们一定重合吗？",
        approach: "看是否共线。",
        solution: "不一定，若三点共线则两平面可交于一直线。",
      },
    ],
    commonMistakes: [
      {
        mistake: "异面直线与平行混淆",
        reason: "异面必不共面，平行必共面。",
      },
      {
        mistake: "直线在平面内用 $\\in$ 表示",
        reason: "点用 $\\in$，直线用 $\\subset$。",
      },
    ],
  },
  "senior-bx2-c8-s5": {    summary: "掌握线面平行、面面平行的判定定理与性质定理，会证明空间中的平行关系。",
    readingTimeMinutes: 16,
    concepts: [
      {
        name: "线面平行",
        definition: "判定：平面外一条直线与平面内一条直线平行，则线面平行；性质：若直线与平面平行，过该直线的平面与已知平面交线与原直线平行。",
        intuition: "线面平行即“方向一致但不在面内”。",
        formula: "a\\parallel\\alpha \\Leftrightarrow a\\parallel b,\\ b\\subset\\alpha,\\ a\\not\\subset\\alpha",
        example: "证明线面平行找面内一条平行线。",
      },
      {
        name: "面面平行",
        definition: "判定：一平面内两相交直线分别平行于另一平面，则两面平行；性质：两平行平面被第三平面所截，交线平行。",
        intuition: "两个面“同方向不相遇”。",
        formula: "a\\cap b=P,\\ a\\parallel\\beta,\\ b\\parallel\\beta \\Rightarrow \\alpha\\parallel\\beta",
      },
    ],
    keyPoints: [
      "证明线面平行：找面内平行线",
      "证明面面平行：找两相交线分别平行于另一平面",
      "性质定理用于找平行线",
    ],
    formulas: [
      "a\\parallel b,\\ b\\subset\\alpha \\Rightarrow a\\parallel\\alpha",
      "\\alpha\\parallel\\beta \\Rightarrow \\alpha\\cap\\gamma=a,\\ \\beta\\cap\\gamma=b \\Rightarrow a\\parallel b",
    ],
    typicalProblems: [
      {
        question: "证明：正方体中 $BD_1\\parallel$ 平面 $A_1C_1D$。",
        approach: "找面内与 $BD_1$ 平行的线。",
        solution: "$BD_1\\parallel A_1C_1$，$A_1C_1\\subset$ 平面 $A_1C_1D$，故成立。",
      },
      {
        question: "若 $\\alpha\\parallel\\beta$，$l\\subset\\alpha$，则 $l$ 与 $\\beta$ 关系？",
        approach: "面面平行定义。",
        solution: "$l\\parallel\\beta$ 或 $l\\subset\\beta$ 不可能（$l\\subset\\alpha$），故 $l\\parallel\\beta$。",
      },
    ],
    commonMistakes: [
      {
        mistake: "线面平行判定中直线可在平面内",
        reason: "必须是平面外的直线。",
      },
      {
        mistake: "面面平行只找一条线平行",
        reason: "需两条相交直线。",
      },
    ],
  },
  "senior-bx2-c8-s6": {    summary: "掌握线面垂直、面面垂直的判定与性质，理解三垂线定理，会证空间中的垂直关系。",
    readingTimeMinutes: 17,
    concepts: [
      {
        name: "线面垂直",
        definition: "若直线与平面内两条相交直线都垂直，则线面垂直；性质：垂直同一平面的两直线平行。",
        intuition: "线面垂直即直线“垂直于整个面”。",
        formula: "l\\perp a,\\ l\\perp b,\\ a\\cap b=P \\Rightarrow l\\perp\\alpha",
        example: "旗杆与地面垂直。",
      },
      {
        name: "面面垂直",
        definition: "判定：一平面过另一平面的垂线，则两面垂直；性质：两面垂直，在一面内垂直交线的直线垂直于另一面。",
        intuition: "两面成直二面角。",
        formula: "l\\perp\\beta,\\ l\\subset\\alpha \\Rightarrow \\alpha\\perp\\beta",
      },
    ],
    keyPoints: [
      "线面垂直：找面内两条相交线",
      "三垂线定理：$PO\\perp\\alpha$ 时，$PA$ 在 $\\alpha$ 上射影 $OA$ 与 $\\alpha$ 内直线 $a$ 垂直 $\\Leftrightarrow PA\\perp a$",
      "面面垂直转化为线面垂直",
    ],
    formulas: [
      "l\\perp\\alpha \\Leftrightarrow l\\perp a,\\ l\\perp b,\\ a\\cap b=P",
      "\\alpha\\perp\\beta,\\ a\\subset\\alpha,\\ a\\perp l=\\alpha\\cap\\beta \\Rightarrow a\\perp\\beta",
    ],
    typicalProblems: [
      {
        question: "证明：正方体中 $A_1C\\perp$ 平面 $BDD_1B_1$。",
        approach: "证 $A_1C$ 垂直面内两相交线。",
        solution: "$A_1C\\perp BD$，$A_1C\\perp BB_1$（或 $DD_1$），故成立。",
      },
      {
        question: "两平面垂直，过交线上一点在一个面内垂直交线的直线是否垂直另一平面？",
        approach: "面面垂直性质。",
        solution: "是。",
      },
    ],
    commonMistakes: [
      {
        mistake: "线面垂直只垂直一条线",
        reason: "需垂直面内两条相交直线。",
      },
      {
        mistake: "三垂线定理中射影找错",
        reason: "需先确定点在平面上的射影。",
      },
    ],
  },
  "senior-bx2-c9-s1": {    summary: "理解简单随机抽样、分层随机抽样与系统抽样的适用场景与实施方法，认识抽样误差。",
    readingTimeMinutes: 14,
    concepts: [
      {
        name: "简单随机抽样",
        definition: "总体中每个个体被抽到的概率相等；常用抽签法、随机数法。",
        intuition: "完全公平抽签，适合总体个数不多。",
        example: "从 50 人中随机抽 5 人。",
      },
      {
        name: "分层与系统抽样",
        definition: "分层：按差异明显的层分别抽样再合并；系统：按固定间隔 $k=N/n$ 抽取。",
        intuition: "分层保证各层比例；系统适合有序总体。",
        formula: "k=\\dfrac{N}{n}",
        example: "调查学生身高按年级分层。",
      },
    ],
    keyPoints: [
      "抽样方法选择看总体特点",
      "分层抽样各层样本量与层大小成比例",
      "系统抽样起点随机确定",
    ],
    formulas: [
      "k=\\dfrac{N}{n}",
      "n_i=N_i\\cdot\\dfrac{n}{N}",
      "P(\\text{被抽到})=\\dfrac{n}{N}",
    ],
    typicalProblems: [
      {
        question: "总体 1200，抽 120，用系统抽样求间隔 $k$。",
        approach: "$k=N/n$。",
        solution: "$k=10$。",
      },
      {
        question: "何时用分层抽样？",
        approach: "看总体构成。",
        solution: "各层差异明显且需保证代表性时。",
      },
    ],
    commonMistakes: [
      {
        mistake: "系统抽样间隔计算错误",
        reason: "$k=N/n$ 需为整数，有时需调整。",
      },
      {
        mistake: "简单随机抽样用于明显分层的总体",
        reason: "分层差异大时应分层抽样。",
      },
    ],
  },
  "senior-bx2-c9-s2": {    summary: "掌握频率分布表与直方图、百分位数、集中趋势（均值、中位数、众数）与离散程度（方差、标准差）的估计。",
    readingTimeMinutes: 16,
    concepts: [
      {
        name: "频率分布",
        definition: "频率 $=\\dfrac{\\text{频数}}{\\text{样本容量}}$；直方图纵轴为频率/组距，面积表示频率。",
        intuition: "直方图面积之和为 1。",
        formula: "\\text{频率}=\\dfrac{\\text{频数}}{n}",
        example: "组距 10，频率 0.2，矩形高 0.02。",
      },
      {
        name: "数字特征",
        definition: "均值 $\\bar x=\\dfrac1n\\sum x_i$；方差 $s^2=\\dfrac1n\\sum(x_i-\\bar x)^2$；标准差 $s=\\sqrt{s^2}$。",
        intuition: "均值看中心，方差看波动大小。",
        formula: "s^2=\\dfrac1n\\sum_{i=1}^n(x_i-\\bar x)^2",
      },
    ],
    keyPoints: [
      "直方图：面积=频率",
      "百分位数将数据按从小到大分位",
      "标准差越大波动越大",
    ],
    formulas: [
      "\\bar x=\\dfrac1n\\sum x_i",
      "s^2=\\dfrac1n\\sum(x_i-\\bar x)^2",
      "s=\\sqrt{s^2}",
    ],
    typicalProblems: [
      {
        question: "样本 5,7,7,8,10 求均值与中位数。",
        approach: "定义计算。",
        solution: "均值 7.4，中位数 7。",
      },
      {
        question: "频率分布直方图某组频率 0.15、组距 5，矩形高？",
        approach: "高=频率/组距。",
        solution: "0.03。",
      },
    ],
    commonMistakes: [
      {
        mistake: "直方图纵轴用频率而非频率/组距",
        reason: "面积才代表频率。",
      },
      {
        mistake: "方差开方得标准差时忘开方",
        reason: "$s=\\sqrt{s^2}$。",
      },
    ],
  },
  "senior-bx2-c9-s3": {    summary: "综合运用统计知识分析实际案例，理解从抽样到推断的完整流程，会解读统计图表并给出合理结论。",
    readingTimeMinutes: 14,
    concepts: [
      {
        name: "统计案例分析",
        definition: "确定调查目标→设计抽样方案→收集数据→整理分析→得出结论；注意样本代表性与结论适用范围。",
        intuition: "统计不是算数，是从数据到决策。",
        example: "员工肥胖调查：BMI 分组、频率分析、提出健康建议。",
      },
      {
        name: "统计推断",
        definition: "用样本统计量估计总体参数，结论含不确定性；需说明样本来源与局限。",
        intuition: "样本是总体的“缩影”，推断有误差。",
      },
    ],
    keyPoints: [
      "明确总体与样本",
      "图表与数字特征结合解读",
      "结论需联系实际背景",
    ],
    formulas: [
      "\\text{BMI}=\\dfrac{\\text{体重(kg)}}{\\text{身高(m)}^2}",
      "\\bar x \\approx \\mu",
      "s \\approx \\sigma",
    ],
    typicalProblems: [
      {
        question: "根据样本均值估计总体均值时应注意什么？",
        approach: "抽样代表性。",
        solution: "样本需随机且有代表性，结论为估计值。",
      },
      {
        question: "比较两组数据波动大小用什么量？",
        approach: "离散程度。",
        solution: "方差或标准差。",
      },
    ],
    commonMistakes: [
      {
        mistake: "把样本结论绝对化",
        reason: "统计推断有随机误差。",
      },
      {
        mistake: "忽略抽样方法对结论的影响",
        reason: "非随机样本可能有偏。",
      },
    ],
  },
  "senior-bx2-c10-s1": {    summary: "理解随机试验、样本空间、随机事件与概率的古典定义，掌握概率的基本性质与加法公式。",
    readingTimeMinutes: 15,
    concepts: [
      {
        name: "古典概型",
        definition: "有限样本空间且各基本事件等可能，$P(A)=\\dfrac{\\text{事件}A\\text{包含的基本事件数}}{\\text{基本事件总数}}$。",
        intuition: "公平抽签，数有利情况除以总情况。",
        formula: "P(A)=\\dfrac{m}{n}",
        example: "掷骰子 $P(\\text{偶数})=\\dfrac36=\\dfrac12$。",
      },
      {
        name: "概率性质",
        definition: "$0\\leq P(A)\\leq1$；$P(\\Omega)=1$；互斥事件 $P(A\\cup B)=P(A)+P(B)$。",
        intuition: "概率是 0 到 1 的“可能性度量”。",
        formula: "P(A\\cup B)=P(A)+P(B)\\ (A\\cap B=\\varnothing)",
      },
    ],
    keyPoints: [
      "古典概型前提：有限、等可能",
      "互斥才能用加法公式",
      "对立事件 $P(A)+P(\\bar A)=1$",
    ],
    formulas: [
      "P(A)=\\dfrac{m}{n}",
      "P(A\\cup B)=P(A)+P(B)-P(A\\cap B)",
      "P(\\bar A)=1-P(A)",
    ],
    typicalProblems: [
      {
        question: "从 1,2,\\ldots,10 中随机取一数，求取到偶数的概率。",
        approach: "古典概型。",
        solution: "$P=\\dfrac5{10}=\\dfrac12$。",
      },
      {
        question: "掷两枚硬币，至少一枚正面的概率？",
        approach: "列举或对立事件。",
        solution: "$1-P(\\text{全反})=1-\\dfrac14=\\dfrac34$。",
      },
    ],
    commonMistakes: [
      {
        mistake: "非等可能仍用古典公式",
        reason: "需验证各基本事件等可能。",
      },
      {
        mistake: "互斥与对立混淆",
        reason: "对立必互斥，互斥不一定对立。",
      },
    ],
  },
  "senior-bx2-c10-s2": {    summary: "理解条件概率与乘法公式，掌握相互独立事件的概念，会用 $P(AB)=P(A)P(B)$ 计算独立事件概率。",
    readingTimeMinutes: 16,
    concepts: [
      {
        name: "条件概率",
        definition: "$P(B|A)=\\dfrac{P(AB)}{P(A)}$（$P(A)>0$），表示在 $A$ 发生条件下 $B$ 发生的概率。",
        intuition: "已知 $A$ 发生后，样本空间缩小为 $A$。",
        formula: "P(B|A)=\\dfrac{P(AB)}{P(A)}",
        example: "抽球不放回时第二次概率依赖第一次。",
      },
      {
        name: "相互独立",
        definition: "$A,B$ 独立 $\\Leftrightarrow P(AB)=P(A)P(B)$；独立时 $P(B|A)=P(B)$。",
        intuition: "一事件是否发生不影响另一事件概率。",
        formula: "P(AB)=P(A)P(B)",
      },
    ],
    keyPoints: [
      "独立与互斥不同：独立用乘法，互斥用加法",
      "不放回抽样通常不独立",
      "条件概率用缩小样本空间理解",
    ],
    formulas: [
      "P(B|A)=\\dfrac{P(AB)}{P(A)}",
      "P(AB)=P(A)P(B)\\text{（独立）}",
      "P(A\\cup B)=P(A)+P(B)-P(AB)",
    ],
    typicalProblems: [
      {
        question: "$P(A)=0.6,P(B)=0.5,P(AB)=0.3$，问 $A,B$ 是否独立？",
        approach: "验 $P(A)P(B)$。",
        solution: "$0.6\\times0.5=0.3=P(AB)$，独立。",
      },
      {
        question: "独立掷两骰，和为 7 的概率？",
        approach: "列举或独立。",
        solution: "$P=\\dfrac6{36}=\\dfrac16$。",
      },
    ],
    commonMistakes: [
      {
        mistake: "独立与互斥等同",
        reason: "互斥且 $P>0$ 时必不独立。",
      },
      {
        mistake: "条件概率分母用 $P(B)$",
        reason: "应为 $P(A)$。",
      },
    ],
  },
  "senior-bx2-c10-s3": {    summary: "理解频率与概率的关系及大数定律思想，会用频率估计概率，了解随机模拟（蒙特卡洛）方法。",
    readingTimeMinutes: 14,
    concepts: [
      {
        name: "频率与概率",
        definition: "在 $n$ 次重复试验中，事件 $A$ 发生次数 $n_A$，频率 $\\dfrac{n_A}{n}$；$n$ 很大时频率稳定于概率（大数定律）。",
        intuition: "做实验次数越多，频率越接近真实概率。",
        formula: "f_n(A)=\\dfrac{n_A}{n}\\approx P(A)",
        example: "掷硬币 1000 次，正面频率约 0.5。",
      },
      {
        name: "随机模拟",
        definition: "用计算机产生随机数模拟试验，以频率估计概率。",
        intuition: "用“假实验”代替真实验求近似概率。",
        example: "用随机数估计 $\\pi$ 的蒙特卡洛方法。",
      },
    ],
    keyPoints: [
      "频率是估计，概率是理论值",
      "试验次数越大估计越准",
      "模拟需保证随机性与重复足够多次",
    ],
    formulas: [
      "f_n(A)=\\dfrac{n_A}{n}",
      "\\lim_{n\\to\\infty} f_n(A)=P(A)",
      "P(A)\\approx\\dfrac{m}{n}",
    ],
    typicalProblems: [
      {
        question: "某事件 100 次试验发生 23 次，估计概率。",
        approach: "频率估计。",
        solution: "$\\hat P\\approx0.23$。",
      },
      {
        question: "为何频率会稳定于概率？",
        approach: "大数定律。",
        solution: "试验次数增大，随机波动相对减小，频率趋近概率。",
      },
    ],
    commonMistakes: [
      {
        mistake: "少量试验的频率当作精确概率",
        reason: "频率有随机波动。",
      },
      {
        mistake: "认为概率必须等于频率",
        reason: "概率是理论值，频率是估计。",
      },
    ],
  },
  "senior-xx1-c1-s1": {    summary: "掌握空间向量的概念、加减法与数乘运算，理解共面向量与空间向量基本定理的预备知识。",
    readingTimeMinutes: 16,
    concepts: [
      {
        name: "空间向量",
        definition: "空间中既有大小又有方向的量；加法满足三角形法则，数乘 $\\lambda\\vec a$ 改变模长与方向。",
        intuition: "平面向量推广到三维，多一个竖直方向。",
        formula: "\\vec a=(x,y,z)",
        example: "$\\vec a=(1,0,2),\\ \\vec b=(0,1,1)$，$\\vec a+\\vec b=(1,1,3)$。",
      },
      {
        name: "空间向量运算",
        definition: "加减、数乘与平面类似；$|\\vec a|=\\sqrt{x^2+y^2+z^2}$。",
        intuition: "多了一个 $z$ 分量。",
        formula: "|\\vec a|=\\sqrt{x^2+y^2+z^2}",
      },
    ],
    keyPoints: [
      "空间向量可分解为三个不共面基向量",
      "坐标运算分量分别进行",
      "数量积推广到空间",
    ],
    formulas: [
      "\\vec a=(x,y,z)",
      "|\\vec a|=\\sqrt{x^2+y^2+z^2}",
      "\\vec a\\cdot\\vec b=x_1x_2+y_1y_2+z_1z_2",
    ],
    typicalProblems: [
      {
        question: "已知 $\\vec a=(1,2,2)$，求 $|\\vec a|$。",
        approach: "模长公式。",
        solution: "$|\\vec a|=3$。",
      },
      {
        question: "$\\vec a+\\vec b=\\vec c$ 且 $\\vec a,\\vec b,\\vec c$ 首尾相接，说明关系。",
        approach: "向量加法几何意义。",
        solution: "构成空间三角形或共线。",
      },
    ],
    commonMistakes: [
      {
        mistake: "空间向量只有两个分量",
        reason: "需 $(x,y,z)$ 三个分量。",
      },
      {
        mistake: "空间向量加法不满足交换律",
        reason: "仍满足交换律与结合律。",
      },
    ],
  },
  "senior-xx1-c1-s2": {    summary: "理解空间向量基本定理：三个不共面向量可张成整个空间，掌握基底与线性组合的唯一性。",
    readingTimeMinutes: 15,
    concepts: [
      {
        name: "共面向量",
        definition: "若 $\\vec p=\\vec a+t\\vec b$（$\\vec a,\\vec b$ 不共线），则 $\\vec p,\\vec a,\\vec b$ 共面；空间四点共面 $\\Leftrightarrow\\overrightarrow{OP}=x\\overrightarrow{OA}+y\\overrightarrow{OB}+z\\overrightarrow{OC}$ 且 $x+y+z=1$。",
        intuition: "两个不共线向量张成平面。",
        formula: "\\vec p=x\\vec a+y\\vec b",
      },
      {
        name: "空间基本定理",
        definition: "若 $\\vec a,\\vec b,\\vec c$ 不共面，则任意 $\\vec p$ 可唯一表示为 $\\vec p=x\\vec a+y\\vec b+z\\vec c$。",
        intuition: "三个“不同方向”可拼出空间中任意向量。",
        formula: "\\vec p=x\\vec a+y\\vec b+z\\vec c",
      },
    ],
    keyPoints: [
      "不共面是成为基底的必要条件",
      "共面判定可用混合积或系数和",
      "基底不唯一但表示唯一",
    ],
    formulas: [
      "\\vec p=x\\vec a+y\\vec b+z\\vec c",
      "(\\vec a,\\vec b,\\vec c)\\text{ 不共面}",
      "x+y+z=1 \\Leftrightarrow \\text{四点共面}",
    ],
    typicalProblems: [
      {
        question: "标准基 $\\vec i,\\vec j,\\vec k$ 是否构成基底？",
        approach: "是否不共面。",
        solution: "是，两两不共线且三者不共面。",
      },
      {
        question: "若 $\\vec a,\\vec b,\\vec c$ 共面，能否作空间基底？",
        approach: "基本定理条件。",
        solution: "不能，无法表示垂直于该平面的向量。",
      },
    ],
    commonMistakes: [
      {
        mistake: "任意三个向量都是基底",
        reason: "必须不共面。",
      },
      {
        mistake: "共面向量定理中系数不唯一",
        reason: "给定基底后表示唯一。",
      },
    ],
  },
  "senior-xx1-c1-s3": {    summary: "掌握空间向量的坐标表示与坐标运算，理解方向向量、法向量及数量积的坐标公式。",
    readingTimeMinutes: 16,
    concepts: [
      {
        name: "坐标运算",
        definition: "$\\vec a=(x_1,y_1,z_1),\\ \\vec b=(x_2,y_2,z_2)$，则 $\\vec a\\pm\\vec b=(x_1\\pm x_2,y_1\\pm y_2,z_1\\pm z_2)$，$\\vec a\\cdot\\vec b=x_1x_2+y_1y_2+z_1z_2$。",
        intuition: "三个分量分别运算。",
        formula: "\\cos\\theta=\\dfrac{\\vec a\\cdot\\vec b}{|\\vec a||\\vec b|}",
      },
      {
        name: "方向向量与法向量",
        definition: "直线方向向量平行于直线；平面法向量垂直于平面内所有向量。",
        intuition: "方向向量“沿直线走”，法向量“垂直于面”。",
        example: "$z$ 轴方向 $(0,0,1)$ 是 $xy$ 平面的法向量之一。",
      },
    ],
    keyPoints: [
      "直线方向向量不唯一",
      "平面法向量不唯一（可乘非零常数）",
      "坐标法将几何问题代数化",
    ],
    formulas: [
      "\\vec a\\cdot\\vec b=x_1x_2+y_1y_2+z_1z_2",
      "\\vec n\\perp\\alpha \\Leftrightarrow \\vec n\\cdot\\vec a=0\\ (\\forall\\vec a\\subset\\alpha)",
      "A(x,y,z)\\Rightarrow\\overrightarrow{OA}=(x,y,z)",
    ],
    typicalProblems: [
      {
        question: "求 $(1,2,3)\\cdot(4,5,6)$。",
        approach: "坐标数量积。",
        solution: "$4+10+18=32$。",
      },
      {
        question: "平面 $z=0$ 的一个法向量？",
        approach: "垂直于 $xy$ 平面。",
        solution: "$(0,0,1)$ 或 $(0,0,k)$（$k\\neq0$）。",
      },
    ],
    commonMistakes: [
      {
        mistake: "法向量与方向向量混淆",
        reason: "法向量垂直平面，方向向量平行直线。",
      },
      {
        mistake: "数量积漏掉 $z$ 分量",
        reason: "三项对应相乘再相加。",
      },
    ],
  },
  "senior-xx1-c1-s4": {    summary: "运用空间向量求空间角（异面直线角、线面角、二面角）与距离，证明平行与垂直关系。",
    readingTimeMinutes: 18,
    concepts: [
      {
        name: "空间角",
        definition: "异面直线角 $\\cos\\theta=\\dfrac{|\\vec a\\cdot\\vec b|}{|\\vec a||\\vec b|}$；线面角 $\\sin\\theta=\\dfrac{|\\vec l\\cdot\\vec n|}{|\\vec l||\\vec n|}$（$\\vec n$ 为法向量）；二面角用法向量夹角或定义法。",
        intuition: "用向量夹角翻译空间角，注意取值范围。",
        formula: "\\cos\\theta=\\dfrac{|\\vec a\\cdot\\vec b|}{|\\vec a||\\vec b|}",
      },
      {
        name: "距离",
        definition: "点面距 $d=\\dfrac{|\\vec n\\cdot\\overrightarrow{PA}|}{|\\vec n|}$（$P$ 到面，$A$ 在面上）；异面直线距离转化为公垂向量。",
        intuition: "距离常化为数量积投影。",
        formula: "d=\\dfrac{|Ax_0+By_0+Cz_0+D|}{\\sqrt{A^2+B^2+C^2}}",
      },
    ],
    keyPoints: [
      "建系→写坐标→用公式",
      "异面直线角取锐角",
      "二面角与法向量夹角可能互补",
    ],
    formulas: [
      "\\cos\\theta=\\dfrac{|\\vec a\\cdot\\vec b|}{|\\vec a||\\vec b|}",
      "d=\\dfrac{|\\vec n\\cdot\\overrightarrow{PA}|}{|\\vec n|}",
      "\\vec l\\perp\\vec n \\Leftrightarrow \\vec l\\cdot\\vec n=0",
    ],
    typicalProblems: [
      {
        question: "求直线方向 $\\vec l=(1,1,0)$ 与平面法向量 $\\vec n=(0,0,1)$ 的线面角。",
        approach: "$\\sin\\theta=|\\vec l\\cdot\\vec n|/(|\\vec l||\\vec n|)$。",
        solution: "$\\sin\\theta=0$，线面角 $0$（线在面内或平行）。",
      },
      {
        question: "证明两直线垂直：方向向量数量积为 0。",
        approach: "向量法。",
        solution: "$\\vec a\\cdot\\vec b=0\\Rightarrow\\vec a\\perp\\vec b$。",
      },
    ],
    commonMistakes: [
      {
        mistake: "异面直线角取钝角",
        reason: "定义取 $0\\sim\\dfrac\\pi2$。",
      },
      {
        mistake: "二面角直接等于法向量夹角",
        reason: "需判断是锐二面角还是钝二面角。",
      },
    ],
  },
  "senior-xx1-c2-s1": {    summary: "理解直线倾斜角与斜率的概念，掌握斜率公式 $k=\\dfrac{y_2-y_1}{x_2-x_1}$，会求倾斜角与斜率。",
    readingTimeMinutes: 14,
    concepts: [
      {
        name: "倾斜角与斜率",
        definition: "倾斜角 $\\alpha\\in[0,\\pi)$ 为直线与 $x$ 轴正向夹角；斜率 $k=\\tan\\alpha$（$\\alpha\\neq\\dfrac\\pi2$）；$k=\\dfrac{y_2-y_1}{x_2-x_1}$。",
        intuition: "斜率衡量“陡峭程度”，正为上斜，负为下斜。",
        formula: "k=\\tan\\alpha=\\dfrac{y_2-y_1}{x_2-x_1}",
        example: "过 $(1,2),(3,6)$ 的直线 $k=\\dfrac{6-2}{3-1}=2$。",
        counterexample: "垂直线斜率不存在。",
      },
      {
        name: "斜率与方向",
        definition: "$k>0$ 直线上升；$k<0$ 下降；$k=0$ 水平；斜率不存在则垂直。",
        intuition: "斜率符号看走向。",
      },
    ],
    keyPoints: [
      "倾斜角范围 $[0,\\pi)$",
      "斜率公式要求 $x_1\\neq x_2$",
      "平行直线斜率相等（或均不存在）",
    ],
    formulas: [
      "k=\\dfrac{y_2-y_1}{x_2-x_1}",
      "k=\\tan\\alpha",
      "k_1=k_2 \\Leftrightarrow l_1\\parallel l_2",
    ],
    typicalProblems: [
      {
        question: "过 $(0,1),(2,5)$ 求斜率与倾斜角。",
        approach: "斜率公式。",
        solution: "$k=2$，$\\alpha=\\arctan2$。",
      },
      {
        question: "倾斜角 $135^\\circ$ 的斜率？",
        approach: "$k=\\tan135^\\circ$。",
        solution: "$k=-1$。",
      },
    ],
    commonMistakes: [
      {
        mistake: "倾斜角取 $[0,180^\\circ]$ 含 $180^\\circ$",
        reason: "定义 $[0,\\pi)$，$180^\\circ$ 等价 $0$。",
      },
      {
        mistake: "斜率不存在说斜率为 0",
        reason: "垂直线斜率不存在，水平线 $k=0$。",
      },
    ],
  },
  "senior-xx1-c2-s2": {    summary: "掌握直线的点斜式、斜截式、两点式、截距式与一般式，会根据条件求直线方程。",
    readingTimeMinutes: 16,
    concepts: [
      {
        name: "直线方程形式",
        definition: "点斜式 $y-y_0=k(x-x_0)$；斜截式 $y=kx+b$；一般式 $Ax+By+C=0$（$A,B$ 不全为零）。",
        intuition: "知道一点和方向（斜率）就能定直线。",
        formula: "y-y_0=k(x-x_0)",
        example: "过 $(1,2)$ 斜率 3：$y-2=3(x-1)$。",
      },
      {
        name: "形式互化",
        definition: "各形式可化为一般式；求斜率 $k=-\\dfrac{A}{B}$（$B\\neq0$）。",
        intuition: "选用最方便已知条件的形式。",
      },
    ],
    keyPoints: [
      "斜截式仅适用于斜率存在",
      "截距式 $\\dfrac xa+\\dfrac yb=1$ 要求截距非零",
      "一般式 $Ax+By+C=0$ 最通用",
    ],
    formulas: [
      "y-y_0=k(x-x_0)",
      "y=kx+b",
      "Ax+By+C=0",
      "k=-\\dfrac{A}{B}",
    ],
    typicalProblems: [
      {
        question: "过 $(2,-1)$ 且垂直于 $y=2x+3$ 的直线方程？",
        approach: "垂直斜率乘积 $-1$。",
        solution: "$k=-\\dfrac12$，$y+1=-\\dfrac12(x-2)$。",
      },
      {
        question: "直线 $2x-3y+6=0$ 的斜率？",
        approach: "$k=-A/B$。",
        solution: "$k=\\dfrac23$。",
      },
    ],
    commonMistakes: [
      {
        mistake: "垂直时斜率相等",
        reason: "斜率乘积为 $-1$（斜率都存在时）。",
      },
      {
        mistake: "截距式用于过原点直线",
        reason: "过原点截距为 0，不能用截距式。",
      },
    ],
  },
  "senior-xx1-c2-s3": {    summary: "掌握两直线交点坐标求法、两点间距离、点到直线距离与两平行线距离公式。",
    readingTimeMinutes: 16,
    concepts: [
      {
        name: "交点与距离",
        definition: "交点：联立方程组；两点距 $d=\\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}$；点 $(x_0,y_0)$ 到直线 $Ax+By+C=0$ 距离 $d=\\dfrac{|Ax_0+By_0+C|}{\\sqrt{A^2+B^2}}$。",
        intuition: "距离公式是垂线段长度。",
        formula: "d=\\dfrac{|Ax_0+By_0+C|}{\\sqrt{A^2+B^2}}",
        example: "原点到 $3x+4y-5=0$ 距离为 1。",
      },
      {
        name: "平行线距离",
        definition: "$l_1:Ax+By+C_1=0,\\ l_2:Ax+By+C_2=0$，$d=\\dfrac{|C_1-C_2|}{\\sqrt{A^2+B^2}}$。",
        intuition: "化同 $A,B$ 后代入公式。",
      },
    ],
    keyPoints: [
      "联立方程求交点，无解则平行/重合",
      "距离公式分母是 $A,B$ 系数平方和开方",
      "平行线 $A,B$ 成比例且 $C$ 不成比例",
    ],
    formulas: [
      "d=\\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}",
      "d=\\dfrac{|Ax_0+By_0+C|}{\\sqrt{A^2+B^2}}",
      "d=\\dfrac{|C_1-C_2|}{\\sqrt{A^2+B^2}}",
    ],
    typicalProblems: [
      {
        question: "求 $y=x$ 与 $y=2x-3$ 交点。",
        approach: "联立。",
        solution: "$(3,3)$。",
      },
      {
        question: "点 $(1,2)$ 到直线 $3x+4y-5=0$ 的距离？",
        approach: "点线距公式。",
        solution: "$d=\\dfrac{|3+8-5|}{5}=\\dfrac65$。",
      },
    ],
    commonMistakes: [
      {
        mistake: "点线距公式忘绝对值",
        reason: "分子需 $|Ax_0+By_0+C|$。",
      },
      {
        mistake: "平行线距离直接用 $C_1-C_2$ 不化同系数",
        reason: "$A,B$ 须相同。",
      },
    ],
  },
  "senior-xx1-c2-s4": {    summary: "掌握圆的标准方程与一般方程，会根据条件求圆的方程，理解圆心、半径与方程的关系。",
    readingTimeMinutes: 15,
    concepts: [
      {
        name: "圆的方程",
        definition: "标准式 $(x-a)^2+(y-b)^2=r^2$，圆心 $(a,b)$，半径 $r$；一般式 $x^2+y^2+Dx+Ey+F=0$，配方得标准式。",
        intuition: "到定点距离等于定长的点的轨迹。",
        formula: "(x-a)^2+(y-b)^2=r^2",
        example: "圆心 $(0,0)$ 半径 3：$x^2+y^2=9$。",
      },
      {
        name: "一般式条件",
        definition: "$D^2+E^2-4F>0$ 表示圆；$=0$ 点；$<0$ 无轨迹。",
        intuition: "配方后 $r^2$ 须为正。",
        formula: "r=\\dfrac12\\sqrt{D^2+E^2-4F}",
      },
    ],
    keyPoints: [
      "求圆方程：几何法（圆心+半径）或代数法（待定系数）",
      "配方时 $x,y$ 系数均为 1",
      "圆心 $(-\\dfrac D2,-\\dfrac E2)$",
    ],
    formulas: [
      "(x-a)^2+(y-b)^2=r^2",
      "x^2+y^2+Dx+Ey+F=0",
      "D^2+E^2-4F>0",
    ],
    typicalProblems: [
      {
        question: "求过 $(0,0),(4,0),(0,3)$ 的圆的方程。",
        approach: "设一般式或求圆心半径。",
        solution: "圆心 $(2,\\dfrac32)$，$r=\\dfrac52$，$(x-2)^2+(y-\\dfrac32)^2=\\dfrac{25}{4}$。",
      },
      {
        question: "$x^2+y^2-4x+6y+9=0$ 的圆心与半径？",
        approach: "配方。",
        solution: "$(x-2)^2+(y+3)^2=4$，圆心 $(2,-3)$，$r=2$。",
      },
    ],
    commonMistakes: [
      {
        mistake: "一般式直接读圆心为 $(D,E)$",
        reason: "需配方，圆心 $(-\\dfrac D2,-\\dfrac E2)$。",
      },
      {
        mistake: "三点共线仍求圆",
        reason: "不共线三点确定唯一圆。",
      },
    ],
  },
  "senior-xx1-c2-s5": {    summary: "掌握直线与圆、圆与圆的位置关系判定，理解弦长、切线长与几何量的代数计算。",
    readingTimeMinutes: 17,
    concepts: [
      {
        name: "直线与圆",
        definition: "比较 $d$ 与 $r$：$d>r$ 相离，$d=r$ 相切，$d<r$ 相交；弦长 $=2\\sqrt{r^2-d^2}$。",
        intuition: "圆心到直线距离与半径比大小。",
        formula: "L=2\\sqrt{r^2-d^2}",
        example: "$d=0$ 过圆心时弦为直径。",
      },
      {
        name: "圆与圆",
        definition: "圆心距 $d$，半径 $r_1,r_2$：$d>r_1+r_2$ 外离；$d=r_1+r_2$ 外切；$|r_1-r_2|<d<r_1+r_2$ 相交；$d=|r_1-r_2|$ 内切；$d<|r_1-r_2|$ 内含。",
        intuition: "两圆相对位置看圆心距与半径和差。",
        formula: "d=\\sqrt{(a_1-a_2)^2+(b_1-b_2)^2}",
      },
    ],
    keyPoints: [
      "切线：$d=r$ 或 $\\overrightarrow{MC}\\perp$ 切线",
      "公共弦：联立两圆方程相减",
      "切线长 $\\sqrt{|PC|^2-r^2}$（$P$ 为圆外点）",
    ],
    formulas: [
      "d>r \\Leftrightarrow \\text{相离}",
      "d=r \\Leftrightarrow \\text{相切}",
      "L=2\\sqrt{r^2-d^2}",
      "d=r_1+r_2 \\Leftrightarrow \\text{外切}",
    ],
    typicalProblems: [
      {
        question: "直线 $y=x$ 与圆 $x^2+y^2=2$ 的位置关系？",
        approach: "求 $d$ 与 $r$。",
        solution: "$d=0<\\sqrt2=r$，相交。",
      },
      {
        question: "圆 $(x-1)^2+y^2=1$ 与 $(x-3)^2+y^2=4$ 位置关系？",
        approach: "圆心距 $d=3$，$r_1=1,r_2=2$。",
        solution: "$d=r_1+r_2$，外切。",
      },
    ],
    commonMistakes: [
      {
        mistake: "直线与圆相交判 $d>r$",
        reason: "相交应 $d<r$。",
      },
      {
        mistake: "圆与圆相交只验 $d<r_1+r_2$",
        reason: "还需 $d>|r_1-r_2|$。",
      },
    ],
  },
  "senior-xx1-c3-s1": {    summary: "理解椭圆的定义、标准方程、焦点与离心率，掌握 $a,b,c$ 关系及椭圆的几何性质。",
    readingTimeMinutes: 17,
    concepts: [
      {
        name: "椭圆定义",
        definition: "平面内到两定点 $F_1,F_2$ 距离之和等于常数 $2a$（$2a>|F_1F_2|$）的点的轨迹；$\\dfrac{x^2}{a^2}+\\dfrac{y^2}{b^2}=1$（$a>b>0$）。",
        intuition: "拉紧绳子画椭圆，两焦点在绳两端。",
        formula: "|PF_1|+|PF_2|=2a,\\ c^2=a^2-b^2",
        example: "$a=5,b=3$ 则 $c=4$。",
      },
      {
        name: "离心率",
        definition: "$e=\\dfrac{c}{a}\\in(0,1)$，$e$ 越大椭圆越扁。",
        intuition: "离心率衡量“扁的程度”。",
        formula: "e=\\dfrac{c}{a}",
      },
    ],
    keyPoints: [
      "焦点在 $x$ 轴：$a^2$ 在 $x$ 下；焦点在 $y$ 轴：$a^2$ 在 $y$ 下",
      "$a$ 为半长轴，$c$ 为半焦距",
      "椭圆上点满足 $|PF_1|+|PF_2|=2a$",
    ],
    formulas: [
      "\\dfrac{x^2}{a^2}+\\dfrac{y^2}{b^2}=1",
      "c^2=a^2-b^2",
      "e=\\dfrac{c}{a}",
      "|PF_1|+|PF_2|=2a",
    ],
    typicalProblems: [
      {
        question: "椭圆 $\\dfrac{x^2}{25}+\\dfrac{y^2}{9}=1$ 的焦点坐标？",
        approach: "$a=5,b=3,c=4$。",
        solution: "$F_1(-4,0),F_2(4,0)$。",
      },
      {
        question: "已知 $F_1(-3,0),F_2(3,0)$，$|PF_1|+|PF_2|=10$，求椭圆方程。",
        approach: "$2a=10,a=5,c=3,b=4$。",
        solution: "$\\dfrac{x^2}{25}+\\dfrac{y^2}{16}=1$。",
      },
    ],
    commonMistakes: [
      {
        mistake: "$a,b,c$ 关系用 $a^2+b^2=c^2$",
        reason: "椭圆是 $a^2=b^2+c^2$（$a$ 最大）。",
      },
      {
        mistake: "焦点位置看 $b^2$ 分母",
        reason: "看 $a^2$ 在哪个变量下。",
      },
    ],
  },
  "senior-xx1-c3-s2": {    summary: "理解双曲线的定义、标准方程、渐近线与离心率，掌握 $a,b,c$ 关系及几何性质。",
    readingTimeMinutes: 17,
    concepts: [
      {
        name: "双曲线定义",
        definition: "到两定点距离之差的绝对值为常数 $2a$（$0<2a<2c$）的轨迹；$\\dfrac{x^2}{a^2}-\\dfrac{y^2}{b^2}=1$，渐近线 $y=\\pm\\dfrac{b}{a}x$。",
        intuition: "两支曲线，无限接近渐近线。",
        formula: "||PF_1|-|PF_2||=2a,\\ c^2=a^2+b^2",
        example: "$a=3,b=4$ 则 $c=5$。",
      },
      {
        name: "离心率",
        definition: "$e=\\dfrac{c}{a}>1$。",
        intuition: "$e$ 越大双曲线开口越宽。",
        formula: "e=\\dfrac{c}{a}>1",
      },
    ],
    keyPoints: [
      "双曲线 $c^2=a^2+b^2$（$c$ 最大）",
      "渐近线 $y=\\pm\\dfrac{b}{a}x$",
      "实轴长 $2a$，虚轴长 $2b$",
    ],
    formulas: [
      "\\dfrac{x^2}{a^2}-\\dfrac{y^2}{b^2}=1",
      "c^2=a^2+b^2",
      "y=\\pm\\dfrac{b}{a}x",
      "e=\\dfrac{c}{a}",
    ],
    typicalProblems: [
      {
        question: "双曲线 $\\dfrac{x^2}{9}-\\dfrac{y^2}{16}=1$ 的焦距？",
        approach: "$a=3,b=4,c=5$。",
        solution: "焦距 $2c=10$。",
      },
      {
        question: "求渐近线 $y=\\pm2x$ 的双曲线标准方程（$a=1$）。",
        approach: "$b/a=2$。",
        solution: "$x^2-\\dfrac{y^2}{4}=1$。",
      },
    ],
    commonMistakes: [
      {
        mistake: "双曲线用椭圆 $c$ 关系",
        reason: "双曲线 $c^2=a^2+b^2$。",
      },
      {
        mistake: "渐近线方程分子分母颠倒",
        reason: "$y=\\pm\\dfrac{b}{a}x$。",
      },
    ],
  },
  "senior-xx1-c3-s3": {    summary: "理解抛物线的定义、标准方程、焦点与准线，掌握四种开口形式及几何性质。",
    readingTimeMinutes: 16,
    concepts: [
      {
        name: "抛物线定义",
        definition: "平面内到定点 $F$（焦点）与定直线 $l$（准线）距离相等的点的轨迹；$y^2=2px$（$p>0$）焦点 $(\\dfrac{p}{2},0)$，准线 $x=-\\dfrac{p}{2}$。",
        intuition: "抛出的物体轨迹近似抛物线。",
        formula: "|PF|=d(P,l)",
        example: "$y^2=4x$ 中 $p=2$，焦点 $(1,0)$。",
      },
      {
        name: "四种形式",
        definition: "$y^2=\\pm2px$，$x^2=\\pm2py$，焦点在坐标轴上，$p$ 为焦准距一半。",
        intuition: "开口方向看平方项在哪个变量上。",
      },
    ],
    keyPoints: [
      "$p>0$ 决定开口方向与焦点位置",
      "焦点到准线距离为 $p$",
      "过焦点且垂直对称轴的弦叫通径，长 $2p$",
    ],
    formulas: [
      "y^2=2px",
      "F(\\dfrac{p}{2},0)",
      "x=-\\dfrac{p}{2}",
      "|PF|=x+\\dfrac{p}{2}\\text{（对 }y^2=2px\\text{）}",
    ],
    typicalProblems: [
      {
        question: "抛物线 $y^2=8x$ 的焦点与准线？",
        approach: "$2p=8,p=4$。",
        solution: "焦点 $(2,0)$，准线 $x=-2$。",
      },
      {
        question: "到焦点 $(0,2)$ 与准线 $y=-2$ 等距的轨迹？",
        approach: "定义。",
        solution: "$x^2=8y$。",
      },
    ],
    commonMistakes: [
      {
        mistake: "焦点坐标 $(p,0)$ 而非 $(\\dfrac{p}{2},0)$",
        reason: "$y^2=2px$ 焦点为 $(\\dfrac{p}{2},0)$。",
      },
      {
        mistake: "开口向 $x$ 轴正半轴写 $x^2=2py$",
        reason: "应为 $y^2=2px$。",
      },
    ],
  },
  "senior-xx2-c4-s1": {    summary: "理解数列、项、通项公式与递推公式的概念，会根据前几项归纳通项或判断数列规律。",
    readingTimeMinutes: 14,
    concepts: [
      {
        name: "数列概念",
        definition: "按一定顺序排列的一列数 $\\{a_n\\}$，$a_n$ 为第 $n$ 项；通项公式 $a_n=f(n)$ 给出 $a_n$ 与 $n$ 的关系。",
        intuition: "数列是定义域为正整数的函数。",
        formula: "a_n=f(n)",
        example: "$a_n=2n-1$ 得 $1,3,5,7,\\ldots$。",
      },
      {
        name: "递推公式",
        definition: "用前几项关系给出 $a_n$，如 $a_{n+1}=a_n+d$ 或 $a_{n+1}=2a_n$。",
        intuition: "知道当前项如何得到下一项。",
        example: "$a_1=1,a_{n+1}=a_n+2$ 为等差数列。",
      },
    ],
    keyPoints: [
      "数列有序，项可重复",
      "通项公式可求任意项",
      "递推需已知首项才能展开",
    ],
    formulas: [
      "a_n=f(n)",
      "S_n=a_1+a_2+\\cdots+a_n",
      "a_n=S_n-S_{n-1}\\ (n\\geq2)",
    ],
    typicalProblems: [
      {
        question: "数列 $2,4,8,16,\\ldots$ 的通项？",
        approach: "观察规律。",
        solution: "$a_n=2^n$。",
      },
      {
        question: "已知 $a_1=1,a_{n+1}=3a_n$，求 $a_4$。",
        approach: "递推展开。",
        solution: "$1,3,9,27$，$a_4=27$。",
      },
    ],
    commonMistakes: [
      {
        mistake: "把数列与集合混淆",
        reason: "数列有顺序，可重复。",
      },
      {
        mistake: "由 $S_n$ 求 $a_n$ 忘 $a_1=S_1$ 单独算",
        reason: "$a_n=S_n-S_{n-1}$ 仅对 $n\\geq2$。",
      },
    ],
  },
  "senior-xx2-c4-s2": {    summary: "掌握等差数列的定义、通项公式 $a_n=a_1+(n-1)d$ 与前 $n$ 项和 $S_n=\\dfrac{n(a_1+a_n)}{2}$，会解决基本问题。",
    readingTimeMinutes: 16,
    concepts: [
      {
        name: "等差数列",
        definition: "从第二项起每一项与前一项的差为常数 $d$（公差）；$a_n=a_1+(n-1)d$；$S_n=\\dfrac{n(a_1+a_n)}{2}=na_1+\\dfrac{n(n-1)d}{2}$。",
        intuition: "均匀增减，像楼梯等间距。",
        formula: "a_n=a_1+(n-1)d",
        example: "$3,5,7,9,\\ldots$ 公差 $d=2$。",
      },
      {
        name: "等差中项",
        definition: "$a,A,b$ 成等差 $\\Leftrightarrow A=\\dfrac{a+b}{2}$。",
        intuition: "中间项是两邻项的平均。",
      },
    ],
    keyPoints: [
      "等差数列 $a_n$ 关于 $n$ 是一次函数",
      "已知任意两项可求 $a_1,d$",
      "$S_n$ 公式两式选用看已知条件",
    ],
    formulas: [
      "a_n=a_1+(n-1)d",
      "S_n=\\dfrac{n(a_1+a_n)}{2}",
      "2a_{n+1}=a_n+a_{n+2}",
    ],
    typicalProblems: [
      {
        question: "等差数列 $a_1=2,d=3$，求 $a_{10}$ 与 $S_{10}$。",
        approach: "通项与求和公式。",
        solution: "$a_{10}=29$；$S_{10}=155$。",
      },
      {
        question: "等差数列中 $a_3+a_7=20$，求 $a_5$。",
        approach: "等差性质 $a_3+a_7=2a_5$。",
        solution: "$a_5=10$。",
      },
    ],
    commonMistakes: [
      {
        mistake: "通项公式用 $a_n=a_1+nd$",
        reason: "应为 $a_1+(n-1)d$。",
      },
      {
        mistake: "公差 $d$ 符号搞错",
        reason: "递减数列 $d<0$。",
      },
    ],
  },
  "senior-xx2-c4-s3": {    summary: "掌握等比数列的定义、通项公式 $a_n=a_1q^{n-1}$ 与前 $n$ 项和公式，注意 $q=1$ 与 $q\\neq1$ 的讨论。",
    readingTimeMinutes: 16,
    concepts: [
      {
        name: "等比数列",
        definition: "从第二项起每一项与前一项的比为常数 $q$（公比）；$a_n=a_1q^{n-1}$；$q\\neq1$ 时 $S_n=\\dfrac{a_1(1-q^n)}{1-q}$。",
        intuition: "按比例增长或衰减。",
        formula: "a_n=a_1q^{n-1}",
        example: "$2,6,18,54,\\ldots$ 公比 $q=3$。",
      },
      {
        name: "等比中项",
        definition: "$a,G,b$ 成等比（$ab>0$）$\\Leftrightarrow G=\\pm\\sqrt{ab}$。",
        intuition: "中间项的平方等于两端之积。",
      },
    ],
    keyPoints: [
      "等比数列 $a_n$ 关于 $n$ 是指数型",
      "$q=1$ 时 $S_n=na_1$",
      "求和公式分 $q=1$ 与 $q\\neq1$",
    ],
    formulas: [
      "a_n=a_1q^{n-1}",
      "S_n=\\dfrac{a_1(1-q^n)}{1-q}\\ (q\\neq1)",
      "a_n^2=a_{n-1}a_{n+1}",
    ],
    typicalProblems: [
      {
        question: "等比数列 $a_1=3,q=2$，求 $a_5$ 与 $S_5$。",
        approach: "通项与求和。",
        solution: "$a_5=48$；$S_5=93$。",
      },
      {
        question: "等比数列 $a_1=1,q=-2$，求 $S_4$。",
        approach: "求和公式。",
        solution: "$S_4=\\dfrac{1-(-2)^4}{1-(-2)}=-5$。",
      },
    ],
    commonMistakes: [
      {
        mistake: "$q=1$ 仍用 $S_n=\\dfrac{a_1(1-q^n)}{1-q}$",
        reason: "分母为零，应 $S_n=na_1$。",
      },
      {
        mistake: "通项写 $a_n=a_1q^n$",
        reason: "应为 $a_1q^{n-1}$。",
      },
    ],
  },
  "senior-xx2-c4-s4": {    summary: "理解数学归纳法证明的步骤（奠基与递推），会用归纳法证明与 $n$ 有关的命题。",
    readingTimeMinutes: 15,
    concepts: [
      {
        name: "数学归纳法",
        definition: "（1）奠基：证 $n=n_0$ 时成立；（2）递推：设 $n=k$ 成立，证 $n=k+1$ 成立；则对所有 $n\\geq n_0$ 成立。",
        intuition: "推倒多米诺骨牌：第一块倒，且每块能推下一块。",
        example: "证 $1+2+\\cdots+n=\\dfrac{n(n+1)}{2}$。",
      },
      {
        name: "应用注意",
        definition: "递推步必须用到 $n=k$ 的假设；结论中 $n$ 的取值范围与奠基一致。",
        intuition: "假设不是“随便假设”，而是归纳假设。",
      },
    ],
    keyPoints: [
      "两步缺一不可",
      "递推中目标式子与 $k+1$ 对应",
      "可用于证不等式、数列、整除等",
    ],
    formulas: [
      "1+2+\\cdots+n=\\dfrac{n(n+1)}{2}",
      "2^n>n\\ (n\\geq1)",
      "n_0\\text{ 为起始值}",
    ],
    typicalProblems: [
      {
        question: "用归纳法证 $1+3+5+\\cdots+(2n-1)=n^2$。",
        approach: "奠基 $n=1$；设 $n=k$ 成立加 $2k+1$。",
        solution: "奠基：$1=1^2$；递推：$k^2+(2k+1)=(k+1)^2$。",
      },
      {
        question: "归纳法为何必须证奠基？",
        approach: "逻辑起点。",
        solution: "无奠基则递推无起点，无法保证任何 $n$ 成立。",
      },
    ],
    commonMistakes: [
      {
        mistake: "递推未用归纳假设",
        reason: "那是直接证明，不是归纳法。",
      },
      {
        mistake: "奠基步验证多个 $n$ 代替递推",
        reason: "只需验证 $n_0$，其余靠递推。",
      },
    ],
  },
  "senior-xx2-c5-s1": {    summary: "理解平均变化率与瞬时变化率，掌握导数定义 $f'(x_0)=\\lim_{\\Delta x\\to0}\\dfrac{f(x_0+\\Delta x)-f(x_0)}{\\Delta x}$ 及其几何意义（切线斜率）。",
    readingTimeMinutes: 17,
    concepts: [
      {
        name: "导数定义",
        definition: "$f'(x_0)=\\lim_{\\Delta x\\to0}\\dfrac{\\Delta y}{\\Delta x}=\\lim_{\\Delta x\\to0}\\dfrac{f(x_0+\\Delta x)-f(x_0)}{\\Delta x}$，表示 $x_0$ 处瞬时变化率。",
        intuition: "平均速度取极限得瞬时速度。",
        formula: "f'(x_0)=\\lim_{\\Delta x\\to0}\\dfrac{f(x_0+\\Delta x)-f(x_0)}{\\Delta x}",
        example: "$f(x)=x^2$ 在 $x=1$ 处 $f'(1)=2$。",
      },
      {
        name: "几何意义",
        definition: "$f'(x_0)$ 为曲线 $y=f(x)$ 在 $(x_0,f(x_0))$ 处切线的斜率。",
        intuition: "切线是局部最佳线性逼近。",
        formula: "k_{\\text{切}}=f'(x_0)",
      },
    ],
    keyPoints: [
      "导数存在 $\\Leftrightarrow$ 左导数=右导数",
      "可导必连续，连续不一定可导",
      "切线方程 $y-f(x_0)=f'(x_0)(x-x_0)$",
    ],
    formulas: [
      "f'(x_0)=\\lim_{\\Delta x\\to0}\\dfrac{\\Delta y}{\\Delta x}",
      "k=f'(x_0)",
      "f'(x_0)=\\lim_{h\\to0}\\dfrac{f(x_0+h)-f(x_0)}{h}",
    ],
    typicalProblems: [
      {
        question: "用定义求 $f(x)=x^2$ 在 $x=2$ 的导数。",
        approach: "差商极限。",
        solution: "$\\lim_{h\\to0}\\dfrac{(2+h)^2-4}{h}=\\lim_{h\\to0}(4+h)=4$。",
      },
      {
        question: "$f(x)=|x|$ 在 $x=0$ 是否可导？",
        approach: "左右导数。",
        solution: "左导 $-1$，右导 $1$，不可导。",
      },
    ],
    commonMistakes: [
      {
        mistake: "把导数当作 $\\dfrac{f(x)}{x}$",
        reason: "导数是差商极限。",
      },
      {
        mistake: "连续就断言可导",
        reason: "如 $|x|$ 在 0 处连续不可导。",
      },
    ],
  },
  "senior-xx2-c5-s2": {    summary: "掌握基本初等函数的导数公式与四则运算法则、复合函数链式法则，会求常见函数的导数。",
    readingTimeMinutes: 18,
    concepts: [
      {
        name: "基本求导公式",
        definition: "$(x^n)'=nx^{n-1}$；$(\\sin x)'=\\cos x$；$(\\cos x)'=-\\sin x$；$(e^x)'=e^x$；$(\\ln x)'=\\dfrac1x$。",
        intuition: "背公式+运算法则。",
        formula: "(x^n)'=nx^{n-1}",
        example: "$(x^3)'=3x^2$。",
      },
      {
        name: "链式法则",
        definition: "若 $y=f(u),u=g(x)$，则 $\\dfrac{dy}{dx}=\\dfrac{dy}{du}\\cdot\\dfrac{du}{dx}$，即 $[f(g(x))]'=f'(g(x))g'(x)$。",
        intuition: "复合函数求导“由外到内”。",
        formula: "[f(g(x))]'=f'(g(x))\\cdot g'(x)",
      },
    ],
    keyPoints: [
      "积法则 $(uv)'=u'v+uv'$",
      "商法则 $(\\dfrac uv)'=\\dfrac{u'v-uv'}{v^2}$",
      "复合函数先外后内",
    ],
    formulas: [
      "(x^n)'=nx^{n-1}",
      "(e^x)'=e^x",
      "[f(g(x))]'=f'(g(x))g'(x)",
      "(uv)'=u'v+uv'",
    ],
    typicalProblems: [
      {
        question: "求 $y=(2x+1)^3$ 的导数。",
        approach: "链式法则。",
        solution: "$y'=3(2x+1)^2\\cdot2=6(2x+1)^2$。",
      },
      {
        question: "求 $y=x^2\\sin x$ 的导数。",
        approach: "积法则。",
        solution: "$y'=2x\\sin x+x^2\\cos x$。",
      },
    ],
    commonMistakes: [
      {
        mistake: "链式法则漏乘内层导数",
        reason: "需乘 $g'(x)$。",
      },
      {
        mistake: "$(\\sin 2x)'=\\cos 2x$",
        reason: "应为 $2\\cos2x$。",
      },
    ],
  },
  "senior-xx2-c5-s3": {    summary: "运用导数研究函数的单调性、极值与最值，理解导数在优化问题中的应用。",
    readingTimeMinutes: 18,
    concepts: [
      {
        name: "单调性",
        definition: "$f'(x)>0$ 则 $f$ 在区间上单调增；$f'(x)<0$ 则单调减。",
        intuition: "导数正函数升，导数负函数降。",
        formula: "f'(x)>0 \\Rightarrow f\\nearrow",
        example: "$f(x)=x^3$ 在 $\\mathbb{R}$ 上 $f'=3x^2\\geq0$。",
      },
      {
        name: "极值与最值",
        definition: "$f'(x_0)=0$ 或不可导点可能为极值点；比较极值与端点值求最值。",
        intuition: "极值是局部峰谷，最值是全局最高最低。",
        formula: "f'(x_0)=0",
        example: "$f(x)=x^2$ 在 $x=0$ 取极小 0。",
      },
    ],
    keyPoints: [
      "求单调区间：解 $f'(x)>0$ 或 $<0$",
      "极值需列表或二阶导判断",
      "实际最值问题需检验定义域",
    ],
    formulas: [
      "f'(x)>0 \\Rightarrow \\text{增}",
      "f'(x_0)=0",
      "f(x)_{\\max}=\\max\\{\\text{极值,端点值}\\}",
    ],
    typicalProblems: [
      {
        question: "求 $f(x)=x^3-3x$ 的单调区间与极值。",
        approach: "$f'=3x^2-3=3(x-1)(x+1)$。",
        solution: "增：$(-\\infty,-1)\\cup(1,+\\infty)$；减：$(-1,1)$；极大 $f(-1)=2$，极小 $f(1)=-2$。",
      },
      {
        question: "矩形周长 20，求面积最大时的边长。",
        approach: "设边长建函数求最值。",
        solution: "$S=x(10-x)$，$S'=10-2x=0$，$x=5$，正方形时最大 25。",
      },
    ],
    commonMistakes: [
      {
        mistake: "$f'(x_0)=0$ 就一定是极值",
        reason: "如 $x^3$ 在 0 处导数为 0 非极值。",
      },
      {
        mistake: "求最值只比较极值",
        reason: "闭区间上还需比较端点。",
      },
    ],
  },
  "senior-xx3-c6-s1": {    summary: "掌握分类加法计数原理与分步乘法计数原理，理解“分类”与“分步”的区别，会解决简单计数问题。",
    readingTimeMinutes: 14,
    concepts: [
      {
        name: "分类加法",
        definition: "完成一件事有 $n$ 类方法，第 $i$ 类有 $m_i$ 种，且任意两类方法不重复，则共有 $m_1+m_2+\\cdots+m_n$ 种。",
        intuition: "“或”的关系，选一类即可。",
        formula: "N=m_1+m_2+\\cdots+m_n",
        example: "从北京到上海乘飞机、火车、汽车三类，方法数相加。",
      },
      {
        name: "分步乘法",
        definition: "完成一件事需 $n$ 个步骤，第 $i$ 步有 $m_i$ 种，则共有 $m_1m_2\\cdots m_n$ 种。",
        intuition: "“且”的关系，每步都要做。",
        formula: "N=m_1\\cdot m_2\\cdots m_n",
        example: "3 件衣服 4 条裤子搭配：$3\\times4=12$ 种。",
      },
    ],
    keyPoints: [
      "分类用加，分步用乘",
      "分类各类互斥，分步各步独立",
      "复杂问题先分解再计数",
    ],
    formulas: [
      "N=m_1+m_2+\\cdots+m_n",
      "N=m_1m_2\\cdots m_n",
    ],
    typicalProblems: [
      {
        question: "3 门课选 1 门，分别有 2、3、4 种选法，共几种？",
        approach: "分类加法。",
        solution: "$2+3+4=9$ 种。",
      },
      {
        question: "4 位密码每位 0-9，共几种？",
        approach: "分步乘法。",
        solution: "$10^4=10000$ 种。",
      },
    ],
    commonMistakes: [
      {
        mistake: "分步问题用加法",
        reason: "各步都要完成应相乘。",
      },
      {
        mistake: "分类有重叠仍直接相加",
        reason: "各类方法应不重复。",
      },
    ],
  },
  "senior-xx3-c6-s2": {    summary: "理解排列与组合的定义，掌握排列数 $A_n^m$ 与组合数 $C_n^m$ 公式及性质，会区分排列组合问题。",
    readingTimeMinutes: 17,
    concepts: [
      {
        name: "排列",
        definition: "从 $n$ 个不同元素中取 $m$ 个按一定顺序排成一列；$A_n^m=\\dfrac{n!}{(n-m)!}=n(n-1)\\cdots(n-m+1)$。",
        intuition: "顺序有关，ABC 与 BAC 不同。",
        formula: "A_n^m=\\dfrac{n!}{(n-m)!}",
        example: "5 人排队选 3 人：$A_5^3=60$。",
      },
      {
        name: "组合",
        definition: "从 $n$ 个不同元素中取 $m$ 个成一组，不计顺序；$C_n^m=\\dfrac{A_n^m}{m!}=\\dfrac{n!}{m!(n-m)!}$。",
        intuition: "顺序无关，选代表不分先后。",
        formula: "C_n^m=\\dfrac{n!}{m!(n-m)!}",
        example: "5 选 3 组合：$C_5^3=10$。",
      },
    ],
    keyPoints: [
      "排列有序，组合无序",
      "$C_n^m=C_n^{n-m}$",
      "组合问题常用“先选后排”或间接法",
    ],
    formulas: [
      "A_n^m=\\dfrac{n!}{(n-m)!}",
      "C_n^m=\\dfrac{n!}{m!(n-m)!}",
      "C_n^m=C_n^{n-m}",
    ],
    typicalProblems: [
      {
        question: "5 人中选 3 人排成一列，几种？",
        approach: "排列。",
        solution: "$A_5^3=60$。",
      },
      {
        question: "5 人中选 3 人组成小组，几种？",
        approach: "组合。",
        solution: "$C_5^3=10$。",
      },
    ],
    commonMistakes: [
      {
        mistake: "组合问题用排列数",
        reason: "不计顺序用 $C_n^m$。",
      },
      {
        mistake: "$C_n^m$ 与 $C_n^{n-m}$ 不等",
        reason: "两者相等。",
      },
    ],
  },
  "senior-xx3-c6-s3": {    summary: "掌握二项式定理 $(a+b)^n=\\sum_{k=0}^n C_n^k a^{n-k}b^k$，理解通项公式与杨辉三角性质。",
    readingTimeMinutes: 16,
    concepts: [
      {
        name: "二项式定理",
        definition: "$(a+b)^n=\\sum_{k=0}^n C_n^k a^{n-k}b^k$；通项 $T_{k+1}=C_n^k a^{n-k}b^k$（$k=0,1,\\ldots,n$）。",
        intuition: "展开式各项系数对应组合数。",
        formula: "T_{k+1}=C_n^k a^{n-k}b^k",
        example: "$(x+1)^3=x^3+3x^2+3x+1$。",
      },
      {
        name: "性质",
        definition: "系数对称 $C_n^k=C_n^{n-k}$；奇项系数和=偶项系数和=$2^{n-1}$（$n\\geq1$）。",
        intuition: "杨辉三角每行对称。",
      },
    ],
    keyPoints: [
      "通项中 $k$ 从 0 起，第 $k+1$ 项",
      "求 $x^n$ 系数令指数匹配",
      "赋值法求系数和：令 $a=b=1$",
    ],
    formulas: [
      "(a+b)^n=\\sum_{k=0}^n C_n^k a^{n-k}b^k",
      "T_{k+1}=C_n^k a^{n-k}b^k",
      "C_n^k=C_n^{n-k}",
    ],
    typicalProblems: [
      {
        question: "求 $(2x-1)^5$ 展开式中 $x^3$ 的系数。",
        approach: "通项 $T_{k+1}=C_5^k(2x)^{5-k}(-1)^k$。",
        solution: "$5-k=3,k=2$，系数 $C_5^2\\cdot4\\cdot1=40$。",
      },
      {
        question: "$C_n^0+C_n^1+\\cdots+C_n^n$？",
        approach: "令 $a=b=1$。",
        solution: "$2^n$。",
      },
    ],
    commonMistakes: [
      {
        mistake: "通项 $k$ 与项数混淆",
        reason: "第 $r$ 项对应 $k=r-1$。",
      },
      {
        mistake: "二项式展开漏符号",
        reason: "$(a-b)^n$ 中 $b$ 带 $(-1)^k$。",
      },
    ],
  },
  "senior-xx3-c7-s1": {    summary: "理解条件概率 $P(B|A)$ 与乘法公式，掌握全概率公式与贝叶斯公式，会解决含多个原因的概率问题。",
    readingTimeMinutes: 17,
    concepts: [
      {
        name: "全概率公式",
        definition: "若 $A_1,\\ldots,A_n$ 两两互斥且并集为样本空间，则 $P(B)=\\sum P(A_i)P(B|A_i)$。",
        intuition: "把复杂事件按原因分解再求和。",
        formula: "P(B)=\\sum_{i=1}^n P(A_i)P(B|A_i)",
        example: "产品来自甲、乙两厂，求次品率。",
      },
      {
        name: "贝叶斯公式",
        definition: "$P(A_i|B)=\\dfrac{P(A_i)P(B|A_i)}{P(B)}$，由结果反推原因概率。",
        intuition: "已知“现象”后更新“原因”的可能性。",
        formula: "P(A_i|B)=\\dfrac{P(A_i)P(B|A_i)}{\\sum P(A_j)P(B|A_j)}",
      },
    ],
    keyPoints: [
      "划分：互斥且完备",
      "全概率求 $P(B)$，贝叶斯求 $P(A_i|B)$",
      "条件概率是核心工具",
    ],
    formulas: [
      "P(B|A)=\\dfrac{P(AB)}{P(A)}",
      "P(B)=\\sum P(A_i)P(B|A_i)",
      "P(A_i|B)=\\dfrac{P(A_i)P(B|A_i)}{P(B)}",
    ],
    typicalProblems: [
      {
        question: "两厂产品占 60%、40%，次品率 1%、2%，求任取一件为次品的概率。",
        approach: "全概率。",
        solution: "$P=0.6\\times0.01+0.4\\times0.02=0.014$。",
      },
      {
        question: "已知取到次品，来自甲厂的概率？",
        approach: "贝叶斯。",
        solution: "$P=\\dfrac{0.6\\times0.01}{0.014}=\\dfrac{3}{7}$。",
      },
    ],
    commonMistakes: [
      {
        mistake: "全概率中划分不互斥",
        reason: "各 $A_i$ 须两两互斥且并集为全集。",
      },
      {
        mistake: "贝叶斯分子分母颠倒",
        reason: "分子是 $P(A_i)P(B|A_i)$。",
      },
    ],
  },
  "senior-xx3-c7-s2": {    summary: "理解离散型随机变量的概念与分布列，掌握分布列的性质及两点分布，会求简单随机变量的分布列。",
    readingTimeMinutes: 16,
    concepts: [
      {
        name: "分布列",
        definition: "离散型随机变量 $X$ 所有可能取值 $x_i$ 及对应概率 $p_i$，满足 $p_i\\geq0$，$\\sum p_i=1$。",
        intuition: "列出随机变量每个取值及其概率。",
        formula: "P(X=x_i)=p_i,\\ \\sum p_i=1",
        example: "掷骰子 $X$ 取值 1-6 各 $\\dfrac16$。",
      },
      {
        name: "两点分布",
        definition: "$X$ 只取 0,1，$P(X=1)=p,\\ P(X=0)=1-p$。",
        intuition: "一次试验成功/失败。",
        formula: "P(X=1)=p,\\ P(X=0)=1-p",
      },
    ],
    keyPoints: [
      "分布列各概率非负且和为 1",
      "求分布列：明确取值→求各概率",
      "互斥事件概率相加",
    ],
    formulas: [
      "\\sum_i p_i=1",
      "P(X=1)=p\\text{（两点）}",
      "0\\leq p_i\\leq1",
    ],
    typicalProblems: [
      {
        question: "掷两枚硬币，$X$ 为正面个数，求分布列。",
        approach: "取值 0,1,2 及概率。",
        solution: "$P(0)=\\dfrac14,P(1)=\\dfrac12,P(2)=\\dfrac14$。",
      },
      {
        question: "分布列中某 $p_i<0$ 可能吗？",
        approach: "概率性质。",
        solution: "不可能，概率非负。",
      },
    ],
    commonMistakes: [
      {
        mistake: "分布列概率和不等于 1",
        reason: "必须归一化检验。",
      },
      {
        mistake: "漏掉某个取值",
        reason: "需列出所有可能值。",
      },
    ],
  },
  "senior-xx3-c7-s3": {    summary: "掌握期望 $E(X)=\\sum x_ip_i$ 与方差 $D(X)=E(X^2)-[E(X)]^2$ 的计算及性质，理解其统计意义。",
    readingTimeMinutes: 16,
    concepts: [
      {
        name: "期望",
        definition: "$E(X)=\\sum x_i p_i$，表示随机变量取值的平均水平。",
        intuition: "长期重复试验的平均结果。",
        formula: "E(X)=\\sum x_i p_i",
        example: "掷骰子 $E(X)=3.5$。",
      },
      {
        name: "方差",
        definition: "$D(X)=E[(X-E(X))^2]=E(X^2)-[E(X)]^2$；$\\sigma(X)=\\sqrt{D(X)}$ 为标准差。",
        intuition: "方差衡量波动，越大越分散。",
        formula: "D(X)=E(X^2)-[E(X)]^2",
      },
    ],
    keyPoints: [
      "$E(aX+b)=aE(X)+b$",
      "$D(aX+b)=a^2D(X)$",
      "线性变换下方差乘 $a^2$ 不加 $b$ 影响",
    ],
    formulas: [
      "E(X)=\\sum x_i p_i",
      "D(X)=E(X^2)-[E(X)]^2",
      "D(aX+b)=a^2D(X)",
    ],
    typicalProblems: [
      {
        question: "$X$ 分布列：$P(X=0)=0.5,P(X=2)=0.5$，求 $E(X),D(X)$。",
        approach: "定义计算。",
        solution: "$E(X)=1$；$E(X^2)=2$，$D(X)=2-1=1$。",
      },
      {
        question: "$D(2X+3)$ 与 $D(X)$ 关系？",
        approach: "方差性质。",
        solution: "$D(2X+3)=4D(X)$。",
      },
    ],
    commonMistakes: [
      {
        mistake: "$D(X+3)=D(X)+3$",
        reason: "加常数不改变方差。",
      },
      {
        mistake: "期望公式漏乘概率",
        reason: "$E(X)=\\sum x_i p_i$ 不是 $\\sum x_i$。",
      },
    ],
  },
  "senior-xx3-c7-s4": {    summary: "理解二项分布 $X\\sim B(n,p)$ 与超几何分布，掌握其概率公式、期望与方差，会识别适用场景。",
    readingTimeMinutes: 17,
    concepts: [
      {
        name: "二项分布",
        definition: "$n$ 次独立重复试验中成功次数 $X\\sim B(n,p)$，$P(X=k)=C_n^k p^k(1-p)^{n-k}$；$E(X)=np$，$D(X)=np(1-p)$。",
        intuition: "固定次数、固定成功概率、独立。",
        formula: "P(X=k)=C_n^k p^k(1-p)^{n-k}",
        example: "掷硬币 10 次正面次数 $X\\sim B(10,0.5)$。",
      },
      {
        name: "超几何分布",
        definition: "不放回抽样，$N$ 件中 $M$ 件成功，取 $n$ 件，成功 $X$ 件：$P(X=k)=\\dfrac{C_M^k C_{N-M}^{n-k}}{C_N^n}$。",
        intuition: "不放回导致各次不独立。",
        formula: "P(X=k)=\\dfrac{C_M^k C_{N-M}^{n-k}}{C_N^n}",
      },
    ],
    keyPoints: [
      "二项：有放回/独立；超几何：不放回",
      "二项期望 $np$",
      "超几何期望 $n\\dfrac{M}{N}$",
    ],
    formulas: [
      "P(X=k)=C_n^k p^k(1-p)^{n-k}",
      "E(X)=np",
      "P(X=k)=\\dfrac{C_M^k C_{N-M}^{n-k}}{C_N^n}",
    ],
    typicalProblems: [
      {
        question: "射击 5 次命中率 0.8，恰中 3 次概率？",
        approach: "二项分布。",
        solution: "$P=C_5^3\\cdot0.8^3\\cdot0.2^2=0.2048$。",
      },
      {
        question: "10 件中 3 次品，取 2 件恰 1 次品？",
        approach: "超几何。",
        solution: "$P=\\dfrac{C_3^1C_7^1}{C_{10}^2}=\\dfrac{7}{15}$。",
      },
    ],
    commonMistakes: [
      {
        mistake: "不放回仍用二项分布",
        reason: "不放回用超几何。",
      },
      {
        mistake: "二项公式中 $p$ 与 $1-p$ 位置错",
        reason: "$k$ 次成功 $p^k$，$n-k$ 次失败 $(1-p)^{n-k}$。",
      },
    ],
  },
  "senior-xx3-c7-s5": {    summary: "理解正态分布 $N(\\mu,\\sigma^2)$ 的密度曲线性质、$3\\sigma$ 原则及标准正态分布，会查表求概率。",
    readingTimeMinutes: 16,
    concepts: [
      {
        name: "正态分布",
        definition: "若 $X\\sim N(\\mu,\\sigma^2)$，密度曲线关于 $x=\\mu$ 对称，$E(X)=\\mu$，$D(X)=\\sigma^2$；$\\mu=0,\\sigma=1$ 为标准正态。",
        intuition: "钟形曲线，中间高两边低，描述大量自然现象。",
        formula: "X\\sim N(\\mu,\\sigma^2)",
        example: "身高、测量误差常近似正态。",
      },
      {
        name: "3σ 原则",
        definition: "$P(\\mu-\\sigma<X<\\mu+\\sigma)\\approx0.6827$；$P(\\mu-2\\sigma<X<\\mu+2\\sigma)\\approx0.9545$；$P(\\mu-3\\sigma<X<\\mu+3\\sigma)\\approx0.9973$。",
        intuition: "绝大部分数据落在均值附近三个标准差内。",
        formula: "P(|X-\\mu|<3\\sigma)\\approx0.9973",
      },
    ],
    keyPoints: [
      "标准化：$Z=\\dfrac{X-\\mu}{\\sigma}\\sim N(0,1)$",
      "对称性：$P(X>a)=P(X<2\\mu-a)$",
      "查表求 $P(a<X<b)$",
    ],
    formulas: [
      "X\\sim N(\\mu,\\sigma^2)",
      "Z=\\dfrac{X-\\mu}{\\sigma}\\sim N(0,1)",
      "P(\\mu-3\\sigma<X<\\mu+3\\sigma)\\approx0.9973",
    ],
    typicalProblems: [
      {
        question: "$X\\sim N(100,16)$，求 $P(96<X<104)$。",
        approach: "标准化 $Z=\\dfrac{X-100}{4}$。",
        solution: "$P(-1<Z<1)\\approx0.6827$。",
      },
      {
        question: "正态曲线最高点对应什么？",
        approach: "密度曲线性质。",
        solution: "均值 $\\mu$ 处，概率密度最大。",
      },
    ],
    commonMistakes: [
      {
        mistake: "把 $\\sigma^2$ 当作标准差",
        reason: "$\\sigma$ 是标准差，$\\sigma^2$ 是方差。",
      },
      {
        mistake: "认为正态变量概率与 $x$ 成正比",
        reason: "概率是积分/查表，不是密度值本身。",
      },
    ],
  },
  "senior-xx3-c8-s1": {    summary: "理解两个变量的相关关系与散点图，掌握样本相关系数 $r$ 的计算与含义，区分相关与因果。",
    readingTimeMinutes: 15,
    concepts: [
      {
        name: "相关关系",
        definition: "两个变量之间，一个变量变化时另一个随之变化，但关系不确定（非函数关系）；可能线性相关或非线性相关。",
        intuition: "身高与体重“有关”但非一一对应。",
        example: "广告投入与销量常呈正相关。",
      },
      {
        name: "样本相关系数",
        definition: "$r=\\dfrac{\\sum(x_i-\\bar x)(y_i-\\bar y)}{\\sqrt{\\sum(x_i-\\bar x)^2\\sum(y_i-\\bar y)^2}}$，$|r|\\in[0,1]$；$|r|$ 越接近 1 线性相关越强。",
        intuition: "$r$ 接近 1 表示点云沿直线分布。",
        formula: "r=\\dfrac{\\sum(x_i-\\bar x)(y_i-\\bar y)}{\\sqrt{\\sum(x_i-\\bar x)^2\\sum(y_i-\\bar y)^2}}",
      },
    ],
    keyPoints: [
      "相关不等于因果",
      "散点图初步判断线性相关",
      "$r>0$ 正相关，$r<0$ 负相关",
    ],
    formulas: [
      "r=\\dfrac{\\sum(x_i-\\bar x)(y_i-\\bar y)}{\\sqrt{\\sum(x_i-\\bar x)^2\\sum(y_i-\\bar y)^2}}",
      "|r|\\in[0,1]",
      "r\\approx1 \\Rightarrow \\text{强线性相关}",
    ],
    typicalProblems: [
      {
        question: "散点图点从左下到右上分布，$r$ 符号？",
        approach: "正相关。",
        solution: "$r>0$。",
      },
      {
        question: "$r=0$ 说明什么？",
        approach: "无线性相关。",
        solution: "两变量无线性相关（可能有非线性相关）。",
      },
    ],
    commonMistakes: [
      {
        mistake: "相关强就断言因果",
        reason: "相关仅表示共变，因果需额外论证。",
      },
      {
        mistake: "$r=1$ 才说相关",
        reason: "$|r|$ 接近 1 即可说强相关。",
      },
    ],
  },
  "senior-xx3-c8-s2": {    summary: "掌握一元线性回归模型 $\\hat y=\\hat bx+\\hat a$ 的最小二乘估计，理解残差与 $R^2$，会进行简单预测。",
    readingTimeMinutes: 17,
    concepts: [
      {
        name: "最小二乘法",
        definition: "求 $\\hat b,\\hat a$ 使残差平方和 $\\sum(y_i-\\hat y_i)^2$ 最小；$\\hat b=\\dfrac{\\sum(x_i-\\bar x)(y_i-\\bar y)}{\\sum(x_i-\\bar x)^2}$，$\\hat a=\\bar y-\\hat b\\bar x$。",
        intuition: "找一条直线使各点到直线竖直距离平方和最小。",
        formula: "\\hat y=\\hat bx+\\hat a",
        example: "用历史数据拟合销量与广告费的直线。",
      },
      {
        name: "残差与 R²",
        definition: "残差 $e_i=y_i-\\hat y_i$；$R^2$ 越接近 1 拟合越好，表示解释变异比例。",
        intuition: "残差小说明拟合贴近数据。",
      },
    ],
    keyPoints: [
      "回归直线必过样本中心 $(\\bar x,\\bar y)$",
      "预测只在自变量观测范围内可靠（内插）",
      "残差图检验模型假设",
    ],
    formulas: [
      "\\hat b=\\dfrac{\\sum(x_i-\\bar x)(y_i-\\bar y)}{\\sum(x_i-\\bar x)^2}",
      "\\hat a=\\bar y-\\hat b\\bar x",
      "\\hat y=\\hat bx+\\hat a",
    ],
    typicalProblems: [
      {
        question: "已知 $\\bar x=2,\\bar y=5$，$\\hat b=2$，求 $\\hat a$。",
        approach: "$\\hat a=\\bar y-\\hat b\\bar x$。",
        solution: "$\\hat a=5-4=1$，$\\hat y=2x+1$。",
      },
      {
        question: "残差为正说明什么？",
        approach: "定义。",
        solution: "实际值 $y_i$ 高于预测值 $\\hat y_i$。",
      },
    ],
    commonMistakes: [
      {
        mistake: "回归方程中 $\\hat a,\\hat b$ 与理论 $a,b$ 混淆",
        reason: "带帽的是估计值。",
      },
      {
        mistake: "外推预测超出数据范围",
        reason: "外推不可靠。",
      },
    ],
  },
  "senior-xx3-c8-s3": {    summary: "理解 $2\\times2$ 列联表与卡方独立性检验 $\\chi^2$，掌握检验步骤，会判断两分类变量是否独立。",
    readingTimeMinutes: 16,
    concepts: [
      {
        name: "列联表",
        definition: "两个分类变量交叉分类的频数表；行合计、列合计与总合计。",
        intuition: "把数据按两个类别维度制表。",
        example: "性别×是否吸烟的频数表。",
      },
      {
        name: "独立性检验",
        definition: "$\\chi^2=\\sum\\dfrac{(O-E)^2}{E}$，其中 $E=\\dfrac{\\text{行合计}\\times\\text{列合计}}{\\text{总计}}$；$\\chi^2$ 越大越拒绝独立假设。",
        intuition: "观测与“独立时期望”差越大，越不独立。",
        formula: "\\chi^2=\\sum\\dfrac{(O-E)^2}{E}",
      },
    ],
    keyPoints: [
      "零假设 $H_0$：两变量独立",
      "期望频数 $E=\\dfrac{n_{i\\cdot}n_{\\cdot j}}{n}$",
      "小样本时检验可能不可靠",
    ],
    formulas: [
      "\\chi^2=\\sum\\dfrac{(O-E)^2}{E}",
      "E=\\dfrac{n_{i\\cdot}n_{\\cdot j}}{n}",
      "df=(r-1)(c-1)",
    ],
    typicalProblems: [
      {
        question: "2×2 列联表总计 100，某格观测 20，行合计 40、列合计 50，期望频数？",
        approach: "$E=40\\times50/100$。",
        solution: "$E=20$。",
      },
      {
        question: "$\\chi^2$ 很大说明什么？",
        approach: "与临界值比较。",
        solution: "拒绝独立假设，两变量可能有关联。",
      },
    ],
    commonMistakes: [
      {
        mistake: "期望频数用观测值代替",
        reason: "独立假设下 $E=\\dfrac{n_{i\\cdot}n_{\\cdot j}}{n}$。",
      },
      {
        mistake: "拒绝 $H_0$ 就证明因果",
        reason: "仅说明有关联，非因果关系。",
      },
    ],
  },
};

module.exports = { CONTENT_BODIES };
