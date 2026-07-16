/**
 * 人工 curated 难度标签清单
 * 标准：该学段内公认难点 + 教学/公众普遍反馈较难的内容
 * 不含「整理和复习」等综合节；不依赖比例算法
 *
 * tier: 'extreme' → 标题后缀（极难）；'hard' → （困难）
 */
const CURATED_LABELS = {
  // ── 小学 ──────────────────────────────────────────────
  'primary-g5-up-c5-s4': {
    tier: 'hard',
    reason: '首次用方程解应用题，需从文字抽象数量关系，是小学代数思维的门槛。',
  },
  'primary-g5-down-c6-s2': {
    tier: 'hard',
    reason: '异分母通分再运算，步骤多、易错，是分数运算的第一个大坎。',
  },
  'primary-g5-up-c6-s4': {
    tier: 'hard',
    reason: '组合图形需分割或补形，空间想象与面积公式综合运用。',
  },
  'primary-g5-down-c8-s1': {
    tier: 'hard',
    reason: '逻辑推理型「找次品」，需理解最优策略，超出机械计算。',
  },
  'primary-g6-up-c3-s4': {
    tier: 'extreme',
    reason: '分数四则混合运算规则多、优先级易混，是六年级计算错误最高发点之一。',
  },
  'primary-g6-up-c4-s3': {
    tier: 'hard',
    reason: '比的应用题需找对应关系并列式，比例思维对小学生抽象度较高。',
  },
  'primary-g6-up-c5-s3': {
    tier: 'hard',
    reason: '圆面积涉及 π 与半径平方，公式推导与应用题结合易出错。',
  },
  'primary-g6-up-c6-s2': {
    tier: 'hard',
    reason: '百分数、分数、小数互化规则多，是衔接初中有理数的前置难点。',
  },
  'primary-g6-up-c6-s3': {
    tier: 'extreme',
    reason: '百分数应用题（折扣、成数、税率等）是「小升初」经典难点，建模要求高。',
  },
  'primary-g6-up-c8-s1': {
    tier: 'extreme',
    reason: '数形结合、归纳推理，接近竞赛思维，远超普通计算题难度。',
  },
  'primary-g6-down-c3-s5': {
    tier: 'hard',
    reason: '圆锥体积与圆柱关系不直观，公式记忆与条件理解都易错。',
  },
  'primary-g6-down-c4-s2': {
    tier: 'extreme',
    reason: '正反比例概念抽象，需区分变量关系类型，是函数思想的萌芽难点。',
  },
  'primary-g6-down-c4-s3': {
    tier: 'extreme',
    reason: '比例尺与比例应用综合题，公众普遍视为六年级最难应用题类型之一。',
  },
  'primary-g6-down-c5-s1': {
    tier: 'hard',
    reason: '鸽巢原理需抽屉思维，第一次接触往往「想不到」而非「算不对」。',
  },

  // ── 初中 ──────────────────────────────────────────────
  'junior-g8-up-c18-s5': {
    tier: 'hard',
    reason: '分式方程需验根，增根问题是国内初中代数经典易错点。',
  },
  'junior-g9-up-c21-s2': {
    tier: 'hard',
    reason: '配方法、公式法等多种解法，配方对许多学生是第一次「凑完全平方」的硬门槛。',
  },
  'junior-g9-up-c21-s3': {
    tier: 'hard',
    reason: '一元二次方程应用题建模，与二次函数前的代数综合，中考高频难题来源。',
  },
  'junior-g9-up-c22-s1': {
    tier: 'extreme',
    reason: '二次函数图象与性质（开口、对称轴、顶点）抽象度高，被普遍视为初三数学最难章之一。',
  },
  'junior-g9-up-c22-s2': {
    tier: 'extreme',
    reason: '二次函数与方程、不等式三位一体，数形结合要求高，中考压轴题核心背景。',
  },
  'junior-g9-up-c22-s3': {
    tier: 'extreme',
    reason: '二次函数实际问题（最值、面积、利润）是中考压轴最常见类型，公众认知度极高。',
  },
  'junior-g9-up-c24-s2': {
    tier: 'hard',
    reason: '直线与圆位置关系含切线性质与判定，几何证明与计算并重。',
  },
  'junior-g9-down-c26-s1': {
    tier: 'hard',
    reason: '反比例函数图象与性质，负指数、象限分布易混淆。',
  },
  'junior-g9-down-c26-s2': {
    tier: 'hard',
    reason: '反比例函数应用需识别变量关系，与一次函数对比理解成本高。',
  },
  'junior-g9-down-c27-s1': {
    tier: 'hard',
    reason: '相似概念与比例线段，为相似三角形证明打基础，抽象度高于全等。',
  },
  'junior-g9-down-c27-s2': {
    tier: 'extreme',
    reason: '相似三角形证明与计算，中考几何压轴高频考点，需辅助线构造。',
  },
  'junior-g9-down-c28-s1': {
    tier: 'hard',
    reason: '锐角三角函数定义与特殊角值，从几何跨入三角，符号象限易错。',
  },
  'junior-g9-down-c28-s2': {
    tier: 'extreme',
    reason: '解直角三角形综合应用（仰角俯角、坡度），需建模+三角+计算多步联动。',
  },

  // ── 高中 ──────────────────────────────────────────────
  'senior-bx1-c2-s3': {
    tier: 'hard',
    reason: '二次函数、方程、不等式「三个二次」统一，含参讨论是高一常见卡点。',
  },
  'senior-bx1-c5-s5': {
    tier: 'hard',
    reason: '三角恒等变换公式多、路径选择灵活，化简证明易「无从下手」。',
  },
  'senior-bx1-c5-s6': {
    tier: 'hard',
    reason: 'y=Asin(ωx+φ) 图象变换涉及平移与伸缩顺序，是全国卷常见失分点。',
  },
  'senior-bx2-c8-s5': {
    tier: 'hard',
    reason: '空间线面平行证明，需线线→线面→面面推理链，立体几何入门难点。',
  },
  'senior-bx2-c8-s6': {
    tier: 'extreme',
    reason: '空间线面垂直（尤其是线面垂直判定定理），高考立体几何大题核心，公众反馈难。',
  },
  'senior-xx1-c1-s4': {
    tier: 'extreme',
    reason: '空间向量求角、求距离，需建系与法向量，是解析化立体几何的硬门槛。',
  },
  'senior-xx1-c2-s5': {
    tier: 'hard',
    reason: '直线与圆、圆与圆位置关系，含弦长、切线、公共弦，计算与几何结合。',
  },
  'senior-xx1-c3-s1': {
    tier: 'extreme',
    reason: '椭圆定义、方程、离心率，圆锥曲线第一站，计算量大且概念多。',
  },
  'senior-xx1-c3-s2': {
    tier: 'extreme',
    reason: '双曲线渐近线、离心率，与椭圆对比易混，是圆锥曲线持续难点。',
  },
  'senior-xx1-c3-s3': {
    tier: 'extreme',
    reason: '抛物线定义与焦点准线，高考解析几何大题最高频背景之一。',
  },
  'senior-xx2-c4-s4': {
    tier: 'hard',
    reason: '数学归纳法两步骤证明，归纳假设的使用对逻辑要求高于普通代数。',
  },
  'senior-xx2-c5-s1': {
    tier: 'hard',
    reason: '导数极限定义，从平均变化率到瞬时变化率，是微积分思想第一次严格出现。',
  },
  'senior-xx2-c5-s2': {
    tier: 'hard',
    reason: '复合函数、隐函数求导法则多，计算链条长易错。',
  },
  'senior-xx2-c5-s3': {
    tier: 'extreme',
    reason: '导数研究单调性、极值、最值，高考选填与解答压轴核心工具，公认高中最难块之一。',
  },
  'senior-xx3-c6-s2': {
    tier: 'extreme',
    reason: '排列组合计数，「分不分顺序」「分不分步」易混，是全国卷选填经典难题。',
  },
  'senior-xx3-c6-s3': {
    tier: 'hard',
    reason: '二项式定理通项与系数，符号与组合数细节多。',
  },
  'senior-xx3-c7-s1': {
    tier: 'hard',
    reason: '条件概率与全概率公式，需正确画树图或列式，概率论入门难点。',
  },
  'senior-xx3-c7-s5': {
    tier: 'hard',
    reason: '正态分布与 3σ 原则，连续型概率第一次严格接触。',
  },
  'senior-xx3-c8-s2': {
    tier: 'hard',
    reason: '线性回归最小二乘思想，统计与代数交叉，新高考常考。',
  },
  'senior-xx3-c8-s3': {
    tier: 'extreme',
    reason: '列联表卡方独立性检验，公式与自由度理解双难，新教材重点且学生反馈难。',
  },

  // ── 大学 ──────────────────────────────────────────────
  'uni-calc-up-c1-s6': {
    tier: 'hard',
    reason: '夹逼准则与两个重要极限，ε-δ 思想的前奏，极限证明入门难点。',
  },
  'uni-calc-up-c3-s1': {
    tier: 'hard',
    reason: '罗尔、拉格朗日、柯西中值定理，证明题与几何意义并重。',
  },
  'uni-calc-up-c3-s3': {
    tier: 'extreme',
    reason: '泰勒公式带 Peano/Lagrange 余项，展开阶数选择与证明是经典高数难点。',
  },
  'uni-calc-up-c4-s2': {
    tier: 'hard',
    reason: '换元积分需凑微分与三角换元，技巧性强、无固定模板。',
  },
  'uni-calc-up-c4-s4': {
    tier: 'hard',
    reason: '有理函数部分分式分解，代数预处理繁琐易错。',
  },
  'uni-calc-up-c5-s4': {
    tier: 'hard',
    reason: '反常积分敛散性判别，需与极限、比较法联动。',
  },
  'uni-calc-up-c7-s8': {
    tier: 'hard',
    reason: '常系数非齐次线性微分方程特解待定，类型判别与系数求解步骤多。',
  },
  'uni-calc-down-c9-s4': {
    tier: 'hard',
    reason: '多元复合链式法则，树状图求导路径易漏项。',
  },
  'uni-calc-down-c10-s3': {
    tier: 'hard',
    reason: '三重积分区域投影与换序，空间区域想象是公认难点。',
  },
  'uni-calc-down-c11-s2': {
    tier: 'hard',
    reason: '第二类曲线积分与路径有关，方向、参数化、格林公式条件易混。',
  },
  'uni-calc-down-c11-s3': {
    tier: 'extreme',
    reason: '格林公式将线积分与二重积分联系，条件（单连通、P/Q 连续可微）与方向易错。',
  },
  'uni-calc-down-c11-s5': {
    tier: 'hard',
    reason: '第二类曲面积分，法向选取与投影三公式记忆负担大。',
  },
  'uni-calc-down-c11-s6': {
    tier: 'extreme',
    reason: '高斯公式（散度定理）三维体积分与曲面积分转换，高数下册 TOP 难点之一。',
  },
  'uni-calc-down-c11-s7': {
    tier: 'extreme',
    reason: '斯托克斯公式（旋度定理）涉及 curl 与定向，国内外教材均视为向量分析最难节之一。',
  },
  'uni-calc-down-c12-s2': {
    tier: 'extreme',
    reason: '级数审敛法（比较、比值、根值、积分判别）需选法灵活，无万能套路。',
  },
  'uni-calc-down-c12-s6': {
    tier: 'extreme',
    reason: '一致收敛定义与 M-判别法、Weierstrass 判别，分析严谨性要求高。',
  },
  'uni-calc-down-c12-s7': {
    tier: 'hard',
    reason: '傅里叶系数积分与奇延拓偶延拓，周期与对称性判断易错。',
  },
  'uni-la-c1-s3': {
    tier: 'hard',
    reason: 'n 阶行列式定义与全排列符号，抽象度高，为后续计算奠基。',
  },
  'uni-la-c2-s3': {
    tier: 'hard',
    reason: '逆矩阵与伴随矩阵，可逆判定与计算在方程组中关键。',
  },
  'uni-la-c3-s3': {
    tier: 'hard',
    reason: '线性方程组解的判定（秩 vs 增广秩），无穷多解通解结构。',
  },
  'uni-la-c4-s2': {
    tier: 'extreme',
    reason: '线性相关/无关判定与极大无关组，线代抽象核心，挂科率高的章节。',
  },
  'uni-la-c4-s5': {
    tier: 'hard',
    reason: '解的结构（特解+齐次通解），需与向量空间语言统一理解。',
  },
  'uni-la-c5-s2': {
    tier: 'extreme',
    reason: '特征值特征向量，多项式求根+解齐次方程组，应用贯穿对角化与微分方程。',
  },
  'uni-la-c5-s4': {
    tier: 'extreme',
    reason: '实对称矩阵正交对角化，步骤多且必须正交化，考研/期末高频。',
  },
  'uni-la-c5-s5': {
    tier: 'extreme',
    reason: '二次型与标准形、惯性指数，与特征值理论深度绑定。',
  },
  'uni-prob-c1-s5': {
    tier: 'hard',
    reason: '条件概率与乘法公式，贝叶斯雏形，树图列式易错。',
  },
  'uni-prob-c3-s3': {
    tier: 'hard',
    reason: '条件密度与条件期望，连续型概率核心概念。',
  },
  'uni-prob-c3-s5': {
    tier: 'extreme',
    reason: '两个随机变量函数的分布（Jacobian 法），多元变换公式难记难用。',
  },
  'uni-prob-c5-s2': {
    tier: 'hard',
    reason: '中心极限定理条件与意义，从样本均值到正态近似的桥梁。',
  },
  'uni-prob-c7-s2': {
    tier: 'hard',
    reason: '最大似然估计求导设方程，与微积分、统计结合。',
  },
  'uni-prob-c8-s3': {
    tier: 'extreme',
    reason: '假设检验（u 检验、t 检验、χ² 检验）选统计量与拒绝域，统计推断综合难点。',
  },
};

module.exports = { CURATED_LABELS };
