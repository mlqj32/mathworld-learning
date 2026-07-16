const { body, def, prob, mistake } = require('../lib/body-helpers');

module.exports = {
  'uni-calc-down-c10-s1': body(
    '掌握二重积分的定义、性质及直角坐标下的计算（X/Y 型区域）。',
    [
      def('二重积分', '$\\iint_D f(x,y)\\,d\\sigma=\\lim\\sum f(\\xi_i,\\eta_i)\\Delta\\sigma_i$；若 $f\\geq 0$ 表示曲顶柱体体积。', '二元函数在平面区域上的积分。', '$\\iint_D 1\\,d\\sigma$ 为区域面积。', '无界区域或无穷区域需反常二重积分。', '\\iint_D f\\,d\\sigma'),
      def('X/Y 型区域', 'X 型：$a\\leq x\\leq b,\\ \\varphi_1(x)\\leq y\\leq\\varphi_2(x)$，$\\iint_D f\\,d\\sigma=\\int_a^b dx\\int_{\\varphi_1}^{\\varphi_2}f\\,dy$。', '先 $y$ 后 $x$ 或反之。', '三角形 $D:0\\leq x\\leq 1,\\ 0\\leq y\\leq x$。', '积分限写错会算错。'),
    ],
    ['区域对称+被积函数奇偶可简化', '面积 $S=\\iint_D d\\sigma$', '可积充分条件：连续或有界且间断集测度零'],
    [prob('求 $\\iint_D xy\\,d\\sigma$，$D$ 为 $0\\leq x\\leq 1,\\ 0\\leq y\\leq x$。', '累次积分。', '$\\int_0^1 x\\,dx\\int_0^x y\\,dy=\\int_0^1\\frac{x^3}{2}dx=\\frac18$。'), prob('求 $D:x^2+y^2\\leq 1$ 的面积。', '$\\iint_D 1\\,d\\sigma$。', '$\\pi$。')],
    [mistake('积分上下限颠倒', '上限应 $\\geq$ 下限'), mistake('X/Y 型判断错误', '画区域草图')],
    { formulas: ['\\iint_D f\\,d\\sigma=\\int_a^b dx\\int_{\\varphi_1}^{\\varphi_2}f\\,dy', 'S=\\iint_D d\\sigma'] },
  ),

  'uni-calc-down-c10-s2': body(
    '掌握二重积分极坐标变换 $x=r\\cos\\theta,\\ y=r\\sin\\theta,\\ d\\sigma=r\\,dr\\,d\\theta$。',
    [
      def('极坐标变换', '$\\iint_D f(x,y)\\,dxdy=\\iint_{D\'} f(r\\cos\\theta,r\\sin\\theta)\\,r\\,dr\\,d\\theta$。', '圆形、扇形区域常用。', '圆 $x^2+y^2\\leq R^2$：$0\\leq r\\leq R,\\ 0\\leq\\theta\\leq 2\\pi$。', '勿忘雅可比因子 $r$。', 'd\\sigma=r\\,dr\\,d\\theta'),
      def('换序与换限', '根据区域确定 $r,\\theta$ 范围；有时先 $\\theta$ 后 $r$ 或反之。', '积分限与区域边界对应。', '圆环 $R_1\\leq r\\leq R_2$。', '极点在边界上需分段。'),
    ],
    ['被积函数含 $x^2+y^2$ 优先考虑极坐标', '对称性简化', '边界 $r=f(\\theta)$ 型区域'],
    [prob('求 $\\iint_D e^{-x^2-y^2}d\\sigma$，$D$ 全平面。', '极坐标。', '$\\int_0^{2\\pi}d\\theta\\int_0^\\infty e^{-r^2}r\\,dr=\\pi$。'), prob('求 $\\iint_D \\sqrt{x^2+y^2}\\,d\\sigma$，$D:x^2+y^2\\leq 1$。', '极坐标 $r\\cdot r\\,dr\\,d\\theta$。', '$\\int_0^{2\\pi}d\\theta\\int_0^1 r^2 dr=\\frac{2\\pi}{3}$。')],
    [mistake('极坐标漏乘 $r$', '雅可比'), mistake('$\\theta$ 范围不足 $2\\pi$ 漏区域', '画全区域')],
    { formulas: ['x=r\\cos\\theta,\\ y=r\\sin\\theta', '\\iint f\\,d\\sigma=\\iint f(r\\cos\\theta,r\\sin\\theta)r\\,dr\\,d\\theta'] },
  ),

  'uni-calc-down-c10-s3': body(
    '掌握三重积分直角坐标、柱面坐标、球面坐标下的计算。',
    [
      def('三重积分', '$\\iiint_\\Omega f\\,dv$；体积 $V=\\iiint_\\Omega dv$。', '三元函数在空间区域的积分。', '球 $x^2+y^2+z^2\\leq R^2$ 的体积。', '积分限需准确描述 $\\Omega$。'),
      def('球坐标', '$x=\\rho\\sin\\varphi\\cos\\theta,\\ y=\\rho\\sin\\varphi\\sin\\theta,\\ z=\\rho\\cos\\varphi$，$dv=\\rho^2\\sin\\varphi\\,d\\rho\\,d\\varphi\\,d\\theta$。', '球对称区域常用。', '球体 $0\\leq\\rho\\leq R$。', '柱坐标 $x=r\\cos\\theta,y=r\\sin\\theta,z=z$，$dv=r\\,dr\\,d\\theta\\,dz$。'),
    ],
    ['先画区域投影再定限', '对称性', '被积函数形式决定坐标系'],
    [prob('求球 $x^2+y^2+z^2\\leq R^2$ 的体积。', '球坐标。', '$\\int_0^{2\\pi}d\\theta\\int_0^\\pi\\sin\\varphi\\,d\\varphi\\int_0^R\\rho^2 d\\rho=\\frac{4\\pi R^3}{3}$。'), prob('求 $\\iiint_\\Omega z\\,dv$，$\\Omega$ 为 $x^2+y^2+z^2\\leq 1,z\\geq 0$。', '球坐标或柱坐标。', '对称性+积分计算得 $\\pi/4$。')],
    [mistake('球坐标 $dv$ 漏 $\\rho^2\\sin\\varphi$', '完整雅可比'), mistake('积分限描述不全', '上下曲面')],
    { formulas: ['dv=r\\,dr\\,d\\theta\\,dz\\text{（柱）}', 'dv=\\rho^2\\sin\\varphi\\,d\\rho\\,d\\varphi\\,d\\theta\\text{（球）}'] },
  ),

  'uni-calc-down-c10-s4': body(
    '掌握重积分求体积、质量、质心、转动惯量等应用。',
    [
      def('质心', '平面薄片：$\\bar x=\\frac1M\\iint_D x\\rho\\,d\\sigma$，$\\bar y$ 类似，$M=\\iint_D\\rho\\,d\\sigma$。', '质量加权平均位置。', '均匀圆盘质心在对称中心。', '密度 $\\rho$ 变时需加权。'),
      def('转动惯量', '$I_z=\\iiint_\\Omega (x^2+y^2)\\rho\\,dv$ 绕 $z$ 轴。', '旋转惯性度量。', '均匀球体 $I=\\frac{2}{5}MR^2$。', '平行轴定理联系不同轴。'),
    ],
    ['体积 $V=\\iiint_\\Omega dv$', '质量 $M=\\iiint\\rho\\,dv$', '对称性确定质心位置'],
    [prob('求 $D:x^2+y^2\\leq a^2$ 均匀面密度 1 的质心。', '对称性 $\\bar x=\\bar y=0$。', '质心在原点。'), prob('求 $z=x^2+y^2$ 与 $z=4$ 所围立体体积。', '化为 $\\iint_D(4-x^2-y^2)d\\sigma$。', '$V=8\\pi$。')],
    [mistake('质心公式分子分母不一致', '均用 $\\iint\\rho$'), mistake('转动惯量半径写错', '到轴距离平方')],
    { formulas: ['\\bar x=\\frac1M\\iiint x\\rho\\,dv', 'I=\\iiint r^2\\rho\\,dv'] },
  ),

  'uni-calc-down-c10-s5': body(
    '了解含参变量积分的连续性、求导（莱布尼茨法则）与反常积分一致收敛。',
    [
      def('含参积分', '$F(x)=\\int_a^b f(x,t)\\,dt$ 或 $F(x)=\\int_{\\alpha(x)}^{\\beta(x)}f(x,t)\\,dt$。', '积分限或被积函数含参数。', '$F(x)=\\int_0^1 xt\\,dt=x/2$。', '反常积分需一致收敛才可换序。'),
      def('莱布尼茨求导', '若 $F(x)=\\int_{\\alpha(x)}^{\\beta(x)}f(x,t)dt$ 满足条件，$F\'(x)=\\int f_x dt+f(\\beta)\\beta\'-f(\\alpha)\\alpha\'$。', '变限+被积函数含参。', '$\\frac d{dx}\\int_0^x e^{-xt}dt$。', '需 $f,f_x$ 连续等条件。'),
    ],
    ['一致收敛保证极限与积分换序', '证明连续性用 $|F(x)-F(x_0)|$ 估计', '应用：$\\Gamma$ 函数'],
    [prob('求 $\\frac d{dx}\\int_0^x\\sin(xt)\\,dt$。', '莱布尼茨或换元。', '需计算得 $\\frac{\\sin(x^2)}{x}+\\int_0^x t\\cos(xt)dt$。'), prob('$F(x)=\\int_0^1\\frac{x}{1+x^2t^2}dt$，求 $F\'(x)$。', '对被积函数求偏导。', '$F\'(x)=\\int_0^1\\frac{1-x^2t^2}{(1+x^2t^2)^2}dt$。')],
    [mistake('含参积分求导忽略变限项', '完整莱布尼茨公式'), mistake('反常积分换序未验一致收敛', '结论可能错')],
    { formulas: ['F\'(x)=\\int f_x dt+f(\\beta)\\beta\'-f(\\alpha)\\alpha\''] },
  ),

  'uni-calc-down-c11-s1': body(
    '掌握对弧长的曲线积分（第一类）的定义与计算。',
    [
      def('第一类曲线积分', '$\\int_L f(x,y)\\,ds=\\int_\\alpha^\\beta f(x(t),y(t))\\sqrt{x\'^2+y\'^2}\\,dt$；$ds=\\sqrt{dx^2+dy^2}$。', '对弧长积分，与路径方向无关。', '求曲线质量 $M=\\int_L\\rho\\,ds$。', '参数化不唯一但积分值相同。', 'ds=\\sqrt{x\'^2+y\'^2}\\,dt'),
      def('空间曲线', '$\\int_L f\\,ds=\\int f(x,y,z)\\sqrt{x\'^2+y\'^2+z\'^2}\\,dt$。', '三维弧长元素。', '圆周长 $2\\pi R$。', '需光滑曲线。'),
    ],
    ['弧长 $L=\\int_L ds$', '对称性简化', '直角坐标 $y=y(x)$ 时 $ds=\\sqrt{1+y\'^2}dx$'],
    [prob('求 $\\int_L (x+y)ds$，$L$ 为 $(0,0)$ 到 $(1,1)$ 直线段。', '参数 $x=t,y=t$。', '$\\sqrt2\\int_0^1 2t\\,dt=\\sqrt2$。'), prob('求圆 $x^2+y^2=R^2$ 的周长。', '$\\int_L ds$。', '$2\\pi R$。')],
    [mistake('第一类积分带方向', '与方向无关'), mistake('$ds$ 公式漏根号内平方和', '完整弧长元素')],
    { formulas: ['ds=\\sqrt{dx^2+dy^2}', '\\int_L f\\,ds=\\int_\\alpha^\\beta f\\sqrt{x\'^2+y\'^2}\\,dt'] },
  ),

  'uni-calc-down-c11-s2': body(
    '掌握对坐标的曲线积分（第二类）及路径无关条件。',
    [
      def('第二类曲线积分', '$\\int_L P\\,dx+Q\\,dy=\\int_\\alpha^\\beta[Px\'+Qy\']dt$；与方向有关，$\\\int_{L^-}=-\\int_L$。', '力场做功 $\\int_L\\vec F\\cdot d\\vec r$。', '$\\int_L y\\,dx+x\\,dy$ 沿单位圆。', '闭曲线方向通常取逆时针。'),
      def('路径无关', '$\\int_L Pdx+Qdy$ 仅与端点有关 $\\Leftrightarrow$ 存在 $\\varphi$ 使 $d\\varphi=Pdx+Qdy$ 即 $P=\\varphi_x,Q=\\varphi_y$；单连通域还需 $Q_x=P_y$。', '保守场梯度场。', '重力场做功与路径无关。', '多连通域需绕洞检查。'),
    ],
    ['格林公式联系平面闭曲线与二重积分', '验证 $Q_x=P_y$', '找原函数 $\\varphi$ 简化计算'],
    [prob('求 $\\int_L (x^2-y)dx+(y^2-x)dy$，$L$ 为 $(0,0)\\to(1,0)\\to(1,1)$。', '分段参数化。', '逐段积分求和。'), prob('验证 $\\int_L y\\,dx+x\\,dy$ 沿 $(0,0)\\to(1,0)\\to(1,1)\\to(0,0)$ 闭路。', '格林公式 $Q_x-P_y=-1-1=-2$。', '积分 $=-\\iint_D(-2)d\\sigma=-2$（面积1）？ 重算：$P=y,Q=x$，$Q_x-P_y=1-1=0$，积分为0。')],
    [mistake('第二类积分忽略方向', '方向反则变号'), mistake('非单连通域直接用 $Q_x=P_y$', '需检查绕洞')],
    { formulas: ['\\int_L P\\,dx+Q\\,dy=\\int(Px\'+Qy\')dt', 'Q_x=P_y\\Rightarrow\\text{ 路径无关（单连通）}'] },
  ),

  'uni-calc-down-c11-s3': body(
    '掌握格林公式 $\\oint_L Pdx+Qdy=\\iint_D(Q_x-P_y)d\\sigma$ 及应用。',
    [
      def('格林公式', '若 $D$ 单连通，$L$ 为正向边界，$P,Q$ 在 $D$ 上连续可偏导，则 $\\oint_L Pdx+Qdy=\\iint_D\\left(\\frac{\\partial Q}{\\partial x}-\\frac{\\partial P}{\\partial y}\\right)d\\sigma$。', '闭曲线积分化为区域二重积分。', '求面积 $\\frac12\\oint_L xdy-ydx$。', '边界方向：逆时针为正。', '\\oint_L Pdx+Qdy=\\iint_D(Q_x-P_y)d\\sigma'),
      def('应用', '计算闭曲线积分、证明路径无关、求面积。', '化线积分为重积分。', '椭圆面积 $\\pi ab$。', '需满足单连通与可偏导条件。'),
    ],
    ['正向边界：区域始终在左侧', '挖洞处理奇点', '面积公式 $S=\\frac12\\oint xdy-ydx$'],
    [prob('用格林公式求 $\\oint_L xdy-ydx$，$L$ 为 $x^2+y^2=R^2$ 逆时针。', '$Q=x,P=-y$，$Q_x-P_y=2$。', '$=2\\pi R^2$。'), prob('验证 $\\oint_L\\frac{-y}{x^2+y^2}dx+\\frac{x}{x^2+y^2}dy$ 绕原点。', '原点外 $Q_x-P_y=0$ 但含奇点需挖洞。', '绕原点一圈为 $2\\pi$。')],
    [mistake('边界方向反', '结果变号'), mistake('域内有奇点仍用格林', '需挖去奇点')],
    { difficultyHint: 5, formulas: ['\\oint_L Pdx+Qdy=\\iint_D(Q_x-P_y)d\\sigma', 'S=\\frac12\\oint xdy-ydx'] },
  ),

  'uni-calc-down-c11-s4': body(
    '掌握对面积的曲面积分（第一类）及投影法计算。',
    [
      def('第一类曲面积分', '$\\iint_\\Sigma f(x,y,z)\\,dS$；$dS=\\sqrt{1+z_x^2+z_y^2}\\,dxdy$（$z=z(x,y)$）。', '对面积积分，与侧无关。', '求曲面质量。', '参数曲面 $dS=|\\vec r_u\\times\\vec r_v|\\,dudv$。', 'dS=\\sqrt{1+z_x^2+z_y^2}\\,dxdy'),
      def('对称性', '关于坐标面对称时，奇函数积分为零。', '简化计算。', '球面对称取 $8$ 倍第一卦限。', '需被积函数与曲面配合。'),
    ],
    ['投影到坐标面再积分', '参数方程求 $dS$', '曲面面积 $S=\\iint_\\Sigma dS$'],
    [prob('求 $\\iint_\\Sigma z\\,dS$，$\\Sigma:z=x^2+y^2$ 被 $z=1$ 截部分。', '投影到 $xy$ 平面。', '化为 $\\iint_{x^2+y^2\\leq 1}(x^2+y^2)\\sqrt{1+4(x^2+y^2)}dxdy$，极坐标计算。'), prob('求球面 $x^2+y^2+z^2=R^2$ 面积。', '参数或对称。', '$4\\pi R^2$。')],
    [mistake('$dS$ 公式用 $dxdy$ 而非 $d\\sigma$', '曲面元素不同'), mistake('投影区域写错', '边界由曲面与平面交线定')],
    { formulas: ['dS=\\sqrt{1+z_x^2+z_y^2}\\,dxdy', 'S=\\iint_\\Sigma dS'] },
  ),

  'uni-calc-down-c11-s5': body(
    '掌握对坐标的曲面积分（第二类）及侧的概念。',
    [
      def('第二类曲面积分', '$\\iint_\\Sigma P\\,dydz+Q\\,dzdx+R\\,dxdy$；表示通量 $\\iint\\vec F\\cdot\\vec n\\,dS$。', '与曲面侧（法向）有关。', '流体通过曲面的流量。', '封闭曲面通常取外侧。'),
      def('计算法', '若 $z=z(x,y)$，$\\iint_\\Sigma R\\,dxdy=\\pm\\iint_D R(x,y,z(x,y))\\,dxdy$（上侧取+）。', '投影到坐标面。', '平面 $z=0$ 上侧 $\\iint R\\,dxdy$。', '三个分量分别投影。', '\\iint_\\Sigma\\vec F\\cdot\\vec n\\,dS'),
    ],
    ['统一侧：上/外/前', '化为三个投影积分', '与高斯公式联系'],
    [prob('求 $\\iint_\\Sigma z\\,dxdy$，$\\Sigma$ 为 $z=x+y$ 在 $x^2+y^2\\leq 1$ 上侧。', '代入 $z=x+y$。', '$\\iint_{x^2+y^2\\leq 1}(x+y)dxdy=0$（对称）。'), prob('求 $\\iint_\\Sigma x\\,dydz$，$\\Sigma$ 为 $x=1$ 前侧 $0\\leq y,z\\leq 1$。', '直接积分。', '$\\int_0^1\\int_0^1 1\\,dzdy=1$。')],
    [mistake('侧选错符号', '上侧/外侧为正'), mistake('只算一个投影分量', '通量需三分量或统一公式')],
    { formulas: ['\\Phi=\\iint_\\Sigma\\vec F\\cdot\\vec n\\,dS', '\\iint_\\Sigma R\\,dxdy=\\pm\\iint_D R\\,dxdy'] },
  ),

  'uni-calc-down-c11-s6': body(
    '掌握高斯公式（散度定理）$\\oiint_\\Sigma Pdydz+Qdzdx+Rdxdy=\\iiint_\\Omega(P_x+Q_y+R_z)dv$。',
    [
      def('高斯公式', '闭曲面 $\\Sigma$ 取外侧，$\\Omega$ 为所围区域，$P,Q,R$ 在 $\\Omega$ 上连续可偏导，则 $\\oiint_\\Sigma\\vec F\\cdot\\vec n\\,dS=\\iiint_\\Omega\\nabla\\cdot\\vec F\\,dv$。', '闭曲面积分化为体积积分。', '求 $\\oiint x\\,dydz+y\\,dzdx+z\\,dxdy$ 球面。', '需闭曲面且外侧。', '\\oiint_\\Sigma\\vec F\\cdot\\vec n\\,dS=\\iiint_\\Omega\\text{div}\\,\\vec F\\,dv'),
      def('散度', '$\\text{div}\\,\\vec F=P_x+Q_y+R_z$；物理意义：源汇强度。', '向量场发散程度。', '不可压缩流 $\\text{div}\\,\\vec v=0$。', '散度为零不一定无源（需全局）。'),
    ],
    ['外侧法向', '挖洞处理奇点', '与格林公式是二维特例'],
    [prob('用高斯公式求 $\\oiint_\\Sigma x^2\\,dydz+y^2\\,dzdx+z^2\\,dxdy$，$\\Sigma$ 为球 $R$ 外侧面。', '$P=x^2,Q=y^2,R=z^2$，$\\text{div}=2(x+y+z)$。', '球对称积分为 0。'), prob('求 $\\text{div}(x\\vec i+y\\vec j+z\\vec k)$。', '分别求偏导。', '$3$。')],
    [mistake('曲面未封闭', '高斯公式不适用'), mistake('侧选内侧', '散度定理取外侧')],
    { difficultyHint: 5, formulas: ['\\oiint_\\Sigma\\vec F\\cdot\\vec n\\,dS=\\iiint_\\Omega\\text{div}\\,\\vec F\\,dv', '\\text{div}\\,\\vec F=P_x+Q_y+R_z'] },
  ),

  'uni-calc-down-c11-s7': body(
    '掌握斯托克斯公式（旋度定理）及环流量与旋度。',
    [
      def('斯托克斯公式', '$\\oint_L\\vec F\\cdot d\\vec r=\\iint_\\Sigma(\\nabla\\times\\vec F)\\cdot\\vec n\\,dS$；$L$ 为 $\\Sigma$ 正向边界。', '环流量等于旋度通量。', '与格林公式是斯托克斯特例。', '需 $L$ 与 $\\Sigma$ 定向一致。', '\\oint_L\\vec F\\cdot d\\vec r=\\iint_\\Sigma(\\nabla\\times\\vec F)\\cdot\\vec n\\,dS'),
      def('旋度', '$\\nabla\\times\\vec F=\\begin{vmatrix}\\vec i&\\vec j&\\vec k\\\\\\partial_x&\\partial_y&\\partial_z\\\\P&Q&R\\end{vmatrix}$。', '向量场旋转强度。', '$\\nabla\\times(x\\vec i)=\\vec 0$。', '保守场旋度为零（单连通）。'),
    ],
    ['右手定则：四指沿 $L$，拇指为 $\\vec n$', '计算旋度行列式', '应用：法拉第感应定律形式'],
    [prob('求 $\\nabla\\times(2y\\vec i+3z\\vec j+x\\vec k)$。', '行列式展开。', '$(-3,-1,-2)$。'), prob('用斯托克斯验证 $\\oint_L y\\,dx+z\\,dy+x\\,dz$，$L$ 为 $x^2+y^2=1$ 逆时针（$z=0$）。', '算旋度点乘 $dS$。', '可化为二重积分计算。')],
    [mistake('$L$ 与 $\\Sigma$ 定向不匹配', '右手定则'), mistake('旋度行列式符号错', '按标准公式')],
    { difficultyHint: 5, formulas: ['\\oint_L\\vec F\\cdot d\\vec r=\\iint_\\Sigma(\\nabla\\times\\vec F)\\cdot\\vec n\\,dS', '\\nabla\\times\\vec F=\\text{curl}\\,\\vec F'] },
  ),

  'uni-calc-down-c12-s1': body(
    '掌握常数项级数的定义、收敛与发散、基本性质及几何级数。',
    [
      def('级数收敛', '部分和 $S_n=\\sum_{k=1}^n u_k$，若 $\\lim S_n=S$ 存在有限，则 $\\sum u_n$ 收敛于 $S$。', '无穷项求和的极限。', '几何级数 $\\sum ar^n$ 当 $|r|<1$ 收敛于 $a/(1-r)$。', '发散级数无和。', '\\sum u_n=S\\Leftrightarrow\\lim S_n=S'),
      def('必要条件', '收敛级数必有 $\\lim u_n=0$；反之不成立（调和级数反例）。', '项不趋于零必发散。', '$\\sum 1/n$ 发散但 $u_n\\to 0$。', '必要条件不可作充分条件。'),
    ],
    ['线性性：收敛级数可逐项加减数乘', '去掉/添加有限项不改变敛散性', '柯西准则：部分和构成柯西列'],
    [prob('判断 $\\sum_{n=1}^\\infty\\frac1{2^n}$ 的敛散性并求和。', '几何级数 $r=1/2$。', '收敛，和为 1。'), prob('证明 $\\sum\\frac1n$ 发散。', '积分判别或分组。', '调和级数发散。')],
    [mistake('$u_n\\to 0$ 就判收敛', '调和级数反例'), mistake('收敛级数可任意换序', '绝对收敛才可任意换序')],
    { formulas: ['\\sum_{n=0}^\\infty ar^n=\\frac a{1-r}\\ (|r|<1)', 'u_n\\not\\to 0\\Rightarrow\\sum u_n\\text{ 发散}'] },
  ),

  'uni-calc-down-c12-s2': body(
    '掌握正项级数比较、比值、根值审敛法及交错级数莱布尼茨判别法。',
    [
      def('比较审敛', '若 $0\\leq u_n\\leq v_n$，$\\sum v_n$ 收敛则 $\\sum u_n$ 收敛；$\\sum u_n$ 发散则 $\\sum v_n$ 发散。', '与大级数比收敛，小级数比发散。', '$\\sum 1/n^2$ 收敛（$p$ 级数 $p=2$）。', '需正项。', 'u_n\\leq v_n,\\ \\sum v_n\\text{ 收敛}\\Rightarrow\\sum u_n\\text{ 收敛}'),
      def('比值/根值', '$\\lim\\frac{u_{n+1}}{u_n}=\\rho$：$\\rho<1$ 收敛，$>1$ 发散；$\\lim\\sqrt[n]{u_n}=\\rho$ 同理。', '适用于含阶乘、指数。', '$\\sum n!/n^n$ 比值 $\\to 1/e<1$ 收敛。', '$\\rho=1$ 失效需其他法。'),
    ],
    ['莱布尼茨：交错 $u_n\\downarrow 0$ 则收敛', '绝对收敛 $\\Rightarrow$ 收敛', '$p$-级数 $p>1$ 收敛'],
    [prob('判断 $\\sum\\frac{n^2}{2^n}$。', '比值审敛。', '$\\rho=\\lim\\frac{(n+1)^2/2^{n+1}}{n^2/2^n}=\\frac12<1$，收敛。'), prob('判断 $\\sum(-1)^{n-1}/n$。', '莱布尼茨。', '收敛但非绝对收敛。')],
    [mistake('比较级数选不当', '需估计阶'), mistake('$\\rho=1$ 用比值法判发散或收敛', '失效')],
    { difficultyHint: 5, formulas: ['\\lim\\frac{u_{n+1}}{u_n}=\\rho', '\\sum\\frac1{n^p}\\text{ 收敛}\\Leftrightarrow p>1'] },
  ),

  'uni-calc-down-c12-s3': body(
    '掌握幂级数收敛半径、收敛域及和函数的连续性、逐项求导积分。',
    [
      def('幂级数', '$\\sum a_n(x-x_0)^n$；收敛半径 $R=1/\\limsup\\sqrt[n]{|a_n|}$ 或 $R=\\lim|a_n/a_{n+1}|$。', '在 $(x_0-R,x_0+R)$ 内收敛。', '$\\sum x^n/n$ 的 $R=1$。', '端点需单独讨论。', 'R=1/\\limsup\\sqrt[n]{|a_n|}'),
      def('和函数性质', '收敛区间内可逐项求导、逐项积分；和函数连续。', '幂级数是"好"的函数。', '$\\sum nx^n=x/(1-x)^2$。', '端点可能发散但和函数可延拓。'),
    ],
    ['先求 $R$ 再判端点', '和函数微分积分不改变半径（端点另论）', '泰勒级数是特殊幂级数'],
    [prob('求 $\\sum n x^{n-1}$ 的和函数（$|x|<1$）。', '逐项积分 $\\sum x^n=1/(1-x)$ 再求导。', '$1/(1-x)^2$。'), prob('求 $\\sum x^n/n$ 的收敛域。', '$R=1$，$x=1$ 发散，$x=-1$ 条件收敛。', '$[-1,1)$。')],
    [mistake('收敛域漏判端点', '$x=\\pm R$ 单独算'), mistake('逐项求导后收敛半径变小', '一般不变，端点需注意')],
    { formulas: ['\\sum_{n=0}^\\infty x^n=\\frac1{1-x}\\ (|x|<1)', 'R=\\lim|a_n/a_{n+1}|'] },
  ),

  'uni-calc-down-c12-s4': body(
    '掌握函数展开成幂级数：直接法与间接法（代入、求导、积分）。',
    [
      def('泰勒展开', '$f(x)=\\sum\\frac{f^{(n)}(x_0)}{n!}(x-x_0)^n$；麦克劳林 $x_0=0$。', '系数由各阶导数确定。', '$e^x=\\sum x^n/n!$。', '需 $f$ 在 $x_0$ 某邻域有各阶导数且余项趋于零。'),
      def('间接展开', '利用已知展开式通过代入、求导、积分得到新展开。', '避免重复求高阶导。', '$\\ln(1+x)=\\sum(-1)^{n-1}x^n/n$ 由 $\\int 1/(1+x)$ 得。', '收敛域可能缩小。'),
    ],
    ['常用：$e^x,\\sin x,\\cos x,\\ln(1+x),(1+x)^\\alpha$', '奇偶性简化系数', '展开阶数与余项'],
    [prob('将 $1/(1+x^2)$ 展开为 $x$ 的幂级数。', '代入 $-x^2$ 到 $1/(1-u)$。', '$\\sum(-1)^n x^{2n}$，$|x|<1$。'), prob('求 $\\sin x$ 的麦克劳林展开至 $x^5$。', '各阶导数在 0 取值。', '$x-x^3/3!+x^5/5!+\\cdots$。')],
    [mistake('间接展开忘记收敛域', '代入后域可能变'), mistake('非解析函数强行泰勒', '如 $e^{-1/x^2}$ 在 0')],
    { formulas: ['e^x=\\sum\\frac{x^n}{n!}', '\\ln(1+x)=\\sum(-1)^{n-1}\\frac{x^n}{n}'] },
  ),

  'uni-calc-down-c12-s5': body(
    '掌握幂级数在近似计算、求和、积分中的应用。',
    [
      def('近似计算', '用有限项截断幂级数估计函数值并估计余项。', '拉格朗日余项控制误差。', '$\\pi$ 的级数表示。', '收敛慢需加速或换级数。'),
      def('求和', '将数项级数视为幂级数在特殊点的值。', '$\\sum 1/n^2=\\pi^2/6$ 与 $\\ln(1-x)$ 等联系。', '$\\sum n/2^n=2$ 由 $x/(1-x)^2$ 在 $x=1/2$。', '需在收敛域内取值。'),
    ],
    ['逐项积分求和', '微分方程幂级数解', '数值计算选快速收敛展开'],
    [prob('用 $\\ln(1+x)$ 展开近似 $\\ln 1.1$。', '取前几项。', '$\\ln 1.1\\approx 0.1-0.005+\\cdots\\approx 0.0953$。'), prob('求 $\\sum_{n=1}^\\infty n/2^n$。', '令 $S(x)=\\sum nx^n=x/(1-x)^2$，$x=1/2$。', '$S(1/2)=2$。')],
    [mistake('截断项数过少误差大', '用余项估计'), mistake('在发散点代入级数', '需在收敛域内')],
    { formulas: ['|R_n|\\leq\\frac{M}{(n+1)!}|x-x_0|^{n+1}', 'S(x)=\\sum a_n x^n\\Rightarrow\\sum a_n=S(1)'] },
  ),

  'uni-calc-down-c12-s6': body(
    '理解函数项级数一致收敛的定义、判别法（魏尔斯特拉斯 M 判别法）及基本性质。',
    [
      def('一致收敛', '若 $\\forall\\varepsilon>0,\\ \\exists N$，$n>N$ 时 $\\sup_x|R_n(x)|<\\varepsilon$，则 $\\sum u_n(x)$ 在 $D$ 上一致收敛。', '余项对整个域一致小。', '$\\sum x^n$ 在 $[-r,r]$（$r<1$）一致收敛。', '逐点收敛不一定一致收敛。'),
      def('M 判别法', '若 $|u_n(x)|\\leq M_n$ 且 $\\sum M_n$ 收敛，则 $\\sum u_n$ 一致收敛。', '用优级数控制。', '$\\sum\\frac{x^n}{n^2}$ 在 $|x|\\leq 1$ 用 $M_n=1/n^2$。', '需找到合适的 $M_n$。'),
    ],
    ['一致收敛保证逐项积分、连续性和（条件下）逐项求导', '幂级数在收敛区间内闭子区间一致收敛', '傅里叶级数需讨论收敛性'],
    [prob('证明 $\\sum x^n/n^2$ 在 $|x|\\leq 1$ 一致收敛。', 'M 判别法 $M_n=1/n^2$。', '$\\sum 1/n^2$ 收敛。'), prob('说明 $\\sum x^n$ 在 $(0,1)$ 不一致收敛。', '余项 $x^{n+1}/(1-x)$ 在 $x\\to 1$ 无上界。', '一致收敛需闭区间且 $|x|\\leq r<1$。')],
    [mistake('逐点收敛当一致收敛', '需对全体 $x$ 一致'), mistake('逐项求导不验一致收敛', '可能错')],
    { difficultyHint: 5, formulas: ['|u_n(x)|\\leq M_n,\\ \\sum M_n\\text{ 收敛}\\Rightarrow\\text{ 一致收敛}'] },
  ),

  'uni-calc-down-c12-s7': body(
    '掌握傅里叶级数的系数公式及 $2\\pi$ 周期函数展开。',
    [
      def('傅里叶系数', '$f$ 以 $2\\pi$ 为周期：$a_n=\\frac1\\pi\\int_{-\\pi}^\\pi f(x)\\cos nx\\,dx$，$b_n=\\frac1\\pi\\int_{-\\pi}^\\pi f(x)\\sin nx\\,dx$；$f\\sim\\frac{a_0}{2}+\\sum(a_n\\cos nx+b_n\\sin nx)$。', '正交基 $\\{1,\\cos nx,\\sin nx\\}$ 展开。', '方波、锯齿波展开。', '需 $f$ 可积；收敛性另论。', 'a_n=\\frac1\\pi\\int f\\cos nx\\,dx'),
      def('狄利克雷条件', '分段光滑、有限极值点时傅里叶级数收敛于 $\\frac{f(x^+)+f(x^-)}{2}$。', '间断点收敛于左右平均。', '跳跃间断点收敛于中间值。', '不满足条件可能发散。'),
    ],
    ['奇函数仅正弦项（$a_n=0$）', '偶函数仅余弦项', '周期 $T$ 时换元 $t=2\\pi x/T$'],
    [prob('求 $f(x)=x$（$-\\pi<x<\\pi$）的傅里叶级数。', '奇函数，$b_n=\\frac2\\pi\\int_0^\\pi x\\sin nx\\,dx$。', '$2\\sum(-1)^{n+1}\\frac{\\sin nx}{n}$。'), prob('求 $f(x)=|x|$（$-\\pi\\leq x\\leq\\pi$）展开。', '偶函数求 $a_n$。', '仅余弦项。')],
    [mistake('积分区间错', '一个周期 $[-\\pi,\\pi]$'), mistake('间断点认为收敛于函数值', '收敛于左右平均')],
    { formulas: ['a_n=\\frac1\\pi\\int_{-\\pi}^\\pi f\\cos nx\\,dx', 'b_n=\\frac1\\pi\\int_{-\\pi}^\\pi f\\sin nx\\,dx'] },
  ),

  'uni-calc-down-c12-s8': body(
    '掌握一般周期函数的傅里叶级数及复数形式。',
    [
      def('一般周期', '周期 $T$，令 $\\omega=2\\pi/T$，$f(x)\\sim\\frac{a_0}{2}+\\sum(a_n\\cos n\\omega x+b_n\\sin n\\omega x)$，系数积分区间长 $T$。', '任意周期化为标准形。', '周期 2 的函数。', '公式中 $\\omega$ 与 $T$ 对应。'),
      def('复数形式', '$f\\sim\\sum c_n e^{in\\omega x}$，$c_n=\\frac1T\\int f e^{-in\\omega x}dx$；$c_{-n}=\\overline{c_n}$（实函数）。', '指数基展开。', '信号处理常用。', '需理解共轭对称。'),
    ],
    ['先确定周期 $T$ 与 $\\omega$', '非 $2\\pi$ 周期换元', '帕塞瓦尔等式：能量守恒'],
    [prob('求 $f(x)=x$ 在 $(-1,1)$ 周期 2 的傅里叶展开。', '$T=2,\\ \\omega=\\pi$。', '按公式算 $a_n,b_n$。'), prob('写出 $\\cos x$ 的复数傅里叶级数。', '欧拉公式 $\\cos x=\\frac{e^{ix}+e^{-ix}}{2}$。', '$c_1=c_{-1}=1/2$，其余为 0。')],
    [mistake('周期 $T$ 与 $\\omega$ 混淆', '$\\omega=2\\pi/T$'), mistake('复系数共轭关系错', '实函数 $c_{-n}=\\overline{c_n}$')],
    { formulas: ['\\omega=\\frac{2\\pi}{T}', 'c_n=\\frac1T\\int f e^{-in\\omega x}dx'] },
  ),
};
