const { body, def, prob, mistake } = require('../lib/body-helpers');

module.exports = {
  'uni-calc-down-c8-s1': body(
    '掌握空间向量的坐标表示、模、方向余弦及线性运算。',
    [
      def('空间向量', '$\\vec r=(x,y,z)=x\\vec i+y\\vec j+z\\vec k$；模 $|\\vec r|=\\sqrt{x^2+y^2+z^2}$。', '既有大小又有方向的量。', '$\\vec a=(1,2,2)$，$|\\vec a|=3$。', '零向量无确定方向。', '|\\vec r|=\\sqrt{x^2+y^2+z^2}'),
      def('方向余弦', '$\\cos\\alpha=x/|\\vec r|,\\ \\cos\\beta=y/|\\vec r|,\\ \\cos\\gamma=z/|\\vec r|$，满足 $\\cos^2\\alpha+\\cos^2\\beta+\\cos^2\\gamma=1$。', '向量与坐标轴夹角的余弦。', '单位向量方向余弦即坐标。', '方向角与方向余弦一一对应（非零向量）。'),
    ],
    ['向量加减对应坐标加减', '数乘 $k\\vec a$ 各分量乘 $k$', '平行：坐标成比例'],
    [prob('设 $|\\vec a|=2,\\ |\\vec b|=\\sqrt2$，夹角 $\\pi/4$，求 $|\\vec a+2\\vec b|$。', '展开 $|\\vec a+2\\vec b|^2$。', '$=4+8+8=20$，模 $2\\sqrt5$。'), prob('求与 $\\vec a=(2,-1,2)$ 同向的单位向量。', '除以模。', '$\\vec e=\\frac13(2,-1,2)$。')],
    [mistake('向量模与坐标混淆', '模是标量'), mistake('方向余弦不满足平方和为1', '计算错误')],
    { formulas: ['\\vec a\\pm\\vec b=(x_1\\pm x_2,y_1\\pm y_2,z_1\\pm z_2)', '\\cos^2\\alpha+\\cos^2\\beta+\\cos^2\\gamma=1'] },
  ),

  'uni-calc-down-c8-s2': body(
    '掌握数量积、向量积、混合积的定义、坐标公式及几何应用。',
    [
      def('数量积', '$\\vec a\\cdot\\vec b=|\\vec a||\\vec b|\\cos\\theta=x_1x_2+y_1y_2+z_1z_2$；$\\vec a\\perp\\vec b\\Leftrightarrow\\vec a\\cdot\\vec b=0$。', '结果是标量；可求夹角、投影。', '功 $W=\\vec F\\cdot\\vec s$。', '数量积无结合律 $(\\vec a\\cdot\\vec b)\\vec c\\neq\\vec a\\cdot(\\vec b\\cdot\\vec c)$。'),
      def('向量积', '$\\vec a\\times\\vec b$ 模 $|\\vec a||\\vec b|\\sin\\theta$，方向右手法则；$\\vec a\\parallel\\vec b\\Leftrightarrow\\vec a\\times\\vec b=\\vec 0$。', '结果是向量，垂直于 $\\vec a,\\vec b$ 张成平面。', '面积 $S=\\frac12|\\vec a\\times\\vec b|$。', '反交换 $\\vec a\\times\\vec b=-\\vec b\\times\\vec a$。', '\\vec a\\times\\vec b=\\begin{vmatrix}\\vec i&\\vec j&\\vec k\\\\x_1&y_1&z_1\\\\x_2&y_2&z_2\\end{vmatrix}'),
    ],
    ['混合积 $(\\vec a\\times\\vec b)\\cdot\\vec c$ 为平行六面体体积', '坐标公式用行列式', '向量积用于法向量'],
    [prob('设 $\\vec a=(1,1,0),\\ \\vec b=(1,0,1)$，求 $\\vec a\\cdot\\vec b$ 与 $\\vec a\\times\\vec b$。', '直接公式。', '$\\vec a\\cdot\\vec b=1$；$\\vec a\\times\\vec b=(1,-1,-1)$。'), prob('求以 $(1,0,0),(0,1,0),(0,0,1)$ 为邻边的平行六面体体积。', '混合积绝对值。', '$|(\\vec i\\times\\vec j)\\cdot\\vec k|=1$。')],
    [mistake('向量积结果当标量', '是向量'), mistake('行列式展开符号错', '按第一行展开注意正负')],
    { formulas: ['\\vec a\\cdot\\vec b=x_1x_2+y_1y_2+z_1z_2', '(\\vec a\\times\\vec b)\\cdot\\vec c=\\begin{vmatrix}x_1&y_1&z_1\\\\x_2&y_2&z_2\\\\x_3&y_3&z_3\\end{vmatrix}'] },
  ),

  'uni-calc-down-c8-s3': body(
    '掌握平面的点法式、一般方程及两平面夹角、距离公式。',
    [
      def('平面方程', '点法式 $\\vec n\\cdot(\\vec r-\\vec r_0)=0$；一般式 $Ax+By+Cz+D=0$，法向量 $\\vec n=(A,B,C)$。', '法向量垂直于平面内任一向量。', '过 $(1,0,0)$ 法向 $(1,1,1)$：$x+y+z=1$。', '法向量不唯一（可乘非零常数）。', 'Ax+By+Cz+D=0'),
      def('平面夹角', '两平面法向 $\\vec n_1,\\vec n_2$，夹角 $\\cos\\theta=\\frac{|\\vec n_1\\cdot\\vec n_2|}{|\\vec n_1||\\vec n_2|}$。', '取法向夹角或其补角较小者。', '$x+y+z=1$ 与 $x-y=0$ 夹角。', '平行 $\\Leftrightarrow$ 法向平行。'),
    ],
    ['三点定平面：两向量叉积得法向', '点面距离 $d=\\frac{|Ax_0+By_0+Cz_0+D|}{\\sqrt{A^2+B^2+C^2}}$', '截距式 $\\frac xa+\\frac yb+\\frac zc=1$'],
    [prob('求过 $(1,2,3),(2,0,1),(0,1,2)$ 的平面方程。', '两向量叉积得 $\\vec n$。', '法向 $(-1,-3,1)$，方程 $x+3y-z-4=0$。'), prob('点 $(1,1,1)$ 到平面 $x+y+z=1$ 的距离。', '点面距离公式。', '$d=\\frac{|1+1+1-1|}{\\sqrt3}=\\frac{2\\sqrt3}{3}$。')],
    [mistake('法向量与平面内向量混淆', '法向垂直平面'), mistake('点面距离公式忘记绝对值', '分子取绝对值')],
    { formulas: ['\\vec n\\cdot(\\vec r-\\vec r_0)=0', 'd=\\frac{|Ax_0+By_0+Cz_0+D|}{\\sqrt{A^2+B^2+C^2}}'] },
  ),

  'uni-calc-down-c8-s4': body(
    '掌握空间直线对称式、参数式、一般式及线面关系。',
    [
      def('直线对称式', '过 $(x_0,y_0,z_0)$ 方向 $\\vec s=(m,n,p)$：$\\frac{x-x_0}{m}=\\frac{y-y_0}{n}=\\frac{z-z_0}{p}$。', '方向向量确定直线走向。', '过原点方向 $(1,2,3)$：$x/1=y/2=z/3$。', '$m,n,p$ 为零时写参数式。'),
      def('线面关系', '直线方向 $\\vec s$，平面法向 $\\vec n$；$\\vec s\\cdot\\vec n=0$ 则平行；$\\vec s\\parallel\\vec n$ 则垂直。', '向量点积判平行。', '求直线与平面交点：代入平面方程。', '异面直线距离需混合积。'),
    ],
    ['两直线共面 $\\Leftrightarrow$ $(\\vec s_1\\times\\vec s_2)\\cdot\\overrightarrow{M_1M_2}=0$', '参数式便于求交点', '一般式为两平面交线'],
    [prob('求直线 $\\frac{x-1}{2}=\\frac y1=\\frac{z+1}{-1}$ 与平面 $x+y+z=0$ 的交点。', '参数式代入。', '令 $x=2t+1,y=t,z=-t-1$，得 $t=-1/2$，交点 $(0,-1/2,-1/2)$。'), prob('判断直线 $x=y=z$ 与 $x=1$ 的关系。', '方向 $(1,1,1)$，平面法向 $(1,0,0)$。', '不平行不垂直，相交。')],
    [mistake('对称式分母为零未改写', '用参数式'), mistake('线面平行判错', '看 $\\vec s\\cdot\\vec n$ 是否为零')],
    { formulas: ['\\frac{x-x_0}{m}=\\frac{y-y_0}{n}=\\frac{z-z_0}{p}', 'd=\\frac{|(\\vec s_1\\times\\vec s_2)\\cdot\\overrightarrow{M_1M_2}|}{|\\vec s_1\\times\\vec s_2|}'] },
  ),

  'uni-calc-down-c8-s5': body(
    '掌握球面、柱面、旋转抛物面等常见曲面方程。',
    [
      def('球面', '球心 $(x_0,y_0,z_0)$ 半径 $R$：$(x-x_0)^2+(y-y_0)^2+(z-z_0)^2=R^2$。', '到定点距离恒为 $R$ 的点集。', '$x^2+y^2+z^2=1$ 单位球。', '一般二次型需配方。'),
      def('柱面与旋转面', '柱面：母线平行某轴，准线为平面曲线，如 $x^2+y^2=R^2$（圆柱）；旋转抛物面 $z=x^2+y^2$。', '沿直线平移或绕轴旋转生成。', '$y^2=2px$ 抛物柱面。', '区分柱面与二次曲面。'),
    ],
    ['椭球 $\\frac{x^2}{a^2}+\\frac{y^2}{b^2}+\\frac{z^2}{c^2}=1$', '单/双叶双曲面', '锥面 $\\frac{x^2}{a^2}+\\frac{y^2}{b^2}=\\frac{z^2}{c^2}$'],
    [prob('求球心 $(1,-2,2)$ 半径 3 的球面方程。', '标准式。', '$(x-1)^2+(y+2)^2+(z-2)^2=9$。'), prob('识别 $z=x^2+y^2$ 的曲面类型。', '旋转抛物面，开口沿 $z$ 正方向。', '顶点在原点，绕 $z$ 轴旋转抛物线 $z=x^2$ 得到。')],
    [mistake('球面方程漏平方', '距离平方'), mistake('柱面方程误认为独立变量', '$z$ 任意时 $x^2+y^2=R^2$ 是圆柱')],
    { formulas: ['(x-x_0)^2+(y-y_0)^2+(z-z_0)^2=R^2', 'z=x^2+y^2\\text{（旋转抛物面）}'] },
  ),

  'uni-calc-down-c8-s6': body(
    '掌握空间曲线的一般方程、参数方程及投影曲线。',
    [
      def('空间曲线', '两曲面交线 $\\begin{cases}F(x,y,z)=0\\\\G(x,y,z)=0\\end{cases}$；或参数式 $x=x(t),y=y(t),z=z(t)$。', '曲线是曲面交线或点的轨迹。', '圆 $\\begin{cases}x^2+y^2=1\\\\z=0\\end{cases}$。', '参数式需 $t$ 范围。'),
      def('投影曲线', '曲线向坐标面投影：消去相应变量得投影柱面，再与坐标面交。', '空间曲线在平面上的影子。', '螺旋线投影到 $xy$ 平面为圆。', '投影可能重叠需参数限制。'),
    ],
    ['参数式求切向量 $(x\',y\',z\')$', '消元得一般方程', '柱面投影：平行于轴的柱面'],
    [prob('求曲线 $\\begin{cases}x^2+y^2=1\\\\x+y+z=1\\end{cases}$ 在 $xy$ 平面的投影。', '第一式即投影柱面，$z=0$。', '单位圆 $x^2+y^2=1$（$z=0$）。'), prob('螺旋线 $x=\\cos t,\\ y=\\sin t,\\ z=t$ 的切向量在 $t=0$。', '求导。', '$(- \\sin t,\\cos t,1)|_{t=0}=(0,1,1)$。')],
    [mistake('投影只写柱面不写曲线', '投影是曲线'), mistake('参数曲线消元丢解', '注意 $t$ 范围')],
    { formulas: ['\\vec T=(x\',y\',z\')', '\\text{投影：消去垂直于坐标面的变量}'] },
  ),

  'uni-calc-down-c9-s1': body(
    '掌握多元函数概念、定义域、极限与连续（二元为主）。',
    [
      def('二元函数', '$z=f(x,y)$，定义域 $D\\subset\\mathbb{R}^2$；极限 $\\lim_{(x,y)\\to(x_0,y_0)}f(x,y)=A$ 沿任意路径趋近相同。', '两个自变量确定一个因变量。', '$f(x,y)=\\sqrt{1-x^2-y^2}$ 定义域 $x^2+y^2\\leq 1$。', '沿不同路径极限不同则极限不存在。'),
      def('连续', '$\\lim_{(x,y)\\to(x_0,y_0)}f(x,y)=f(x_0,y_0)$。', '极限值等于函数值。', '多项式、有理函数在定义域内连续。', '间断点分类类似一元。'),
    ],
    ['求定义域：分母非零、根号内非负、对数真数正', '极坐标换元讨论极限', '有界闭区域上连续函数有最值'],
    [prob('求 $f(x,y)=\\ln(1-x^2-y^2)$ 的定义域。', '$1-x^2-y^2>0$。', '开单位圆盘 $x^2+y^2<1$。'), prob('证明 $\\lim_{(x,y)\\to(0,0)}\\frac{xy}{x^2+y^2}$ 不存在。', '沿 $y=kx$ 路径。', '极限 $k/(1+k^2)$ 随 $k$ 变，不存在。')],
    [mistake('只沿坐标轴求极限', '需任意路径'), mistake('定义域边界未讨论', '开闭集影响最值')],
    { formulas: ['\\lim_{(x,y)\\to(x_0,y_0)}f(x,y)=A', 'f\\text{ 连续}\\Leftrightarrow\\lim f=f(x_0,y_0)'] },
  ),

  'uni-calc-down-c9-s2': body(
    '掌握偏导数定义、高阶偏导及混合偏导相等条件（Schwarz 定理）。',
    [
      def('偏导数', '$\\frac{\\partial f}{\\partial x}=\\lim_{\\Delta x\\to 0}\\frac{f(x+\\Delta x,y)-f(x,y)}{\\Delta x}$；对 $y$ 类似。', '固定其他变量对一个变量求导。', '$f=x^2y$，$f_x=2xy,\\ f_y=x^2$。', '偏导存在不一定可微。', 'f_x=\\frac{\\partial f}{\\partial x}'),
      def('混合偏导', '$f_{xy}=\\frac{\\partial^2 f}{\\partial y\\partial x}$；若 $f_{xy},f_{yx}$ 连续则 $f_{xy}=f_{yx}$。', '求导顺序可交换（条件满足时）。', '$f=x^3y^2$，$f_{xy}=f_{yx}=6x^2y$。', '不连续时可能不等。'),
    ],
    ['偏导几何意义：切线斜率', '记号 $\\partial$ 与 $d$ 区别', '隐函数求偏导另节'],
    [prob('求 $z=x^y$（$x>0$）的 $\\partial z/\\partial x$ 与 $\\partial z/\\partial y$。', '对 $x$ 时 $y$ 常数，反之。', '$z_x=yx^{y-1},\\ z_y=x^y\\ln x$。'), prob('求 $f(x,y)=|xy|$ 在 $(0,0)$ 的偏导。', '按定义。', '$f_x(0,0)=\\lim\\frac{|\\Delta x\\cdot 0|}{\\Delta x}=0$，同理 $f_y=0$。')],
    [mistake('偏导存在推可微', '二元需更强条件'), mistake('混合偏导顺序随意交换', '需连续性')],
    { formulas: ['f_x=\\lim_{\\Delta x\\to 0}\\frac{f(x+\\Delta x,y)-f(x,y)}{\\Delta x}', 'f_{xy}=f_{yx}\\text{（连续时）}'] },
  ),

  'uni-calc-down-c9-s3': body(
    '掌握全微分定义、可微条件及全微分形式不变性。',
    [
      def('全微分', '若 $\\Delta z=A\\Delta x+B\\Delta y+o(\\rho)$，$\\rho=\\sqrt{\\Delta x^2+\\Delta y^2}$，则 $dz=f_x dx+f_y dy$。', '函数增量的线性主部。', '$d(x^2+y^2)=2x\\,dx+2y\\,dy$。', '偏导存在不一定可微。', 'dz=f_x dx+f_y dy'),
      def('可微充分条件', '若 $f_x,f_y$ 在点连续，则 $f$ 在该点可微。', '连续偏导保证可微。', '$f=x^2+y^2$ 处处可微。', '偏导存在但间断可能不可微。'),
    ],
    ['可微 $\\Rightarrow$ 偏导存在且连续 $\\nRightarrow$ 仅偏导存在', '用全微分近似 $\\Delta z\\approx dz$', '可微 $\\Rightarrow$ 连续'],
    [prob('求 $z=e^{xy}$ 的全微分。', '求偏导。', '$dz=e^{xy}(y\\,dx+x\\,dy)$。'), prob('判断 $f(x,y)=\\frac{xy}{\\sqrt{x^2+y^2}}$ 在 $(0,0)$ 是否可微。', '偏导存在但 $\\Delta z/dz$ 不趋于0。', '不可微（沿 $y=x$ 方向检验）。')],
    [mistake('偏导存在即写 $dz$', '需验证可微'), mistake('$dx,dy$ 与 $\\Delta x,\\Delta y$ 混用', '可微时等价')],
    { formulas: ['dz=f_x dx+f_y dy', '\\Delta z\\approx dz'] },
  ),

  'uni-calc-down-c9-s4': body(
    '掌握多元复合函数链式法则（全导数、偏导数形式）。',
    [
      def('链式法则', '若 $z=f(u,v),\\ u=u(x,y),\\ v=v(x,y)$，则 $\\frac{\\partial z}{\\partial x}=\\frac{\\partial f}{\\partial u}\\frac{\\partial u}{\\partial x}+\\frac{\\partial f}{\\partial v}\\frac{\\partial v}{\\partial x}$。', '每条路径贡献一项。', '$z=f(x^2,y^2)$，$z_x=2x f_x+0$。', '漏路径或混淆全导与偏导。', 'z_x=f_u u_x+f_v v_x'),
      def('全导数', '若 $z=f(x,y(t),\\ldots)$ 仅 $t$ 为自变量，$\\frac{dz}{dt}=f_x x\'+f_y y\'+\\cdots$。', '中间变量均依赖 $t$。', '$z=f(x,y),\\ x=x(t),\\ y=y(t)$。', '与偏导 $\\partial z/\\partial t$ 在单变量链中相同。'),
    ],
    ['画变量依赖树', '一元中间变量用 $d/dt$', '多中间变量偏导相加'],
    [prob('设 $z=f(x+y,x-y)$，求 $z_x+z_y$。', '令 $u=x+y,v=x-y$。', '$z_x=f_u+f_v$，$z_y=f_u-f_v$，和 $2f_u$。'), prob('$z=xy,\\ x=r\\cos\\theta,\\ y=r\\sin\\theta$，求 $z_r$。', '链式法则。', '$z_r=y\\cos\\theta+x\\sin\\theta=2r\\sin\\theta\\cos\\theta=r\\sin 2\\theta$。')],
    [mistake('链式法则漏项', '每个自变量路径都要'), mistake('$f_u$ 与 $f_x$ 混淆', '对中间变量求导')],
    { formulas: ['\\frac{\\partial z}{\\partial x}=\\sum\\frac{\\partial f}{\\partial u_i}\\frac{\\partial u_i}{\\partial x}'] },
  ),

  'uni-calc-down-c9-s5': body(
    '掌握单方程与方程组确定的隐函数求导公式。',
    [
      def('单隐函数', '$F(x,y,z)=0$ 确定 $z=z(x,y)$，$F_z\\neq 0$ 时 $\\frac{\\partial z}{\\partial x}=-\\frac{F_x}{F_z}$，$\\frac{\\partial z}{\\partial y}=-\\frac{F_y}{F_z}$。', '不必解出 $z$，直接公式。', '$x^2+y^2+z^2=1$，$z_x=-x/z$。', '需 $F_z\\neq 0$。', 'z_x=-F_x/F_z'),
      def('方程组', '$\\begin{cases}F(x,y,u,v)=0\\\\G(x,y,u,v)=0\\end{cases}$ 确定 $u,v$ 对 $x,y$ 的偏导，用雅可比行列式。', '多元隐函数组。', '参数曲面法向由偏导叉积得。', '雅可比非零保证局部可解。'),
    ],
    ['也可两边对 $x$ 求导再解', '二阶隐函数导数需一阶结果', '验证 $F_z\\neq 0$'],
    [prob('设 $e^z-xyz=0$，求 $\\partial z/\\partial x$。', '公式或两边求导。', '$z_x=\\frac{yz}{1-xy}$（由 $e^z z_x-yz-xyz_x=0$）。'), prob('$F(x,y,z)=0$ 在 $(1,1,1)$ 且 $F_z\\neq 0$，$F_x=2,F_y=3,F_z=4$，求 $z_x$。', '公式。', '$z_x=-2/4=-1/2$。')],
    [mistake('$F_z=0$ 仍用公式', '隐函数可能不存在'), mistake('求导时忘记 $z$ 是 $x$ 的函数', '链式法则')],
    { formulas: ['z_x=-F_x/F_z', 'z_y=-F_y/F_z'] },
  ),

  'uni-calc-down-c9-s6': body(
    '掌握空间曲线的切向量、法平面与曲面的切平面、法线方程。',
    [
      def('曲面切平面', '$F(x,y,z)=0$ 在 $(x_0,y_0,z_0)$ 法向 $\\vec n=(F_x,F_y,F_z)$，切平面 $F_x(x-x_0)+F_y(y-y_0)+F_z(z-z_0)=0$。', '法向垂直切平面。', '$x^2+y^2=z$ 在 $(1,1,2)$ 切平面 $2(x-1)+2(y-1)-(z-2)=0$。', '需 $F_x,F_y,F_z$ 不全为零。'),
      def('曲线切向量', '参数曲线 $\\vec r(t)$，切向量 $\\vec r\'(t)$；两曲面交线切向量 $\\vec n_1\\times\\vec n_2$。', '切向量沿曲线方向。', '圆 $x=\\cos t,y=\\sin t,z=0$，切向 $(-\\sin t,\\cos t,0)$。', '奇点处切向量可能为零。'),
    ],
    ['法线方程：过切点沿法向', '切平面法向即梯度', '可微曲面切平面存在'],
    [prob('求 $z=x^2+y^2$ 在 $(1,1,2)$ 的切平面与法线。', '$F=x^2+y^2-z$，法向 $(2,2,-1)$。', '切平面 $2x+2y-z-2=0$；法线 $\\frac{x-1}{2}=\\frac{y-1}{2}=\\frac{z-2}{-1}$。'), prob('求螺旋线 $x=\\cos t,y=\\sin t,z=t$ 在 $t=\\pi/4$ 的法平面。', '切向 $(-\\sin t,\\cos t,1)$。', '法平面过点且垂直切向。')],
    [mistake('切平面法向用 $(F_x,F_y,F_z)$ 忘记在切点取值', '代入 $(x_0,y_0,z_0)$'), mistake('切向量与法向量混淆', '切向沿曲面，法向垂直')],
    { formulas: ['F_x(x-x_0)+F_y(y-y_0)+F_z(z-z_0)=0', '\\vec T=\\vec r\'(t)'] },
  ),

  'uni-calc-down-c9-s7': body(
    '掌握方向导数与梯度的定义、几何意义及计算方法。',
    [
      def('方向导数', '沿单位向量 $\\vec l=(\\cos\\alpha,\\cos\\beta)$ 的方向导数 $\\frac{\\partial f}{\\partial\\vec l}=f_x\\cos\\alpha+f_y\\cos\\beta$（可微时）。', '函数沿指定方向的变化率。', '$f=x^2+y^2$ 在 $(1,0)$ 沿 $(1,1)/\\sqrt2$ 方向导数 $=2\\cdot\\frac1{\\sqrt2}+0=\\sqrt2$。', '需函数可微。', '\\frac{\\partial f}{\\partial\\vec l}=\\nabla f\\cdot\\vec l'),
      def('梯度', '$\\nabla f=(f_x,f_y,f_z)$；方向导数最大方向为梯度方向，最大值为 $|\\nabla f|$。', '梯度指向函数增长最快方向。', '$f=x^2+y^2$，$\\nabla f=(2x,2y)$，在 $(1,0)$ 为 $(2,0)$。', '梯度垂直于等高线。'),
    ],
    ['梯度模 $|\\nabla f|=\\sqrt{f_x^2+f_y^2+f_z^2}$', '负梯度为最速下降方向', '等高线法向为梯度方向'],
    [prob('求 $f(x,y)=xy$ 在 $(1,2)$ 的梯度及沿 $(3,4)/5$ 的方向导数。', '偏导与点积。', '$\\nabla f=(2,1)$，方向导数 $=\\frac{6+4}{5}=2$。'), prob('求 $f=x^2+y^2$ 在 $(1,1)$ 沿梯度方向的方向导数。', '应等于 $|\\nabla f|$。', '$|\\nabla f|=2\\sqrt2$。')],
    [mistake('方向向量未单位化', '公式中 $\\vec l$ 为单位向量'), mistake('梯度与方向导数方向无关', '方向导数是梯度投影')],
    { formulas: ['\\frac{\\partial f}{\\partial\\vec l}=\\nabla f\\cdot\\vec l', '\\nabla f=(f_x,f_y,f_z)'] },
  ),

  'uni-calc-down-c9-s8': body(
    '掌握无条件极值的必要条件（驻点）与充分条件（Hessian 判别）。',
    [
      def('驻点', '内点极值处 $f_x=f_y=0$（可微时）。', '切平面水平。', '$f=x^2+y^2-2x$，驻点 $(1,0)$。', '驻点不一定是极值。'),
      def('二阶充分条件', '设 $f_x=f_y=0$，$A=f_{xx},B=f_{xy},C=f_{yy}$，$\\Delta=AC-B^2$；$\\Delta>0$ 且 $A>0$ 极小，$A<0$ 极大；$\\Delta<0$  saddle。', 'Hessian 行列式符号判型。', '$f=x^2-y^2$ 在 $(0,0)$，$\\Delta<0$ 鞍点。', '$\\Delta=0$ 需更高阶判别。', '\\Delta=AC-B^2'),
    ],
    ['闭区域最值：比较驻点、边界', '拉格朗日乘数法处理约束极值', '实际问题建模'],
    [prob('求 $f(x,y)=x^3+y^3-3xy$ 的极值。', '解 $f_x=f_y=0$。', '驻点 $(0,0)$ 鞍点，$(1,1)$ 极小 $f=-1$。'), prob('求 $f=x^2+y^2$ 在 $x+y=1$ 上的最小值。', '拉格朗日或代入。', '最小值 $1/2$ 于 $(1/2,1/2)$。')],
    [mistake('$\\Delta=0$ 直接判无极值', '需进一步分析'), mistake('忽略边界上的极值', '闭区域需比较边界')],
    { formulas: ['f_x=f_y=0', '\\Delta=AC-B^2>0,\\ A>0\\Rightarrow\\text{极小}'] },
  ),

  'uni-calc-down-c9-s9': body(
    '掌握二元函数的泰勒公式（二阶展开）及应用。',
    [
      def('二元泰勒', '$f(x_0+\\Delta x,y_0+\\Delta y)\\approx f+f_x\\Delta x+f_y\\Delta y+\\frac12(f_{xx}\\Delta x^2+2f_{xy}\\Delta x\\Delta y+f_{yy}\\Delta y^2)$。', '二阶多项式逼近。', '近似 $f(1.1,1.1)$ 当 $f=x^2+y^2$ 在 $(1,1)$。', '需二阶偏导连续。'),
      def('极值判别联系', '上式二次型即 Hessian；正定极小，负定极大，不定 saddle。', '泰勒展开与极值判别一致。', '$f_{xx}=2,f_{yy}=2,f_{xy}=0$ 正定。', '展开阶数与问题匹配。'),
    ],
    ['全增量 $\\Delta f$ 与全微分 $dz$ 之差为二阶无穷小', '用于近似计算', '证明极值充分条件'],
    [prob('用泰勒近似 $e^x\\cos y$ 在 $(0,0)$ 到二阶。', '求各阶偏导。', '$1+x+\\frac{x^2}{2}-\\frac{y^2}{2}+\\cdots$。'), prob('用 Hessian 判断 $f=x^2-xy+y^2$ 在 $(0,0)$。', '$A=2,B=-1,C=2$，$\\Delta=3>0,A>0$。', '极小值点。')],
    [mistake('二元泰勒漏 $2f_{xy}\\Delta x\\Delta y$ 因子', '混合项系数为2'), mistake('仅用一阶近似判极值', '需二阶项')],
    { formulas: ['\\Delta f\\approx f_x\\Delta x+f_y\\Delta y+\\frac12\\Delta^T H\\Delta'] },
  ),

  'uni-calc-down-c9-s10': body(
    '了解最小二乘法：线性回归与正规方程。',
    [
      def('最小二乘', '给定数据 $(x_i,y_i)$，求 $a,b$ 使 $S=\\sum(y_i-ax_i-b)^2$ 最小。', '残差平方和最小。', '拟合直线 $y=ax+b$。', '非线性需线性化或迭代。'),
      def('正规方程', '令 $\\partial S/\\partial a=\\partial S/\\partial b=0$，得 $\\begin{cases}(\\sum x_i^2)a+(\\sum x_i)b=\\sum x_i y_i\\\\(\\sum x_i)a+nb=\\sum y_i\\end{cases}$。', '线性方程组求系数。', '三点数据拟合。', '病态数据需正则化。'),
    ],
    ['矩阵形式 $\\mathbf X^T\\mathbf X\\boldsymbol\\beta=\\mathbf X^T\\mathbf y$', '相关系数衡量拟合优度', '残差分析检验模型'],
    [prob('数据 $(0,1),(1,2),(2,2)$ 求最小二乘直线。', '列正规方程。', '$a=1/2,\\ b=1$（可算得 $y=x/2+1$）。'), prob('说明为何最小二乘用平方而非绝对值。', '平方可导，得线性方程；绝对值在零点不可导。', '数学处理方便且惩罚大误差。')],
    [mistake('正规方程矩阵写错', '检查求和项'), mistake('外推超出数据范围', '模型可能失效')],
    { formulas: ['S=\\sum(y_i-ax_i-b)^2', '\\mathbf X^T\\mathbf X\\boldsymbol\\beta=\\mathbf X^T\\mathbf y'] },
  ),
};
