const { body, def, prob, mistake } = require('../lib/body-helpers');

module.exports = {
  'uni-la-c1-s1': body(
    '掌握二阶、三阶行列式的定义、对角线法则与展开计算。',
    [
      def('二阶行列式', '$\\begin{vmatrix}a&b\\\\c&d\\end{vmatrix}=ad-bc$。', '主对角线乘积减副对角线乘积。', '$\\begin{vmatrix}1&2\\\\3&4\\end{vmatrix}=-2$。', '三阶以上不能用对角线法则。', '\\det\\begin{pmatrix}a&b\\\\c&d\\end{pmatrix}=ad-bc'),
      def('三阶行列式', '按第一行展开：$a_{11}M_{11}-a_{12}M_{12}+a_{13}M_{13}$，或萨鲁斯法则（仅三阶）。', '代数余子式展开。', '$\\begin{vmatrix}1&0&0\\\\0&2&0\\\\0&0&3\\end{vmatrix}=6$。', '萨鲁斯法则不能推广到四阶。'),
    ],
    ['展开按行（列）选零多的行', '符号 $(-1)^{i+j}$', '二阶、三阶是 n 阶特例'],
    [prob('计算 $\\begin{vmatrix}2&1\\\\-1&3\\end{vmatrix}$。', '公式 $ad-bc$。', '$6+1=7$。'), prob('计算 $\\begin{vmatrix}1&2&3\\\\0&1&4\\\\5&6&0\\end{vmatrix}$。', '按第一行展开或化零。', '按第三列展开较简，得 $-5\\cdot\\begin{vmatrix}2&3\\\\1&4\\end{vmatrix}+0=25$。')],
    [mistake('四阶用对角线法则', '仅三阶可用萨鲁斯'), mistake('余子式符号错', '$(-1)^{i+j}$')],
    { formulas: ['\\begin{vmatrix}a&b\\\\c&d\\end{vmatrix}=ad-bc', 'a_{ij}M_{ij}\\text{ 展开}'] },
  ),

  'uni-la-c1-s2': body(
    '掌握 n 阶行列式定义所需的排列、对换与逆序数概念。',
    [
      def('排列与逆序数', '$n$ 个不同自然数 $j_1j_2\\cdots j_n$ 的排列；逆序数 $\\tau(j_1\\cdots j_n)$ 为逆序对个数。', '排列描述下标顺序；逆序数决定符号。', '$\\tau(231)=2$。', '偶排列 $\\tau$ 为偶，奇排列 $\\tau$ 为奇。'),
      def('对换', '交换排列中两元素称为对换；对换改变排列奇偶性。', '任意排列可经对换化为标准排列。', '相邻对换与远距对换。', '对换次数奇偶性不变。'),
    ],
    ['标准排列 $12\\cdots n$ 逆序数为 0', '对换奇偶性：$(-1)^{\\text{对换次数}}$', '为 n 阶行列式定义铺垫'],
    [prob('求排列 41352 的逆序数。', '逐个统计逆序对。', '$\\tau=5$（奇排列）。'), prob('证明对换改变排列奇偶性。', '归纳或分析逆序数变化。', '对换使逆序数奇偶性改变。')],
    [mistake('逆序数与对换次数混淆', '逆序数是固有量'), mistake('认为任意排列逆序数相同', '不同排列一般不同')],
  ),

  'uni-la-c1-s3': body(
    '掌握 n 阶行列式的严格定义及按行（列）展开定理。',
    [
      def('n 阶行列式', '$D=\\sum_{j_1\\cdots j_n}(-1)^{\\tau(j_1\\cdots j_n)}a_{1j_1}\\cdots a_{nj_n}$；或归纳定义按第一行展开。', '所有排列项带符号求和。', '对角行列式 $=\\prod a_{ii}$。', '定义不依赖展开行选择（需证）。', 'D=\\sum_P \\text{sgn}(P)\\prod a_{i,p_i}'),
      def('按行展开', '$D=\\sum_{j=1}^n a_{ij}A_{ij}$，$A_{ij}=(-1)^{i+j}M_{ij}$ 为代数余子式。', '降阶计算。', '四阶行列式按行展开降为三阶。', '必须整行（列）展开。'),
    ],
    ['异变零：行倍加不改变行列式', '某行全零则 $D=0$', '三角行列式 $=$ 对角线乘积'],
    [prob('用定义或展开计算 $\\begin{vmatrix}1&0&0&0\\\\2&3&0&0\\\\4&5&6&0\\\\7&8&9&1\\end{vmatrix}$。', '下三角行列式。', '$D=1\\cdot 3\\cdot 6\\cdot 1=18$。'), prob('按第二列展开 $\\begin{vmatrix}0&1&2\\\\3&0&1\\\\2&1&0\\end{vmatrix}$。', '选有 0 的列。', '计算得 $3$。')],
    [mistake('只展开部分元素', '必须整行或整列'), mistake('代数余子式符号错', '$A_{ij}=(-1)^{i+j}M_{ij}$')],
    { difficultyHint: 5 },
  ),

  'uni-la-c1-s4': body(
    '掌握行列式的性质：转置、行交换、倍加、数乘行及拆分。',
    [
      def('基本性质', '$D^T=D$；交换两行变号；某行全零则 $D=0$；行倍加不变；某行公因子可提出。', '行变换与列变换对称。', '上三角化求值。', '行倍加不改变行列式是化简关键。'),
      def('推论', '两行成比例则 $D=0$；$|AB|=|A||B|$（方阵）。', '线性相关行导致行列式为零。', '$|2A|=2^n|A|$（$n$ 阶）。', '乘法公式需方阵。', '|AB|=|A||B|'),
    ],
    ['化三角形：倍加消元', '提取公因子', '拆行（列）仅当便于计算'],
    [prob('计算 $\\begin{vmatrix}1&1&1\\\\1&2&3\\\\1&4&9\\end{vmatrix}$（范德蒙德型）。', '行倍加消元。', '化为上三角得 $2$。'), prob('已知 $|A|=2$，求 $|2A|$（$A$ 为三阶）。', '$|2A|=2^3|A|=16$。', '$16$。')],
    [mistake('行倍加时忘记不改变行列式', '与矩阵秩变换混淆'), mistake('$|A+B|\\neq|A|+|B|$', '无此公式')],
    { difficultyHint: 5, formulas: ['|AB|=|A||B|', '|kA|=k^n|A|'] },
  ),

  'uni-la-c1-s5': body(
    '熟练运用按行（列）展开、范德蒙德行列式及递推计算。',
    [
      def('范德蒙德行列式', '$V_n=\\begin{vmatrix}1&1&\\cdots&1\\\\x_1&x_2&\\cdots&x_n\\\\\\vdots&\\vdots&\\ddots&\\vdots\\\\x_1^{n-1}&\\cdots&x_n^{n-1}\\end{vmatrix}=\\prod_{1\\leq i<j\\leq n}(x_j-x_i)$。', '节点不同时非零。', '$V_3=(x_2-x_1)(x_3-x_1)(x_3-x_2)$。', '两节点相等则 $V_n=0$。', 'V_n=\\prod_{i<j}(x_j-x_i)'),
      def('递推法', '按行展开建立 $D_n$ 与 $D_{n-1}$ 关系。', '三对角、爪型行列式常用。', '$D_n=aD_{n-1}+bD_{n-2}$。', '需正确建立递推。'),
    ],
    ['选零多的行（列）展开', '先化简再展开', '范德蒙德识别'],
    [prob('计算 $\\begin{vmatrix}1&1&1\\\\a&b&c\\\\a^2&b^2&c^2\\end{vmatrix}$。', '范德蒙德。', '$(b-a)(c-a)(c-b)$。'), prob('计算三对角 $\\begin{vmatrix}2&1&0\\\\1&2&1\\\\0&1&2\\end{vmatrix}$。', '按第一行展开递推。', '$D_3=2D_2-D_1=4$。')],
    [mistake('范德蒙德公式顺序错', '$x_j-x_i$ 且 $i<j$'), mistake('递推初值错', '$D_1,D_2$ 需正确')],
    { formulas: ['V_n=\\prod_{i<j}(x_j-x_i)'] },
  ),

  'uni-la-c2-s1': body(
    '掌握矩阵概念、矩阵与线性方程组的关系及矩阵表示。',
    [
      def('矩阵', '由 $m\\times n$ 个数排成 $m$ 行 $n$ 列的数表 $A=(a_{ij})$；同型矩阵可加减。', '线性方程组、变换的紧凑表示。', '系数矩阵与增广矩阵。', '矩阵乘法不满足交换律。'),
      def('方程组矩阵形式', '$A\\mathbf x=\\mathbf b$，$\\mathbf x=(x_1,\\ldots,x_n)^T$。', '解向量满足线性组合。', '$\\begin{cases}x+y=1\\\\x-y=0\\end{cases}$ 的 $A=\\begin{pmatrix}1&1\\\\1&-1\\end{pmatrix}$。', '列数须等于未知数个数。'),
    ],
    ['零矩阵、单位矩阵 $E$', '矩阵与行列式不同（方阵才有行列式）', '增广矩阵 $(A|\\mathbf b)$ 用于求解'],
    [prob('写出方程组 $\\begin{cases}2x-y=3\\\\x+3y=1\\end{cases}$ 的矩阵形式。', '$A\\mathbf x=\\mathbf b$。', '$\\begin{pmatrix}2&-1\\\\1&3\\end{pmatrix}\\begin{pmatrix}x\\\\y\\end{pmatrix}=\\begin{pmatrix}3\\\\1\\end{pmatrix}$。'), prob('设 $A=\\begin{pmatrix}1&2\\\\3&4\\end{pmatrix}$，求 $2A-A^T$。', '数乘与转置。', '$\\begin{pmatrix}1&-1\\\\-1&1\\end{pmatrix}$。')],
    [mistake('矩阵乘法写错维度', '$A_{m\\times n}B_{n\\times p}$'), mistake('把矩阵当行列式运算', '概念不同')],
  ),

  'uni-la-c2-s2': body(
    '掌握矩阵的加法、数乘、乘法、转置及运算律。',
    [
      def('矩阵乘法', '$C=AB$，$c_{ij}=\\sum_k a_{ik}b_{kj}$；$A_{m\\times n}B_{n\\times p}=C_{m\\times p}$。', '左列数=右行数。', '$\\begin{pmatrix}1&0\\\\0&1\\end{pmatrix}A=A$。', '一般 $AB\\neq BA$。', 'c_{ij}=\\sum_k a_{ik}b_{kj}'),
      def('转置', '$(A^T)_{ij}=a_{ji}$；$(AB)^T=B^TA^T$。', '行列互换。', '对称矩阵 $A^T=A$。', '转置与逆可交换（可逆时）。'),
    ],
    ['结合律 $(AB)C=A(BC)$', '分配律', '数乘与乘法可交换'],
    [prob('计算 $AB$，$A=\\begin{pmatrix}1&2\\\\0&1\\end{pmatrix},\\ B=\\begin{pmatrix}1&1\\\\1&0\\end{pmatrix}$。', '按定义。', '$AB=\\begin{pmatrix}3&1\\\\1&0\\end{pmatrix}$。'), prob('验证 $(AB)^T=B^TA^T$。', '取具体矩阵。', '两边计算相等。')],
    [mistake('维度不匹配仍相乘', '检查内维'), mistake('$(AB)^{-1}=A^{-1}B^{-1}$', '应为 $B^{-1}A^{-1}$')],
    { formulas: ['(AB)^T=B^TA^T', '(AB)C=A(BC)'] },
  ),

  'uni-la-c2-s3': body(
    '掌握逆矩阵定义、性质及用伴随矩阵、初等变换求逆。',
    [
      def('逆矩阵', '若 $AB=BA=E$，则 $B=A^{-1}$ 存在；$A$ 可逆 $\\Leftrightarrow |A|\\neq 0$。', '方阵的"倒数"。', '$\\begin{pmatrix}2&0\\\\0&3\\end{pmatrix}^{-1}=\\begin{pmatrix}1/2&0\\\\0&1/3\\end{pmatrix}$。', '非方阵无逆矩阵。', 'AA^{-1}=A^{-1}A=E'),
      def('伴随求逆', '$A^{-1}=\\frac1{|A|}A^*$，$A^*$ 为伴随（代数余子式转置）。', '二阶公式直接。', '三阶以上计算量大。', '$|A|=0$ 不可逆。', 'A^{-1}=\\frac1{|A|}A^*'),
    ],
    ['$(AB)^{-1}=B^{-1}A^{-1}$', '初等行变换 $(A|E)\\to(E|A^{-1})$', '可逆等价于满秩（方阵）'],
    [prob('求 $A=\\begin{pmatrix}1&2\\\\3&4\\end{pmatrix}$ 的逆。', '二阶公式或伴随。', '$A^{-1}=\\begin{pmatrix}-2&1\\\\3/2&-1/2\\end{pmatrix}$。'), prob('判断 $A=\\begin{pmatrix}1&2\\\\2&4\\end{pmatrix}$ 是否可逆。', '$|A|=0$。', '不可逆。')],
    [mistake('不可逆矩阵求逆', '先判 $|A|\\neq 0$'), mistake('$(A+B)^{-1}=A^{-1}+B^{-1}$', '一般不成立')],
    { difficultyHint: 5, formulas: ['A^{-1}=\\frac1{|A|}A^*', '(AB)^{-1}=B^{-1}A^{-1}'] },
  ),

  'uni-la-c2-s4': body(
    '掌握矩阵分块运算及分块求逆（对角块、三角块）。',
    [
      def('分块矩阵', '将矩阵划分为子块，加法对应块相加；乘法按块乘法（维数匹配）。', '大矩阵分块简化运算。', '$\\begin{pmatrix}A&0\\\\0&B\\end{pmatrix}^{-1}=\\begin{pmatrix}A^{-1}&0\\\\0&B^{-1}\\end{pmatrix}$。', '块乘法维数须匹配。'),
      def('分块求逆', '对角块矩阵逆为各块逆；$\\begin{pmatrix}A&C\\\\0&B\\end{pmatrix}^{-1}=\\begin{pmatrix}A^{-1}&-A^{-1}CB^{-1}\\\\0&B^{-1}\\end{pmatrix}$。', '上三角块逆公式。', '分块对角阵求逆。', '公式需块可逆。'),
    ],
    ['分块转置：块转置且转置', '分块用于理论证明', '稀疏结构利用分块'],
    [prob('设 $A=\\begin{pmatrix}E&0\\\\C&D\\end{pmatrix}$（$E,D$ 可逆），求 $A^{-1}$。', '分块公式。', '$A^{-1}=\\begin{pmatrix}E&0\\\\-D^{-1}CE&D^{-1}\\end{pmatrix}$。'), prob('计算 $\\begin{pmatrix}1&0&2\\\\0&1&0\\\\3&0&1\\end{pmatrix}\\begin{pmatrix}1&1\\\\0&1\\\\1&0\\end{pmatrix}$ 的分块乘法。', '按块划分。', '按块乘法规则计算。')],
    [mistake('分块乘法维数不匹配', '左块列=右块行'), mistake('非对角块直接用对角公式', '用正确分块逆公式')],
    { formulas: ['\\begin{pmatrix}A&0\\\\0&B\\end{pmatrix}^{-1}=\\begin{pmatrix}A^{-1}&0\\\\0&B^{-1}\\end{pmatrix}'] },
  ),

  'uni-la-c3-s1': body(
    '掌握矩阵的初等变换、初等矩阵及标准形（行阶梯、行最简）。',
    [
      def('初等变换', '交换两行、某行乘非零常数、某行倍加另一行；列变换类似。', '解方程组、求秩、求逆的核心工具。', '高斯消元。', '变换不改变方程组解集（行变换）。'),
      def('初等矩阵', '单位阵经一次初等变换得到；左乘 $A$=对 $A$ 作行变换，右乘=列变换。', '变换的矩阵表示。', '$E_{ij}$ 交换行。', '初等矩阵均可逆。'),
    ],
    ['行最简形：主元为 1，主元列其余为 0', '等价标准形不唯一（阶梯形）但秩相同', '$(A|E)\\to(E|A^{-1})$'],
    [prob('用初等变换化 $\\begin{pmatrix}1&2&3\\\\2&4&6\\\\1&1&1\\end{pmatrix}$ 为行阶梯形。', '倍加消元。', '第二行全零，第三行主元。'), prob('求初等矩阵 $E$ 使 $EA$ 交换 $A$ 第一、二行。', '$E=E_{12}$。', '$E=\\begin{pmatrix}0&1&0\\\\1&0&0\\\\0&0&1\\end{pmatrix}$。')],
    [mistake('行变换用于行列式时忘记变号/提因子', '交换行变号'), mistake('混淆行最简与阶梯形', '最简要求主元上方也为 0')],
  ),

  'uni-la-c3-s2': body(
    '掌握矩阵秩的定义、初等变换求秩及秩的性质。',
    [
      def('矩阵的秩', '$R(A)$=行秩=列秩=非零子式的最高阶数；行阶梯形主元个数。', '线性无关行（列）的最大个数。', '$R\\begin{pmatrix}1&2\\\\2&4\\end{pmatrix}=1$。', '零矩阵秩为 0。', 'R(A)=\\text{行阶梯形主元个数}'),
      def('秩的性质', '$R(A)=R(A^T)$；$R(AB)\\leq\\min(R(A),R(B))$；$P,Q$ 可逆则 $R(PAQ)=R(A)$。', '初等变换不改变秩。', '满秩方阵可逆。', '秩不等式取等需额外条件。'),
    ],
    ['求秩：初等行变换化阶梯形', '秩=主元个数', '与解的结构密切相关'],
    [prob('求 $A=\\begin{pmatrix}1&2&3\\\\2&4&6\\\\1&1&1\\end{pmatrix}$ 的秩。', '行倍加。', '$R(A)=2$。'), prob('设 $A$ 三阶，$R(A)=2$，$|A|$ 是否为零？', '秩小于阶则行列式为零。', '$|A|=0$。')],
    [mistake('秩=行数或列数', '需看主元个数'), mistake('$R(A+B)\\leq R(A)+R(B)$ 当等号', '一般严格小于')],
    { difficultyHint: 5, formulas: ['R(A)=R(A^T)', 'R(AB)\\leq\\min(R(A),R(B))'] },
  ),

  'uni-la-c3-s3': body(
    '掌握线性方程组解的判定（秩）及高斯消元法求解。',
    [
      def('解的判定', '设 $R(A)=r,\\ R(A|\\mathbf b)=\\bar r$：$r=\\bar r=n$ 唯一解；$r=\\bar r<n$ 无穷解；$r<\\bar r$ 无解。', '秩比较是核心。', '$n=2,r=\\bar r=2$ 唯一解。', '增广矩阵秩需一并计算。', 'r=\\bar r=n\\Leftrightarrow\\text{ 唯一解}'),
      def('高斯消元', '对 $(A|\\mathbf b)$ 行变换化为行最简形，回代或继续化为最简形读解。', '系统化求解。', '自由未知量个数 $=n-r$。', '数值计算注意选主元。'),
    ],
    ['齐次 $A\\mathbf x=\\mathbf 0$ 总有零解', '非齐次无解 $\\Leftrightarrow$ $\\mathbf b$ 不在列空间', '克拉默法则：$n$ 元 $n$ 方程且 $|A|\\neq 0$'],
    [prob('讨论 $\\begin{cases}x+y+z=1\\\\x+2y+3z=2\\\\2x+3y+4z=3\\end{cases}$ 的解。', '化增广矩阵。', '$R(A)=R(A|\\mathbf b)=2<3$，无穷解，1 个自由未知量。'), prob('用克拉默法则解 $\\begin{cases}2x-y=3\\\\x+y=1\\end{cases}$。', '$|A|=3\\neq 0$。', '$x=4/3,\\ y=-1/3$。')],
    [mistake('只算 $R(A)$ 不算 $R(A|\\mathbf b)$', '需比较两者'), mistake('无穷解只求一个特解', '需通解=特解+齐次通解')],
    { formulas: ['r=\\bar r=n\\Leftrightarrow\\text{ 唯一解}', 'r=\\bar r<n\\Leftrightarrow\\text{ 无穷解}'] },
  ),

  'uni-la-c4-s1': body(
    '掌握向量、向量组、线性组合及向量组等价。',
    [
      def('线性组合', '$\\mathbf\\beta=k_1\\mathbf\\alpha_1+\\cdots+k_m\\mathbf\\alpha_m$；若存在 $k_i$ 使成立，则 $\\mathbf\\beta$ 可由该组线性表示。', '向量组的"混合"。', '$\\mathbf\\beta=(3,1)=2(1,0)+(1,1)$。', '零向量可由任意组表示（系数全零）。'),
      def('向量组等价', '两组可互相线性表示则等价；等价 $\\Leftrightarrow$ 秩相同且一组可由另一组表示。', '生成相同子空间。', '标准基与任意基等价。', '等价不意味着向量个数相同。'),
    ],
    ['线性表示 $\\Leftrightarrow$ 方程组 $A\\mathbf x=\\mathbf\\beta$ 有解', '极大无关组不唯一但秩相同', '几何：共面、共线'],
    [prob('判断 $\\mathbf\\beta=(5,4,3)$ 能否由 $\\mathbf\\alpha_1=(1,1,0),\\ \\mathbf\\alpha_2=(1,0,1),\\ \\mathbf\\alpha_3=(0,1,1)$ 表示。', '解 $x_1\\mathbf\\alpha_1+x_2\\mathbf\\alpha_2+x_3\\mathbf\\alpha_3=\\mathbf\\beta$。', '方程组有解，可以表示。'), prob('说明等价向量组秩相等。', '互相表示则列空间相同。', '秩=生成空间的维数。')],
    [mistake('线性组合系数唯一', '可能不唯一'), mistake('向量个数不同不能等价', '可以，如基与扩展组')],
  ),

  'uni-la-c4-s2': body(
    '掌握线性相关、线性无关的定义与判定（秩、行列式）。',
    [
      def('线性相关', '存在不全为零的 $k_1,\\ldots,k_m$ 使 $k_1\\mathbf\\alpha_1+\\cdots+k_m\\mathbf\\alpha_m=\\mathbf 0$。', '至少一个向量是其余的组合。', '含零向量的组必相关。', '单个非零向量无关。'),
      def('判定', 'm 个 n 维向量（$m\\leq n$）组成矩阵 $A$，列相关 $\\Leftrightarrow R(A)<m$；$m=n$ 时相关 $\\Leftrightarrow |A|=0$。', '秩与行列式判定。', '三维中两向量相关 $\\Leftrightarrow$ 共线。', '部分相关则整体相关；整体无关则部分无关。'),
    ],
    ['无关组延长后仍无关（在未增加依赖时）', '相关组缩短后可能无关', '几何：共线、共面'],
    [prob('判断 $\\mathbf\\alpha_1=(1,2,3),\\ \\mathbf\\alpha_2=(2,4,6),\\ \\mathbf\\alpha_3=(1,0,1)$ 是否相关。', '$\\mathbf\\alpha_2=2\\mathbf\\alpha_1$。', '相关。'), prob('证明 $n+1$ 个 $n$ 维向量必线性相关。', '秩不超过 $n$。', '组秩 $\\leq n$ 小于向量个数。')],
    [mistake('两向量成比例仍判无关', '成比例则相关'), mistake('部分无关推整体无关', '需全部检验')],
    { difficultyHint: 5 },
  ),

  'uni-la-c4-s3': body(
    '掌握极大无关组、向量组的秩及其求法。',
    [
      def('极大无关组', '部分组无关且任意增加组内向量都相关；向量组的秩=极大无关组所含向量个数。', '最"精简"的生成集。', '$(1,0,0),(0,1,0)$ 是 $\\mathbb{R}^3$ 中一组的极大无关组。', '不唯一但秩唯一。'),
      def('求法', '将向量组排成矩阵按列（或行）化行最简形，主元列对应原向量构成极大无关组。', '初等变换不改变列空间秩。', '四向量组求秩。', '行最简形主元位置对应原列。'),
    ],
    ['秩=极大无关组向量个数', '等价向量组秩相等', '基是极大无关组'],
    [prob('求向量组 $\\mathbf\\alpha_1=(1,1,0),\\ \\mathbf\\alpha_2=(1,0,1),\\ \\mathbf\\alpha_3=(0,1,1),\\ \\mathbf\\alpha_4=(2,1,1)$ 的秩及极大无关组。', '列排矩阵化简。', '秩 3，如 $\\mathbf\\alpha_1,\\mathbf\\alpha_2,\\mathbf\\alpha_3$。'), prob('说明向量组秩不超过向量个数和维数。', '$R\\leq\\min(m,n)$。', '矩阵秩的基本界。')],
    [mistake('极大无关组向量个数错', '应等于秩'), mistake('非主元列一定可删', '需看具体依赖')],
    { formulas: ['R(\\mathbf\\alpha_1,\\ldots,\\mathbf\\alpha_m)\\leq\\min(m,n)'] },
  ),

  'uni-la-c4-s4': body(
    '了解向量空间、子空间及基、维数的概念（与 R^n 联系）。',
    [
      def('向量空间', '对加法和数乘封闭的集合（如 $\\mathbb{R}^n$）；子空间是含零且对运算封闭的子集。', '线性结构的载体。', '$\\mathbb{R}^3$ 中过原点的平面是子空间。', '不过原点的平面不是子空间。'),
      def('基与维数', '子空间 $V$ 的基是 $V$ 中极大无关组；维数 $\\dim V$=基中向量个数。', '坐标化依赖基。', '$\\mathbb{R}^3$ 维数为 3。', '基不唯一，维数唯一。', '\\dim V=\\text{基向量个数}'),
    ],
    ['$\\dim V\\leq n$（$V\\subset\\mathbb{R}^n$）', '子空间交与和：$\\dim(V_1+V_2)+\\dim(V_1\\cap V_2)=\\dim V_1+\\dim V_2$', '行空间、列空间、零空间'],
    [prob('证明 $W=\\{(x,y,z):x+y+z=0\\}$ 是 $\\mathbb{R}^3$ 的子空间并求维数。', '验证封闭性；找基。', '维数 2，基如 $(1,-1,0),(1,0,-1)$。'), prob('说明 $\\mathbb{R}^2$ 中 $(1,0),(0,1)$ 是基。', '无关且任意向量可表示。', '是标准基。')],
    [mistake('不过原点的集合作子空间', '须含零向量'), mistake('维数=向量个数', '须无关')],
  ),

  'uni-la-c4-s5': body(
    '掌握齐次与非齐次线性方程组解的结构定理。',
    [
      def('齐次通解', '$A\\mathbf x=\\mathbf 0$，$R(A)=r$，基础解系含 $n-r$ 个解；通解 $\\mathbf x=k_1\\mathbf\\xi_1+\\cdots+k_{n-r}\\mathbf\\xi_{n-r}$。', '解空间维数 $=n-r$。', '$n=3,r=1$ 则基础解系 2 个向量。', '基础解系不唯一但个数固定。'),
      def('非齐次通解', '$\\mathbf x=\\mathbf\\eta+k_1\\mathbf\\xi_1+\\cdots$，$\\mathbf\\eta$ 为特解，$\\mathbf\\xi_i$ 为齐次基础解系。', '特解+齐次通解。', '无穷解时自由未知量赋值得特解。', '特解不唯一但差在齐次解中。'),
    ],
    ['求基础解系：行最简形读自由未知量', '解空间是 $A$ 的零空间', '非齐次有解时结构定理成立'],
    [prob('求 $\\begin{cases}x_1+x_2+x_3=0\\\\x_1+2x_2+3x_3=0\\end{cases}$ 的基础解系。', '化系数矩阵。', '$R=2,n=3$，基础解系 1 个向量如 $(1,-2,1)^T$。'), prob('非齐次 $\\begin{cases}x+y=1\\\\x-y=0\\end{cases}$ 的通解。', '唯一解即特解。', '$\\mathbf x=(1/2,1/2)^T$。')],
    [mistake('基础解系向量个数错', '应为 $n-r$'), mistake('非齐次通解缺齐次部分', '需加基础解系')],
    { formulas: ['\\dim N(A)=n-R(A)', '\\mathbf x=\\mathbf\\eta+\\sum k_i\\mathbf\\xi_i'] },
  ),

  'uni-la-c5-s1': body(
    '掌握向量的内积、长度、正交及施密特正交化。',
    [
      def('内积', '$\\mathbb{R}^n$ 中 $\\mathbf\\alpha\\cdot\\mathbf\\beta=\\sum a_i b_i$；$|\\mathbf\\alpha|=\\sqrt{\\mathbf\\alpha\\cdot\\mathbf\\alpha}$；正交 $\\mathbf\\alpha\\cdot\\mathbf\\beta=0$。', '长度与夹角基础。', '$(1,0)\\cdot(0,1)=0$ 正交。', '零向量与任意向量正交。', '|\\mathbf\\alpha|^2=\\mathbf\\alpha\\cdot\\mathbf\\alpha'),
      def('施密特正交化', '将无关组 $\\mathbf\\alpha_1,\\ldots,\\mathbf\\alpha_m$ 化为正交组 $\\mathbf\\beta_1,\\ldots,\\mathbf\\beta_m$：$\\mathbf\\beta_k=\\mathbf\\alpha_k-\\sum_{j=1}^{k-1}\\frac{\\mathbf\\alpha_k\\cdot\\mathbf\\beta_j}{\\mathbf\\beta_j\\cdot\\mathbf\\beta_j}\\mathbf\\beta_j$。', '正交化再单位化得标准正交基。', '对 $(1,1,0),(1,0,1)$ 正交化。', '依赖顺序。'),
    ],
    ['柯西-施瓦茨不等式 $|\\mathbf\\alpha\\cdot\\mathbf\\beta|\\leq|\\mathbf\\alpha||\\mathbf\\beta|$', '正交向量组无关', '标准正交基简化计算'],
    [prob('将 $\\mathbf\\alpha_1=(1,1,1),\\ \\mathbf\\alpha_2=(1,1,0),\\ \\mathbf\\alpha_3=(1,0,0)$ 施密特正交化。', '逐步公式。', '得正交组如 $(1,1,1),(0,0,-3),(1,-1,0)$（未单位化）。'), prob('求 $(3,4)$ 的长度。', '$|\\mathbf\\alpha|=5$。', '$5$。')],
    [mistake('正交化后未单位化当标准正交基', '需再除长度'), mistake('施密特顺序不同结果不同', '都正交但向量不同')],
    { formulas: ['\\mathbf\\alpha\\cdot\\mathbf\\beta=\\sum a_i b_i', '\\mathbf\\beta_k=\\mathbf\\alpha_k-\\sum\\frac{\\mathbf\\alpha_k\\cdot\\mathbf\\beta_j}{\\|\\mathbf\\beta_j\\|^2}\\mathbf\\beta_j'] },
  ),

  'uni-la-c5-s2': body(
    '掌握方阵特征值、特征向量的定义及求法。',
    [
      def('特征值与特征向量', '若 $A\\mathbf x=\\lambda\\mathbf x$（$\\mathbf x\\neq\\mathbf 0$），则 $\\lambda$ 为特征值，$\\mathbf x$ 为特征向量。', '变换方向不变的向量。', '$A=\\begin{pmatrix}2&0\\\\0&3\\end{pmatrix}$ 特征值 2,3。', '特征向量非零；特征值满足 $|A-\\lambda E|=0$。', 'A\\mathbf x=\\lambda\\mathbf x'),
      def('特征多项式', '$|A-\\lambda E|=0$ 的 $n$ 个根（重数计）为特征值。', '解特征方程。', '三阶矩阵特征多项式三次。', '复特征值成对（实矩阵）。', '|A-\\lambda E|=0'),
    ],
    ['不同特征值对应特征向量无关', '求特征向量：解 $(A-\\lambda E)\\mathbf x=\\mathbf 0$', '迹=特征值之和，行列式=积'],
    [prob('求 $A=\\begin{pmatrix}1&2\\\\2&1\\end{pmatrix}$ 的特征值与特征向量。', '特征方程 $\\lambda^2-2\\lambda-3=0$。', '$\\lambda=3,-1$；对应特征向量 $(1,1)^T,(1,-1)^T$。'), prob('已知 $\\lambda=2$ 是 $A$ 的特征值，$|A|=6$，三阶矩阵另一特征值积？', '积=6，含因子2。', '需完整特征方程。')],
    [mistake('特征向量求零解', '$\\mathbf x\\neq\\mathbf 0$'), mistake('特征值重数与无关特征向量个数混淆', '几何重数 $\\leq$ 代数重数')],
    { difficultyHint: 5, formulas: ['|A-\\lambda E|=0', 'A\\mathbf x=\\lambda\\mathbf x'] },
  ),

  'uni-la-c5-s3': body(
    '掌握相似矩阵定义、性质及相似对角化的条件。',
    [
      def('相似', '若存在可逆 $P$ 使 $P^{-1}AP=B$，则 $A\\sim B$；相似矩阵有相同特征值、秩、行列式。', '同一线性变换不同基下的矩阵。', '对角阵与可对角化矩阵相似。', '相似不改变特征值。', 'P^{-1}AP=B'),
      def('相似对角化', '$A$ 与对角阵 $\\Lambda$ 相似 $\\Leftrightarrow$ $A$ 有 $n$ 个线性无关特征向量 $\\Leftrightarrow$ 每个特征值几何重数=代数重数。', '对角化简化矩阵幂。', '$A=P\\Lambda P^{-1}$，$A^k=P\\Lambda^k P^{-1}$。', '不可对角化如 $\\begin{pmatrix}1&1\\\\0&1\\end{pmatrix}$。'),
    ],
    ['求 $P$：特征向量为列', '相似是等价关系', '实对称矩阵必可正交对角化'],
    [prob('判断 $\\begin{pmatrix}1&1\\\\0&1\\end{pmatrix}$ 是否可对角化。', '特征值 1 重数 2，无关特征向量 1 个。', '不可对角化。'), prob('若 $A\\sim B$ 且 $\\lambda$ 是 $A$ 的特征值，$B$ 的特征值？', '相似保特征值。', '也是 $\\lambda$。')],
    [mistake('有 $n$ 个特征值就可对角化', '需无关特征向量 $n$ 个'), mistake('相似矩阵相同', '是 $P^{-1}AP$')],
    { formulas: ['P^{-1}AP=\\Lambda', 'A=P\\Lambda P^{-1}'] },
  ),

  'uni-la-c5-s4': body(
    '掌握实对称矩阵的特征值性质及正交对角化。',
    [
      def('实对称矩阵性质', '$A^T=A$ 则特征值全为实数；不同特征值对应的特征向量正交。', '谱定理保证正交基。', '$A=\\begin{pmatrix}1&2\\\\2&1\\end{pmatrix}$ 对称。', '非对称矩阵特征向量不一定正交。'),
      def('正交对角化', '实对称 $A$ 存在正交 $Q$ 使 $Q^TAQ=\\Lambda$；步骤：求特征值→求特征向量→正交化→单位化。', '$Q^{-1}=Q^T$。', '对称矩阵必可正交对角化。', '$Q$ 列是标准正交特征向量。', 'Q^TAQ=\\Lambda'),
    ],
    ['正交矩阵 $Q^TQ=E$', '对称矩阵必可对角化', '应用：二次型化标准形'],
    [prob('正交对角化 $A=\\begin{pmatrix}2&1\\\\1&2\\end{pmatrix}$。', '特征值 3,1。', '$Q=\\frac1{\\sqrt2}\\begin{pmatrix}1&1\\\\1&-1\\end{pmatrix}$。'), prob('证明对称矩阵不同特征值的特征向量正交。', '设 $A\\mathbf x=\\lambda\\mathbf x,\\ A\\mathbf y=\\mu\\mathbf y$。', '$\\lambda\\mathbf x^T\\mathbf y=\\mu\\mathbf x^T\\mathbf y$，$\\lambda\\neq\\mu$ 则正交。')],
    [mistake('未正交化就拼 $Q$', '需施密特+单位化'), mistake('认为所有矩阵可正交对角化', '仅实对称')],
    { difficultyHint: 5, formulas: ['Q^TAQ=\\Lambda,\\ Q^TQ=E', 'A^T=A\\Rightarrow\\lambda\\in\\mathbb{R}'] },
  ),

  'uni-la-c5-s5': body(
    '掌握二次型及其矩阵表示、合同变换与标准形。',
    [
      def('二次型', '$f(\\mathbf x)=\\mathbf x^TA\\mathbf x=\\sum_{i,j}a_{ij}x_ix_j$（$A$ 对称）；线性变换 $\\mathbf x=C\\mathbf y$ 得 $f=\\mathbf y^TB\\mathbf y$，$B=C^TAC$（合同）。', '齐次二次多项式。', '$f=x^2+2xy+y^2=(x+y)^2$。', '$A$ 可非唯一但秩相同。', 'f=\\mathbf x^TA\\mathbf x'),
      def('标准形', '只含平方项 $d_1y_1^2+\\cdots+d_ny_n^2$；正惯性指数=标准形中正系数个数（合同不变）。', '化简二次型。', '配方法、正交变换法。', '负惯性指数类似。'),
    ],
    ['秩=非零系数个数（标准形）', '合同变换保惯性指数', '二次型分类：正定、负定、不定'],
    [prob('写出 $f=x^2+4xy+y^2$ 的矩阵。', '对称矩阵，对角为平方系数，交叉系数折半。', '$A=\\begin{pmatrix}1&2\\\\2&1\\end{pmatrix}$。'), prob('用正交变换化 $f=x_1^2+x_2^2-2x_1x_2$ 为标准形。', '求 $A$ 特征值。', '$\\lambda=0,2$，标准形 $2y_2^2$。')],
    [mistake('二次型矩阵不对称', '交叉项系数折半放两边'), mistake('标准形系数=特征值（正交变换）', '配方法系数不一定')],
    { difficultyHint: 5, formulas: ['f=\\mathbf x^TA\\mathbf x', 'B=C^TAC'] },
  ),

  'uni-la-c5-s6': body(
    '掌握配方法化二次型为标准形及换元技巧。',
    [
      def('配方法', '逐步凑完全平方：$f=\\sum d_i(\\text{线性式})^2+\\cdots$；对含 $x_1$ 的项配方，再对剩余变量配方。', '代数配方，不需求特征值。', '$f=x^2+2xy+y^2=(x+y)^2$。', '交叉项需配方消去。'),
      def('换元', '$\\begin{cases}x_1=y_1\\\\x_2=y_2+ky_1\\end{cases}$ 使 $x_1x_2$ 项消失；保证变换可逆（$C$ 可逆）。', '配方即线性可逆变换。', '拉格朗日配方法。', '不可逆换元非法。'),
    ],
    ['配方后读正负惯性指数', '与矩阵合同变换对应', '规范形系数通常取 $\\pm 1,0$'],
    [prob('用配方法化 $f=x_1^2+2x_1x_2+2x_2^2+2x_2x_3+x_3^2$。', '逐变量配方。', '得三个平方项之和（具体系数配方得出）。'), prob('配方化 $f=x^2-4xy+5y^2$ 并判正定。', '$f=(x-2y)^2+y^2$。', '正定（两平方项系数正）。')],
    [mistake('配方时交叉项系数处理错', '折半或配方系数'), mistake('配方后惯性指数数错', '数正负平方项')],
    { formulas: ['f=\\sum d_i z_i^2\\text{（标准形）}'] },
  ),

  'uni-la-c5-s7': body(
    '掌握正定、负定二次型的定义及顺序主子式判别法。',
    [
      def('正定', '对任意 $\\mathbf x\\neq\\mathbf 0$，$f(\\mathbf x)=\\mathbf x^TA\\mathbf x>0$；等价于 $A$ 的特征值全正、顺序主子式全正。', '图形为"碗形"。', '$f=x^2+y^2$ 正定。', '$f=x^2$ 在 $\\mathbb{R}^2$ 半正定非正定。'),
      def('顺序主子式', '$\\Delta_1=a_{11},\\ \\Delta_2=\\begin{vmatrix}a_{11}&a_{12}\\\\a_{21}&a_{22}\\end{vmatrix},\\ \\ldots$ 全 $>0$ 则正定（对称 $A$）。', '西尔维斯特准则。', '三阶对称阵逐阶主子式。', '负定：$(-1)^k\\Delta_k>0$。', '\\Delta_k>0\\Rightarrow\\text{ 正定}'),
    ],
    ['正定 $\\Leftrightarrow$ 标准形系数全正', '正定矩阵可逆', '应用：多元函数极小充分条件'],
    [prob('判断 $A=\\begin{pmatrix}2&-1\\\\-1&2\\end{pmatrix}$ 是否正定。', '顺序主子式 $2>0,\\ 3>0$。', '正定。'), prob('$f=x^2+xy+y^2$ 是否正定？', '矩阵 $\\begin{pmatrix}1&1/2\\\\1/2&1\\end{pmatrix}$，$\\Delta_1=1,\\ \\Delta_2=3/4$。', '正定。')],
    [mistake('顺序主子式只对对称阵', '需 $A^T=A$'), mistake('半正定当正定', '$\\geq 0$ vs $>0$')],
    { formulas: ['\\Delta_k>0\\ (k=1,\\ldots,n)\\Rightarrow A\\text{ 正定}', 'f>0\\ \\forall\\mathbf x\\neq\\mathbf 0'] },
  ),

  'uni-la-c6-s1': body(
    '掌握线性空间的公理化定义（八条公理）及子空间判定。',
    [
      def('线性空间', '集合 $V$ 上定义加法和数乘满足封闭、结合、交换、零元、负元、数乘结合、分配律等八条公理。', '向量空间的抽象定义。', '$\\mathbb{R}^n$、矩阵空间、多项式空间 $P[x]$。', '需验证全部公理。'),
      def('子空间', '$W\\subset V$ 非空且对加法和数乘封闭 $\\Leftrightarrow$ 对任意线性组合封闭。', '子空间本身也是线性空间。', '$P_n[x]$ 是 $P[x]$ 的子空间。', '空集不是子空间。'),
    ],
    ['线性空间"元素"可以是矩阵、函数、多项式', '子空间过零元', '交与和仍是子空间'],
    [prob('证明 $P_2[x]$（次数 $\\leq 2$ 多项式）是线性空间。', '验证八条公理。', '对加数乘封闭，满足公理。'), prob('判断 $W=\\{p\\in P[x]:p(1)=1\\}$ 是否为子空间。', '加法封闭？', '不是（和不在 $W$ 中）。')],
    [mistake('未验证零元在子集中', '子空间必含零'), mistake('对公理验证不完整', '八条缺一不可')],
    { difficultyHint: 5 },
  ),

  'uni-la-c6-s2': body(
    '掌握维数、基、坐标的概念及有限维空间理论。',
    [
      def('基', '线性空间 $V$ 中极大无关组；$V$ 中任一向量唯一表示为基的线性组合。', '坐标化的参照。', '$\\mathbb{R}^3$ 标准基 $\\mathbf e_1,\\mathbf e_2,\\mathbf e_3$。', '基不唯一。'),
      def('坐标', '若 $\\mathbf\\alpha=x_1\\mathbf\\alpha_1+\\cdots+x_n\\mathbf\\alpha_n$，则 $(x_1,\\ldots,x_n)^T$ 为 $\\mathbf\\alpha$ 在基 $\\{\\mathbf\\alpha_i\\}$ 下的坐标。', '同向量不同基坐标不同。', '在标准基下坐标即本身。', '维数=基向量个数。', '\\dim V=n'),
    ],
    ['有限维：存在有限基', '$\\dim V=n$ 则任意 $n+1$ 个向量相关', '坐标映射是同构 $\\mathbb{R}^n\\to V$'],
    [prob('在基 $\\mathbf\\alpha_1=(1,0),\\ \\mathbf\\alpha_2=(1,1)$ 下求 $\\mathbf\\beta=(2,1)$ 的坐标。', '解 $x_1\\mathbf\\alpha_1+x_2\\mathbf\\alpha_2=\\mathbf\\beta$。', '$(1,1)^T$。'), prob('证明 $n$ 维空间任意 $n$ 个无关向量构成基。', '无关且个数=维数。', '是极大无关组。')],
    [mistake('坐标与向量本身混淆', '依赖基'), mistake('维数由向量个数而非无关性', '须无关')],
  ),

  'uni-la-c6-s3': body(
    '掌握基变换与坐标变换公式。',
    [
      def('基变换', '两组基 $\\{\\mathbf\\alpha_i\\}$ 与 $\\{\\mathbf\\beta_j\\}$，过渡矩阵 $C$ 使 $(\\mathbf\\beta_1,\\ldots,\\mathbf\\beta_n)=(\\mathbf\\alpha_1,\\ldots,\\mathbf\\alpha_n)C$；坐标变换 $\\mathbf x=C\\mathbf y$（旧基坐标 $\\mathbf x$，新基 $\\mathbf y$）。', '换基改变坐标。', '标准基到新基的 $C$ 列是新基在标准基下坐标。', '$C$ 可逆。', '(\\mathbf\\beta)= (\\mathbf\\alpha)C'),
      def('坐标公式', '向量在同一基下坐标唯一；换基 $\\mathbf x=C\\mathbf y$，$C$ 第 $j$ 列是 $\\mathbf\\beta_j$ 在 $\\{\\mathbf\\alpha_i\\}$ 下坐标。', '理解过渡矩阵列的含义。', '二维换基。', '公式方向易混。'),
    ],
    ['求过渡矩阵：将新基向量用旧基表示排成列', '坐标变换与基变换互逆关系', '正交基间过渡矩阵为正交矩阵'],
    [prob('从基 $\\mathbf e_1,\\mathbf e_2$ 到 $\\mathbf\\beta_1=(1,1),\\ \\mathbf\\beta_2=(-1,1)$ 的过渡矩阵。', '列是 $\\mathbf\\beta_j$ 坐标。', '$C=\\begin{pmatrix}1&-1\\\\1&1\\end{pmatrix}$。'), prob('若 $\\mathbf x=(1,0)^T$ 在基 $\\{\\mathbf\\alpha_i\\}$ 下，$C=\\begin{pmatrix}1&1\\\\0&1\\end{pmatrix}$，求在 $\\{\\mathbf\\beta_j\\}$ 下坐标 $\\mathbf y$。', '$\\mathbf x=C\\mathbf y$。', '$\\mathbf y=C^{-1}\\mathbf x$。')],
    [mistake('过渡矩阵行列表述反', '列是新基在旧基下坐标'), mistake('$\\mathbf x=C\\mathbf y$ 与 $\\mathbf y=C\\mathbf x$ 混淆', '看清定义')],
    { formulas: ['(\\mathbf\\beta)=(\\mathbf\\alpha)C', '\\mathbf x=C\\mathbf y'] },
  ),

  'uni-la-c6-s4': body(
    '掌握线性变换的定义、像与核及矩阵表示（预告下节）。',
    [
      def('线性变换', '$T:V\\to W$ 满足 $T(\\mathbf\\alpha+\\mathbf\\beta)=T(\\mathbf\\alpha)+T(\\mathbf\\beta)$，$T(k\\mathbf\\alpha)=kT(\\mathbf\\alpha)$。', '保持线性结构的映射。', '旋转、投影、求导（多项式空间）。', '非线性如 $T(\\mathbf x)=|\\mathbf x|$。'),
      def('像与核', '像 $\\text{Im}\\,T=\\{T(\\mathbf\\alpha)\\}$；核 $\\text{Ker}\\,T=\\{\\mathbf\\alpha:T(\\mathbf\\alpha)=\\mathbf 0\\}$；$\\dim\\text{Im}+\\dim\\text{Ker}=\\dim V$（有限维）。', '秩-零化度定理。', '投影核为法向子空间。', '核是子空间。', '\\dim\\text{Im}+\\dim\\text{Ker}=\\dim V'),
    ],
    ['线性变换由基上像决定', '同构 $\\Leftrightarrow$ 双射线性', '零变换、恒等变换'],
    [prob('设 $T:\\mathbb{R}^2\\to\\mathbb{R}^2$，$T(x,y)=(x+y,x-y)$，求核与像。', '解 $T(\\mathbf x)=\\mathbf 0$。', '核 $\\{\\mathbf 0\\}$，像 $\\mathbb{R}^2$（满射）。'), prob('证明 $\\text{Ker}\\,T$ 是子空间。', '验证封闭性。', '对线性组合封闭。')],
    [mistake('线性变换必可逆', '如投影不可逆'), mistake('像与核维数之和错', '应为 $\\dim V$')],
    { formulas: ['\\dim\\text{Im}\\,T+\\dim\\text{Ker}\\,T=\\dim V'] },
  ),

  'uni-la-c6-s5': body(
    '掌握线性变换在给定基下的矩阵表示及变换矩阵的换基。',
    [
      def('矩阵表示', '基 $\\{\\mathbf\\alpha_j\\}$ 下，$T$ 的矩阵 $A$ 第 $j$ 列是 $T(\\mathbf\\alpha_j)$ 在基下的坐标；$T(\\mathbf\\alpha)=A\\mathbf x$（$\\mathbf x$ 为坐标）。', '线性变换与矩阵一一对应（固定基）。', '旋转矩阵 $\\begin{pmatrix}\\cos\\theta&-\\sin\\theta\\\\\\sin\\theta&\\cos\\theta\\end{pmatrix}$。', '换基则矩阵相似。'),
      def('换基', '旧基矩阵 $A$，新基过渡 $C$，新矩阵 $B=C^{-1}AC$。', '与相似变换一致。', '同一变换不同基下矩阵相似。', '$C$ 可逆。', 'B=C^{-1}AC'),
    ],
    ['求矩阵：先求基向量像再坐标化', '复合变换=矩阵乘积', '可逆变换 $\\Leftrightarrow$ 矩阵可逆'],
    [prob('求 $T(x,y)=(2x+y,x-y)$ 在标准基下的矩阵。', '$T(1,0)=(2,1),\\ T(0,1)=(1,-1)$。', '$A=\\begin{pmatrix}2&1\\\\1&-1\\end{pmatrix}$。'), prob('若 $B=C^{-1}AC$ 且 $A$ 表示 $T$，$B$ 表示？', '换基后同一变换。', '新基下 $T$ 的矩阵。')],
    [mistake('矩阵列写成行', '第 $j$ 列是 $T(\\mathbf\\alpha_j)$ 坐标'), mistake('换基公式方向错', '$B=C^{-1}AC$')],
    { formulas: ['T(\\mathbf\\alpha)=A\\mathbf x', 'B=C^{-1}AC'] },
  ),
};
