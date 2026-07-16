module.exports = { ALL_TOPICS: [
  {
    "key": "10000以内数的认识",
    "summary": "认识万位，掌握10000以内数的读写、组成与大小比较，理解满十进一向更高数位扩展。",
    "concepts": [
      {
        "name": "万位与位值",
        "definition": "在千位左边是万位。10000是一万，10个一千是一万。数位顺序为个、十、百、千、万，相邻数位进率是10，每一位上的数字表示有几个相应的计数单位。",
        "intuition": "计数单位每满10就向高位进1，像十进制\"打包\"成更大单位。",
        "example": "9999再加1得10000；一万写作10000，读作一万。",
        "counterexample": "认为9999是四位数中\"最大\"且不能再增加。"
      },
      {
        "name": "10000以内数的读写",
        "definition": "读数从高位到低位，中间一个0读\"零\"，末尾0不读；写数哪一位上有几就写几，没有数就用0占位，保证数位不错位。",
        "intuition": "0是占位符，没有0则3040可能写成34。",
        "example": "3040读作三千零四十；五千零六写作5006。",
        "counterexample": "5006读成五千六或五千零零六。"
      }
    ],
    "keyPoints": [
      "理解万位及与千位的关系",
      "正确读写含中间0的四位数",
      "会比较10000以内数的大小",
      "能用数位表或算盘表示四位数"
    ],
    "typicalProblems": [
      {
        "question": "写出三千零五十。",
        "approach": "从高位写，十位是5，个位0。",
        "solution": "3050。"
      },
      {
        "question": "比较4567与4657。",
        "approach": "千位、百位相同，比十位4<6。",
        "solution": "4567<4657。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "写数漏写0",
        "reason": "三千零五应写3005，不是35。"
      },
      {
        "mistake": "末尾0多读",
        "reason": "4500读作四千五百，末尾零不读。"
      }
    ]
  },
  {
    "key": "1000以内数的认识",
    "summary": "掌握1000以内数的读写、组成与大小比较，理解十位、百位、千位的位值含义。",
    "concepts": [
      {
        "name": "位值与数位",
        "definition": "1000以内数按\"个、十、百、千\"排列，每一位上的数字表示有几个相应的计数单位。356表示3个百、5个十、6个一，各数位互不干扰。",
        "intuition": "数字站的位置决定它代表多大，就像钱币中100元与1元面值不同。",
        "example": "356=300+50+6；读作三百五十六，写作356。",
        "counterexample": "把356读成\"三五十六\"或漏读中间的零。"
      },
      {
        "name": "数的组成与比较",
        "definition": "比较1000以内数的大小：先比位数，位数相同从最高位比起。数的组成可用加法形式表示，如789=700+80+9，便于理解位值。",
        "intuition": "位数多的数更大；最高位相同就比下一位。",
        "example": "比较508与580：百位都是5，十位0<8，所以508<580。",
        "formula": "\\text{位数多} \\Rightarrow \\text{数更大}"
      }
    ],
    "keyPoints": [
      "会读写1000以内数",
      "会用数位表分析组成",
      "掌握从高位到低位比较大小",
      "能找接近整百、整千的数"
    ],
    "typicalProblems": [
      {
        "question": "写出由5个百、3个十、2个一组成的数。",
        "approach": "看各数位有几个计数单位。",
        "solution": "532，读作五百三十二。"
      },
      {
        "question": "在□里填>、<或=：699□701。",
        "approach": "比百位，6<7。",
        "solution": "699<701。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "中间有0读错",
        "reason": "406读作四百零六，不能读成四百六。"
      },
      {
        "mistake": "比较时从个位比起",
        "reason": "应从最高位（左端）开始逐位比较。"
      }
    ],
    "formulas": [
      "356=3\\times100+5\\times10+6"
    ]
  },
  {
    "key": "24时计时法",
    "summary": "掌握24时计时法与12时计时法的换算，能计算经过的时间。",
    "concepts": [
      {
        "name": "24时计时法",
        "definition": "一天24小时，从0时到24时。下午1时记作13时，晚上8时记作20时。24时计时法不用\"上午\"\"下午\"，直接用0～24表示，便于计算时间差。",
        "intuition": "把下午时间加12就得到24时制。",
        "example": "下午3时=15时；20时=晚上8时。",
        "counterexample": "把13时说成下午1时也可以，但计算时要统一制式。"
      },
      {
        "name": "经过的时间",
        "definition": "求经过时间用结束时刻减开始时刻。跨午夜的要注意：如22时到次日2时，可先算22时到24时2小时，再加2时，共4小时。",
        "intuition": "画时间轴分段计算更清晰。",
        "example": "8:30到11:15经过2小时45分。",
        "formula": "t_{\\text{经过}}=t_{\\text{结束}}-t_{\\text{开始}}"
      }
    ],
    "keyPoints": [
      "会把12时制化为24时制",
      "会计算同一天内经过的时间",
      "能处理跨午夜的时间问题",
      "会用时间轴辅助理解"
    ],
    "typicalProblems": [
      {
        "question": "电影14:00开始16:30结束，看了多久？",
        "approach": "16:30-14:00。",
        "solution": "2小时30分。"
      },
      {
        "question": "把晚上9时40分用24时计时法表示。",
        "approach": "9+12=21。",
        "solution": "21:40。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "下午时间忘记加12",
        "reason": "下午1时=13时，不是1时。"
      },
      {
        "mistake": "分钟相减借位错",
        "reason": "30分-45分需从小时借1当60分。"
      }
    ]
  },
  {
    "key": "2、5的倍数的特征",
    "summary": "掌握2、5的倍数的判断方法，理解个位数字与整除的关系。",
    "concepts": [
      {
        "name": "2的倍数特征",
        "definition": "个位是0、2、4、6、8的整数都是2的倍数。因为10是2的倍数，十位及以上不影响个位奇偶性，所以只需看个位。",
        "intuition": "偶数个一才能每2个一组分完。",
        "example": "124、580是2的倍数；127不是。",
        "formula": "\\text{个位}\\in\\{0,2,4,6,8\\}"
      },
      {
        "name": "5的倍数特征",
        "definition": "个位是0或5的整数都是5的倍数。因为10=2×5，整十都是5的倍数，再加上个位0或5仍能被5整除。。5个一才能凑成整五。。235、760是5的倍数；237不是。。相关公式：\\text{个位}\\in\\{0,5\\}",
        "intuition": "5个一才能凑成整五。",
        "example": "235、760是5的倍数；237不是。",
        "formula": "\\text{个位}\\in\\{0,5\\}"
      }
    ],
    "keyPoints": [
      "看个位判断2的倍数",
      "看个位判断5的倍数",
      "理解既是2又是5的倍数是个位0",
      "会在数列中找2或5的倍数"
    ],
    "typicalProblems": [
      {
        "question": "452是2的倍数吗？",
        "approach": "看个位2。",
        "solution": "是，个位是2。"
      },
      {
        "question": "既是2又是5的倍数，个位可能是几？",
        "approach": "同时满足两个条件。",
        "solution": "只能是0。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "看各位数字之和",
        "reason": "那是3的倍数特征，不是2或5。"
      },
      {
        "mistake": "认为大数不是2的倍数",
        "reason": "只看个位，与位数无关。"
      }
    ]
  },
  {
    "key": "2～6的乘法口诀",
    "summary": "熟记2～6的乘法口诀，理解乘法是相同加数的简便运算。",
    "concepts": [
      {
        "name": "乘法口诀结构",
        "definition": "2～6的乘法口诀共25句（含1的乘法），如\"二三得六\"表示2×3=6。口诀前半部分较小因数，后半得积。熟练口诀可快速口算乘法。",
        "intuition": "口诀是相同加数求和的压缩记忆。",
        "example": "4×5=20对应\"四五二十\"；3×6=18对应\"三六十八\"。"
      },
      {
        "name": "乘法的意义",
        "definition": "求几个相同加数的和的简便运算。3×4既表示3个4相加4+4+4=12，也表示4个3相加。交换因数位置积不变。",
        "intuition": "乘法比重复加法更快。",
        "example": "5×6=30表示5个6或6个5。",
        "formula": "a\\times b=b\\times a"
      }
    ],
    "keyPoints": [
      "熟练背诵2～6的口诀",
      "理解口诀对应的加法",
      "会用口诀求积",
      "知道交换因数积不变"
    ],
    "typicalProblems": [
      {
        "question": "6×4=?",
        "approach": "想\"四六二十四\"。",
        "solution": "24。"
      },
      {
        "question": "3个5是多少？",
        "approach": "列式3×5。",
        "solution": "15。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "口诀顺序记混",
        "reason": "如把\"五六三十\"记成\"五六三十五\"。"
      },
      {
        "mistake": "把因数顺序当不同题",
        "reason": "3×7与7×3积相同。"
      }
    ]
  },
  {
    "key": "3的倍数的特征",
    "summary": "掌握3的倍数的判断：各位数字之和是3的倍数。",
    "concepts": [
      {
        "name": "各位数字之和",
        "definition": "把一个整数各位上的数字相加，若和是3的倍数，则这个数是3的倍数；否则不是。如123：1+2+3=6，6是3的倍数，所以123是3的倍数。",
        "intuition": "3的倍数不能只看个位，要\"合并\"各位。",
        "example": "456：4+5+6=15，15÷3=5，456是3的倍数。",
        "counterexample": "个位是3的数不一定是3的倍数，如13。"
      },
      {
        "name": "与2、5倍数的区别",
        "definition": "2和5的倍数只看个位；3的倍数看各位数字之和。9的倍数也是各位数字之和是9的倍数。这些特征来自位值与进位制性质。",
        "intuition": "不同倍数有不同的\"快捷判断法\"。",
        "example": "27：2+7=9，是3的倍数；28：2+8=10，不是。"
      }
    ],
    "keyPoints": [
      "会算各位数字之和",
      "用和能否被3整除来判断",
      "区分2、3、5倍数特征",
      "能在100以内找3的倍数"
    ],
    "typicalProblems": [
      {
        "question": "231是3的倍数吗？",
        "approach": "2+3+1=6。",
        "solution": "是，6是3的倍数。"
      },
      {
        "question": "在12～20中哪些是3的倍数？",
        "approach": "逐个检验各位和。",
        "solution": "12、15、18。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "只看个位判断",
        "reason": "如14个位4但不是3的倍数。"
      },
      {
        "mistake": "数字和算错",
        "reason": "多位数要全部相加。"
      }
    ]
  },
  {
    "key": "7的乘法口诀",
    "summary": "熟记7的乘法口诀，并能与已学口诀联系。",
    "concepts": [
      {
        "name": "7的口诀",
        "definition": "7的乘法口诀从\"一七得七\"到\"七七四十九\"共9句。7×8=56、7×9=63可借助已学8、9的口诀。7的倍数个位有规律：7、4、1、8、5、2、9、6、3循环。",
        "intuition": "7×7=49是7的口诀中最大积。",
        "example": "7×6=42；7×9=63。"
      },
      {
        "name": "与加法互验",
        "definition": "7×n等于n个7相加。可用加法验算乘法，或用交换律7×8=8×7=56。。不会口诀时可改用加法。。7×5=35，即7+7+7+7+7=35。。相关公式：7\\times n=\\underbrace{7+7+\\cdots+7}_{n\\text{个}}",
        "intuition": "不会口诀时可改用加法。",
        "example": "7×5=35，即7+7+7+7+7=35。",
        "formula": "7\\times n=\\underbrace{7+7+\\cdots+7}_{n\\text{个}}"
      }
    ],
    "keyPoints": [
      "背诵7的乘法口诀",
      "会用7的口诀口算",
      "知道7×8、7×9与8、9口诀的关系",
      "能逆运用口诀求因数"
    ],
    "typicalProblems": [
      {
        "question": "7×8=?",
        "approach": "想\"七八五十六\"。",
        "solution": "56。"
      },
      {
        "question": "（ ）×7=42",
        "approach": "想六七四十二。",
        "solution": "6。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "7×8与8×7混淆积",
        "reason": "两者积都是56，但口诀都是\"七八五十六\"。"
      },
      {
        "mistake": "7×7算成48",
        "reason": "\"七七四十九\"不是四十八。"
      }
    ]
  },
  {
    "key": "8的乘法口诀",
    "summary": "熟记8的乘法口诀，理解8的倍数特点。",
    "concepts": [
      {
        "name": "8的口诀",
        "definition": "8的乘法口诀从\"一八得八\"到\"八八六十四\"共8句。8×9=72。8的倍数个位按8、6、4、2、0循环。",
        "intuition": "8是2的倍数，也是4的倍数。",
        "example": "8×7=56；8×6=48。"
      },
      {
        "name": "与4、2的关系",
        "definition": "8×n=4×(2n)=2×(4n)，可拆成已学口诀组合。如8×6=8×3×2=24×2=48。。大口诀可拆成小口诀。。8×5=40，也是4×10。。相关公式：8\\times n=2\\times(4\\times n)",
        "intuition": "大口诀可拆成小口诀。",
        "example": "8×5=40，也是4×10。",
        "formula": "8\\times n=2\\times(4\\times n)"
      }
    ],
    "keyPoints": [
      "背诵8的乘法口诀",
      "快速口算8的乘法",
      "利用8=2×4拆分计算",
      "会逆求因数"
    ],
    "typicalProblems": [
      {
        "question": "8×9=?",
        "approach": "\"八九七十二\"。",
        "solution": "72。"
      },
      {
        "question": "8×（ ）=64",
        "approach": "\"八八六十四\"。",
        "solution": "8。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "8×7算成54",
        "reason": "应为56。"
      },
      {
        "mistake": "8×0得8",
        "reason": "任何数乘0得0。"
      }
    ]
  },
  {
    "key": "9的乘法口诀",
    "summary": "熟记9的乘法口诀，发现9的乘法规律。",
    "concepts": [
      {
        "name": "9的口诀与规律",
        "definition": "9的乘法口诀从\"一九得九\"到\"九九八十一\"。9×n的十位是n-1，个位与十位之和为9（n≠10时），如9×7=63，6+3=9。",
        "intuition": "用\"手指法\"或数位规律帮助记忆。",
        "example": "9×4=36；9×9=81。",
        "formula": "9\\times n=10n-n"
      },
      {
        "name": "9的倍数特征",
        "definition": "各位数字之和是9的倍数的整数是9的倍数。如738：7+3+8=18，18是9的倍数，738÷9=82。",
        "intuition": "与3的倍数特征类似但要求更高。",
        "example": "99是9的倍数；98不是。"
      }
    ],
    "keyPoints": [
      "背诵9的乘法口诀",
      "发现9×n的个位十位规律",
      "用各位和判断9的倍数",
      "会逆用口诀"
    ],
    "typicalProblems": [
      {
        "question": "9×6=?",
        "approach": "\"六九五十四\"。",
        "solution": "54。"
      },
      {
        "question": "459是9的倍数吗？",
        "approach": "4+5+9=18。",
        "solution": "是。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "9×7算成56",
        "reason": "应为63。"
      },
      {
        "mistake": "手指法数错",
        "reason": "弯曲第n根，两侧手指数即十位个位。"
      }
    ]
  },
  {
    "key": "一个数乘分数",
    "summary": "掌握分数乘法的计算法则，理解求一个数的几分之几。",
    "concepts": [
      {
        "name": "分数乘法意义",
        "definition": "一个数乘分数表示求这个数的几分之几是多少。如6×\\frac{2}{3}表示求6的\\frac{2}{3}是多少，即把6平均分成3份取2份，得4。",
        "intuition": "分数乘法是\"取一部分\"的运算。",
        "example": "6×\\frac{2}{3}=4；10×\\frac{1}{5}=2。"
      },
      {
        "name": "计算法则",
        "definition": "整数乘分数：用整数乘分子作分子，分母不变，能约分先约分。6×\\frac{2}{3}=\\frac{6×2}{3}=\\frac{12}{3}=4。",
        "intuition": "先约分再乘更简便。",
        "example": "8×\\frac{3}{4}=\\frac{8×3}{4}=6。",
        "formula": "a\\times\\frac{b}{c}=\\frac{a\\times b}{c}"
      }
    ],
    "keyPoints": [
      "理解求一个数的几分之几",
      "整数乘分数先约分再算",
      "结果化成最简分数",
      "能解简单应用题"
    ],
    "typicalProblems": [
      {
        "question": "计算15×\\frac{2}{5}。",
        "approach": "15与5约分得3。",
        "solution": "6。"
      },
      {
        "question": "一根绳长12m，用去\\frac{1}{4}，用去多少？",
        "approach": "12×\\frac{1}{4}。",
        "solution": "3m。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "分子分母都乘整数",
        "reason": "只乘分子，分母不变。"
      },
      {
        "mistake": "忘记约分",
        "reason": "如4×\\frac{1}{2}应得2不是\\frac{4}{2}。"
      }
    ],
    "formulas": [
      "a\\times\\frac{b}{c}=\\frac{ab}{c}"
    ]
  },
  {
    "key": "一个数除以分数",
    "summary": "掌握分数除法的计算：除以一个分数等于乘它的倒数。",
    "concepts": [
      {
        "name": "除以分数的意义",
        "definition": "一个数除以分数表示已知一个数的几分之几是多少，求这个数。如6÷\\frac{2}{3}=9，表示\\frac{2}{3}是6时原数是9。",
        "intuition": "除法是乘法的逆运算。",
        "example": "6÷\\frac{2}{3}=9，因为9×\\frac{2}{3}=6。"
      },
      {
        "name": "除法法则",
        "definition": "除以一个分数等于乘这个分数的倒数。6÷\\frac{2}{3}=6×\\frac{3}{2}=9。计算时先写乘倒数，再约分。",
        "intuition": "\"除以\"变\"乘以\"，除数变倒数。",
        "example": "\\frac{5}{6}÷\\frac{5}{12}=\\frac{5}{6}×\\frac{12}{5}=2。",
        "formula": "a\\div\\frac{b}{c}=a\\times\\frac{c}{b}"
      }
    ],
    "keyPoints": [
      "理解分数除法的意义",
      "除以一个分数等于乘倒数",
      "先约分再计算",
      "会解简单应用题"
    ],
    "typicalProblems": [
      {
        "question": "计算8÷\\frac{4}{5}。",
        "approach": "8×\\frac{5}{4}。",
        "solution": "10。"
      },
      {
        "question": "\\frac{2}{3}÷\\frac{4}{9}=?",
        "approach": "乘\\frac{9}{4}。",
        "solution": "\\frac{3}{2}。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "倒数乘错",
        "reason": "\\frac{2}{3}的倒数是\\frac{3}{2}。"
      },
      {
        "mistake": "只乘分子不乘分母",
        "reason": "要用整个分数的倒数。"
      }
    ],
    "formulas": [
      "a\\div\\frac{b}{c}=a\\times\\frac{c}{b}"
    ]
  },
  {
    "key": "一个数除以小数",
    "summary": "掌握除数是小数的除法：把除数化为整数再除。",
    "concepts": [
      {
        "name": "商不变性质",
        "definition": "被除数和除数同时乘或除以相同的数（0除外），商不变。利用此性质把除数的小数点向右移动几位，被除数也移动相同位数，使除数变成整数。",
        "intuition": "同时扩大相同倍数，商不变。",
        "example": "7.5÷0.25=750÷25=30。"
      },
      {
        "name": "竖式计算",
        "definition": "除数是一位小数，除数和被除数的小数点都向右移1位；除数是两位小数移2位。若被除数位数不够末尾补0。再按除数是整数的除法计算。",
        "intuition": "把\"除小数\"转化为\"除整数\"。",
        "example": "6.3÷0.7=63÷7=9；0.56÷0.02=56÷2=28。",
        "formula": "a\\div b=a\\times\\frac{1}{b}\\ (b\\neq0)"
      }
    ],
    "keyPoints": [
      "利用商不变性质移小数点",
      "除数几位小数就移几位",
      "被除数位数不够补0",
      "商的小数点位置正确"
    ],
    "typicalProblems": [
      {
        "question": "计算4.2÷0.6。",
        "approach": "移一位变42÷6。",
        "solution": "7。"
      },
      {
        "question": "0.675÷0.45=?",
        "approach": "移两位变67.5÷45。",
        "solution": "1.5。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "只移除数小数点",
        "reason": "被除数必须移相同位数。"
      },
      {
        "mistake": "商的小数点忘点",
        "reason": "对齐被除数新的小数点。"
      }
    ]
  },
  {
    "key": "三角形的内角和",
    "summary": "掌握三角形内角和等于180°，并能求未知角。",
    "concepts": [
      {
        "name": "内角和定理",
        "definition": "任意三角形的三个内角之和等于180°。可通过剪拼、平行线证明。知道两个角可求第三个角：第三个角=180°-已知两角之和。",
        "intuition": "三角形内角\"拼\"起来是一条直线。",
        "example": "60°+70°+50°=180°；已知40°和60°，第三角80°。",
        "formula": "\\angle A+\\angle B+\\angle C=180°"
      },
      {
        "name": "应用",
        "definition": "等腰三角形两底角相等；直角三角形两锐角互余。利用内角和与特殊三角形性质可快速求角。。特殊三角形有额外角度关系。。直角三角形35°+55°=90°。",
        "intuition": "特殊三角形有额外角度关系。",
        "example": "直角三角形35°+55°=90°。"
      }
    ],
    "keyPoints": [
      "记住内角和180°",
      "已知两角求第三角",
      "直角三角形两锐角互余",
      "等腰三角形两底角相等"
    ],
    "typicalProblems": [
      {
        "question": "三角形两角45°和65°，第三角？",
        "approach": "180-45-65。",
        "solution": "70°。"
      },
      {
        "question": "直角三角形一个锐角30°，另一个？",
        "approach": "90-30。",
        "solution": "60°。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "内角和用360°",
        "reason": "三角形内角和是180°不是360°。"
      },
      {
        "mistake": "外角当内角",
        "reason": "要用三角形内部的角。"
      }
    ],
    "formulas": [
      "\\angle A+\\angle B+\\angle C=180°"
    ]
  },
  {
    "key": "三角形的分类",
    "summary": "按角和边对三角形分类：锐角、直角、钝角；等边、等腰、一般。",
    "concepts": [
      {
        "name": "按角分类",
        "definition": "锐角三角形：三个角都是锐角；直角三角形：一个直角；钝角三角形：一个钝角。每个三角形按角分只属于其中一类。",
        "intuition": "看最大的角决定类型。",
        "example": "三个角60°是锐角三角形；90°、45°、45°是直角三角形。"
      },
      {
        "name": "按边分类",
        "definition": "等边三角形三边相等，三个角都是60°；等腰三角形两边相等，两底角相等；不等边三角形三边都不等。。边相等带来角相等。。等边三角形是特殊的等腰三角形。",
        "intuition": "边相等带来角相等。",
        "example": "等边三角形是特殊的等腰三角形。"
      }
    ],
    "keyPoints": [
      "按角分三类",
      "按边分等边、等腰、不等边",
      "等边三角形是特殊等腰",
      "一个三角形可同时按角和边描述"
    ],
    "typicalProblems": [
      {
        "question": "有一个角100°，是什么三角形？",
        "approach": "100°>90°是钝角。",
        "solution": "钝角三角形。"
      },
      {
        "question": "三边都是5cm，是什么三角形？",
        "approach": "三边相等。",
        "solution": "等边三角形。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "有两个直角",
        "reason": "三角形最多一个直角。"
      },
      {
        "mistake": "等腰只按角分",
        "reason": "等腰是按边分类。"
      }
    ]
  },
  {
    "key": "三角形的特性",
    "summary": "认识三角形的边、角、顶点，理解稳定性与三边关系。",
    "concepts": [
      {
        "name": "三角形的组成",
        "definition": "三角形由三条线段围成，有三个顶点、三条边、三个角。任意两边之和大于第三边，这是能否构成三角形的条件。",
        "intuition": "最短路径是直线，所以两边之和大于第三边。",
        "example": "3、4、5能组成三角形；1、2、4不能。",
        "formula": "a+b>c,\\ b+c>a,\\ c+a>b"
      },
      {
        "name": "稳定性",
        "definition": "三角形三边长度固定时形状唯一，不易变形，具有稳定性。四边形易变形。建筑中常用三角形结构。。拉三角形框架形状不变。。自行车架、埃菲尔铁塔用三角形结构。",
        "intuition": "拉三角形框架形状不变。",
        "example": "自行车架、埃菲尔铁塔用三角形结构。"
      }
    ],
    "keyPoints": [
      "认识边、角、顶点",
      "三边关系判断能否组成三角形",
      "理解三角形稳定性",
      "区分三角形与四边形特性"
    ],
    "typicalProblems": [
      {
        "question": "2cm、3cm、6cm能组成三角形吗？",
        "approach": "2+3=5<6。",
        "solution": "不能。"
      },
      {
        "question": "为什么建筑用三角架？",
        "approach": "联系稳定性。",
        "solution": "三角形结构稳定不易变形。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "只比较两边之和等于第三边",
        "reason": "必须大于，等于不能组成。"
      },
      {
        "mistake": "认为四边形更稳定",
        "reason": "四边形易变形，三角形稳定。"
      }
    ]
  },
  {
    "key": "三角形的面积",
    "summary": "掌握三角形面积公式：底×高÷2。",
    "concepts": [
      {
        "name": "面积公式",
        "definition": "三角形面积等于底乘高除以2。高是从顶点向底边作的垂线段。任意三角形都可看作平行四边形的一半。。两个完全一样的三角形可拼成平行四边形。。底10cm高6cm，面积=10×6÷2=30cm²。。相关公式：S=\\frac{1}{2}ah",
        "intuition": "两个完全一样的三角形可拼成平行四边形。",
        "example": "底10cm高6cm，面积=10×6÷2=30cm²。",
        "formula": "S=\\frac{1}{2}ah"
      },
      {
        "name": "底与高的对应",
        "definition": "底和高必须互相垂直且对应。可以任意边为底，但高必须是该边上的高。钝角三角形的高可能在三角形外部。。换底就要换对应的高。。以5cm边为底，该边上的高是4cm，面积=10cm²。",
        "intuition": "换底就要换对应的高。",
        "example": "以5cm边为底，该边上的高是4cm，面积=10cm²。"
      }
    ],
    "keyPoints": [
      "记住S=ah÷2",
      "底和高必须垂直对应",
      "单位写平方单位",
      "会求已知面积的底或高"
    ],
    "typicalProblems": [
      {
        "question": "底8m高5m，面积？",
        "approach": "8×5÷2。",
        "solution": "20m²。"
      },
      {
        "question": "面积24cm²，底12cm，高？",
        "approach": "24×2÷12。",
        "solution": "4cm。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "忘记除以2",
        "reason": "三角形是平行四边形的一半。"
      },
      {
        "mistake": "高不用垂线",
        "reason": "高必须垂直于底。"
      }
    ],
    "formulas": [
      "S=\\frac{1}{2}ah"
    ]
  },
  {
    "key": "乘、除法的意义和各部分关系",
    "summary": "理解乘除法意义，掌握因数、积、被除数、除数、商的关系。",
    "concepts": [
      {
        "name": "乘法的意义",
        "definition": "求几个相同加数的和的简便运算。3×4=12中，3和4是因数，12是积。因数×因数=积，已知积和一个因数可求另一个因数。",
        "intuition": "乘法是加法的简便版。",
        "example": "4×5=20；20÷4=5。",
        "formula": "\\text{因数}\\times\\text{因数}=\\text{积}"
      },
      {
        "name": "除法的意义",
        "definition": "已知两个因数的积与其中一个因数，求另一个因数的运算。20÷4=5中，20是被除数，4是除数，5是商。被除数÷除数=商。",
        "intuition": "除法是乘法的逆运算。",
        "example": "积÷因数=另一个因数。",
        "formula": "\\text{被除数}\\div\\text{除数}=\\text{商}"
      }
    ],
    "keyPoints": [
      "理解乘法、除法意义",
      "知道各部分名称",
      "用关系式求未知",
      "理解互逆关系"
    ],
    "typicalProblems": [
      {
        "question": "24÷3=8，被除数、除数、商？",
        "approach": "对照除法各部分。",
        "solution": "24、3、8。"
      },
      {
        "question": "（ ）×7=42",
        "approach": "积÷因数。",
        "solution": "6。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "混淆因数与积",
        "reason": "相乘的两个数是因数，结果是积。"
      },
      {
        "mistake": "被除数与商位置反",
        "reason": "被除数是被分的总数。"
      }
    ]
  },
  {
    "key": "乘法运算定律",
    "summary": "掌握乘法交换律、结合律、分配律，简便计算。",
    "concepts": [
      {
        "name": "交换律与结合律",
        "definition": "交换律：a×b=b×a；结合律：(a×b)×c=a×(b×c)。可改变因数顺序和结合方式使计算简便，如25×37×4=25×4×37=100×37。",
        "intuition": "好算的先结合。",
        "example": "25×4=100常用来凑整。",
        "formula": "a\\times b=b\\times a"
      },
      {
        "name": "分配律",
        "definition": "两个数的和（或差）乘一个数，等于分别乘这个数再相加（减）。(a+b)×c=a×c+b×c。如(20+3)×5=20×5+3×5。",
        "intuition": "分别乘再相加。",
        "example": "36×25=（30+6）×25=900。",
        "formula": "(a+b)\\times c=a\\times c+b\\times c"
      }
    ],
    "keyPoints": [
      "运用交换律、结合律凑整",
      "用分配律拆分计算",
      "乘法定律只适用于乘法",
      "能识别可用定律的算式"
    ],
    "typicalProblems": [
      {
        "question": "25×13×4",
        "approach": "25×4先算。",
        "solution": "1300。"
      },
      {
        "question": "103×12",
        "approach": "（100+3）×12。",
        "solution": "1236。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "分配律用于除法",
        "reason": "分配律是乘法对加减的。"
      },
      {
        "mistake": "结合律改变加减",
        "reason": "结合律针对乘法。"
      }
    ],
    "formulas": [
      "a\\times b=b\\times a",
      "(a+b)\\times c=a\\times c+b\\times c"
    ]
  },
  {
    "key": "亿以上数的认识",
    "summary": "认识亿位，掌握亿以上数的读写与大小比较。",
    "concepts": [
      {
        "name": "亿位与数级",
        "definition": "在千万位左边是亿位。1亿=10个千万=100000000。数级按四位分级：亿级、万级、个级。。亿是比万更大的计数单位，进率仍是10。。1亿+2亿=3亿；地球到太阳约1.5亿千米。",
        "intuition": "亿是比万更大的计数单位，进率仍是10。",
        "example": "1亿+2亿=3亿；地球到太阳约1.5亿千米。"
      },
      {
        "name": "亿以上数的读写",
        "definition": "读数先读亿级，再读万级，最后读个级，每级末尾0不读，中间0读一个零。写数从高位到低位逐位填写。。三级一起用，每级内部四位。。300000000读三亿；五亿零八十万写作500800000。",
        "intuition": "三级一起用，每级内部四位。",
        "example": "300000000读三亿；五亿零八十万写作500800000。",
        "counterexample": "300050000000读法错误。"
      }
    ],
    "keyPoints": [
      "理解1亿的大小",
      "会读写含亿位的数",
      "掌握三级数位顺序",
      "能比较大数"
    ],
    "typicalProblems": [
      {
        "question": "10个一亿是多少？",
        "approach": "向十亿进一。",
        "solution": "十亿。"
      },
      {
        "question": "比较2亿与199999999。",
        "approach": "比最高位。",
        "solution": "2亿更大。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "亿级与万级分界错",
        "reason": "每四位一级。"
      },
      {
        "mistake": "写数0个数错",
        "reason": "对照数位顺序表。"
      }
    ],
    "formulas": [
      "1\\text{亿}=10^8"
    ]
  },
  {
    "key": "亿以内数的认识",
    "summary": "掌握亿以内数的数位顺序、读写与大小比较，理解万级与个级。",
    "concepts": [
      {
        "name": "数级与数位",
        "definition": "从右起每四位为一级：个级（个十百千）、万级（万十万百万千万）。如45678901含万级4567和个级8901。",
        "intuition": "四位一组便于读写大数。",
        "example": "30405060读作三千零四十万五千零六十。"
      },
      {
        "name": "读写与比较",
        "definition": "读数先读万级再读个级，加\"万\"字；写数对应数位写数字。比较从最高位比起。。\"万\"字是万级标志。。5千万写作50000000。",
        "intuition": "\"万\"字是万级标志。",
        "example": "5千万写作50000000。"
      }
    ],
    "keyPoints": [
      "熟记数位顺序表",
      "正确读写亿以内数",
      "掌握分级标记",
      "会比较大数"
    ],
    "typicalProblems": [
      {
        "question": "读出50040320。",
        "approach": "万级五千零四万。",
        "solution": "五千零四十万零三百二十。"
      },
      {
        "question": "写出九千零六万零七。",
        "approach": "万级9006个级0007。",
        "solution": "90060007。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "读数漏\"万\"",
        "reason": "万级读完必须加\"万\"。"
      },
      {
        "mistake": "中间连续0读法错",
        "reason": "只读一个零。"
      }
    ],
    "formulas": [
      "\\text{1万}=10^4"
    ]
  },
  {
    "key": "位置",
    "summary": "认识上下、前后、左右等相对位置，建立空间方位感。",
    "concepts": [
      {
        "name": "相对位置",
        "definition": "上下、前后、左右描述物体间的相对位置，参照物不同描述可能不同。面对方向时，左手指左、右手指右，前方是面对的方向。",
        "intuition": "位置词必须相对于参照物。",
        "example": "小明在小红前面，小红在小明后面。",
        "counterexample": "不指明参照物就说\"在前面\"。"
      },
      {
        "name": "行列与坐标初步",
        "definition": "在网格中可用第几行、第几列确定位置。行通常从下往上或从上往下数，列从左往右，需统一规则。。行列像棋盘定位。。第3行第2列的棋子。",
        "intuition": "行列像棋盘定位。",
        "example": "第3行第2列的棋子。"
      }
    ],
    "keyPoints": [
      "会用上下前后左右描述",
      "理解相对性",
      "能在网格中找位置",
      "统一行列计数规则"
    ],
    "typicalProblems": [
      {
        "question": "书在桌子的上面，桌子在书的？",
        "approach": "位置相对。",
        "solution": "下面。"
      },
      {
        "question": "从左数第2个是什么？",
        "approach": "确定左和起点。",
        "solution": "需看图确定。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "左右与面向有关",
        "reason": "面向南时左是东。"
      },
      {
        "mistake": "行列顺序颠倒",
        "reason": "先约定行还是列。"
      }
    ]
  },
  {
    "key": "位置与方向（二）",
    "summary": "在方格纸上用数对表示位置，认识东、南、西、北及偏方向。",
    "concepts": [
      {
        "name": "数对表示位置",
        "definition": "数对(a,b)表示第a列第b行的位置，先列后行。如(3,4)表示第3列第4行。同一位置数对唯一。。先列后行，像\"先横后竖\"。。(2,5)与(5,2)是不同位置。。相关公式：(a,b)\\rightarrow\\text{第}a\\text{列第}b\\text{行}",
        "intuition": "先列后行，像\"先横后竖\"。",
        "example": "(2,5)与(5,2)是不同位置。",
        "formula": "(a,b)\\rightarrow\\text{第}a\\text{列第}b\\text{行}"
      },
      {
        "name": "方向与角度",
        "definition": "地图常用上北下南左西右东。描述方向可说\"北偏东30°\"等。结合比例尺可估算距离。。上北下南是地图惯例。。学校在家的东北方向。",
        "intuition": "上北下南是地图惯例。",
        "example": "学校在家的东北方向。"
      }
    ],
    "keyPoints": [
      "会用数对表示位置",
      "先列后行写数对",
      "认识八个方向",
      "结合方格图确定位置"
    ],
    "typicalProblems": [
      {
        "question": "点A在第2列第3行，数对？",
        "approach": "先列后行。",
        "solution": "(2,3)。"
      },
      {
        "question": "(4,1)与(1,4)相同吗？",
        "approach": "比较列和行。",
        "solution": "不同。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "数对顺序颠倒",
        "reason": "先列(a)后行(b)。"
      },
      {
        "mistake": "行从0开始未说明",
        "reason": "按题目规定计数。"
      }
    ]
  },
  {
    "key": "倒数的认识",
    "summary": "理解倒数的意义，会求一个数的倒数，知道0没有倒数。",
    "concepts": [
      {
        "name": "倒数的意义",
        "definition": "乘积是1的两个数互为倒数。如\\frac{2}{3}×\\frac{3}{2}=1，\\frac{2}{3}与\\frac{3}{2}互为倒数。1的倒数是1，0没有倒数。",
        "intuition": "倒数就是\"乘起来等于1\"的配对。",
        "example": "5的倒数是\\frac{1}{5}；\\frac{4}{7}的倒数是\\frac{7}{4}。",
        "formula": "a\\times\\frac{1}{a}=1\\ (a\\neq0)"
      },
      {
        "name": "求倒数",
        "definition": "求一个数的倒数，把分子分母颠倒（分数），或写成\\frac{1}{n}（整数n）。带分数先化为假分数再颠倒。",
        "intuition": "分数倒数：上下交换。",
        "example": "3\\frac{1}{2}=\\frac{7}{2}，倒数\\frac{2}{7}。"
      }
    ],
    "keyPoints": [
      "理解互为倒数的意义",
      "会求分数、整数的倒数",
      "0没有倒数",
      "利用倒数做除法"
    ],
    "typicalProblems": [
      {
        "question": "求\\frac{5}{8}的倒数。",
        "approach": "分子分母颠倒。",
        "solution": "\\frac{8}{5}。"
      },
      {
        "question": "0.25的倒数？",
        "approach": "0.25=\\frac{1}{4}。",
        "solution": "4。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "1的倒数写2",
        "reason": "1×1=1。"
      },
      {
        "mistake": "0的倒数是0",
        "reason": "0不能作除数。"
      }
    ],
    "formulas": [
      "a\\times\\frac{1}{a}=1"
    ]
  },
  {
    "key": "克和千克",
    "summary": "认识克、千克，掌握质量单位换算和简单称重。",
    "concepts": [
      {
        "name": "质量单位",
        "definition": "克(g)是较轻物体的单位，千克(kg)是常用较大单位。1千克=1000克。称量时用天平或秤，读数带单位。",
        "intuition": "1千克约两袋盐的重量。",
        "example": "500g=0.5kg；2kg=2000g。",
        "formula": "1\\text{kg}=1000\\text{g}"
      },
      {
        "name": "单位换算",
        "definition": "大单位化小单位乘进率，小单位化大单位除以进率。比较质量先统一单位。。kg→g乘1000，g→kg除1000。。3kg500g=3500g。",
        "intuition": "kg→g乘1000，g→kg除1000。",
        "example": "3kg500g=3500g。"
      }
    ],
    "keyPoints": [
      "认识g和kg",
      "1kg=1000g",
      "会单位换算",
      "能估计物体质量"
    ],
    "typicalProblems": [
      {
        "question": "2500g=?kg",
        "approach": "除以1000。",
        "solution": "2.5kg。"
      },
      {
        "question": "比较1kg铁和1kg棉花。",
        "approach": "比质量。",
        "solution": "一样重。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "进率用100",
        "reason": "质量进率是1000。"
      },
      {
        "mistake": "千克比克小",
        "reason": "千克是大单位。"
      }
    ],
    "formulas": [
      "1\\text{kg}=1000\\text{g}"
    ]
  },
  {
    "key": "公顷和平方千米",
    "summary": "认识公顷、平方千米，用于大面积土地测量。",
    "concepts": [
      {
        "name": "公顷",
        "definition": "公顷(hm²)是较大面积单位，1公顷=10000平方米，边长100m的正方形面积是1公顷。常用于农田、公园。",
        "intuition": "100m×100m的正方形是1公顷。",
        "example": "一个足球场约7000m²，不到1公顷。",
        "formula": "1\\text{hm}^2=10000\\text{m}^2"
      },
      {
        "name": "平方千米",
        "definition": "平方千米(km²)是更大面积单位，1平方千米=1000000平方米=100公顷。用于省、国家面积。。1km×1km的正方形是1km²。。1km²=100公顷。。相关公式：1\\text{km}^2=100\\text{hm}^2",
        "intuition": "1km×1km的正方形是1km²。",
        "example": "1km²=100公顷。",
        "formula": "1\\text{km}^2=100\\text{hm}^2"
      }
    ],
    "keyPoints": [
      "1公顷=10000m²",
      "1km²=100公顷",
      "会大面积单位换算",
      "能选择合适单位"
    ],
    "typicalProblems": [
      {
        "question": "2公顷=?m²",
        "approach": "×10000。",
        "solution": "20000m²。"
      },
      {
        "question": "3km²=?公顷",
        "approach": "×100。",
        "solution": "300公顷。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "公顷与平方千米进率错",
        "reason": "1km²=100hm²。"
      },
      {
        "mistake": "公顷当长度单位",
        "reason": "公顷是面积单位。"
      }
    ],
    "formulas": [
      "1\\text{hm}^2=10000\\text{m}^2",
      "1\\text{km}^2=100\\text{hm}^2"
    ]
  },
  {
    "key": "分数乘分数",
    "summary": "掌握分数乘分数的计算：分子乘分子，分母乘分母，能约分先约分。",
    "concepts": [
      {
        "name": "计算法则",
        "definition": "分数乘分数，用分子相乘的积作分子，分母相乘的积作分母。\\frac{2}{3}×\\frac{4}{5}=\\frac{8}{15}。计算前可先约分简化。",
        "intuition": "分子找分子，分母找分母。",
        "example": "\\frac{3}{4}×\\frac{2}{9}=\\frac{1}{6}（先约分）。",
        "formula": "\\frac{a}{b}\\times\\frac{c}{d}=\\frac{ac}{bd}"
      },
      {
        "name": "意义",
        "definition": "分数乘分数表示求一个数的几分之几的几分之几。如\\frac{2}{3}×\\frac{1}{2}表示\\frac{2}{3}的\\frac{1}{2}是\\frac{1}{3}。",
        "intuition": "连续\"取一部分\"。",
        "example": "一根绳用去\\frac{1}{2}，又用去余下的\\frac{1}{3}。"
      }
    ],
    "keyPoints": [
      "分子乘分子分母乘分母",
      "先约分再乘",
      "结果化最简",
      "理解连续取几分之几"
    ],
    "typicalProblems": [
      {
        "question": "\\frac{5}{6}×\\frac{3}{10}=?",
        "approach": "5与10约，3与6约。",
        "solution": "\\frac{1}{4}。"
      },
      {
        "question": "\\frac{2}{5}×\\frac{5}{8}=?",
        "approach": "5约掉。",
        "solution": "\\frac{1}{4}。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "分子分母交叉乘错",
        "reason": "同位相乘。"
      },
      {
        "mistake": "忘记约分",
        "reason": "能约的先约。"
      }
    ],
    "formulas": [
      "\\frac{a}{b}\\times\\frac{c}{d}=\\frac{ac}{bd}"
    ]
  },
  {
    "key": "分数乘整数",
    "summary": "掌握分数乘整数的计算及意义。",
    "concepts": [
      {
        "name": "计算法则",
        "definition": "分数乘整数，用分数的分子乘整数的积作分子，分母不变。\\frac{3}{4}×5=\\frac{15}{4}。能约分的先约分，如\\frac{2}{9}×6=\\frac{4}{3}。",
        "intuition": "整数只和分子相乘。",
        "example": "\\frac{5}{8}×4=\\frac{5}{2}。",
        "formula": "\\frac{a}{b}\\times n=\\frac{an}{b}"
      },
      {
        "name": "意义",
        "definition": "分数乘整数表示求几个相同分数的和，或求这个分数的几倍。\\frac{2}{5}×3=\\frac{2}{5}+\\frac{2}{5}+\\frac{2}{5}=\\frac{6}{5}。",
        "intuition": "3个\\frac{2}{5}相加。",
        "example": "3×\\frac{2}{5}=\\frac{6}{5}。"
      }
    ],
    "keyPoints": [
      "分子乘整数分母不变",
      "先约分再算",
      "结果带分数或假分数",
      "理解几个相同分数相加"
    ],
    "typicalProblems": [
      {
        "question": "\\frac{3}{7}×14=?",
        "approach": "14与7约。",
        "solution": "6。"
      },
      {
        "question": "5个\\frac{1}{6}是多少？",
        "approach": "5×\\frac{1}{6}。",
        "solution": "\\frac{5}{6}。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "分母也乘整数",
        "reason": "分母不变。"
      },
      {
        "mistake": "整数与分母约错",
        "reason": "整数和分母约分。"
      }
    ],
    "formulas": [
      "\\frac{a}{b}\\times n=\\frac{an}{b}"
    ]
  },
  {
    "key": "分数乘法的应用",
    "summary": "用分数乘法解决实际问题：求一个数的几分之几是多少。",
    "concepts": [
      {
        "name": "基本数量关系",
        "definition": "求一个数的几分之几用乘法：单位\"1\"×分率=对应量。如120页的\\frac{2}{5}是120×\\frac{2}{5}=48页。",
        "intuition": "几分之几就是乘那个分数。",
        "example": "80kg的\\frac{3}{4}是60kg。",
        "formula": "\\text{对应量}=\\text{单位\"1\"}\\times\\text{分率}"
      },
      {
        "name": "连续求几分之几",
        "definition": "先求第一次的单位\"1\"的几分之几，再以结果为新的单位\"1\"继续乘。如用去\\frac{1}{3}后再用去余下的\\frac{1}{2}。",
        "intuition": "每一步都要找准单位\"1\"。",
        "example": "100元先花\\frac{1}{5}剩80，再花\\frac{1}{4}花20元。"
      }
    ],
    "keyPoints": [
      "找准单位\"1\"",
      "列乘法算式",
      "连续问题分步算",
      "结果带单位"
    ],
    "typicalProblems": [
      {
        "question": "360人的\\frac{1}{6}有多少人？",
        "approach": "360×\\frac{1}{6}。",
        "solution": "60人。"
      },
      {
        "question": "18m增加\\frac{1}{3}是多少？",
        "approach": "18×(1+\\frac{1}{3})。",
        "solution": "24m。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "单位\"1\"找错",
        "reason": "\"占总数的\"总量是单位1。"
      },
      {
        "mistake": "增加用减法",
        "reason": "增加\\frac{1}{3}用×\\frac{4}{3}。"
      }
    ]
  },
  {
    "key": "分数加减混合运算",
    "summary": "掌握分数加减混合运算的顺序，通常从左到右，有括号先算括号。",
    "concepts": [
      {
        "name": "运算顺序",
        "definition": "分数加减混合运算与整数相同：没有括号从左到右；有括号先算括号内。如\\frac{1}{2}+\\frac{1}{3}-\\frac{1}{6}先从左算；\\frac{1}{2}+(\\frac{1}{3}-\\frac{1}{6})先算括号。",
        "intuition": "顺序规则与整数一致。",
        "example": "\\frac{3}{4}-\\frac{1}{2}+\\frac{1}{8}=\\frac{3}{8}。"
      },
      {
        "name": "通分计算",
        "definition": "异分母分数先通分再按顺序加减。结果化最简。可一次通最小公倍数或逐步通分。。分母不同先变相同。。\\frac{1}{2}+\\frac{1}{3}=\\frac{5}{6}。",
        "intuition": "分母不同先变相同。",
        "example": "\\frac{1}{2}+\\frac{1}{3}=\\frac{5}{6}。"
      }
    ],
    "keyPoints": [
      "从左到右计算",
      "有括号先算括号",
      "异分母先通分",
      "结果化最简"
    ],
    "typicalProblems": [
      {
        "question": "\\frac{5}{6}-\\frac{1}{2}+\\frac{1}{3}=?",
        "approach": "通分6。",
        "solution": "\\frac{2}{3}。"
      },
      {
        "question": "\\frac{1}{2}+(\\frac{2}{3}-\\frac{1}{4})=?",
        "approach": "括号内通分12。",
        "solution": "\\frac{11}{12}。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "有括号仍从左算",
        "reason": "括号最优先。"
      },
      {
        "mistake": "通分后分子相加减错",
        "reason": "只加减分子。"
      }
    ]
  },
  {
    "key": "分数和小数的互化",
    "summary": "掌握分数与小数互化的方法，理解有限小数与分数的关系。",
    "concepts": [
      {
        "name": "分数化小数",
        "definition": "分数化小数用分子除以分母。\\frac{3}{4}=3÷4=0.75。除不尽的可保留几位小数。。分数本质是除法。。\\frac{1}{5}=0.2；\\frac{1}{3}≈0.333。。相关公式：\\frac{a}{b}=a\\div b",
        "intuition": "分数本质是除法。",
        "example": "\\frac{1}{5}=0.2；\\frac{1}{3}≈0.333。",
        "formula": "\\frac{a}{b}=a\\div b"
      },
      {
        "name": "小数化分数",
        "definition": "一位小数十分之几，两位小数百分之几，写成分数后约分。0.25=\\frac{25}{100}=\\frac{1}{4}。",
        "intuition": "看小数位数定分母。",
        "example": "0.6=\\frac{3}{5}；1.5=\\frac{3}{2}。"
      }
    ],
    "keyPoints": [
      "分数化小数用除法",
      "小数化分数看位数",
      "结果约成最简",
      "循环小数用近似或循环记法"
    ],
    "typicalProblems": [
      {
        "question": "\\frac{7}{8}=?",
        "approach": "7÷8。",
        "solution": "0.875。"
      },
      {
        "question": "0.375化分数？",
        "approach": "\\frac{375}{1000}约分。",
        "solution": "\\frac{3}{8}。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "0.5写\\frac{1.5}{3}",
        "reason": "0.5=\\frac{5}{10}=\\frac{1}{2}。"
      },
      {
        "mistake": "循环小数当有限",
        "reason": "\\frac{1}{3}是循环小数。"
      }
    ]
  },
  {
    "key": "分数混合运算",
    "summary": "掌握含分数的加减乘除混合运算顺序。",
    "concepts": [
      {
        "name": "运算顺序",
        "definition": "先乘除后加减，有括号先算括号。同级从左到右。如\\frac{1}{2}+\\frac{1}{3}×\\frac{3}{4}先算乘法得\\frac{1}{2}+\\frac{1}{4}=\\frac{3}{4}。",
        "intuition": "乘除优先级高于加减。",
        "example": "\\frac{2}{3}÷\\frac{4}{5}×\\frac{3}{2}=\\frac{5}{4}。"
      },
      {
        "name": "简便运算",
        "definition": "可运用运算定律简便计算，如\\frac{5}{6}×\\frac{7}{8}+\\frac{5}{6}×\\frac{1}{8}=\\frac{5}{6}×(\\frac{7}{8}+\\frac{1}{8})。",
        "intuition": "提取公因数简化。",
        "example": "分配律同样适用。"
      }
    ],
    "keyPoints": [
      "先乘除后加减",
      "括号优先",
      "能约分先约分",
      "可运用运算定律"
    ],
    "typicalProblems": [
      {
        "question": "\\frac{1}{2}+\\frac{2}{3}×\\frac{3}{4}=?",
        "approach": "先乘。",
        "solution": "\\frac{3}{4}。"
      },
      {
        "question": "(\\frac{1}{2}+\\frac{1}{3})×6=?",
        "approach": "先括号或分配律。",
        "solution": "5。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "从左到右全算",
        "reason": "先乘除。"
      },
      {
        "mistake": "除法未变乘法",
        "reason": "除分数要乘倒数。"
      }
    ]
  },
  {
    "key": "分数的基本性质",
    "summary": "掌握分数基本性质：分子分母同乘或同除以相同数（0除外），分数大小不变。",
    "concepts": [
      {
        "name": "基本性质",
        "definition": "分数的分子和分母同时乘或除以相同的数（0除外），分数的大小不变。这是通分、约分的依据。\\frac{2}{3}=\\frac{4}{6}=\\frac{6}{9}。",
        "intuition": "扩分缩分不改变大小。",
        "example": "\\frac{1}{2}=\\frac{5}{10}。",
        "formula": "\\frac{a}{b}=\\frac{ac}{bc}=\\frac{a\\div c}{b\\div c}"
      },
      {
        "name": "应用",
        "definition": "通分：把异分母分数化为同分母；约分：把分数化为最简形式。都利用基本性质同时改变分子分母。。通分变大分母，约分变小。。\\frac{4}{6}约分\\frac{2}{3}。",
        "intuition": "通分变大分母，约分变小。",
        "example": "\\frac{4}{6}约分\\frac{2}{3}。"
      }
    ],
    "keyPoints": [
      "理解分数基本性质",
      "会通分和约分",
      "0不能作除数",
      "最简分数分子分母互质"
    ],
    "typicalProblems": [
      {
        "question": "\\frac{3}{5}=\\frac{?}{20}",
        "approach": "5×4=20，3×4。",
        "solution": "12。"
      },
      {
        "question": "约分\\frac{12}{18}。",
        "approach": "分子分母同除6。",
        "solution": "\\frac{2}{3}。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "只乘分子",
        "reason": "必须同时乘分母。"
      },
      {
        "mistake": "除以0",
        "reason": "不能除以0。"
      }
    ]
  },
  {
    "key": "分数的意义",
    "summary": "理解分数的意义，认识单位\"1\"、分数单位、真分数。",
    "concepts": [
      {
        "name": "分数的意义",
        "definition": "把单位\"1\"平均分成若干份，表示这样的一份或几份的数叫分数。\\frac{3}{4}表示把单位1分成4份取3份。分母表示份数，分子表示取的份数。",
        "intuition": "分数是\"平均分\"的结果。",
        "example": "把8个苹果平均分成4份，每份\\frac{1}{4}是2个。",
        "formula": "\\frac{a}{b}=a\\div b"
      },
      {
        "name": "分数单位",
        "definition": "把单位\"1\"平均分成若干份，表示其中一份的数叫分数单位。\\frac{3}{5}的分数单位是\\frac{1}{5}，有3个\\frac{1}{5}。",
        "intuition": "看分母定分数单位。",
        "example": "\\frac{7}{8}有7个\\frac{1}{8}。"
      }
    ],
    "keyPoints": [
      "理解单位\"1\"",
      "认识分子分母含义",
      "会找分数单位",
      "会用分数表示部分与整体"
    ],
    "typicalProblems": [
      {
        "question": "\\frac{5}{6}的分数单位？",
        "approach": "看分母。",
        "solution": "\\frac{1}{6}，5个。"
      },
      {
        "question": "把5m绳子平均分成8段，每段？",
        "approach": "1÷8。",
        "solution": "\\frac{5}{8}m。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "单位\"1\"不统一",
        "reason": "必须明确整体。"
      },
      {
        "mistake": "分数单位看分子",
        "reason": "看分母。"
      }
    ]
  },
  {
    "key": "分数除以整数",
    "summary": "掌握分数除以整数的计算：分母不变，分子除以整数，或乘整数的倒数。",
    "concepts": [
      {
        "name": "计算法则",
        "definition": "分数除以整数（0除外），等于分数乘这个整数的倒数。\\frac{5}{6}÷2=\\frac{5}{6}×\\frac{1}{2}=\\frac{5}{12}。也可理解为分母乘整数：\\frac{5}{6}÷2=\\frac{5}{6×2}。",
        "intuition": "除以n等于乘\\frac{1}{n}。",
        "example": "\\frac{3}{4}÷3=\\frac{1}{4}。",
        "formula": "\\frac{a}{b}\\div n=\\frac{a}{b\\times n}"
      },
      {
        "name": "意义",
        "definition": "把一个分数平均分成若干份，求每份多少。如把\\frac{4}{5}kg平均分成2份，每份\\frac{2}{5}kg。",
        "intuition": "平均分用除法。",
        "example": "\\frac{4}{5}÷2=\\frac{2}{5}。"
      }
    ],
    "keyPoints": [
      "除以整数乘倒数",
      "分母乘整数方法",
      "0不能作除数",
      "结果化最简"
    ],
    "typicalProblems": [
      {
        "question": "\\frac{7}{8}÷4=?",
        "approach": "×\\frac{1}{4}。",
        "solution": "\\frac{7}{32}。"
      },
      {
        "question": "\\frac{2}{3}÷6=?",
        "approach": "2÷6或乘\\frac{1}{6}。",
        "solution": "\\frac{1}{9}。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "分子分母都除",
        "reason": "只除分子或乘倒数。"
      },
      {
        "mistake": "除以0",
        "reason": "除数不能为0。"
      }
    ],
    "formulas": [
      "\\frac{a}{b}\\div n=\\frac{a}{b\\times n}"
    ]
  },
  {
    "key": "利率",
    "summary": "理解本金、利率、利息的关系，会计算利息。",
    "concepts": [
      {
        "name": "基本概念",
        "definition": "存入银行的钱叫本金；银行付的报酬叫利息；利率是利息与本金的比率，通常用年利率百分数表示。利息=本金×利率×时间。",
        "intuition": "利率像\"租金比例\"。",
        "example": "1000元存1年，年利率2%，利息20元。",
        "formula": "\\text{利息}=\\text{本金}\\times\\text{利率}\\times\\text{时间}"
      },
      {
        "name": "本息合计",
        "definition": "到期取回的钱=本金+利息。注意利率单位（年/月）与时间单位一致。。本息=本钱+赚的。。1000元存2年利率3%，利息60元，共1060元。",
        "intuition": "本息=本钱+赚的。",
        "example": "1000元存2年利率3%，利息60元，共1060元。"
      }
    ],
    "keyPoints": [
      "理解本金、利率、利息",
      "利息=本金×利率×时间",
      "时间单位与利率一致",
      "会算本息合计"
    ],
    "typicalProblems": [
      {
        "question": "5000元存1年，年利率1.5%，利息？",
        "approach": "5000×1.5%×1。",
        "solution": "75元。"
      },
      {
        "question": "2000元存3年利率2%，本息？",
        "approach": "先算利息再加本金。",
        "solution": "2120元。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "利率未化小数",
        "reason": "1.5%用0.015。"
      },
      {
        "mistake": "时间单位不一致",
        "reason": "年利率配年数。"
      }
    ],
    "formulas": [
      "\\text{利息}=\\text{本金}\\times\\text{利率}\\times\\text{时间}"
    ]
  },
  {
    "key": "加、减法的意义和各部分关系",
    "summary": "理解加减法意义，掌握和、差与各部分的关系。",
    "concepts": [
      {
        "name": "加法意义",
        "definition": "把两个数合并成一个数的运算。加数+加数=和。已知和与一个加数，另一个加数=和-加数。。加法是把两部分合在一起。。8+5=13；13-8=5。。相关公式：\\text{加数}+\\text{加数}=\\text{和}",
        "intuition": "加法是把两部分合在一起。",
        "example": "8+5=13；13-8=5。",
        "formula": "\\text{加数}+\\text{加数}=\\text{和}"
      },
      {
        "name": "减法意义",
        "definition": "已知两个数的和与其中一个加数，求另一个加数的运算。被减数-减数=差。被减数=差+减数。。减法是加法的逆运算。。13-5=8；8+5=13。。相关公式：\\text{被减数}-\\text{减数}=\\text{差}",
        "intuition": "减法是加法的逆运算。",
        "example": "13-5=8；8+5=13。",
        "formula": "\\text{被减数}-\\text{减数}=\\text{差}"
      }
    ],
    "keyPoints": [
      "理解加减法意义",
      "知道各部分名称",
      "用关系求未知",
      "理解互逆关系"
    ],
    "typicalProblems": [
      {
        "question": "15-7=8，被减数、减数、差？",
        "approach": "对照名称。",
        "solution": "15、7、8。"
      },
      {
        "question": "（ ）+6=14",
        "approach": "和-加数。",
        "solution": "8。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "被减数与差混淆",
        "reason": "被减数是总数。"
      },
      {
        "mistake": "加数名称写错",
        "reason": "相加的两个数都是加数。"
      }
    ]
  },
  {
    "key": "加法运算定律",
    "summary": "掌握加法交换律、结合律，简便计算。",
    "concepts": [
      {
        "name": "交换律",
        "definition": "两个数相加，交换加数的位置，和不变。a+b=b+a。如35+78=78+35。。交换顺序和不变。。28+56+72=28+72+56=156。。相关公式：a+b=b+a",
        "intuition": "交换顺序和不变。",
        "example": "28+56+72=28+72+56=156。",
        "formula": "a+b=b+a"
      },
      {
        "name": "结合律",
        "definition": "三个数相加，先把前两个或后两个相加，和不变。(a+b)+c=a+(b+c)。可凑整简便计算。。先凑成整十整百。。47+28+53=（47+53）+28=128。。相关公式：(a+b)+c=a+(b+c)",
        "intuition": "先凑成整十整百。",
        "example": "47+28+53=（47+53）+28=128。",
        "formula": "(a+b)+c=a+(b+c)"
      }
    ],
    "keyPoints": [
      "运用交换律、结合律",
      "凑整简便计算",
      "定律只用于加法",
      "连加可任意结合"
    ],
    "typicalProblems": [
      {
        "question": "136+45+64",
        "approach": "136+64先算。",
        "solution": "245。"
      },
      {
        "question": "199+37",
        "approach": "200+37-1。",
        "solution": "236。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "交换律用于减法",
        "reason": "a-b≠b-a。"
      },
      {
        "mistake": "结合律改变运算符号",
        "reason": "只改变加数结合。"
      }
    ],
    "formulas": [
      "a+b=b+a",
      "(a+b)+c=a+(b+c)"
    ]
  },
  {
    "key": "口算乘法",
    "summary": "掌握整十、整百数乘一位数及两位数乘整十数的口算。",
    "concepts": [
      {
        "name": "整十整百乘一位数",
        "definition": "先算几个十、几个百乘一位数，再在末尾添0。如20×3想2×3=6，得60；300×4想3×4=12，得1200。",
        "intuition": "先算有效数字再补0。",
        "example": "40×5=200；600×3=1800。"
      },
      {
        "name": "两位数乘整十数",
        "definition": "用十位上的数乘整十数，或先算两位数乘一位数再乘10。如23×20=23×2×10=460。。整十数末尾0先\"藏起来\"。。15×30=450。",
        "intuition": "整十数末尾0先\"藏起来\"。",
        "example": "15×30=450。"
      }
    ],
    "keyPoints": [
      "整十整百口算方法",
      "先算有效数字再添0",
      "两位数乘整十",
      "能估算验证"
    ],
    "typicalProblems": [
      {
        "question": "70×8=?",
        "approach": "7×8=56，添0。",
        "solution": "560。"
      },
      {
        "question": "24×20=?",
        "approach": "24×2×10。",
        "solution": "480。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "末尾0添少",
        "reason": "20×3得60不是6。"
      },
      {
        "mistake": "中间0当末尾",
        "reason": "204×5不是2045。"
      }
    ]
  },
  {
    "key": "口算除法",
    "summary": "掌握整十、整百数除以一位数及两位数除以整十数的口算。",
    "concepts": [
      {
        "name": "整十整百除以一位数",
        "definition": "把被除数看作几个十、几个百除以一位数。如60÷3想6÷3=2，得20；800÷4想8÷4=2，得200。",
        "intuition": "先去掉末尾0算，再补0。",
        "example": "90÷3=30；600÷2=300。"
      },
      {
        "name": "两位数除以整十",
        "definition": "想几个整十在被除数里。如80÷20想8÷2=4；150÷30=5。。同时去掉一个0再算。。120÷40=3。",
        "intuition": "同时去掉一个0再算。",
        "example": "120÷40=3。"
      }
    ],
    "keyPoints": [
      "整十整百口算除法",
      "被除数末尾0的处理",
      "两位数除以整十",
      "用乘法验算"
    ],
    "typicalProblems": [
      {
        "question": "400÷5=?",
        "approach": "40÷5=8，添0。",
        "solution": "80。"
      },
      {
        "question": "180÷30=?",
        "approach": "18÷3。",
        "solution": "6。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "商末尾丢0",
        "reason": "60÷3=20不是2。"
      },
      {
        "mistake": "只去掉被除数0",
        "reason": "整十除法两边各去一个0。"
      }
    ]
  },
  {
    "key": "可能性",
    "summary": "初步认识事件发生的确定性和不确定性，用\"一定\"\"可能\"\"不可能\"描述。",
    "concepts": [
      {
        "name": "确定与不确定",
        "definition": "一定发生的事件用\"一定\"，如太阳从东方升起；一定不会发生的用\"不可能\"，如掷骰子得7点；可能发生也可能不发生的用\"可能\"。",
        "intuition": "可能性描述的是\"会不会发生\"。",
        "example": "袋中全红球，摸到红球\"一定\"；全白球摸到红球\"不可能\"。"
      },
      {
        "name": "可能性大小",
        "definition": "数量多的颜色被摸到的可能性大。可能性大不等于一定发生。可通过实验频率感受大小。。红球多，摸到红的可能性大。。5红1蓝，摸到红比蓝可能大。",
        "intuition": "红球多，摸到红的可能性大。",
        "example": "5红1蓝，摸到红比蓝可能大。"
      }
    ],
    "keyPoints": [
      "用一定、可能、不可能描述",
      "判断事件类型",
      "比较可能性大小",
      "实验与描述结合"
    ],
    "typicalProblems": [
      {
        "question": "掷硬币正面朝上？",
        "approach": "两种都可能。",
        "solution": "可能。"
      },
      {
        "question": "袋中5红1黄，摸到什么颜色可能大？",
        "approach": "数量多的。",
        "solution": "红色。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "可能大就当一定",
        "reason": "可能≠一定。"
      },
      {
        "mistake": "经验当必然",
        "reason": "要区分确定与不确定。"
      }
    ]
  },
  {
    "key": "同分母分数加、减法",
    "summary": "掌握同分母分数加减：分母不变，分子相加减。",
    "concepts": [
      {
        "name": "计算法则",
        "definition": "同分母分数相加（减），分母不变，只把分子相加（减）。\\frac{2}{7}+\\frac{3}{7}=\\frac{5}{7}；\\frac{5}{9}-\\frac{2}{9}=\\frac{3}{9}=\\frac{1}{3}。",
        "intuition": "份数单位相同，只需合并份数。",
        "example": "\\frac{1}{8}+\\frac{3}{8}=\\frac{4}{8}=\\frac{1}{2}。",
        "formula": "\\frac{a}{c}\\pm\\frac{b}{c}=\\frac{a\\pm b}{c}"
      },
      {
        "name": "结果化简",
        "definition": "计算后若分子分母有公因数需约成最简分数。带分数加减可先算整数部分和分数部分。。答案要最简。。\\frac{6}{8}=\\frac{3}{4}。",
        "intuition": "答案要最简。",
        "example": "\\frac{6}{8}=\\frac{3}{4}。"
      }
    ],
    "keyPoints": [
      "分母不变分子相加减",
      "结果约成最简",
      "分数单位相同才能直接加减",
      "带分数分段计算"
    ],
    "typicalProblems": [
      {
        "question": "\\frac{3}{10}+\\frac{4}{10}=?",
        "approach": "分子3+4。",
        "solution": "\\frac{7}{10}。"
      },
      {
        "question": "\\frac{7}{12}-\\frac{1}{12}=?",
        "approach": "7-1。",
        "solution": "\\frac{1}{2}。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "分母也相加",
        "reason": "分母不变。"
      },
      {
        "mistake": "未约分",
        "reason": "\\frac{4}{8}应写\\frac{1}{2}。"
      }
    ],
    "formulas": [
      "\\frac{a}{c}\\pm\\frac{b}{c}=\\frac{a\\pm b}{c}"
    ]
  },
  {
    "key": "商的近似数",
    "summary": "掌握用\"四舍五入\"法求商的近似数。",
    "concepts": [
      {
        "name": "四舍五入求商",
        "definition": "除法商可能是无限小数，按要求保留几位小数，对保留位数的下一位四舍五入。如3.45÷1.7≈2.03（保留两位）。",
        "intuition": "看下一位决定进不进。",
        "example": "1÷3≈0.333（保留三位）。",
        "formula": "\\text{商}\\approx\\text{四舍五入到指定数位}"
      },
      {
        "name": "保留位数",
        "definition": "题目要求保留几位小数或精确到哪一位，计算时多除一位再四舍五入。注意末尾0在近似数中有意义。。多算一位再舍入。。2.495保留两位≈2.50。",
        "intuition": "多算一位再舍入。",
        "example": "2.495保留两位≈2.50。"
      }
    ],
    "keyPoints": [
      "除到保留位下一位",
      "四舍五入规则",
      "末尾0不能随意删",
      "理解精确度"
    ],
    "typicalProblems": [
      {
        "question": "3.8÷1.3保留一位小数。",
        "approach": "除到第二位。",
        "solution": "2.9。"
      },
      {
        "question": "7÷6保留两位。",
        "approach": "1.166…≈1.17。",
        "solution": "1.17。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "保留位下一位看错",
        "reason": "看紧邻下一位。"
      },
      {
        "mistake": "过早停止除法",
        "reason": "需多除一位。"
      }
    ]
  },
  {
    "key": "因数和倍数",
    "summary": "理解因数、倍数的意义，会找一个数的因数和倍数。",
    "concepts": [
      {
        "name": "意义",
        "definition": "在整数除法中，若a÷b=c无余数，则b是a的因数，a是b的倍数。一个数因数有限，倍数无限。1是每个数的因数。",
        "intuition": "因数是\"能整除的因子\"。",
        "example": "12的因数1,2,3,4,6,12；3的倍数3,6,9…。",
        "formula": "a=b\\times c\\Rightarrow b,c\\text{是}a\\text{的因数}"
      },
      {
        "name": "找因数倍数",
        "definition": "找因数成对找：1×12、2×6、3×4。找倍数用该数乘1、2、3…。。因数成对出现。。18的因数：1,2,3,6,9,18。",
        "intuition": "因数成对出现。",
        "example": "18的因数：1,2,3,6,9,18。"
      }
    ],
    "keyPoints": [
      "理解因数倍数关系",
      "会列出一个数的因数",
      "会写前几个倍数",
      "1是最小因数"
    ],
    "typicalProblems": [
      {
        "question": "20的全部因数？",
        "approach": "成对找。",
        "solution": "1,2,4,5,10,20。"
      },
      {
        "question": "7的前4个倍数？",
        "approach": "7×1,2,3,4。",
        "solution": "7,14,21,28。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "因数倍数混淆",
        "reason": "小的是因数，大的是倍数。"
      },
      {
        "mistake": "漏掉1或本身",
        "reason": "1和本身总是因数。"
      }
    ]
  },
  {
    "key": "圆柱的体积",
    "summary": "掌握圆柱体积公式V=Sh=πr²h。",
    "concepts": [
      {
        "name": "体积公式",
        "definition": "圆柱体积等于底面积乘高。V=Sh，底面是圆则V=πr²h。与长方体V=Sh形式统一。。圆柱像圆盘叠起来。。r=3cm,h=10cm,V=π×9×10≈282.6cm³。。相关公式：V=\\pi r^2 h",
        "intuition": "圆柱像圆盘叠起来。",
        "example": "r=3cm,h=10cm,V=π×9×10≈282.6cm³。",
        "formula": "V=\\pi r^2 h"
      },
      {
        "name": "应用",
        "definition": "已知体积求r或h需逆运算。单位是立方厘米等。注意与高对应的底面。。先算底面积再乘高。。V=157cm³,h=4cm,r²=157÷(π×4)。",
        "intuition": "先算底面积再乘高。",
        "example": "V=157cm³,h=4cm,r²=157÷(π×4)。"
      }
    ],
    "keyPoints": [
      "V=Sh=πr²h",
      "单位是立方单位",
      "先统一单位",
      "会逆求r或h"
    ],
    "typicalProblems": [
      {
        "question": "底面r=2dm,h=5dm,体积？",
        "approach": "π×4×5。",
        "solution": "20π≈62.8dm³。"
      },
      {
        "question": "体积100π,h=4,r=?",
        "approach": "πr²×4=100π。",
        "solution": "r=5。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "用侧面积公式",
        "reason": "体积是底面积×高。"
      },
      {
        "mistake": "半径当直径",
        "reason": "公式用r不是d。"
      }
    ],
    "formulas": [
      "V=\\pi r^2 h"
    ]
  },
  {
    "key": "圆柱的表面积",
    "summary": "掌握圆柱表面积=两个底面积+侧面积。",
    "concepts": [
      {
        "name": "表面积组成",
        "definition": "圆柱表面积=侧面积+2个底面积。侧面积=底面周长×高=2πrh。底面积=πr²。。侧面展开是长方形。。r=2,h=5,侧面积=20π,表面积=20π+8π=28π。。相关公式：S=2\\pi rh+2\\pi r^2",
        "intuition": "侧面展开是长方形。",
        "example": "r=2,h=5,侧面积=20π,表面积=20π+8π=28π。",
        "formula": "S=2\\pi rh+2\\pi r^2"
      },
      {
        "name": "实际应用",
        "definition": "无盖水桶只算一个底面加侧面。通风管无底面只算侧面积。。看实际有几个底面。。无盖：S=πr²+2πrh。",
        "intuition": "看实际有几个底面。",
        "example": "无盖：S=πr²+2πrh。"
      }
    ],
    "keyPoints": [
      "侧面积=Ch",
      "表面积=侧面积+2底面积",
      "无盖物体减底面",
      "单位平方"
    ],
    "typicalProblems": [
      {
        "question": "r=3,h=4,求表面积。",
        "approach": "2π×3×4+2π×9。",
        "solution": "66π≈207.4。"
      },
      {
        "question": "只要侧面，r=1,h=10？",
        "approach": "2πrh。",
        "solution": "20π。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "侧面积用πr²h",
        "reason": "侧面是2πrh。"
      },
      {
        "mistake": "只加一个底面",
        "reason": "完整圆柱两个底。"
      }
    ],
    "formulas": [
      "S=2\\pi rh+2\\pi r^2"
    ]
  },
  {
    "key": "圆柱的认识",
    "summary": "认识圆柱的底面、侧面、高，展开图特征。",
    "concepts": [
      {
        "name": "圆柱的组成",
        "definition": "圆柱由两个完全相同的圆形底面和一个曲面侧面围成。高是两底面圆心间的垂直距离，有无数条且都相等。。侧面像弯曲的长方形。。易拉罐是圆柱形。",
        "intuition": "侧面像弯曲的长方形。",
        "example": "易拉罐是圆柱形。"
      },
      {
        "name": "展开图",
        "definition": "侧面沿高剪开展成矩形，长=底面周长2πr，宽=高h。两个底面是圆。。展开后侧面是长方形。。r=3,h=5,展开长6π宽5。。相关公式：C=2\\pi r",
        "intuition": "展开后侧面是长方形。",
        "example": "r=3,h=5,展开长6π宽5。",
        "formula": "C=2\\pi r"
      }
    ],
    "keyPoints": [
      "认识底面侧面高",
      "高垂直两底面",
      "侧面展开是长方形",
      "长等于底面周长"
    ],
    "typicalProblems": [
      {
        "question": "圆柱有几条高？",
        "approach": "两底面间垂直距离。",
        "solution": "无数条，长度相等。"
      },
      {
        "question": "侧面展开长方形宽是什么？",
        "approach": "沿高剪开。",
        "solution": "圆柱的高。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "高是斜边",
        "reason": "高垂直底面。"
      },
      {
        "mistake": "侧面展开是圆",
        "reason": "是长方形。"
      }
    ]
  },
  {
    "key": "圆的周长",
    "summary": "掌握圆周长公式C=πd=2πr及应用。",
    "concepts": [
      {
        "name": "周长公式",
        "definition": "圆的周长C=πd=2πr，π≈3.14。周长是边界一圈的长度。直径是半径的2倍。。π是圆特有的常数。。r=5cm,C=2π×5≈31.4cm。。相关公式：C=2\\pi r=\\pi d",
        "intuition": "π是圆特有的常数。",
        "example": "r=5cm,C=2π×5≈31.4cm。",
        "formula": "C=2\\pi r=\\pi d"
      },
      {
        "name": "应用",
        "definition": "半圆周长=πr+2r。已知C求r用r=C÷(2π)。实际问题注意单位。。半圆要加直径。。r=3半圆周长≈3π+6。",
        "intuition": "半圆要加直径。",
        "example": "r=3半圆周长≈3π+6。"
      }
    ],
    "keyPoints": [
      "C=2πr=πd",
      "π取3.14或\\frac{22}{7}",
      "半圆加直径",
      "统一单位"
    ],
    "typicalProblems": [
      {
        "question": "d=10cm,周长？",
        "approach": "π×10。",
        "solution": "10π≈31.4cm。"
      },
      {
        "question": "C=18.84cm,r=?",
        "approach": "r=C÷2π。",
        "solution": "3cm。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "用πr²",
        "reason": "周长不是面积。"
      },
      {
        "mistake": "半圆忘加直径",
        "reason": "半圆周长含直径。"
      }
    ],
    "formulas": [
      "C=2\\pi r",
      "C=\\pi d"
    ]
  },
  {
    "key": "圆的认识",
    "summary": "认识圆心、半径、直径，同圆半径相等，直径是半径2倍。",
    "concepts": [
      {
        "name": "圆的各部分",
        "definition": "圆心O是圆的中心；半径r是从圆心到圆上任意点的线段；直径d是通过圆心且两端在圆上的线段，d=2r。同圆所有半径相等。",
        "intuition": "圆心决定位置，半径决定大小。",
        "example": "r=4cm则d=8cm。",
        "formula": "d=2r"
      },
      {
        "name": "画圆与性质",
        "definition": "圆规：针尖定圆心，两脚距离为半径。圆是轴对称图形，有无数条对称轴。。圆规两脚间距离不变。。用圆规画r=3cm的圆。",
        "intuition": "圆规两脚间距离不变。",
        "example": "用圆规画r=3cm的圆。"
      }
    ],
    "keyPoints": [
      "认识圆心半径直径",
      "d=2r",
      "同圆半径相等",
      "会用圆规画圆"
    ],
    "typicalProblems": [
      {
        "question": "半径5cm，直径？",
        "approach": "×2。",
        "solution": "10cm。"
      },
      {
        "question": "圆有几条对称轴？",
        "approach": "过圆心任意直线。",
        "solution": "无数条。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "直径不是半径2倍",
        "reason": "d=2r。"
      },
      {
        "mistake": "半径可不相等",
        "reason": "同圆半径必相等。"
      }
    ],
    "formulas": [
      "d=2r"
    ]
  },
  {
    "key": "圆锥的体积",
    "summary": "掌握圆锥体积V=\\frac{1}{3}Sh=\\frac{1}{3}πr²h。",
    "concepts": [
      {
        "name": "体积公式",
        "definition": "圆锥体积等于同底等高圆柱体积的三分之一。V=\\frac{1}{3}Sh=\\frac{1}{3}πr²h。",
        "intuition": "3个等底等高圆锥可装满1个圆柱。",
        "example": "r=3,h=9,V=\\frac{1}{3}π×9×9=27π。",
        "formula": "V=\\frac{1}{3}\\pi r^2 h"
      },
      {
        "name": "与圆柱关系",
        "definition": "等底等高时V圆锥=\\frac{1}{3}V圆柱。已知体积求h：h=3V÷(πr²)。。千万别忘\\frac{1}{3}。。圆柱体积90cm³，同底等高圆锥30cm³。",
        "intuition": "千万别忘\\frac{1}{3}。",
        "example": "圆柱体积90cm³，同底等高圆锥30cm³。"
      }
    ],
    "keyPoints": [
      "V=\\frac{1}{3}Sh",
      "等底等高圆柱3倍",
      "单位立方",
      "会逆求h或r"
    ],
    "typicalProblems": [
      {
        "question": "r=2,h=6,体积？",
        "approach": "\\frac{1}{3}π×4×6。",
        "solution": "8π≈25.1。"
      },
      {
        "question": "V=36π,h=3,r=?",
        "approach": "36π=\\frac{1}{3}πr²×3。",
        "solution": "r=6。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "忘乘\\frac{1}{3}",
        "reason": "圆锥是圆柱的三分之一。"
      },
      {
        "mistake": "用圆柱公式",
        "reason": "圆锥多\\frac{1}{3}。"
      }
    ],
    "formulas": [
      "V=\\frac{1}{3}\\pi r^2 h"
    ]
  },
  {
    "key": "圆锥的认识",
    "summary": "认识圆锥的底面、侧面、高、顶点。",
    "concepts": [
      {
        "name": "圆锥的组成",
        "definition": "圆锥有一个圆形底面和一个曲面侧面，侧面顶端汇聚于顶点。高是从顶点到底面圆心的垂直距离。。像冰淇淋蛋筒。。漏斗是圆锥形。",
        "intuition": "像冰淇淋蛋筒。",
        "example": "漏斗是圆锥形。"
      },
      {
        "name": "展开图",
        "definition": "侧面展开是扇形，扇形半径是圆锥的母线l。母线、高、底面半径构成直角三角形：l²=r²+h²。。母线比高长（除高=母线特殊情况）。。r=3,h=4,则l=5。。相关公式：l^2=r^2+h^2",
        "intuition": "母线比高长（除高=母线特殊情况）。",
        "example": "r=3,h=4,则l=5。",
        "formula": "l^2=r^2+h^2"
      }
    ],
    "keyPoints": [
      "认识顶点底面侧面高",
      "高垂直底面",
      "侧面展开是扇形",
      "母线r h构成直角三角形"
    ],
    "typicalProblems": [
      {
        "question": "圆锥有几个底面？",
        "approach": "看组成。",
        "solution": "1个圆形底面。"
      },
      {
        "question": "高与母线相同吗？",
        "approach": "一般不同。",
        "solution": "一般l>h。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "高是母线",
        "reason": "高垂直底面，母线斜。"
      },
      {
        "mistake": "两个底面",
        "reason": "只有1个底面。"
      }
    ]
  },
  {
    "key": "复式条形统计图",
    "summary": "认识复式条形统计图，能比较两组数据。",
    "concepts": [
      {
        "name": "复式条形图",
        "definition": "在同一组类目轴上用不同颜色或样式的条形表示两组或多组数据，便于直接比较。需有图例说明各组含义。。把两组数据画在一起比高低。。男生女生身高对比用双色条形。",
        "intuition": "把两组数据画在一起比高低。",
        "example": "男生女生身高对比用双色条形。"
      },
      {
        "name": "读图分析",
        "definition": "从图中读取各类目数值，比较大小，发现变化趋势。注意纵轴单位与刻度。。先看图例再看条的高度。。三月份A组40、B组35，A组多5。",
        "intuition": "先看图例再看条的高度。",
        "example": "三月份A组40、B组35，A组多5。"
      }
    ],
    "keyPoints": [
      "认识图例",
      "会读复式条形图",
      "能比较两组数据",
      "会选择合适刻度"
    ],
    "typicalProblems": [
      {
        "question": "图例作用？",
        "approach": "区分数据组。",
        "solution": "说明各颜色代表的类别。"
      },
      {
        "question": "哪组数据更大？",
        "approach": "同类目比高度。",
        "solution": "看对应条形高度。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "不看图例",
        "reason": "必须先看图例。"
      },
      {
        "mistake": "纵轴单位忽略",
        "reason": "注意每格代表多少。"
      }
    ]
  },
  {
    "key": "复式统计表",
    "summary": "认识复式统计表，整理两组相关数据。",
    "concepts": [
      {
        "name": "复式表结构",
        "definition": "复式统计表在一个表中同时呈现两类或多类相关数据，用分行分列组织。如男生女生各项目成绩表。。一张表装多组数据。。行是项目，列是性别。",
        "intuition": "一张表装多组数据。",
        "example": "行是项目，列是性别。"
      },
      {
        "name": "读表与整理",
        "definition": "按行或列读取数据，计算合计、比较差异。设计表头要清楚标明类别。。表头说明每行每列含义。。合计行=各列之和。",
        "intuition": "表头说明每行每列含义。",
        "example": "合计行=各列之和。"
      }
    ],
    "keyPoints": [
      "认识复式表结构",
      "会读表获取信息",
      "能填复式表",
      "会简单分析比较"
    ],
    "typicalProblems": [
      {
        "question": "复式表与单式表区别？",
        "approach": "数据组数。",
        "solution": "复式含两组及以上。"
      },
      {
        "question": "如何求总计？",
        "approach": "同行或同列相加。",
        "solution": "对应行列求和。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "行列对应错",
        "reason": "看清表头。"
      },
      {
        "mistake": "漏填表头",
        "reason": "表头要完整。"
      }
    ]
  },
  {
    "key": "实际问题与方程",
    "summary": "列方程解决实际问题，找等量关系。",
    "concepts": [
      {
        "name": "列方程步骤",
        "definition": "设未知数，找等量关系，列方程，解方程，检验并写答。等量关系可从题意中找，如\"总数=已用+剩余\"。。方程是等量关系的符号表达。。买3支笔花15元，每支x元：3x=15。。相关公式：ax+b=c",
        "intuition": "方程是等量关系的符号表达。",
        "example": "买3支笔花15元，每支x元：3x=15。",
        "formula": "ax+b=c"
      },
      {
        "name": "常见类型",
        "definition": "和差倍分、行程、工程等问题都可化归为方程。关键是把文字条件转化为代数等式。。同一量用两种方式表示。。长方形周长40，长比宽多4，设宽x：2(x+x+4)=40。",
        "intuition": "同一量用两种方式表示。",
        "example": "长方形周长40，长比宽多4，设宽x：2(x+x+4)=40。"
      }
    ],
    "keyPoints": [
      "会设未知数",
      "找等量关系",
      "解方程并检验",
      "写完整答语"
    ],
    "typicalProblems": [
      {
        "question": "小明有48元，买6本书，每本x元？",
        "approach": "总价等量。",
        "solution": "6x=48，x=8。"
      },
      {
        "question": "两数和48，差12，较大数？",
        "approach": "设较小x。",
        "solution": "x+(x+12)=48，x=18，大30。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "不设未知数",
        "reason": "列方程需设x。"
      },
      {
        "mistake": "解完不检验",
        "reason": "代入原题检验。"
      }
    ]
  },
  {
    "key": "小数与单位换算",
    "summary": "掌握长度、质量等小数与单位的换算。",
    "concepts": [
      {
        "name": "进率换算",
        "definition": "大单位化小单位乘进率，小单位化大单位除以进率。如1.5m=150cm（×100），2500g=2.5kg（÷1000）。",
        "intuition": "大变小乘，小变大除。",
        "example": "3.2km=3200m。"
      },
      {
        "name": "复合单位",
        "definition": "如3m5cm=3.05m，先统一再计算。比较大小先化成同单位。。5cm=0.05m不是0.5m。。2kg350g=2.35kg。",
        "intuition": "5cm=0.05m不是0.5m。",
        "example": "2kg350g=2.35kg。"
      }
    ],
    "keyPoints": [
      "掌握常用进率",
      "大化小乘小化大除",
      "复合单位换算",
      "比较前统一单位"
    ],
    "typicalProblems": [
      {
        "question": "4.6m=?cm",
        "approach": "×100。",
        "solution": "460cm。"
      },
      {
        "question": "3t50kg=?t",
        "approach": "50kg=0.05t。",
        "solution": "3.05t。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "进率用错",
        "reason": "m与cm进率100。"
      },
      {
        "mistake": "复合单位小数点错",
        "reason": "350g=0.35kg。"
      }
    ]
  },
  {
    "key": "小数乘小数",
    "summary": "掌握小数乘小数的计算法则与积的小数点定位。",
    "concepts": [
      {
        "name": "计算法则",
        "definition": "先按整数乘法算出积，再看因数中一共有几位小数，就从积的右边起数几位点小数点。如0.4×0.5=0.20=0.2。",
        "intuition": "先当整数算，再点小数点。",
        "example": "1.2×0.3=0.36。",
        "formula": "0.4\\times0.5=0.20"
      },
      {
        "name": "积的大小",
        "definition": "一个数（0除外）乘小于1的小数，积比原数小；乘大于1的小数，积比原数大。。乘0.8是取原数的80%。。6×0.5=3<6。",
        "intuition": "乘0.8是取原数的80%。",
        "example": "6×0.5=3<6。"
      }
    ],
    "keyPoints": [
      "先整数相乘",
      "因数小数位数之和定积的小数位",
      "末尾0可化简",
      "能估算积的大小"
    ],
    "typicalProblems": [
      {
        "question": "2.4×0.5=?",
        "approach": "24×5=120，三位小数。",
        "solution": "1.2。"
      },
      {
        "question": "0.25×0.4=?",
        "approach": "25×4=100。",
        "solution": "0.1。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "小数点位置错",
        "reason": "数因数总小数位。"
      },
      {
        "mistake": "积末尾0乱删",
        "reason": "先定点再化简。"
      }
    ]
  },
  {
    "key": "小数乘整数",
    "summary": "掌握小数乘整数的算理与算法。",
    "concepts": [
      {
        "name": "算理",
        "definition": "小数乘整数可看作几个相同小数相加，或把小数看作整数再调整小数点。3.5×4=3.5+3.5+3.5+3.5=14.0。",
        "intuition": "与分数乘整数类似。",
        "example": "0.8×5=4.0。"
      },
      {
        "name": "竖式计算",
        "definition": "按整数乘法竖式计算，因数有几位小数，积就有几位小数（末尾0可去掉）。。竖式对齐末位即可。。2.5×6=15.0=15。",
        "intuition": "竖式对齐末位即可。",
        "example": "2.5×6=15.0=15。"
      }
    ],
    "keyPoints": [
      "理解小数乘整数意义",
      "竖式按整数算再定点",
      "末尾0可去掉",
      "会验算"
    ],
    "typicalProblems": [
      {
        "question": "3.6×5=?",
        "approach": "36×5=180。",
        "solution": "18.0=18。"
      },
      {
        "question": "0.125×8=?",
        "approach": "125×8=1000。",
        "solution": "1.0=1。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "忘记点小数点",
        "reason": "看因数小数位。"
      },
      {
        "mistake": "整数部分对齐错",
        "reason": "末位对齐。"
      }
    ]
  },
  {
    "key": "小数加减法",
    "summary": "掌握小数加减法：小数点对齐，按位相加减。",
    "concepts": [
      {
        "name": "对齐小数点",
        "definition": "小数加减法要把小数点对齐，相同数位相加减。位数不够末尾补0。。小数点对齐就是数位对齐。。3.45+1.2=4.65。",
        "intuition": "小数点对齐就是数位对齐。",
        "example": "3.45+1.2=4.65。"
      },
      {
        "name": "进退位",
        "definition": "按整数加减法规则进退位，结果点小数点。验算可用逆运算。。规则与整数相同。。5.6-2.37=3.23。",
        "intuition": "规则与整数相同。",
        "example": "5.6-2.37=3.23。"
      }
    ],
    "keyPoints": [
      "小数点对齐",
      "位数不够补0",
      "正确进退位",
      "结果点小数点"
    ],
    "typicalProblems": [
      {
        "question": "12.5+3.75=?",
        "approach": "对齐小数点。",
        "solution": "16.25。"
      },
      {
        "question": "8-3.46=?",
        "approach": "8.00-3.46。",
        "solution": "4.54。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "末位对齐非小数点",
        "reason": "必须小数点对齐。"
      },
      {
        "mistake": "整数部分忘记补0",
        "reason": "8写成8.00。"
      }
    ]
  },
  {
    "key": "小数加减混合运算",
    "summary": "掌握小数加减混合运算顺序，有括号先算括号。",
    "concepts": [
      {
        "name": "运算顺序",
        "definition": "小数加减混合运算与整数相同：没有括号从左到右；有括号先算括号内。。顺序规则不变。。3.5+2.1-1.2=4.4。",
        "intuition": "顺序规则不变。",
        "example": "3.5+2.1-1.2=4.4。"
      },
      {
        "name": "简便计算",
        "definition": "可运用加法交换律、结合律凑整，如5.7+3.2+4.3=（5.7+4.3）+3.2。。凑成整数或整小数。。9.8+2.5-9.8=2.5。",
        "intuition": "凑成整数或整小数。",
        "example": "9.8+2.5-9.8=2.5。"
      }
    ],
    "keyPoints": [
      "从左到右",
      "括号优先",
      "可凑整简便",
      "竖式或脱式"
    ],
    "typicalProblems": [
      {
        "question": "10-2.3+1.5=?",
        "approach": "从左算。",
        "solution": "9.2。"
      },
      {
        "question": "5.6+(3.4-1.2)=?",
        "approach": "先括号。",
        "solution": "7.8。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "有括号仍从左",
        "reason": "括号最优先。"
      },
      {
        "mistake": "凑整改符号",
        "reason": "只改变结合不改变符号。"
      }
    ]
  },
  {
    "key": "小数点移动引起小数大小变化",
    "summary": "掌握小数点移动引起数的大小变化规律。",
    "concepts": [
      {
        "name": "移动规律",
        "definition": "小数点向右移一位，数扩大10倍；向右移两位扩大100倍。向左移则缩小10倍、100倍。。点往哪移，数向哪变。。0.35→3.5扩大10倍。。相关公式：\\times10\\Rightarrow\\text{右移一位}",
        "intuition": "点往哪移，数向哪变。",
        "example": "0.35→3.5扩大10倍。",
        "formula": "\\times10\\Rightarrow\\text{右移一位}"
      },
      {
        "name": "应用",
        "definition": "单位换算、乘除10、100可看作移动小数点。如450÷100=4.5。。÷100就是左移两位。。2.5×100=250。",
        "intuition": "÷100就是左移两位。",
        "example": "2.5×100=250。"
      }
    ],
    "keyPoints": [
      "右移扩大左移缩小",
      "一位对应10倍",
      "两位对应100倍",
      "与单位换算联系"
    ],
    "typicalProblems": [
      {
        "question": "0.08×1000=?",
        "approach": "右移三位。",
        "solution": "80。"
      },
      {
        "question": "56÷1000=?",
        "approach": "左移三位。",
        "solution": "0.056。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "方向记反",
        "reason": "右移扩大。"
      },
      {
        "mistake": "位数不够不补0",
        "reason": "末尾补0占位。"
      }
    ],
    "formulas": [
      "\\times10^n\\Rightarrow\\text{右移}n\\text{位}"
    ]
  },
  {
    "key": "小数的性质和大小比较",
    "summary": "掌握小数的性质：末尾添0或去0大小不变；会比较小数大小。",
    "concepts": [
      {
        "name": "小数性质",
        "definition": "在小数末尾添上0或去掉0，小数的大小不变。如0.5=0.50=0.500。这是化简和比较的依据。。末尾0不改变值。。3.2=3.20。",
        "intuition": "末尾0不改变值。",
        "example": "3.2=3.20。"
      },
      {
        "name": "大小比较",
        "definition": "先比整数部分，整数部分大的数大；整数部分相同再比小数部分从左到右逐位比。。从左到右比，像整数。。0.305>0.298。",
        "intuition": "从左到右比，像整数。",
        "example": "0.305>0.298。"
      }
    ],
    "keyPoints": [
      "末尾0可去可添",
      "比较从左到右",
      "先比整数部分",
      "化简后再比较"
    ],
    "typicalProblems": [
      {
        "question": "0.6与0.60相等吗？",
        "approach": "末尾0性质。",
        "solution": "相等。"
      },
      {
        "question": "比较3.05与3.5。",
        "approach": "十分位0<5。",
        "solution": "3.05<3.5。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "认为0.5>0.50",
        "reason": "末尾0不影响。"
      },
      {
        "mistake": "位数多一定大",
        "reason": "要看数位值。"
      }
    ]
  },
  {
    "key": "小数的近似数",
    "summary": "用四舍五入法求小数的近似数。",
    "concepts": [
      {
        "name": "四舍五入",
        "definition": "求小数的近似数，看保留位数的下一位：5或更大进1，4或更小舍去。如3.14159保留两位≈3.14。",
        "intuition": "看下一位决定进退。",
        "example": "2.495保留两位≈2.50。"
      },
      {
        "name": "精确度",
        "definition": "保留几位小数或精确到哪一位，末尾0表示精确度，不能随意去掉。。2.50比2.5更精确。。保留一位：3.05≈3.1。",
        "intuition": "2.50比2.5更精确。",
        "example": "保留一位：3.05≈3.1。"
      }
    ],
    "keyPoints": [
      "看下一位四舍五入",
      "保留位末尾0有意义",
      "明确保留位数",
      "≈表示近似"
    ],
    "typicalProblems": [
      {
        "question": "3.846保留一位？",
        "approach": "看百分位4。",
        "solution": "3.8。"
      },
      {
        "question": "1.995保留两位？",
        "approach": "看千分位5进位。",
        "solution": "2.00。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "该进不进",
        "reason": "5也要进1。"
      },
      {
        "mistake": "近似数末尾0删",
        "reason": "2.00表示精确到百分位。"
      }
    ]
  },
  {
    "key": "平均数",
    "summary": "理解平均数意义，会求简单平均数。",
    "concepts": [
      {
        "name": "平均数意义",
        "definition": "平均数表示一组数据的平均水平，等于总和除以个数。它介于最大数和最小数之间（通常）。。平均数像\"平分\"后的值。。80、90、100平均=(80+90+100)÷3=90。。相关公式：\\bar{x}=\\frac{\\sum x_i}{n}",
        "intuition": "平均数像\"平分\"后的值。",
        "example": "80、90、100平均=(80+90+100)÷3=90。",
        "formula": "\\bar{x}=\\frac{\\sum x_i}{n}"
      },
      {
        "name": "求法与应用",
        "definition": "总数量÷总份数=平均数。已知平均数和份数可求总量。。先合再分。。三天共12km，平均每天4km。。练习时应结合具体数值验算，并注意单位与运算顺序。",
        "intuition": "先合再分。",
        "example": "三天共12km，平均每天4km。"
      }
    ],
    "keyPoints": [
      "总和÷个数",
      "理解代表平均水平",
      "会逆求总量",
      "结合统计图"
    ],
    "typicalProblems": [
      {
        "question": "5个数的平均12，总和？",
        "approach": "12×5。",
        "solution": "60。"
      },
      {
        "question": "86、92、88的平均？",
        "approach": "相加÷3。",
        "solution": "88.67约88.7。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "最大数当平均",
        "reason": "要全部相加再除。"
      },
      {
        "mistake": "个数数错",
        "reason": "确认数据个数。"
      }
    ],
    "formulas": [
      "\\bar{x}=\\frac{\\sum x_i}{n}"
    ]
  },
  {
    "key": "平移",
    "summary": "认识图形平移，能在方格纸上平移图形。",
    "concepts": [
      {
        "name": "平移特征",
        "definition": "图形沿直线移动叫平移。平移不改变图形的形状、大小和方向，只改变位置。各点移动距离相等、方向相同。。整体滑过去，形状不变。。把三角形向右平移3格。",
        "intuition": "整体滑过去，形状不变。",
        "example": "把三角形向右平移3格。"
      },
      {
        "name": "平移方法",
        "definition": "在方格纸上确定平移方向和格数，先平移关键点再连线。或数对应点移动的列数和行数。。数格子定距离。。向左平移2格：每点列数减2。",
        "intuition": "数格子定距离。",
        "example": "向左平移2格：每点列数减2。"
      }
    ],
    "keyPoints": [
      "平移不改变形状大小",
      "方向距离要说明",
      "对应点移动相同",
      "方格纸数格"
    ],
    "typicalProblems": [
      {
        "question": "平移后图形面积变吗？",
        "approach": "看形状大小。",
        "solution": "不变。"
      },
      {
        "question": "向右平移5格怎么移？",
        "approach": "每点列+5。",
        "solution": "各点列数加5。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "平移改变方向",
        "reason": "方向不变。"
      },
      {
        "mistake": "各点移动距离不同",
        "reason": "平移距离相等。"
      }
    ]
  },
  {
    "key": "平移和旋转",
    "summary": "认识平移与旋转两种图形运动方式。",
    "concepts": [
      {
        "name": "平移与旋转",
        "definition": "平移是沿直线移动；旋转是绕定点转动。平移不改变方向，旋转改变方向（除非360°）。都不改变形状和大小。",
        "intuition": "平移是\"滑\"，旋转是\"转\"。",
        "example": "风车叶片旋转，推拉门平移。"
      },
      {
        "name": "旋转三要素",
        "definition": "旋转中心、旋转方向（顺时针/逆时针）、旋转角度。。绕哪转、往哪转、转多少。。绕O点顺时针90°。。练习时应结合具体数值验算，并注意单位与运算顺序。",
        "intuition": "绕哪转、往哪转、转多少。",
        "example": "绕O点顺时针90°。"
      }
    ],
    "keyPoints": [
      "区分平移和旋转",
      "旋转三要素",
      "都不改变形状大小",
      "联系生活实例"
    ],
    "typicalProblems": [
      {
        "question": "电梯上升是什么运动？",
        "approach": "沿直线。",
        "solution": "平移。"
      },
      {
        "question": "钟表指针运动？",
        "approach": "绕中心转。",
        "solution": "旋转。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "旋转改变大小",
        "reason": "只变方向位置。"
      },
      {
        "mistake": "平移绕点转",
        "reason": "平移无旋转中心。"
      }
    ]
  },
  {
    "key": "平移和旋转的应用",
    "summary": "应用平移旋转设计图案、解决问题。",
    "concepts": [
      {
        "name": "图案设计",
        "definition": "利用平移、旋转可创造重复图案，如窗花、地砖、商标。通过基本图形的多次运动得到复杂美观图形。。重复运动产生对称美。。等边三角形旋转120°重合。",
        "intuition": "重复运动产生对称美。",
        "example": "等边三角形旋转120°重合。"
      },
      {
        "name": "解决问题",
        "definition": "在方格中通过平移旋转重合图形，判断图形变换关系，还原原图形位置。。逆着操作可还原。。旋转180°后与原图重合。",
        "intuition": "逆着操作可还原。",
        "example": "旋转180°后与原图重合。"
      }
    ],
    "keyPoints": [
      "用平移旋转设计图案",
      "判断图形变换",
      "方格纸操作",
      "识别运动类型"
    ],
    "typicalProblems": [
      {
        "question": "正方形绕中心转90°几次重合？",
        "approach": "360÷90。",
        "solution": "4次。"
      },
      {
        "question": "平移能重合图形吗？",
        "approach": "形状相同方向相同。",
        "solution": "可以，若方向一致。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "旋转中心选错",
        "reason": "明确绕哪点。"
      },
      {
        "mistake": "格数方向搞混",
        "reason": "标清左右上下。"
      }
    ]
  },
  {
    "key": "平行与垂直",
    "summary": "认识平行线和互相垂直，会用三角尺检验。",
    "concepts": [
      {
        "name": "平行",
        "definition": "同一平面内不相交的两条直线互相平行。记作a∥b。平行线间距离处处相等。。永不相交的两条线。。铁轨两条轨平行。",
        "intuition": "永不相交的两条线。",
        "example": "铁轨两条轨平行。"
      },
      {
        "name": "垂直",
        "definition": "两条直线相交成直角时互相垂直。记作a⊥b。垂直是特殊的相交。。相交成90°。。十字交叉的边互相垂直。。相关公式：a\\perp b\\Leftrightarrow90°",
        "intuition": "相交成90°。",
        "example": "十字交叉的边互相垂直。",
        "formula": "a\\perp b\\Leftrightarrow90°"
      }
    ],
    "keyPoints": [
      "认识平行垂直",
      "会用三角尺检验",
      "同一平面内",
      "记法∥和⊥"
    ],
    "typicalProblems": [
      {
        "question": "长方形对边关系？",
        "approach": "对边平行。",
        "solution": "互相平行且相等。"
      },
      {
        "question": "垂直一定相交吗？",
        "approach": "垂直定义。",
        "solution": "一定相交成直角。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "平行线会相交",
        "reason": "同一平面内不相交。"
      },
      {
        "mistake": "斜交也叫垂直",
        "reason": "必须90°。"
      }
    ]
  },
  {
    "key": "平行四边形和梯形",
    "summary": "认识平行四边形和梯形的特征。",
    "concepts": [
      {
        "name": "平行四边形",
        "definition": "两组对边分别平行的四边形。对边相等，对角相等，有无数条高。长方形、正方形是特殊平行四边形。。两组对边都平行。。推拉成平行四边形对边仍平行。",
        "intuition": "两组对边都平行。",
        "example": "推拉成平行四边形对边仍平行。"
      },
      {
        "name": "梯形",
        "definition": "只有一组对边平行的四边形。平行的两边叫上底和下底，不平行的叫腰。等腰梯形两腰相等。。只有一组平行。。堤坝截面常是梯形。",
        "intuition": "只有一组平行。",
        "example": "堤坝截面常是梯形。"
      }
    ],
    "keyPoints": [
      "平行四边形两组对边平行",
      "梯形一组对边平行",
      "会画高",
      "认识各边名称"
    ],
    "typicalProblems": [
      {
        "question": "长方形是平行四边形吗？",
        "approach": "两组对边平行。",
        "solution": "是特殊的。"
      },
      {
        "question": "梯形有几组平行？",
        "approach": "定义。",
        "solution": "一组。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "梯形两组平行",
        "reason": "只有一组。"
      },
      {
        "mistake": "平行四边形四边都平行",
        "reason": "两组对边分别平行。"
      }
    ]
  },
  {
    "key": "平行四边形的面积",
    "summary": "掌握平行四边形面积S=ah。",
    "concepts": [
      {
        "name": "面积公式",
        "definition": "平行四边形面积=底×高。高是底边对应的垂直线段。可通过剪拼转化为长方形推导。。割补成长方形。。底10cm高4cm，S=40cm²。。相关公式：S=ah",
        "intuition": "割补成长方形。",
        "example": "底10cm高4cm，S=40cm²。",
        "formula": "S=ah"
      },
      {
        "name": "底高对应",
        "definition": "底和高必须垂直对应。可任意边为底，高是该边上的高。。换底要换高。。底5高8与底8高5面积都是40。。练习时应结合具体数值验算，并注意单位与运算顺序。",
        "intuition": "换底要换高。",
        "example": "底5高8与底8高5面积都是40。"
      }
    ],
    "keyPoints": [
      "S=底×高",
      "底高垂直对应",
      "单位平方",
      "会逆求底或高"
    ],
    "typicalProblems": [
      {
        "question": "底6m高4m面积？",
        "approach": "6×4。",
        "solution": "24m²。"
      },
      {
        "question": "S=48，高6，底？",
        "approach": "48÷6。",
        "solution": "8。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "用斜边当高",
        "reason": "高必须垂直底。"
      },
      {
        "mistake": "忘写平方单位",
        "reason": "面积用cm²等。"
      }
    ],
    "formulas": [
      "S=ah"
    ]
  },
  {
    "key": "年、月、日",
    "summary": "认识年、月、日，平年闰年，24时与12时。",
    "concepts": [
      {
        "name": "年月日",
        "definition": "一年12个月，大月31天（1、3、5、7、8、10、12），小月30天（4、6、9、11），2月平年28天闰年29天。平年365天，闰年366天。",
        "intuition": "一三五七八十腊，三十一天永不差。",
        "example": "2024年是闰年，2月29天。"
      },
      {
        "name": "闰年判断",
        "definition": "公历年份除以4有余数平年，无余数闰年；整百年份除以400有余数平年。。四年一闰，百年不闰，四百年再闰。。2000是闰年，1900不是。",
        "intuition": "四年一闰，百年不闰，四百年再闰。",
        "example": "2000是闰年，1900不是。"
      }
    ],
    "keyPoints": [
      "记住大小月",
      "平闰年判断",
      "计算天数间隔",
      "24时计时"
    ],
    "typicalProblems": [
      {
        "question": "2020年2月几天？",
        "approach": "2020÷4整除。",
        "solution": "29天。"
      },
      {
        "question": "一年几个大月？",
        "approach": "数大月。",
        "solution": "7个。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "2月当30天",
        "reason": "平28闰29。"
      },
      {
        "mistake": "整百年÷4即闰",
        "reason": "要÷400。"
      }
    ]
  },
  {
    "key": "异分母分数加、减法",
    "summary": "掌握异分母分数加减：先通分再计算。",
    "concepts": [
      {
        "name": "通分加减",
        "definition": "异分母分数相加（减），先通分成同分母，再按同分母法则计算。\\frac{1}{2}+\\frac{1}{3}=\\frac{3}{6}+\\frac{2}{6}=\\frac{5}{6}。",
        "intuition": "分母不同先变相同。",
        "example": "\\frac{2}{5}+\\frac{1}{10}=\\frac{4}{10}+\\frac{1}{10}=\\frac{1}{2}。",
        "formula": "\\frac{a}{b}\\pm\\frac{c}{d}=\\frac{ad\\pm bc}{bd}"
      },
      {
        "name": "最简公倍数",
        "definition": "通分用分母的最小公倍数作公分母最简便。。公分母越小计算越简。。6和8通分用24。。练习时应结合具体数值验算，并注意单位与运算顺序。",
        "intuition": "公分母越小计算越简。",
        "example": "6和8通分用24。"
      }
    ],
    "keyPoints": [
      "先通分再加减",
      "用最小公倍数",
      "结果化最简",
      "带分数先化假分数或分段"
    ],
    "typicalProblems": [
      {
        "question": "\\frac{1}{4}+\\frac{1}{6}=?",
        "approach": "通分12。",
        "solution": "\\frac{5}{12}。"
      },
      {
        "question": "\\frac{3}{5}-\\frac{1}{2}=?",
        "approach": "通分10。",
        "solution": "\\frac{1}{10}。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "直接分子分母加减",
        "reason": "必须先通分。"
      },
      {
        "mistake": "通分分母随便选",
        "reason": "用公倍数。"
      }
    ]
  },
  {
    "key": "循环小数",
    "summary": "认识循环小数，理解循环节。",
    "concepts": [
      {
        "name": "循环小数",
        "definition": "小数部分从某一位起，一个或几个数字依次不断重复出现，叫循环小数。如0.333…、1.272727…。",
        "intuition": "小数部分无限重复。",
        "example": "1÷3=0.333…。"
      },
      {
        "name": "循环节记法",
        "definition": "重复出现的一个或几个数字叫循环节。记法：0.\\dot{3}或0.\\overline{27}。循环小数是无限小数。",
        "intuition": "点或横线标重复部分。",
        "example": "2÷3=0.\\dot{6}。"
      }
    ],
    "keyPoints": [
      "认识循环小数",
      "找循环节",
      "会简便记法",
      "循环小数是无限小数"
    ],
    "typicalProblems": [
      {
        "question": "4÷9=?",
        "approach": "长除观察。",
        "solution": "0.\\dot{4}。"
      },
      {
        "question": "0.121212…循环节？",
        "approach": "重复部分。",
        "solution": "12。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "有限小数当循环",
        "reason": "0.5不是循环小数。"
      },
      {
        "mistake": "循环节标错",
        "reason": "从重复开始标。"
      }
    ]
  },
  {
    "key": "成数",
    "summary": "理解成数意义，解决成数实际问题。",
    "concepts": [
      {
        "name": "成数意义",
        "definition": "成数表示一个数是另一个数的十分之几。几成就是十分之几，如三成=\\frac{3}{10}=30%。成数常用于农业产量、经济增长描述。",
        "intuition": "成数用\"十\"作分母。",
        "example": "增产二成即增产20%。",
        "formula": "\\text{几成}=\\frac{几}{10}"
      },
      {
        "name": "成数计算",
        "definition": "已知原量和成数求变化量：原量×成数。如今年产量是去年的一成二，即去年×1.2。。一成二=120%。。500kg增产三成=500×0.3=150kg。",
        "intuition": "一成二=120%。",
        "example": "500kg增产三成=500×0.3=150kg。"
      }
    ],
    "keyPoints": [
      "几成=十分之几",
      "成数化百分数",
      "列乘法算式",
      "理解增产减产"
    ],
    "typicalProblems": [
      {
        "question": "二成是多少？",
        "approach": "2/10。",
        "solution": "20%或0.2。"
      },
      {
        "question": "800元增加一成五？",
        "approach": "800×1.15。",
        "solution": "920元。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "成数当百分数直接加",
        "reason": "增产要×(1+成数)。"
      },
      {
        "mistake": "二成=2%",
        "reason": "二成=20%。"
      }
    ]
  },
  {
    "key": "扇形统计图",
    "summary": "认识扇形统计图，理解部分与整体关系。",
    "concepts": [
      {
        "name": "扇形统计图",
        "definition": "用整个圆代表总体，各扇形圆心角大小表示各部分占总体的百分数。圆心角=360°×百分数。。圆代表100%，扇形是其中一块。。占25%的扇形圆心角90°。。相关公式：圆心角=360°\\times\\frac{部分}{整体}",
        "intuition": "圆代表100%，扇形是其中一块。",
        "example": "占25%的扇形圆心角90°。",
        "formula": "圆心角=360°\\times\\frac{部分}{整体}"
      },
      {
        "name": "读图",
        "definition": "从图中读取各部分百分比，比较大小，求部分量=总量×百分数。。百分比越大扇形越大。。总量200，占30%的部分是60。",
        "intuition": "百分比越大扇形越大。",
        "example": "总量200，占30%的部分是60。"
      }
    ],
    "keyPoints": [
      "圆代表整体",
      "扇形表百分比",
      "会算圆心角",
      "求部分量用乘法"
    ],
    "typicalProblems": [
      {
        "question": "占40%圆心角？",
        "approach": "360×40%。",
        "solution": "144°。"
      },
      {
        "question": "扇形最大说明什么？",
        "approach": "比百分比。",
        "solution": "该部分占比最大。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "圆心角用180°算",
        "reason": "整圆360°。"
      },
      {
        "mistake": "扇形当条形比高度",
        "reason": "看圆心角或百分比。"
      }
    ]
  },
  {
    "key": "折扣",
    "summary": "理解折扣意义，计算打折后价格。",
    "concepts": [
      {
        "name": "折扣意义",
        "definition": "几折表示十分之几，也是百分之几十。八折=80%=0.8，即现价是原价的80%。。折扣越小现价越低。。100元八折=80元。。相关公式：\\text{现价}=\\text{原价}\\times\\text{折扣}",
        "intuition": "折扣越小现价越低。",
        "example": "100元八折=80元。",
        "formula": "\\text{现价}=\\text{原价}\\times\\text{折扣}"
      },
      {
        "name": "连续折扣",
        "definition": "先打八折再打九折=原价×0.8×0.9，不是减1.7折。。连续打折要连乘。。200元先八折再九五折=200×0.8×0.95。",
        "intuition": "连续打折要连乘。",
        "example": "200元先八折再九五折=200×0.8×0.95。"
      }
    ],
    "keyPoints": [
      "几折=十分之几",
      "现价=原价×折扣",
      "连续折扣连乘",
      "折扣与百分数联系"
    ],
    "typicalProblems": [
      {
        "question": "150元七五折？",
        "approach": "×0.75。",
        "solution": "112.5元。"
      },
      {
        "question": "九折是多少？",
        "approach": "9/10。",
        "solution": "90%。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "八折减80",
        "reason": "是乘0.8。"
      },
      {
        "mistake": "连续折扣相加",
        "reason": "要连乘。"
      }
    ],
    "formulas": [
      "\\text{现价}=\\text{原价}\\times\\text{折扣}"
    ]
  },
  {
    "key": "折线统计图",
    "summary": "认识折线统计图，分析数据变化趋势。",
    "concepts": [
      {
        "name": "折线图特点",
        "definition": "折线统计图用折线的升降表示数量增减变化，既能看数量又能看趋势。横轴常表时间，纵轴表数量。。线往上走表示增加。。气温逐日变化用折线图。",
        "intuition": "线往上走表示增加。",
        "example": "气温逐日变化用折线图。"
      },
      {
        "name": "读图分析",
        "definition": "看最高点、最低点、上升下降趋势、变化快慢（斜率）。可预测大致走向但需结合实际。。陡表示变化快。。3月到6月销量持续上升。",
        "intuition": "陡表示变化快。",
        "example": "3月到6月销量持续上升。"
      }
    ],
    "keyPoints": [
      "会读折线统计图",
      "分析增减趋势",
      "找最高最低点",
      "选合适统计图"
    ],
    "typicalProblems": [
      {
        "question": "折线下降表示什么？",
        "approach": "看纵轴量。",
        "solution": "数量减少。"
      },
      {
        "question": "折线统计图适合什么数据？",
        "approach": "变化趋势。",
        "solution": "随时间变化的数据。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "折线当精确值外推",
        "reason": "预测有不确定性。"
      },
      {
        "mistake": "与条形图混淆",
        "reason": "折线重趋势。"
      }
    ]
  },
  {
    "key": "括号",
    "summary": "认识小括号，理解改变运算顺序的作用。",
    "concepts": [
      {
        "name": "小括号",
        "definition": "小括号()改变运算顺序，先算括号里面的。如(3+4)×5=7×5=35，不加括号则3+4×5=23。",
        "intuition": "括号像\"优先通行证\"。",
        "example": "(10-2)÷4=2。"
      },
      {
        "name": "运算顺序",
        "definition": "有括号先括号，无括号先乘除后加减，同级从左到右。。括号>乘除>加减。。20-(5+3)=12。。练习时应结合具体数值验算，并注意单位与运算顺序。",
        "intuition": "括号>乘除>加减。",
        "example": "20-(5+3)=12。"
      }
    ],
    "keyPoints": [
      "有括号先算括号",
      "括号改变结果",
      "会添括号使运算合理",
      "与混合运算结合"
    ],
    "typicalProblems": [
      {
        "question": "30÷(5+5)=?",
        "approach": "先算括号。",
        "solution": "3。"
      },
      {
        "question": "要使先算减法怎么添括号？",
        "approach": "减号两侧。",
        "solution": "如(8-3)×2。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "有括号仍先乘除",
        "reason": "括号最优先。"
      },
      {
        "mistake": "括号位置随意",
        "reason": "位置决定运算。"
      }
    ]
  },
  {
    "key": "数的产生和十进制计数法",
    "summary": "了解数的发展，掌握十进制与数位、计数单位的关系。",
    "concepts": [
      {
        "name": "数的产生",
        "definition": "古代人们用结绳、刻痕记录数量，逐渐产生自然数。0表示\"没有\"，使位值制记数成为可能。。数源于记录数量的需要。。3根绳结表示3只羊。",
        "intuition": "数源于记录数量的需要。",
        "example": "3根绳结表示3只羊。"
      },
      {
        "name": "十进制计数法",
        "definition": "每相邻两个计数单位之间的进率都是10。数位顺序表从右向左依次是个位、十位、百位……。满十向高位进一。。10个十是一百。。相关公式：10\\times\\text{低位}=\\text{高一档}",
        "intuition": "满十向高位进一。",
        "example": "10个十是一百。",
        "formula": "10\\times\\text{低位}=\\text{高一档}"
      }
    ],
    "keyPoints": [
      "知道计数单位与数位",
      "理解满十进一",
      "会利用数位顺序表",
      "说明0的作用"
    ],
    "typicalProblems": [
      {
        "question": "10个千是多少？",
        "approach": "千向万进一。",
        "solution": "一万。"
      },
      {
        "question": "十位计数单位？",
        "approach": "看数位。",
        "solution": "十。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "混淆数位与计数单位",
        "reason": "十位是位置，十是单位。"
      },
      {
        "mistake": "0不是数",
        "reason": "0表示空位。"
      }
    ]
  },
  {
    "key": "整数乘法运算定律推广到小数",
    "summary": "把小数乘法与整数一样运用运算定律简便计算。",
    "concepts": [
      {
        "name": "定律推广",
        "definition": "乘法交换律、结合律、分配律对小数乘法同样适用。如2.5×3.2×4=2.5×4×3.2=10×3.2=32。",
        "intuition": "小数也是数，定律不变。",
        "example": "1.2×105=1.2×(100+5)。",
        "formula": "(a+b)\\times c=a\\times c+b\\times c"
      },
      {
        "name": "简便计算",
        "definition": "找能凑整的因数，如0.25×4=1，0.125×8=1，利用分配律拆分。。凑1、凑10最方便。。3.6×99=3.6×(100-1)。",
        "intuition": "凑1、凑10最方便。",
        "example": "3.6×99=3.6×(100-1)。"
      }
    ],
    "keyPoints": [
      "定律适用于小数",
      "交换结合凑整",
      "分配律拆分",
      "先估后算"
    ],
    "typicalProblems": [
      {
        "question": "0.25×48×4",
        "approach": "0.25×4先算。",
        "solution": "48。"
      },
      {
        "question": "5.6×101",
        "approach": "（100+1）×5.6。",
        "solution": "565.6。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "认为定律不适用",
        "reason": "小数乘法同样适用。"
      },
      {
        "mistake": "分配律符号错",
        "reason": "注意加减号。"
      }
    ]
  },
  {
    "key": "整百整千数加减法",
    "summary": "掌握整百、整千数的口算加减。",
    "concepts": [
      {
        "name": "整百整千口算",
        "definition": "整百数相加减，把\"几个百\"直接相加减；整千同理。300+500想成3个百加5个百得8个百，即800。",
        "intuition": "看成有几个百/千。",
        "example": "700-400=300；2000+3000=5000。"
      },
      {
        "name": "拆数与凑整",
        "definition": "接近整百整千的数可先凑整再调整。1600+500=2100。。大数加减可拆分。。4500-2000=2500。",
        "intuition": "大数加减可拆分。",
        "example": "4500-2000=2500。"
      }
    ],
    "keyPoints": [
      "整百整千直接相加减",
      "口算混合题",
      "理解计数单位",
      "联系生活情境"
    ],
    "typicalProblems": [
      {
        "question": "600+900=?",
        "approach": "6个百+9个百。",
        "solution": "1500。"
      },
      {
        "question": "5000-2000=?",
        "approach": "5个千-2个千。",
        "solution": "3000。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "漏写末尾0",
        "reason": "600+900=1500。"
      },
      {
        "mistake": "误用个位进退位",
        "reason": "按百、千单位算。"
      }
    ]
  },
  {
    "key": "方程的意义和性质",
    "summary": "理解方程意义，掌握等式性质。",
    "concepts": [
      {
        "name": "方程意义",
        "definition": "含有未知数的等式叫方程。如x+5=12、2y=8。方程是含有未知量的等量关系。。必须是等式且有未知数。。3x+1=10是方程；3x+1不是。",
        "intuition": "必须是等式且有未知数。",
        "example": "3x+1=10是方程；3x+1不是。"
      },
      {
        "name": "等式性质",
        "definition": "等式两边同时加（减）、乘（除）同一个数（除数不为0），等式仍成立。这是解方程的依据。。两边同样操作，天平仍平衡。。x+3=7两边减3得x=4。。相关公式：a=b\\Rightarrow a\\pm c=b\\pm c",
        "intuition": "两边同样操作，天平仍平衡。",
        "example": "x+3=7两边减3得x=4。",
        "formula": "a=b\\Rightarrow a\\pm c=b\\pm c"
      }
    ],
    "keyPoints": [
      "方程是含未知数的等式",
      "等式性质",
      "会判断是否为方程",
      "理解解方程依据"
    ],
    "typicalProblems": [
      {
        "question": "5+ x=9是方程吗？",
        "approach": "等式+未知数。",
        "solution": "是。"
      },
      {
        "question": "x=4是方程吗？",
        "approach": "含未知数等式。",
        "solution": "是。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "有未知数就是方程",
        "reason": "必须是等式。"
      },
      {
        "mistake": "两边除0",
        "reason": "除数不能为0。"
      }
    ]
  },
  {
    "key": "旋转",
    "summary": "认识图形旋转，会在方格纸上旋转图形。",
    "concepts": [
      {
        "name": "旋转定义",
        "definition": "图形绕一个定点按一定方向转动一定角度叫旋转。旋转不改变形状和大小，改变方向和位置。。绕定点转一定角度。。绕O点顺时针90°。",
        "intuition": "绕定点转一定角度。",
        "example": "绕O点顺时针90°。"
      },
      {
        "name": "旋转操作",
        "definition": "确定旋转中心、方向、角度。方格纸上转90°时，对应点行列互换并调整符号。。90°旋转有坐标规律。。点(2,1)绕原点逆时针90°→(-1,2)。",
        "intuition": "90°旋转有坐标规律。",
        "example": "点(2,1)绕原点逆时针90°→(-1,2)。"
      }
    ],
    "keyPoints": [
      "旋转三要素",
      "形状大小不变",
      "方格纸旋转90°",
      "区分顺时针逆时针"
    ],
    "typicalProblems": [
      {
        "question": "旋转改变面积吗？",
        "approach": "看形状。",
        "solution": "不变。"
      },
      {
        "question": "360°旋转？",
        "approach": "转一圈。",
        "solution": "与原图重合。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "旋转中心不明",
        "reason": "必须指定。"
      },
      {
        "mistake": "方向角度搞混",
        "reason": "分开说明。"
      }
    ]
  },
  {
    "key": "有关0的除法",
    "summary": "掌握0除以非0数得0，0不能作除数。",
    "concepts": [
      {
        "name": "0作被除数",
        "definition": "0除以任何非0的数都得0。因为0÷5表示把0平均分成5份，每份是0。。没有东西分，每份还是0。。0÷8=0；0÷100=0。。相关公式：0\\div a=0\\ (a\\neq0)",
        "intuition": "没有东西分，每份还是0。",
        "example": "0÷8=0；0÷100=0。",
        "formula": "0\\div a=0\\ (a\\neq0)"
      },
      {
        "name": "0不能作除数",
        "definition": "任何数除以0都没有意义，0不能作除数。因为无法确定商。。除以0在数学中不允许。。5÷0无意义。。练习时应结合具体数值验算，并注意单位与运算顺序。",
        "intuition": "除以0在数学中不允许。",
        "example": "5÷0无意义。",
        "counterexample": "0÷0=0或任意数。"
      }
    ],
    "keyPoints": [
      "0÷非0数=0",
      "0不能作除数",
      "区分被除数除数",
      "应用中有0的除法"
    ],
    "typicalProblems": [
      {
        "question": "0÷12=?",
        "approach": "0作被除数。",
        "solution": "0。"
      },
      {
        "question": "12÷0=?",
        "approach": "0作除数。",
        "solution": "无意义。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "0÷0=1",
        "reason": "0÷0无意义。"
      },
      {
        "mistake": "0÷0=0",
        "reason": "同样无意义。"
      }
    ]
  },
  {
    "key": "数据收集整理",
    "summary": "学会调查收集数据，用表格整理，并能读出简单统计信息。",
    "concepts": [
      {
        "name": "数据收集",
        "definition": "通过调查、计数、测量等方式获取信息叫数据收集。如统计班级同学最喜欢的水果，要逐一询问并记录，保证不重复不遗漏。",
        "intuition": "先问清楚、数清楚，再记下来。",
        "example": "统计32人，12人喜欢苹果，8人喜欢香蕉，其余喜欢橘子。",
        "counterexample": "凭印象估计人数而不逐一统计。"
      },
      {
        "name": "数据整理",
        "definition": "把收集到的原始数据按类别填入统计表，或画\"正\"字计数。整理后便于比较多少、发现规律。。表格像把乱糟糟的信息排整齐。。用表格记录：苹果12人、香蕉8人、橘子12人，合计32人。",
        "intuition": "表格像把乱糟糟的信息排整齐。",
        "example": "用表格记录：苹果12人、香蕉8人、橘子12人，合计32人。"
      }
    ],
    "keyPoints": [
      "会设计简单调查问题",
      "用表格或\"正\"字记录数据",
      "会计算合计与比较多少",
      "能根据数据说出简单结论"
    ],
    "typicalProblems": [
      {
        "question": "统计本组5人喜欢的颜色，怎样不遗漏？",
        "approach": "逐一询问并记录。",
        "solution": "每人只统计一次，最后合计5人。"
      },
      {
        "question": "表格中\"合计\"行怎么填？",
        "approach": "各列数据相加。",
        "solution": "把各类人数相加得总人数。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "重复统计同一人",
        "reason": "每人只记录一次。"
      },
      {
        "mistake": "只收集不整理",
        "reason": "要用表格或统计图呈现才便于分析。"
      }
    ]
  },
  {
    "key": "条形统计图",
    "summary": "认识条形统计图，读取和整理数据。",
    "concepts": [
      {
        "name": "条形统计图",
        "definition": "用直条的长短表示数量多少。便于比较各类别数量大小。纵轴表数量，横轴表类别，需标单位和标题。。条越高数量越大。。各月销量对比。",
        "intuition": "条越高数量越大。",
        "example": "各月销量对比。"
      },
      {
        "name": "1格表示几",
        "definition": "纵轴1格可代表1、2、5、10等，由数据大小决定。1格代表几要统一标注。。数据大则1格代表大数。。1格代表10人。",
        "intuition": "数据大则1格代表大数。",
        "example": "1格代表10人。"
      }
    ],
    "keyPoints": [
      "会读条形统计图",
      "确定1格代表量",
      "比较数量大小",
      "会绘制简单条形图"
    ],
    "typicalProblems": [
      {
        "question": "条形图适合比较什么？",
        "approach": "看用途。",
        "solution": "各类别数量多少。"
      },
      {
        "question": "条高40，1格10，数量？",
        "approach": "40÷10或数格。",
        "solution": "400或40格×10。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "1格代表量看错",
        "reason": "看纵轴标注。"
      },
      {
        "mistake": "条宽当数量",
        "reason": "看高度。"
      }
    ]
  },
  {
    "key": "梯形的面积",
    "summary": "掌握梯形面积公式S=(a+b)h÷2。",
    "concepts": [
      {
        "name": "面积公式",
        "definition": "梯形面积=（上底+下底）×高÷2。两个完全一样的梯形可拼成平行四边形推导。。平均底乘高。。上底3下底5高4，S=(3+5)×4÷2=16。。相关公式：S=\\frac{(a+b)h}{2}",
        "intuition": "平均底乘高。",
        "example": "上底3下底5高4，S=(3+5)×4÷2=16。",
        "formula": "S=\\frac{(a+b)h}{2}"
      },
      {
        "name": "底与高",
        "definition": "上底、下底是平行的两边，高是两条底间的垂直距离。。高垂直于两底。。直角梯形的高就是腰。。练习时应结合具体数值验算，并注意单位与运算顺序。",
        "intuition": "高垂直于两底。",
        "example": "直角梯形的高就是腰。"
      }
    ],
    "keyPoints": [
      "S=(上+下)×高÷2",
      "高垂直两底",
      "单位平方",
      "会逆求"
    ],
    "typicalProblems": [
      {
        "question": "上4下6高5面积？",
        "approach": "(4+6)×5÷2。",
        "solution": "25。"
      },
      {
        "question": "S=20，上下底和8，高？",
        "approach": "20×2÷8。",
        "solution": "5。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "忘除以2",
        "reason": "梯形公式有÷2。"
      },
      {
        "mistake": "腰当高",
        "reason": "高必须垂直底。"
      }
    ],
    "formulas": [
      "S=\\frac{(a+b)h}{2}"
    ]
  },
  {
    "key": "正比例和反比例",
    "summary": "理解正比例、反比例意义，判断两种量的关系。",
    "concepts": [
      {
        "name": "正比例",
        "definition": "两种相关联的量，对应值的商一定，成正比例。如路程÷时间=速度（一定），路程与时间成正比例。y/x=k。",
        "intuition": "一个变几倍，另一个也变几倍。",
        "example": "速度一定，路程与时间成正比例。",
        "formula": "\\frac{y}{x}=k"
      },
      {
        "name": "反比例",
        "definition": "两种相关联的量，对应值的积一定，成反比例。如速度×时间=路程（一定），速度与时间成反比例。xy=k。",
        "intuition": "一个变大，另一个变小。",
        "example": "路程一定，速度越快时间越短。",
        "formula": "xy=k"
      }
    ],
    "keyPoints": [
      "商一定成正比例",
      "积一定成反比例",
      "会判断关系",
      "会解简单比例问题"
    ],
    "typicalProblems": [
      {
        "question": "单价一定，总价与数量？",
        "approach": "总价÷数量=单价。",
        "solution": "正比例。"
      },
      {
        "question": "积一定，两因数？",
        "approach": "xy=k。",
        "solution": "反比例。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "相关联忽略",
        "reason": "必须有关联。"
      },
      {
        "mistake": "和一定成正比例",
        "reason": "商或积一定。"
      }
    ]
  },
  {
    "key": "比例的应用",
    "summary": "用比例解决实际问题：比例尺、按比例分配等。",
    "concepts": [
      {
        "name": "比例尺",
        "definition": "图上距离:实际距离=比例尺。求实际距离=图上距离÷比例尺（注意单位统一）。。比例尺是缩小的比。。1:100000，图上1cm实际1km。。相关公式：\\frac{\\text{图上}}{\\text{实际}}=\\text{比例尺}",
        "intuition": "比例尺是缩小的比。",
        "example": "1:100000，图上1cm实际1km。",
        "formula": "\\frac{\\text{图上}}{\\text{实际}}=\\text{比例尺}"
      },
      {
        "name": "按比例分配",
        "definition": "把总量按比分配，先求总份数，再求每份量和各部分量。。比的前项后项是份数。。按2:3分100，总份5，每份20，得40和60。",
        "intuition": "比的前项后项是份数。",
        "example": "按2:3分100，总份5，每份20，得40和60。"
      }
    ],
    "keyPoints": [
      "比例尺计算",
      "单位统一",
      "按比例分配",
      "列比例式"
    ],
    "typicalProblems": [
      {
        "question": "比例尺1:50000，图上4cm实际？",
        "approach": "4×50000cm。",
        "solution": "2km。"
      },
      {
        "question": "60按2:3分？",
        "approach": "总份5。",
        "solution": "24和36。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "比例尺单位不统一",
        "reason": "先统一cm或m。"
      },
      {
        "mistake": "分配时份数算错",
        "reason": "2:3总份5不是6。"
      }
    ]
  },
  {
    "key": "比例的意义和基本性质",
    "summary": "理解比例意义，掌握比例基本性质。",
    "concepts": [
      {
        "name": "比例意义",
        "definition": "表示两个比相等的式子叫比例。如2:3=4:6。组成比例的四个数叫比例项。。两个比相等。。3:5=6:10是比例。",
        "intuition": "两个比相等。",
        "example": "3:5=6:10是比例。"
      },
      {
        "name": "基本性质",
        "definition": "在比例里，两个外项的积等于两个内项的积。a:b=c:d则ad=bc。用于解比例。。外项乘外项=内项乘内项。。x:6=2:3，3x=12，x=4。。相关公式：ad=bc",
        "intuition": "外项乘外项=内项乘内项。",
        "example": "x:6=2:3，3x=12，x=4。",
        "formula": "ad=bc"
      }
    ],
    "keyPoints": [
      "比例是两个比相等",
      "外项内项",
      "ad=bc",
      "会解比例"
    ],
    "typicalProblems": [
      {
        "question": "2:5=8:?",
        "approach": "内项积=外项积。",
        "solution": "20。"
      },
      {
        "question": "外项3和8，内项4和？",
        "approach": "3×8=4×x。",
        "solution": "6。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "外项内项混淆",
        "reason": "两端是外项。"
      },
      {
        "mistake": "比例性质用加减",
        "reason": "是相乘。"
      }
    ],
    "formulas": [
      "ad=bc"
    ]
  },
  {
    "key": "比的基本性质",
    "summary": "掌握比的基本性质，化简比。",
    "concepts": [
      {
        "name": "基本性质",
        "definition": "比的前项和后项同时乘或除以相同的数（0除外），比值不变。这是化简比的依据。。同乘同除，比值不变。。6:8=3:4。。相关公式：a:b=\\frac{ac}{bc}",
        "intuition": "同乘同除，比值不变。",
        "example": "6:8=3:4。",
        "formula": "a:b=\\frac{ac}{bc}"
      },
      {
        "name": "化简比",
        "definition": "把比化成最简整数比，前项后项互质。分数比、小数比先化整数再化简。。像约分一样约到互质。。0.5:1=1:2。",
        "intuition": "像约分一样约到互质。",
        "example": "0.5:1=1:2。"
      }
    ],
    "keyPoints": [
      "比的基本性质",
      "化简比",
      "结果最简整数比",
      "区分化简比与求比值"
    ],
    "typicalProblems": [
      {
        "question": "化简18:24。",
        "approach": "同除6。",
        "solution": "3:4。"
      },
      {
        "question": "化简\\frac{1}{2}:\\frac{1}{3}。",
        "approach": "同乘6。",
        "solution": "3:2。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "只除前项",
        "reason": "前后项同时除。"
      },
      {
        "mistake": "化简比写分数",
        "reason": "写a:b形式。"
      }
    ]
  },
  {
    "key": "比的应用",
    "summary": "运用比解决实际问题：分配、求份数等。",
    "concepts": [
      {
        "name": "按比分配",
        "definition": "已知总量和两个量的比，求各量。总量÷总份数=每份量，再乘各自份数。。比转化为份数。。120按3:2分，每份24，得72和48。",
        "intuition": "比转化为份数。",
        "example": "120按3:2分，每份24，得72和48。"
      },
      {
        "name": "比与分数",
        "definition": "甲:乙=2:3，甲占总数的\\frac{2}{5}，乙占\\frac{3}{5}。。份数对应分数。。2:3共5份，甲2份。",
        "intuition": "份数对应分数。",
        "example": "2:3共5份，甲2份。"
      }
    ],
    "keyPoints": [
      "按比分配",
      "求总份数",
      "比与分数转化",
      "写完整答语"
    ],
    "typicalProblems": [
      {
        "question": "80按1:3分？",
        "approach": "总份4。",
        "solution": "20和60。"
      },
      {
        "question": "男生女生2:3，男生占总数？",
        "approach": "2/(2+3)。",
        "solution": "\\frac{2}{5}。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "总份数算错",
        "reason": "比各项相加。"
      },
      {
        "mistake": "用差分配",
        "reason": "按比分配用总量。"
      }
    ]
  },
  {
    "key": "比的意义",
    "summary": "理解比的意义，会读写比，求比值。",
    "concepts": [
      {
        "name": "比的意义",
        "definition": "两个数相除又叫两个数的比。3:4中3是前项，4是后项。比表示两个量的倍数关系。。比是除法的另一种表示。。长5宽3，长:宽=5:3。。相关公式：a:b=a\\div b",
        "intuition": "比是除法的另一种表示。",
        "example": "长5宽3，长:宽=5:3。",
        "formula": "a:b=a\\div b"
      },
      {
        "name": "比值",
        "definition": "比的前项除以后项所得的商叫比值。比值可以是整数、分数或小数。比的后项不能为0。。比值是一个数。。6:2的比值是3。",
        "intuition": "比值是一个数。",
        "example": "6:2的比值是3。"
      }
    ],
    "keyPoints": [
      "会读写比",
      "前项后项",
      "求比值",
      "后项不为0"
    ],
    "typicalProblems": [
      {
        "question": "15:5的比值？",
        "approach": "15÷5。",
        "solution": "3。"
      },
      {
        "question": "3:4=？",
        "approach": "除法形式。",
        "solution": "3÷4=0.75。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "比的后项为0",
        "reason": "除数不能为0。"
      },
      {
        "mistake": "比值带比号",
        "reason": "比值是数不是比。"
      }
    ]
  },
  {
    "key": "混合运算",
    "summary": "掌握两级混合运算顺序：先乘除后加减。",
    "concepts": [
      {
        "name": "运算顺序",
        "definition": "没有括号时，先算乘除法，后算加减法；同级从左到右。如20+30÷5=20+6=26。。乘除优先级高。。48÷6+2=8+2=10。",
        "intuition": "乘除优先级高。",
        "example": "48÷6+2=8+2=10。"
      },
      {
        "name": "括号",
        "definition": "有括号先算括号内。括号可改变运算顺序和结果。。括号最优先。。(20+30)÷5=10。。练习时应结合具体数值验算，并注意单位与运算顺序。",
        "intuition": "括号最优先。",
        "example": "(20+30)÷5=10。"
      }
    ],
    "keyPoints": [
      "先乘除后加减",
      "同级从左到右",
      "括号优先",
      "列综合算式"
    ],
    "typicalProblems": [
      {
        "question": "36-4×5=?",
        "approach": "先乘。",
        "solution": "16。"
      },
      {
        "question": "(12+8)÷4=?",
        "approach": "先括号。",
        "solution": "5。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "从左到右全算",
        "reason": "先乘除。"
      },
      {
        "mistake": "加减优先",
        "reason": "乘除优先。"
      }
    ]
  },
  {
    "key": "用2～6的乘法口诀求商",
    "summary": "利用2～6的乘法口诀计算除法。",
    "concepts": [
      {
        "name": "想乘法算除法",
        "definition": "除法是乘法的逆运算。24÷6想几乘6得24，想口诀\"四六二十四\"，商是4。。除法想乘法。。18÷3=6，因为3×6=18。",
        "intuition": "除法想乘法。",
        "example": "18÷3=6，因为3×6=18。"
      },
      {
        "name": "口诀对应",
        "definition": "被除数是积，除数是一个因数，商是另一个因数。熟练口诀是求商的基础。。知二求一。。20÷5=4。。练习时应结合具体数值验算，并注意单位与运算顺序。",
        "intuition": "知二求一。",
        "example": "20÷5=4。"
      }
    ],
    "keyPoints": [
      "想乘法求商",
      "熟练2～6口诀",
      "除乘互逆",
      "会列竖式"
    ],
    "typicalProblems": [
      {
        "question": "12÷4=?",
        "approach": "想三四十二。",
        "solution": "3。"
      },
      {
        "question": "（ ）×5=25",
        "approach": "五五二十五。",
        "solution": "5。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "口诀记错",
        "reason": "反复背诵。"
      },
      {
        "mistake": "用减法求商",
        "reason": "应想乘法。"
      }
    ]
  },
  {
    "key": "用7、8的乘法口诀求商",
    "summary": "利用7、8的乘法口诀求商。",
    "concepts": [
      {
        "name": "7的口诀求商",
        "definition": "42÷7想\"六七四十二\"，商6。56÷7想\"七八五十六\"，商8。。除数7想7的口诀。。63÷7=9。",
        "intuition": "除数7想7的口诀。",
        "example": "63÷7=9。"
      },
      {
        "name": "8的口诀求商",
        "definition": "32÷8=4，64÷8=8。被除数较大时更需熟练口诀。。除数8想8的口诀。。48÷8=6。。练习时应结合具体数值验算，并注意单位与运算顺序。",
        "intuition": "除数8想8的口诀。",
        "example": "48÷8=6。"
      }
    ],
    "keyPoints": [
      "7、8口诀求商",
      "想乘法算除法",
      "熟练背诵",
      "验算用乘法"
    ],
    "typicalProblems": [
      {
        "question": "49÷7=?",
        "approach": "七七四十九。",
        "solution": "7。"
      },
      {
        "question": "72÷8=?",
        "approach": "八九七十二。",
        "solution": "9。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "7×8与8×7商不同",
        "reason": "商相同。"
      },
      {
        "mistake": "56÷7算成7",
        "reason": "七八五十六。"
      }
    ]
  },
  {
    "key": "用9的乘法口诀求商",
    "summary": "利用9的乘法口诀求商。",
    "concepts": [
      {
        "name": "9的口诀求商",
        "definition": "81÷9=9，54÷9=6。想\"几九得几\"确定商。。除数9想9的口诀。。45÷9=5，五九四十五。。练习时应结合具体数值验算，并注意单位与运算顺序。",
        "intuition": "除数9想9的口诀。",
        "example": "45÷9=5，五九四十五。"
      },
      {
        "name": "被除数与除数相同",
        "definition": "如9÷9=1，任何非0数除以自身得1。。自己除以自己得1。。7÷7=1。。练习时应结合具体数值验算，并注意单位与运算顺序。",
        "intuition": "自己除以自己得1。",
        "example": "7÷7=1。"
      }
    ],
    "keyPoints": [
      "9的口诀求商",
      "几九得几",
      "n÷n=1",
      "0÷n=0"
    ],
    "typicalProblems": [
      {
        "question": "63÷9=?",
        "approach": "七九六十三。",
        "solution": "7。"
      },
      {
        "question": "36÷9=?",
        "approach": "四九三十六。",
        "solution": "4。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "六九五十四用于63÷9",
        "reason": "选正确口诀。"
      },
      {
        "mistake": "9÷0=9",
        "reason": "0不能作除数。"
      }
    ]
  },
  {
    "key": "用字母表示数",
    "summary": "用字母表示数量关系和公式。",
    "concepts": [
      {
        "name": "字母表示数",
        "definition": "字母可以表示数，也可以表示数量关系。如正方形周长C=4a，a表示边长。。字母是数的占位符。。小明今年a岁，5年后a+5岁。",
        "intuition": "字母是数的占位符。",
        "example": "小明今年a岁，5年后a+5岁。"
      },
      {
        "name": "化简",
        "definition": "3a+2a=5a，相同字母的项可合并。数字与字母相乘，数字写在前面，乘号可省略。。3个a加2个a是5个a。。x+x=2x；3×n=3n。。相关公式：ka+ma=(k+m)a",
        "intuition": "3个a加2个a是5个a。",
        "example": "x+x=2x；3×n=3n。",
        "formula": "ka+ma=(k+m)a"
      }
    ],
    "keyPoints": [
      "字母可表示数",
      "写数量关系式",
      "合并同类项",
      "乘号省略规则"
    ],
    "typicalProblems": [
      {
        "question": "边长a的正方形周长？",
        "approach": "4条边。",
        "solution": "4a。"
      },
      {
        "question": "化简5x+2x。",
        "approach": "合并。",
        "solution": "7x。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "2a=2+a",
        "reason": "2a是2乘a。"
      },
      {
        "mistake": "a5写法",
        "reason": "数字在前a5错，应5a。"
      }
    ]
  },
  {
    "key": "用百分数解决问题",
    "summary": "用百分数解决增长率、命中率等实际问题。",
    "concepts": [
      {
        "name": "百分数应用",
        "definition": "求一个数的百分之几用乘法。如200的15%=200×15%=30。百分数表示部分与整体的比率。。百分之几就是乘百分率。。命中率\\frac{命中}{总投}×100%。。相关公式：\\text{部分}=\\text{整体}\\times\\text{百分率}",
        "intuition": "百分之几就是乘百分率。",
        "example": "命中率\\frac{命中}{总投}×100%。",
        "formula": "\\text{部分}=\\text{整体}\\times\\text{百分率}"
      },
      {
        "name": "增减问题",
        "definition": "增加百分之几=\\frac{增加量}{原量}×100%。现价=原价×(1+增加百分率)。。增加率相对原量。。100元涨20%→120元。",
        "intuition": "增加率相对原量。",
        "example": "100元涨20%→120元。"
      }
    ],
    "keyPoints": [
      "求一个数的百分之几",
      "百分率=部分÷整体",
      "增减问题",
      "单位\"1\"找准"
    ],
    "typicalProblems": [
      {
        "question": "80的25%？",
        "approach": "80×0.25。",
        "solution": "20。"
      },
      {
        "question": "50是200的百分之几？",
        "approach": "50÷200。",
        "solution": "25%。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "百分数直接相加",
        "reason": "要看单位1。"
      },
      {
        "mistake": "增加20%当加20",
        "reason": "是乘1.2。"
      }
    ]
  },
  {
    "key": "用计算器探索规律",
    "summary": "利用计算器快速计算，发现规律并验证。",
    "concepts": [
      {
        "name": "输入与观察",
        "definition": "用计算器连续计算一组有规律的算式，记录结果，比较因数、商的变化，发现不变规律。。算得多才能看见规律。。9999×2、×3…观察积的结构。",
        "intuition": "算得多才能看见规律。",
        "example": "9999×2、×3…观察积的结构。"
      },
      {
        "name": "猜想与验证",
        "definition": "根据观察提出猜想，再用计算器多举几例验证。注意猜想不一定总成立。。特例—猜想—验证。。111×111=12321后试1111×1111。",
        "intuition": "特例—猜想—验证。",
        "example": "111×111=12321后试1111×1111。",
        "counterexample": "只算一例就下结论。"
      }
    ],
    "keyPoints": [
      "规范使用计算器",
      "设计有联系的算式",
      "记录比较结果",
      "猜想再验证"
    ],
    "typicalProblems": [
      {
        "question": "99×99、999×999发现什么？",
        "approach": "观察积的结构。",
        "solution": "积有规律出现连续数字。"
      },
      {
        "question": "1、2、3、4组成两位数乘两位数积最大？",
        "approach": "试组合。",
        "solution": "42×31等需比较。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "输入错误",
        "reason": "探索前确认。"
      },
      {
        "mistake": "巧合当规律",
        "reason": "至少验证3例。"
      }
    ]
  },
  {
    "key": "百分数、分数、小数的互化",
    "summary": "掌握百分数、分数、小数三者互化。",
    "concepts": [
      {
        "name": "互化方法",
        "definition": "百分数→小数：去掉%小数点左移两位。小数→百分数：小数点右移两位加%。分数→百分数：先化小数再化百分数或通分。",
        "intuition": "%与小数点移动对应。",
        "example": "25%=0.25；0.3=30%。"
      },
      {
        "name": "常用对照",
        "definition": "\\frac{1}{2}=50%，\\frac{1}{4}=25%，\\frac{3}{4}=75%，\\frac{1}{5}=20%等应熟记。",
        "intuition": "常用分数百分数要记牢。",
        "example": "0.125=12.5%=\\frac{1}{8}。"
      }
    ],
    "keyPoints": [
      "百分数小数互化",
      "分数化百分数",
      "熟记常用值",
      "统一形式再计算"
    ],
    "typicalProblems": [
      {
        "question": "0.08化百分数？",
        "approach": "右移两位。",
        "solution": "8%。"
      },
      {
        "question": "\\frac{3}{5}化百分数？",
        "approach": "3÷5=0.6。",
        "solution": "60%。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "百分数移小数点方向错",
        "reason": "%化小数左移。"
      },
      {
        "mistake": "分数直接写%",
        "reason": "要先化小数或通分。"
      }
    ]
  },
  {
    "key": "百分数的意义和读写法",
    "summary": "理解百分数意义，会读写百分数。",
    "concepts": [
      {
        "name": "百分数意义",
        "definition": "表示一个数是另一个数的百分之几。百分数也叫百分率或百分比，用%表示。它表示比率，不带单位。。百分之几是相对另一个数的比例。。出勤率98%表示出勤人数占应到人数的98%。",
        "intuition": "百分之几是相对另一个数的比例。",
        "example": "出勤率98%表示出勤人数占应到人数的98%。"
      },
      {
        "name": "读写",
        "definition": "读作\"百分之几\"，如45%读百分之四十五。写作数字加%。。%表示除以100。。100%就是1或整体。。相关公式：a\\%=\\frac{a}{100}",
        "intuition": "%表示除以100。",
        "example": "100%就是1或整体。",
        "formula": "a\\%=\\frac{a}{100}"
      }
    ],
    "keyPoints": [
      "百分数表示比率",
      "不带单位",
      "会读写百分数",
      "与分数区别"
    ],
    "typicalProblems": [
      {
        "question": "120%读法？",
        "approach": "百分之…",
        "solution": "百分之一百二十。"
      },
      {
        "question": "百分数能带kg吗？",
        "approach": "表示比率。",
        "solution": "不能。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "百分数当具体量",
        "reason": "是比率不带单位。"
      },
      {
        "mistake": "写百分数漏%",
        "reason": "必须加%。"
      }
    ],
    "formulas": [
      "a\\%=\\frac{a}{100}"
    ]
  },
  {
    "key": "直角",
    "summary": "认识直角，会用三角尺检验直角。",
    "concepts": [
      {
        "name": "直角定义",
        "definition": "等于90°的角叫直角。长方形的四个角都是直角。直角符号用小正方形标记。。直角是\"正\"的角。。三角尺的一个角是直角。",
        "intuition": "直角是\"正\"的角。",
        "example": "三角尺的一个角是直角。"
      },
      {
        "name": "检验直角",
        "definition": "用三角尺上的直角与待检验角顶点重合，两边重合则是直角。。三角尺专测直角。。课本的角通常是直角。。练习时应结合具体数值验算，并注意单位与运算顺序。",
        "intuition": "三角尺专测直角。",
        "example": "课本的角通常是直角。"
      }
    ],
    "keyPoints": [
      "直角=90°",
      "用三角尺检验",
      "长方形四角是直角",
      "画直角"
    ],
    "typicalProblems": [
      {
        "question": "直角多少度？",
        "approach": "定义。",
        "solution": "90°。"
      },
      {
        "question": "正方形有几个直角？",
        "approach": "四个角。",
        "solution": "4个。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "直角比钝角大",
        "reason": "钝角>90°。"
      },
      {
        "mistake": "任意角可能是直角",
        "reason": "必须恰好90°。"
      }
    ]
  },
  {
    "key": "真分数和假分数",
    "summary": "认识真分数、假分数和带分数，会互化。",
    "concepts": [
      {
        "name": "真分数与假分数",
        "definition": "分子小于分母的分数叫真分数，值小于1。分子大于或等于分母的叫假分数，值大于或等于1。。真分数\"不够一整\"。。\\frac{3}{4}真分数；\\frac{7}{4}假分数。",
        "intuition": "真分数\"不够一整\"。",
        "example": "\\frac{3}{4}真分数；\\frac{7}{4}假分数。"
      },
      {
        "name": "带分数",
        "definition": "整数和真分数组成的数叫带分数。假分数可化为带分数：分子÷分母得整数余数作分子。。7/4=1又3/4。。\\frac{11}{3}=3\\frac{2}{3}。",
        "intuition": "7/4=1又3/4。",
        "example": "\\frac{11}{3}=3\\frac{2}{3}。"
      }
    ],
    "keyPoints": [
      "真分数<1",
      "假分数≥1",
      "假分数化带分数",
      "带分数化假分数"
    ],
    "typicalProblems": [
      {
        "question": "\\frac{9}{4}化带分数？",
        "approach": "9÷4。",
        "solution": "2\\frac{1}{4}。"
      },
      {
        "question": "2\\frac{1}{3}化假分数？",
        "approach": "2×3+1。",
        "solution": "\\frac{7}{3}。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "真分数可≥1",
        "reason": "真分数必须<1。"
      },
      {
        "mistake": "带分数分子可≥分母",
        "reason": "真分数部分必须<1。"
      }
    ]
  },
  {
    "key": "积的近似数",
    "summary": "用四舍五入法求积的近似数。",
    "concepts": [
      {
        "name": "求积的近似数",
        "definition": "先按法则算出准确积，再根据要求用四舍五入保留几位小数。如1.2×1.3=1.56，保留一位≈1.6。",
        "intuition": "先精确算再舍入。",
        "example": "0.8×0.7=0.56≈0.6（一位）。"
      },
      {
        "name": "精确度",
        "definition": "保留位数的下一位决定进退。末尾0在近似数中有意义。。2.50表示精确到0.01。。2.495×1保留两位≈2.50。",
        "intuition": "2.50表示精确到0.01。",
        "example": "2.495×1保留两位≈2.50。"
      }
    ],
    "keyPoints": [
      "先算准确积",
      "四舍五入",
      "保留位末尾0有意义",
      "明确精确度"
    ],
    "typicalProblems": [
      {
        "question": "2.3×1.4保留一位？",
        "approach": "3.22≈3.2。",
        "solution": "3.2。"
      },
      {
        "question": "1.05×3.2保留两位？",
        "approach": "3.36。",
        "solution": "3.36。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "该进不进",
        "reason": "5也进1。"
      },
      {
        "mistake": "过早舍入",
        "reason": "先算完整积。"
      }
    ]
  },
  {
    "key": "税率",
    "summary": "理解税率，计算应纳税额。",
    "concepts": [
      {
        "name": "税率",
        "definition": "税率是按营业额或收入的一定比例向国家缴纳的比率，用百分数表示。应纳税额=收入×税率。。税率像百分数比例。。营业额10000元，税率3%，税额300元。。相关公式：\\text{税额}=\\text{收入}\\times\\text{税率}",
        "intuition": "税率像百分数比例。",
        "example": "营业额10000元，税率3%，税额300元。",
        "formula": "\\text{税额}=\\text{收入}\\times\\text{税率}"
      },
      {
        "name": "税后收入",
        "definition": "税后收入=收入-税额=收入×(1-税率)。。扣税后的钱。。10000×(1-3%)=9700元。。练习时应结合具体数值验算，并注意单位与运算顺序。",
        "intuition": "扣税后的钱。",
        "example": "10000×(1-3%)=9700元。"
      }
    ],
    "keyPoints": [
      "税额=收入×税率",
      "税率用百分数",
      "税后=收入-税",
      "单位统一"
    ],
    "typicalProblems": [
      {
        "question": "8000元税率5%税额？",
        "approach": "8000×5%。",
        "solution": "400元。"
      },
      {
        "question": "50000元税后税率2%？",
        "approach": "50000×0.98。",
        "solution": "49000元。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "税率未化小数",
        "reason": "5%用0.05。"
      },
      {
        "mistake": "税额当税后",
        "reason": "税后=收入-税额。"
      }
    ],
    "formulas": [
      "\\text{税额}=\\text{收入}\\times\\text{税率}"
    ]
  },
  {
    "key": "笔算乘法",
    "summary": "掌握多位数乘法的竖式计算方法。",
    "concepts": [
      {
        "name": "竖式乘法",
        "definition": "用第二个因数的个位、十位…依次乘第一个因数，部分积末位与乘数位对齐，再相加。。分别乘再相加。。23×12=276。",
        "intuition": "分别乘再相加。",
        "example": "23×12=276。"
      },
      {
        "name": "注意对齐",
        "definition": "部分积末位与相应乘数位对齐。十位乘的积向左移一位。。十位乘的结果往左移。。145×12：145×2+145×10。",
        "intuition": "十位乘的结果往左移。",
        "example": "145×12：145×2+145×10。"
      }
    ],
    "keyPoints": [
      "竖式正确列式",
      "部分积对齐",
      "相加得积",
      "验算"
    ],
    "typicalProblems": [
      {
        "question": "34×21竖式？",
        "approach": "34×1和34×2。",
        "solution": "714。"
      },
      {
        "question": "125×4=?",
        "approach": "竖式或口算。",
        "solution": "500。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "部分积对齐错",
        "reason": "十位乘移一位。"
      },
      {
        "mistake": "漏加部分积",
        "reason": "各位都要乘。"
      }
    ]
  },
  {
    "key": "笔算乘法（不进位）",
    "summary": "掌握两位数乘一位数（不进位）的竖式。",
    "concepts": [
      {
        "name": "不进位乘法",
        "definition": "用一位数乘两位数的个位、十位，都不进位或进位后仍简单。如23×2：3×2=6，2×2=4，得46。。逐位相乘写积。。12×3=36。",
        "intuition": "逐位相乘写积。",
        "example": "12×3=36。"
      },
      {
        "name": "竖式写法",
        "definition": "一位数写在下面，先乘个位再乘十位，积写在与乘数对齐的位置。。从个位乘起。。21×4=84。。练习时应结合具体数值验算，并注意单位与运算顺序。",
        "intuition": "从个位乘起。",
        "example": "21×4=84。"
      }
    ],
    "keyPoints": [
      "从个位乘起",
      "积的位置对齐",
      "不进位直接写",
      "验算用除法"
    ],
    "typicalProblems": [
      {
        "question": "32×3=?",
        "approach": "2×3=6，3×3=9。",
        "solution": "96。"
      },
      {
        "question": "11×5=?",
        "approach": "竖式。",
        "solution": "55。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "十位积位置错",
        "reason": "写在十位下。"
      },
      {
        "mistake": "从十位乘起",
        "reason": "从个位开始。"
      }
    ]
  },
  {
    "key": "笔算乘法（进位）",
    "summary": "掌握两位数乘一位数（进位）的竖式。",
    "concepts": [
      {
        "name": "进位乘法",
        "definition": "一位数乘两位数的个位，积满十向十位进1；再乘十位并加上进位。如27×3：7×3=21写1进2，2×3+2=8，得81。",
        "intuition": "满十要进位。",
        "example": "38×2=76。"
      },
      {
        "name": "连续进位",
        "definition": "每一步乘完检查有无进位，进位标在上方不遗漏。。进位标记要清楚。。56×4=224。。练习时应结合具体数值验算，并注意单位与运算顺序。",
        "intuition": "进位标记要清楚。",
        "example": "56×4=224。"
      }
    ],
    "keyPoints": [
      "个位乘进位",
      "十位加进位",
      "标记进位",
      "验算"
    ],
    "typicalProblems": [
      {
        "question": "47×5=?",
        "approach": "7×5=35进3。",
        "solution": "235。"
      },
      {
        "question": "29×3=?",
        "approach": "9×3=27进2。",
        "solution": "87。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "忘记加进位",
        "reason": "十位要加。"
      },
      {
        "mistake": "进位当积写下",
        "reason": "进位标上方。"
      }
    ]
  },
  {
    "key": "笔算除法（一位数除三位数）",
    "summary": "掌握一位数除三位数的竖式除法。",
    "concepts": [
      {
        "name": "除法竖式",
        "definition": "从被除数高位除起，除到哪位商写哪位。每次除后余数要比除数小。。高位不够看低位。。456÷3=152。",
        "intuition": "高位不够看低位。",
        "example": "456÷3=152。"
      },
      {
        "name": "中间有0",
        "definition": "某一位不够除商0占位，继续除下一位。如508÷5=101.6。。不够除商0。。306÷3=102。。练习时应结合具体数值验算，并注意单位与运算顺序。",
        "intuition": "不够除商0。",
        "example": "306÷3=102。"
      }
    ],
    "keyPoints": [
      "从高位除起",
      "余数小于除数",
      "商的位置对齐",
      "中间0占位"
    ],
    "typicalProblems": [
      {
        "question": "648÷4=?",
        "approach": "竖式逐位除。",
        "solution": "162。"
      },
      {
        "question": "505÷5=?",
        "approach": "中间商0。",
        "solution": "101。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "商的位置错",
        "reason": "除到哪位写哪位。"
      },
      {
        "mistake": "余数比除数大",
        "reason": "继续商。"
      }
    ]
  },
  {
    "key": "笔算除法（一位数除两位数）",
    "summary": "掌握一位数除两位数的竖式除法。",
    "concepts": [
      {
        "name": "基本步骤",
        "definition": "从十位除起，商写在十位上；余数与个位合再除。如84÷4：8÷4=2，4÷4=1，商21。。十位个位分别除。。96÷3=32。",
        "intuition": "十位个位分别除。",
        "example": "96÷3=32。"
      },
      {
        "name": "有余数",
        "definition": "除到最后有余数，余数必须小于除数。商×除数+余数=被除数。。余数比除数小。。47÷5=9…2。。练习时应结合具体数值验算，并注意单位与运算顺序。",
        "intuition": "余数比除数小。",
        "example": "47÷5=9…2。"
      }
    ],
    "keyPoints": [
      "从十位除起",
      "十位余数与个位合",
      "余数<除数",
      "验算"
    ],
    "typicalProblems": [
      {
        "question": "78÷6=?",
        "approach": "7÷6商1余1。",
        "solution": "13。"
      },
      {
        "question": "57÷8=?",
        "approach": "竖式。",
        "solution": "7…1。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "从个位除起",
        "reason": "从高位除。"
      },
      {
        "mistake": "余数可等于除数",
        "reason": "必须更小。"
      }
    ]
  },
  {
    "key": "笔算除法（商是一位数）",
    "summary": "掌握商是一位数的除法竖式。",
    "concepts": [
      {
        "name": "商是一位数",
        "definition": "被除数的前一位或前两位够除，商写在个位或相应低位，整个商是一位或几位但最高位在个位级。通常指除数较大。",
        "intuition": "看被除数前几位的够除情况。",
        "example": "84÷21=4。"
      },
      {
        "name": "试商",
        "definition": "用乘法口诀试商，商与除数乘积接近被除数且不超过。。试商乘除数比被除数小。。96÷12试商8。。练习时应结合具体数值验算，并注意单位与运算顺序。",
        "intuition": "试商乘除数比被除数小。",
        "example": "96÷12试商8。"
      }
    ],
    "keyPoints": [
      "试商方法",
      "商乘除数≤被除数",
      "调商",
      "验算"
    ],
    "typicalProblems": [
      {
        "question": "72÷18=?",
        "approach": "试4：18×4=72。",
        "solution": "4。"
      },
      {
        "question": "56÷14=?",
        "approach": "试4。",
        "solution": "4。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "试商过大",
        "reason": "乘积超被除数。"
      },
      {
        "mistake": "不调商",
        "reason": "试不对要调整。"
      }
    ]
  },
  {
    "key": "笔算除法（商是两位数）",
    "summary": "掌握商是两位数的除法竖式。",
    "concepts": [
      {
        "name": "商是两位数",
        "definition": "被除数前两位够除，商的最高位在十位。如756÷18：75÷18商4在十位。。前两位够除则商两位。。576÷24=24。",
        "intuition": "前两位够除则商两位。",
        "example": "576÷24=24。"
      },
      {
        "name": "逐位除",
        "definition": "十位商后余数与个位合，再除得个位商。。分两步除。。936÷26=36。。练习时应结合具体数值验算，并注意单位与运算顺序。",
        "intuition": "分两步除。",
        "example": "936÷26=36。"
      }
    ],
    "keyPoints": [
      "前两位够除",
      "十位商后除个位",
      "每步余数<除数",
      "验算"
    ],
    "typicalProblems": [
      {
        "question": "384÷16=?",
        "approach": "38÷16商2。",
        "solution": "24。"
      },
      {
        "question": "702÷18=?",
        "approach": "70÷18商3。",
        "solution": "39。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "商只有一位",
        "reason": "前两位够除写两位。"
      },
      {
        "mistake": "十位余数忘带",
        "reason": "与个位合再除。"
      }
    ]
  },
  {
    "key": "简单的小数加、减法",
    "summary": "掌握一位小数的加减法。",
    "concepts": [
      {
        "name": "一位小数加减",
        "definition": "小数点对齐，十分位与十分位相加减，整数部分与整数部分相加减。如0.5+0.3=0.8。。小数点对齐。。1.2+0.7=1.9。",
        "intuition": "小数点对齐。",
        "example": "1.2+0.7=1.9。"
      },
      {
        "name": "进退位",
        "definition": "十分位满十向个位进1；不够减向个位借1当10个0.1。。与整数类似。。0.8-0.5=0.3。。练习时应结合具体数值验算，并注意单位与运算顺序。",
        "intuition": "与整数类似。",
        "example": "0.8-0.5=0.3。"
      }
    ],
    "keyPoints": [
      "小数点对齐",
      "十分位相加减",
      "正确进退位",
      "结果化简"
    ],
    "typicalProblems": [
      {
        "question": "0.6+0.2=?",
        "approach": "对齐相减。",
        "solution": "0.8。"
      },
      {
        "question": "1.5-0.8=?",
        "approach": "借位。",
        "solution": "0.7。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "末位对齐",
        "reason": "小数点对齐。"
      },
      {
        "mistake": "0.1+0.2=0.3错成0.12",
        "reason": "十分位加。"
      }
    ]
  },
  {
    "key": "约分",
    "summary": "掌握约分，把分数化为最简分数。",
    "concepts": [
      {
        "name": "约分",
        "definition": "把一个分数化成同它相等但分子分母都较小的分数叫约分。依据分数基本性质，分子分母同除以公因数。。上下同时除公因数。。\\frac{8}{12}=\\frac{2}{3}。",
        "intuition": "上下同时除公因数。",
        "example": "\\frac{8}{12}=\\frac{2}{3}。"
      },
      {
        "name": "最简分数",
        "definition": "分子分母只有公因数1的分数叫最简分数。约分要化到最简。。不能再约。。\\frac{15}{25}=\\frac{3}{5}。",
        "intuition": "不能再约。",
        "example": "\\frac{15}{25}=\\frac{3}{5}。"
      }
    ],
    "keyPoints": [
      "找分子分母公因数",
      "同时除以公因数",
      "化到最简",
      "口算与短除"
    ],
    "typicalProblems": [
      {
        "question": "约分\\frac{18}{24}。",
        "approach": "同除6。",
        "solution": "\\frac{3}{4}。"
      },
      {
        "question": "\\frac{14}{21}是最简吗？",
        "approach": "公因数7。",
        "solution": "不是，\\frac{2}{3}。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "只约分子",
        "reason": "必须同时约。"
      },
      {
        "mistake": "未化最简",
        "reason": "继续约到互质。"
      }
    ]
  },
  {
    "key": "线段、直线、射线",
    "summary": "区分线段、直线、射线，理解各自特征。",
    "concepts": [
      {
        "name": "三种线",
        "definition": "线段有两个端点，可度量长度；射线有一个端点，向一端无限延伸；直线没有端点，向两端无限延伸。。端点个数决定类型。。手电筒光可看作射线。",
        "intuition": "端点个数决定类型。",
        "example": "手电筒光可看作射线。"
      },
      {
        "name": "表示方法",
        "definition": "线段AB，射线AB（A端点），直线AB或直线l。。射线端点在前。。尺子上两个刻度间是线段。。练习时应结合具体数值验算，并注意单位与运算顺序。",
        "intuition": "射线端点在前。",
        "example": "尺子上两个刻度间是线段。"
      }
    ],
    "keyPoints": [
      "线段两端点可度量",
      "射线一端无限",
      "直线两端无限",
      "正确命名"
    ],
    "typicalProblems": [
      {
        "question": "线段有几个端点？",
        "approach": "定义。",
        "solution": "2个。"
      },
      {
        "question": "直线能度量长度吗？",
        "approach": "无限延伸。",
        "solution": "不能。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "射线无端点",
        "reason": "有一个端点。"
      },
      {
        "mistake": "直线有一端点",
        "reason": "无端点。"
      }
    ]
  },
  {
    "key": "组合图形的面积",
    "summary": "求由基本图形组成的组合图形面积。",
    "concepts": [
      {
        "name": "分割法",
        "definition": "把组合图形分割成学过的长方形、三角形、平行四边形等，分别求面积再相加。。化整为零。。L形分成两个长方形。",
        "intuition": "化整为零。",
        "example": "L形分成两个长方形。"
      },
      {
        "name": "添补法",
        "definition": "把组合图形补成大图形，减去多余部分。选分割或添补看哪种简便。。补成大形再减。。缺角矩形=大矩形-三角形。",
        "intuition": "补成大形再减。",
        "example": "缺角矩形=大矩形-三角形。"
      }
    ],
    "keyPoints": [
      "分割或添补",
      "分别求面积",
      "相加或相减",
      "单位统一"
    ],
    "typicalProblems": [
      {
        "question": "长方形上切三角形，怎么求面积？",
        "approach": "分割或添补。",
        "solution": "长方形面积减三角形。"
      },
      {
        "question": "两个相同梯形拼平行四边形？",
        "approach": "利用公式关系。",
        "solution": "梯形面积=平行四边形÷2。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "重复计算",
        "reason": "每块只算一次。"
      },
      {
        "mistake": "漏算一块",
        "reason": "检查分割完整。"
      }
    ]
  },
  {
    "key": "角",
    "summary": "认识角，区分锐角、直角、钝角。",
    "concepts": [
      {
        "name": "角的概念",
        "definition": "从一点引出两条射线所组成的图形叫角。这个点叫顶点，两条射线叫边。角的大小与边的长短无关。。角由顶点和两条边决定。。三角尺上的角。",
        "intuition": "角由顶点和两条边决定。",
        "example": "三角尺上的角。"
      },
      {
        "name": "角的分类",
        "definition": "锐角<90°，直角=90°，钝角90°～180°，平角=180°，周角=360°。。按度数分类。。45°锐角，120°钝角。",
        "intuition": "按度数分类。",
        "example": "45°锐角，120°钝角。"
      }
    ],
    "keyPoints": [
      "角有顶点和边",
      "大小与边长无关",
      "分类按度数",
      "会用三角尺判断"
    ],
    "typicalProblems": [
      {
        "question": "角的大小与什么有关？",
        "approach": "边的张开程度。",
        "solution": "与边长无关。"
      },
      {
        "question": "100°是什么角？",
        "approach": "90°<100°<180°。",
        "solution": "钝角。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "边越长角越大",
        "reason": "与边长无关。"
      },
      {
        "mistake": "直角>钝角",
        "reason": "钝角>90°。"
      }
    ]
  },
  {
    "key": "角的初步认识",
    "summary": "初步认识角，会用实物和图形感知角。",
    "concepts": [
      {
        "name": "认识角",
        "definition": "角是由一个顶点和从这个顶点引出的两条直直的边组成的。生活中的角：剪刀、时钟指针等。。找图形中的角。。红领巾有一个角。",
        "intuition": "找图形中的角。",
        "example": "红领巾有一个角。"
      },
      {
        "name": "比较角",
        "definition": "可以用重叠法比较两个角的大小。角的大小看两条边张开的程度。。张开越大角越大。。3点整时针分针成直角。",
        "intuition": "张开越大角越大。",
        "example": "3点整时针分针成直角。"
      }
    ],
    "keyPoints": [
      "找生活中的角",
      "认识顶点和边",
      "比较角的大小",
      "用重叠法"
    ],
    "typicalProblems": [
      {
        "question": "角有几条边？",
        "approach": "两条射线。",
        "solution": "2条。"
      },
      {
        "question": "放大镜看角会变大吗？",
        "approach": "边长变化。",
        "solution": "不会，看张开程度。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "角有一个顶点一条边",
        "reason": "两条边。"
      },
      {
        "mistake": "圆上有角",
        "reason": "角是射线组成。"
      }
    ]
  },
  {
    "key": "角的度量",
    "summary": "认识量角器，会度量角和画角。",
    "concepts": [
      {
        "name": "量角器",
        "definition": "量角器用于度量角的大小，单位是度（°）。中心对顶点，0度线对一边，读另一边的刻度。。中心对顶点，边对0线。。度量得65°。",
        "intuition": "中心对顶点，边对0线。",
        "example": "度量得65°。"
      },
      {
        "name": "画角",
        "definition": "先画射线，端点对准量角器中心，0刻度线重合，在所需度数处点一点，连射线。。先画一边再定点。。画50°角。",
        "intuition": "先画一边再定点。",
        "example": "画50°角。"
      }
    ],
    "keyPoints": [
      "1周角=360°",
      "1平角=180°",
      "会读量角器",
      "会画指定度数的角"
    ],
    "typicalProblems": [
      {
        "question": "周角多少度？",
        "approach": "转一圈。",
        "solution": "360°。"
      },
      {
        "question": "量角器读数看错内外圈？",
        "approach": "看0刻度在哪圈。",
        "solution": "0在内圈读内圈。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "内外圈读反",
        "reason": "看0刻度位置。"
      },
      {
        "mistake": "中心不对顶点",
        "reason": "必须对准。"
      }
    ]
  },
  {
    "key": "计算工具的认识",
    "summary": "了解算盘、计算器，会用计算器简单运算。",
    "concepts": [
      {
        "name": "算盘",
        "definition": "算盘用档位表示数位，上珠5下珠1，拨珠表示数并进行加减。体现位值思想。。上珠5下珠1。。个位拨上下珠各一表示6。",
        "intuition": "上珠5下珠1。",
        "example": "个位拨上下珠各一表示6。"
      },
      {
        "name": "计算器",
        "definition": "计算器有数字键、运算符键。先输入算式再按=得结果。可用于验算，但不能代替算理理解。。工具不能代替思考。。125×8=1000。",
        "intuition": "工具不能代替思考。",
        "example": "125×8=1000。",
        "counterexample": "运算顺序输入错。"
      }
    ],
    "keyPoints": [
      "认识算盘各部分",
      "会用算盘表示数",
      "掌握计算器按键",
      "知道何时用计算器"
    ],
    "typicalProblems": [
      {
        "question": "算盘个位表示23？",
        "approach": "十位2个位3。",
        "solution": "十位2颗下珠个位3颗。"
      },
      {
        "question": "360÷12用计算器？",
        "approach": "依次输入。",
        "solution": "30。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "上下珠值记反",
        "reason": "上5下1。"
      },
      {
        "mistake": "计算器代替笔算",
        "reason": "先理解再验算。"
      }
    ]
  },
  {
    "key": "认识东、南、西、北",
    "summary": "认识东、南、西、北四个方向，会在实际中辨认。",
    "concepts": [
      {
        "name": "四个方向",
        "definition": "东、南、西、北是四个基本方向。面向北时，左西右东，背后是南。地图通常上北下南左西右东。。上北下南是惯例。。太阳从东方升起。",
        "intuition": "上北下南是惯例。",
        "example": "太阳从东方升起。"
      },
      {
        "name": "相对方向",
        "definition": "东与西相对，南与北相对。知道一个方向可推其他方向。。相反方向成对。。面向东，左北右南。。练习时应结合具体数值验算，并注意单位与运算顺序。",
        "intuition": "相反方向成对。",
        "example": "面向东，左北右南。"
      }
    ],
    "keyPoints": [
      "会辨认东南西北",
      "上北下南左西右东",
      "知道相对方向",
      "面向决定左右"
    ],
    "typicalProblems": [
      {
        "question": "面向北，右是什么方向？",
        "approach": "上北下南。",
        "solution": "东。"
      },
      {
        "question": "西的相对方向？",
        "approach": "相对。",
        "solution": "东。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "不面向北判断左右",
        "reason": "先确定面向。"
      },
      {
        "mistake": "地图方向记反",
        "reason": "上北下南。"
      }
    ]
  },
  {
    "key": "认识东北、东南、西北、西南",
    "summary": "认识八个方向，会在平面图中确定方向。",
    "concepts": [
      {
        "name": "八个方向",
        "definition": "在东、南、西、北之间还有东北、东南、西北、西南四个方向。相邻方向夹角45°。。四个主方向之间还有四个。。学校在小明家的东北方向。",
        "intuition": "四个主方向之间还有四个。",
        "example": "学校在小明家的东北方向。"
      },
      {
        "name": "确定方向",
        "definition": "先确定一个主方向，再偏东或偏西。如北偏东就是东北。。先说主方向再说偏。。指南针可测八个方向。。练习时应结合具体数值验算，并注意单位与运算顺序。",
        "intuition": "先说主方向再说偏。",
        "example": "指南针可测八个方向。"
      }
    ],
    "keyPoints": [
      "认识八个方向",
      "在图中标方向",
      "描述物体位置",
      "相对方向关系"
    ],
    "typicalProblems": [
      {
        "question": "东北在哪两个方向之间？",
        "approach": "东和北。",
        "solution": "东与北之间。"
      },
      {
        "question": "西南的相对方向？",
        "approach": "对角。",
        "solution": "东北。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "东南西北顺序乱",
        "reason": "顺时针东东南南…。"
      },
      {
        "mistake": "偏方向说反",
        "reason": "北偏东是东北。"
      }
    ]
  },
  {
    "key": "认识小数",
    "summary": "初步认识小数，读写一位、两位小数。",
    "concepts": [
      {
        "name": "小数的意义",
        "definition": "把整数1平均分成10份、100份…，其中的一份或几份用小数表示。0.1是十分之一，0.01是百分之一。",
        "intuition": "小数是分数的另一种形式。",
        "example": "0.3表示3个0.1。"
      },
      {
        "name": "读写",
        "definition": "读小数：整数部分按整数读，小数点读\"点\"，小数部分依次读。写小数：点左边整数，点右边小数部分。。小数点分隔整数和小数部分。。3.25读三点二五。",
        "intuition": "小数点分隔整数和小数部分。",
        "example": "3.25读三点二五。"
      }
    ],
    "keyPoints": [
      "理解小数意义",
      "会读写小数",
      "知道小数点作用",
      "一位两位小数"
    ],
    "typicalProblems": [
      {
        "question": "0.7表示什么？",
        "approach": "7个0.1。",
        "solution": "十分之七。"
      },
      {
        "question": "写出五点零八。",
        "approach": "整数5小数08。",
        "solution": "5.08。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "读成五点八当5.8",
        "reason": "五点零八是5.08。"
      },
      {
        "mistake": "小数部分按整十读",
        "reason": "依次读每个数字。"
      }
    ]
  },
  {
    "key": "质数和合数",
    "summary": "理解质数、合数，100以内判断。",
    "concepts": [
      {
        "name": "质数与合数",
        "definition": "只有1和它本身两个因数的数叫质数（素数），如2、3、5、7。除了1和它本身还有别的因数的叫合数，如4、6、8、9。1既不是质数也不是合数。",
        "intuition": "质数因数最少（两个）。",
        "example": "2是唯一偶质数。"
      },
      {
        "name": "判断方法",
        "definition": "用2、3、5、7等试除，看是否有除1和本身外的因数。。试除到平方根附近。。29是质数；39=3×13是合数。",
        "intuition": "试除到平方根附近。",
        "example": "29是质数；39=3×13是合数。"
      }
    ],
    "keyPoints": [
      "质数两个因数",
      "合数多于两个",
      "1既不是质数也不是合数",
      "100内判断"
    ],
    "typicalProblems": [
      {
        "question": "最小的质数？",
        "approach": "只有1和本身。",
        "solution": "2。"
      },
      {
        "question": "9是质数吗？",
        "approach": "3×3。",
        "solution": "不是，是合数。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "1是质数",
        "reason": "1只有一个因数。"
      },
      {
        "mistake": "所有偶数合数",
        "reason": "2是质数。"
      }
    ]
  },
  {
    "key": "轴对称",
    "summary": "认识轴对称现象，理解对称轴。",
    "concepts": [
      {
        "name": "轴对称",
        "definition": "如果一个图形沿一条直线对折，直线两旁的部分能完全重合，这个图形是轴对称图形，这条直线是对称轴。。对折能完全重合。。蝴蝶、汉字\"中\"。",
        "intuition": "对折能完全重合。",
        "example": "蝴蝶、汉字\"中\"。"
      },
      {
        "name": "对称轴",
        "definition": "对称轴是对折的折痕所在直线。长方形有2条，正方形有4条，圆有无数条。。折痕就是对称轴。。等腰三角形1条对称轴。",
        "intuition": "折痕就是对称轴。",
        "example": "等腰三角形1条对称轴。"
      }
    ],
    "keyPoints": [
      "对折完全重合",
      "认识对称轴",
      "找对称轴条数",
      "画简单轴对称图形"
    ],
    "typicalProblems": [
      {
        "question": "圆有几条对称轴？",
        "approach": "任意直径。",
        "solution": "无数条。"
      },
      {
        "question": "平行四边形是轴对称吗？",
        "approach": "对折能否重合。",
        "solution": "一般不是。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "对角线都是对称轴",
        "reason": "平行四边形对角线不是。"
      },
      {
        "mistake": "对称轴是线段",
        "reason": "对称轴是直线。"
      }
    ]
  },
  {
    "key": "轴对称图形",
    "summary": "认识常见轴对称图形，会画轴对称图形的另一半。",
    "concepts": [
      {
        "name": "常见轴对称图形",
        "definition": "等腰三角形、长方形、正方形、圆等都是轴对称图形。各自对称轴条数不同。。规则图形常对称。。正方形4条对称轴。",
        "intuition": "规则图形常对称。",
        "example": "正方形4条对称轴。"
      },
      {
        "name": "补画对称图形",
        "definition": "在方格纸上找对称点的对应点：到对称轴距离相等，再连线。。对应点到对称轴等距。。补画另一半蝴蝶。。练习时应结合具体数值验算，并注意单位与运算顺序。",
        "intuition": "对应点到对称轴等距。",
        "example": "补画另一半蝴蝶。"
      }
    ],
    "keyPoints": [
      "识别轴对称图形",
      "数对称轴",
      "方格纸补画",
      "对应点等距"
    ],
    "typicalProblems": [
      {
        "question": "等边三角形几条对称轴？",
        "approach": "三条高。",
        "solution": "3条。"
      },
      {
        "question": "补画时关键点？",
        "approach": "找对应点。",
        "solution": "到对称轴距离相等。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "对应点不等距",
        "reason": "必须等距。"
      },
      {
        "mistake": "混淆轴对称与旋转对称",
        "reason": "轴对称是对折。"
      }
    ]
  },
  {
    "key": "通分",
    "summary": "掌握通分，把异分母分数化为同分母。",
    "concepts": [
      {
        "name": "通分",
        "definition": "把异分母分数化成同分母分数叫通分。找分母的最小公倍数作公分母，分子分母同乘适当数。。变分母不变大小。。\\frac{1}{2}和\\frac{1}{3}通分\\frac{3}{6}和\\frac{2}{6}。",
        "intuition": "变分母不变大小。",
        "example": "\\frac{1}{2}和\\frac{1}{3}通分\\frac{3}{6}和\\frac{2}{6}。"
      },
      {
        "name": "最小公倍数",
        "definition": "通分一般用最小公倍数作公分母最简。如6和8的最小公倍数24。。公分母越小越好。。公分母24：\\frac{1}{6}=\\frac{4}{24}。",
        "intuition": "公分母越小越好。",
        "example": "公分母24：\\frac{1}{6}=\\frac{4}{24}。"
      }
    ],
    "keyPoints": [
      "找最小公倍数",
      "分子分母同乘",
      "分数大小不变",
      "为加减法准备"
    ],
    "typicalProblems": [
      {
        "question": "通分\\frac{2}{3}和\\frac{1}{4}。",
        "approach": "公分母12。",
        "solution": "\\frac{8}{12}和\\frac{3}{12}。"
      },
      {
        "question": "通分改变分数大小吗？",
        "approach": "基本性质。",
        "solution": "不变。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "只通分母",
        "reason": "分子也要同乘。"
      },
      {
        "mistake": "公分母用乘积",
        "reason": "用最小公倍数。"
      }
    ]
  },
  {
    "key": "长方体和正方体的体积",
    "summary": "掌握体积公式V=abh和V=a³。",
    "concepts": [
      {
        "name": "体积公式",
        "definition": "长方体体积=长×宽×高，V=abh。正方体体积=棱长×棱长×棱长，V=a³。。体积是占空间大小。。长4宽3高2，V=24cm³。。相关公式：V=abh,\\ V=a^3",
        "intuition": "体积是占空间大小。",
        "example": "长4宽3高2，V=24cm³。",
        "formula": "V=abh,\\ V=a^3"
      },
      {
        "name": "单位",
        "definition": "体积单位立方厘米、立方分米、立方米。1dm³=1000cm³。。三个长度单位相乘。。1m³=1000dm³。",
        "intuition": "三个长度单位相乘。",
        "example": "1m³=1000dm³。"
      }
    ],
    "keyPoints": [
      "V=abh和V=a³",
      "立方单位",
      "单位换算",
      "会逆求棱长"
    ],
    "typicalProblems": [
      {
        "question": "棱长5cm正方体体积？",
        "approach": "5³。",
        "solution": "125cm³。"
      },
      {
        "question": "V=60，a=4,b=3,h=?",
        "approach": "60÷12。",
        "solution": "5。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "用表面积公式",
        "reason": "体积是长×宽×高。"
      },
      {
        "mistake": "单位写平方",
        "reason": "体积用立方。"
      }
    ],
    "formulas": [
      "V=abh",
      "V=a^3"
    ]
  },
  {
    "key": "长方体和正方体的表面积",
    "summary": "掌握表面积计算：六个面面积之和。",
    "concepts": [
      {
        "name": "表面积",
        "definition": "长方体表面积=2(ab+ah+bh)，正方体表面积=6a²。表面积是所有面的面积总和。。六个面加起来。。正方体棱长3，S=6×9=54cm²。。相关公式：S_{正方}=6a^2",
        "intuition": "六个面加起来。",
        "example": "正方体棱长3，S=6×9=54cm²。",
        "formula": "S_{正方}=6a^2"
      },
      {
        "name": "实际应用",
        "definition": "无盖盒子少算一个面。贴标签只算一个面。。看实际有几个面。。无盖长方体盒5个面。。练习时应结合具体数值验算，并注意单位与运算顺序。",
        "intuition": "看实际有几个面。",
        "example": "无盖长方体盒5个面。"
      }
    ],
    "keyPoints": [
      "长方体2(ab+ah+bh)",
      "正方体6a²",
      "无盖减面",
      "平方单位"
    ],
    "typicalProblems": [
      {
        "question": "正方体棱长4表面积？",
        "approach": "6×16。",
        "solution": "96。"
      },
      {
        "question": "只刷外面，算几个面？",
        "approach": "看要求。",
        "solution": "通常5或6个。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "忘乘2",
        "reason": "长方体相对两面。"
      },
      {
        "mistake": "正方体乘3",
        "reason": "6个面。"
      }
    ],
    "formulas": [
      "S_{长方}=2(ab+ah+bh)",
      "S_{正方}=6a^2"
    ]
  },
  {
    "key": "长方体和正方体的认识",
    "summary": "认识长方体、正方体的面、棱、顶点。",
    "concepts": [
      {
        "name": "组成要素",
        "definition": "长方体有6个面、12条棱、8个顶点。相对的面完全相同。正方体是特殊长方体，6面都是正方形。。相对面成对相等。。魔方是正方体。",
        "intuition": "相对面成对相等。",
        "example": "魔方是正方体。"
      },
      {
        "name": "棱长关系",
        "definition": "长方体12条棱分4条长、4条宽、4条高。正方体12条棱都相等。。正方体所有棱相等。。长宽高决定长方体大小。",
        "intuition": "正方体所有棱相等。",
        "example": "长宽高决定长方体大小。"
      }
    ],
    "keyPoints": [
      "6面12棱8顶点",
      "相对面相等",
      "正方体是特殊长方体",
      "认识展开图"
    ],
    "typicalProblems": [
      {
        "question": "正方体有几个面？",
        "approach": "数面。",
        "solution": "6个。"
      },
      {
        "question": "长方体相对面关系？",
        "approach": "相对。",
        "solution": "完全相同。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "相邻面相等",
        "reason": "相对面相等。"
      },
      {
        "mistake": "正方体12棱不等",
        "reason": "都相等。"
      }
    ]
  },
  {
    "key": "长方形、正方形面积的计算",
    "summary": "掌握S=ab和S=a²。",
    "concepts": [
      {
        "name": "面积公式",
        "definition": "长方形面积=长×宽，S=ab。正方形面积=边长×边长，S=a²。面积单位用平方厘米、平方米等。。行数×列数或边长平方。。长6宽4，S=24cm²。。相关公式：S_{长}=ab,\\ S_{正}=a^2",
        "intuition": "行数×列数或边长平方。",
        "example": "长6宽4，S=24cm²。",
        "formula": "S_{长}=ab,\\ S_{正}=a^2"
      },
      {
        "name": "应用",
        "definition": "已知面积求边长：正方形a=√S，长方形已知一边求另一边。。逆运算。。S=49cm²正方形，边长7cm。",
        "intuition": "逆运算。",
        "example": "S=49cm²正方形，边长7cm。"
      }
    ],
    "keyPoints": [
      "S=长×宽",
      "S=边长²",
      "平方单位",
      "会逆求"
    ],
    "typicalProblems": [
      {
        "question": "长8m宽5m面积？",
        "approach": "8×5。",
        "solution": "40m²。"
      },
      {
        "question": "正方形边长9cm面积？",
        "approach": "9×9。",
        "solution": "81cm²。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "用周长公式",
        "reason": "面积是乘不是加。"
      },
      {
        "mistake": "单位写cm",
        "reason": "面积用cm²。"
      }
    ],
    "formulas": [
      "S=ab",
      "S=a^2"
    ]
  },
  {
    "key": "除数是整数的小数除法",
    "summary": "掌握除数是整数的小数除法竖式。",
    "concepts": [
      {
        "name": "计算方法",
        "definition": "按除数是整数的除法计算，商的小数点与被除数小数点对齐。整数部分不够除商0占位。。商的小数点对齐被除数。。5.6÷4=1.4。",
        "intuition": "商的小数点对齐被除数。",
        "example": "5.6÷4=1.4。"
      },
      {
        "name": "有余数",
        "definition": "除到末尾仍有余数可在被除数末尾补0继续除。。补0继续除。。1÷4=0.25。。练习时应结合具体数值验算，并注意单位与运算顺序。",
        "intuition": "补0继续除。",
        "example": "1÷4=0.25。"
      }
    ],
    "keyPoints": [
      "商的小数点对齐",
      "整数部分不够商0",
      "末尾补0继续除",
      "验算用乘法"
    ],
    "typicalProblems": [
      {
        "question": "7.2÷3=?",
        "approach": "72÷3定点。",
        "solution": "2.4。"
      },
      {
        "question": "0.5÷2=?",
        "approach": "商0占位。",
        "solution": "0.25。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "商的小数点忘点",
        "reason": "对齐被除数。"
      },
      {
        "mistake": "整数部分不商0",
        "reason": "不够除商0。"
      }
    ]
  },
  {
    "key": "面积单位间的进率",
    "summary": "掌握面积单位进率：相邻100，公顷平方千米特殊。",
    "concepts": [
      {
        "name": "进率100",
        "definition": "平方米、平方分米、平方厘米相邻进率100。1m²=100dm²，1dm²=100cm²。。长度进率10，面积是10²=100。。2m²=200dm²。。相关公式：1\\text{m}^2=100\\text{dm}^2",
        "intuition": "长度进率10，面积是10²=100。",
        "example": "2m²=200dm²。",
        "formula": "1\\text{m}^2=100\\text{dm}^2"
      },
      {
        "name": "大单位换算",
        "definition": "1公顷=10000m²，1km²=1000000m²=100公顷。大化小乘进率，小化大除进率。。面积进率不同于长度。。3hm²=30000m²。",
        "intuition": "面积进率不同于长度。",
        "example": "3hm²=30000m²。"
      }
    ],
    "keyPoints": [
      "相邻面积单位进率100",
      "1hm²=10000m²",
      "大化小乘小化大除",
      "不与长度进率混淆"
    ],
    "typicalProblems": [
      {
        "question": "5m²=?dm²",
        "approach": "×100。",
        "solution": "500dm²。"
      },
      {
        "question": "2hm²=?m²",
        "approach": "×10000。",
        "solution": "20000m²。"
      }
    ],
    "commonMistakes": [
      {
        "mistake": "面积进率用10",
        "reason": "是100。"
      },
      {
        "mistake": "1m²=10dm²",
        "reason": "1m²=100dm²。"
      }
    ],
    "formulas": [
      "1\\text{m}^2=100\\text{dm}^2",
      "1\\text{hm}^2=10000\\text{m}^2"
    ]
  }
] };
