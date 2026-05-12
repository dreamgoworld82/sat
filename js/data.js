// SAT Mock Exam - Question Bank (Original Sample Content)
// =========================================================
// All questions, passages, and explanations below are ORIGINAL examples
// created solely to demonstrate the application. They are NOT real SAT
// questions and are not affiliated with the College Board.
//
// To add your own content, follow the schema documented in README.md
// and append entries to the corresponding arrays.

const QUESTION_BANK = {

  // ============================== MATH ==============================
  math: [
    // ---------- Algebra ----------
    {
      id: "m-alg-001", section: "math", topic: "algebra", difficulty: "easy",
      type: "multiple_choice",
      question: "If 3x + 5 = 20, what is the value of x?",
      choices: ["3", "5", "7", "15"],
      answer: "B",
      explanation: "【解析】题目要求解一元一次方程 3x + 5 = 20。\n步骤1：将常数项 5 移到等号右边，两边同时减去 5，得到 3x = 15。\n步骤2：两边同时除以 3，得到 x = 5。\n【方法】解一元一次方程的核心是"移项变号"——把含未知数的项留在左边，常数项移到右边，最后系数化为 1。注意移项时要变号。"
    },
    {
      id: "m-alg-002", section: "math", topic: "algebra", difficulty: "easy",
      type: "multiple_choice",
      question: "Which value of x satisfies 2(x - 4) = 10?",
      choices: ["1", "3", "7", "9"],
      answer: "D",
      explanation: "【解析】题目要求解含括号的一元一次方程 2(x - 4) = 10。\n步骤1：使用分配律展开括号，2 × x - 2 × 4 = 10，即 2x - 8 = 10。\n步骤2：将 -8 移到右边变号，2x = 10 + 8 = 18。\n步骤3：两边除以 2，x = 9。\n【方法】遇到括号先展开（分配律），再按常规步骤移项求解。常见错误是忘记分配律只乘了x而漏乘常数项。"
    },
    {
      id: "m-alg-003", section: "math", topic: "algebra", difficulty: "medium",
      type: "multiple_choice",
      question: "If y = 4x - 7, what is the value of y when x = 3?",
      choices: ["3", "5", "9", "12"],
      answer: "B",
      explanation: "【解析】题目给出线性函数 y = 4x - 7，要求当 x = 3 时的 y 值。\n步骤1：将 x = 3 代入函数表达式，y = 4(3) - 7。\n步骤2：先算乘法 4 × 3 = 12。\n步骤3：再算减法 12 - 7 = 5。\n【方法】函数求值的核心就是"代入"——把给定的自变量值替换表达式中的变量，注意运算顺序：先乘除后加减。"
    },
    {
      id: "m-alg-004", section: "math", topic: "algebra", difficulty: "medium",
      type: "multiple_choice",
      question: "The system { 2x + y = 11; x - y = 1 } has a solution (x, y). What is x?",
      choices: ["3", "4", "5", "6"],
      answer: "B",
      explanation: "【解析】题目给出二元一次方程组：2x + y = 11 和 x - y = 1，求 x 的值。\n步骤1：观察两个方程，y 的系数分别是 +1 和 -1，适合用加减消元法。\n步骤2：将两式相加，(2x + y) + (x - y) = 11 + 1，即 3x = 12。\n步骤3：解得 x = 4。\n【方法】解方程组的常用方法有代入消元法和加减消元法。本题 y 的系数互为相反数，用加减消元最简便——两式相加直接消去 y。如果系数不互为相反数，可以先乘以一个数使系数匹配。"
    },
    {
      id: "m-alg-005", section: "math", topic: "algebra", difficulty: "medium",
      type: "multiple_choice",
      question: "A line passes through (1, 2) and (5, 14). What is its slope?",
      choices: ["2", "3", "4", "12"],
      answer: "B",
      explanation: "【解析】题目给出两点 (1, 2) 和 (5, 14)，求直线斜率。\n步骤1：回忆斜率公式 k = (y₂ - y₁) / (x₂ - x₁)。\n步骤2：代入数值，y₂ = 14, y₁ = 2, x₂ = 5, x₁ = 1。\n步骤3：计算分子 14 - 2 = 12，分母 5 - 1 = 4。\n步骤4：k = 12 / 4 = 3。\n【方法】斜率公式 k = Δy/Δx 必须牢记。计算时注意：分子是纵坐标之差，分母是横坐标之差，顺序要一致（都用"后减前"）。常见错误是把 x 和 y 的顺序弄混。"
    },
    {
      id: "m-alg-006", section: "math", topic: "algebra", difficulty: "hard",
      type: "grid_in",
      question: "If 5(x + 2) - 3x = 4x + 6, what is the value of x?",
      choices: null,
      answer: "2",
      explanation: "【解析】题目要求解方程 5(x + 2) - 3x = 4x + 6。\n步骤1：展开括号，5x + 10 - 3x = 4x + 6。\n步骤2：左边合并同类项，(5x - 3x) + 10 = 2x + 10。\n步骤3：移项，将含 x 的项移到一边。2x + 10 = 4x + 6 → 10 - 6 = 4x - 2x → 4 = 2x。\n步骤4：x = 2。\n【方法】解复杂方程的顺序：展开括号 → 合并同类项 → 移项（含x的项放一边，常数放另一边）→ 系数化为1。移项时注意变号！"
    },

    // ---------- Advanced Math ----------
    {
      id: "m-adv-001", section: "math", topic: "advanced-math", difficulty: "easy",
      type: "multiple_choice",
      question: "Which expression is equivalent to (x + 3)(x - 5)?",
      choices: ["x^2 - 2x - 15", "x^2 + 2x - 15", "x^2 - 8x - 15", "x^2 + 8x + 15"],
      answer: "A",
      explanation: "【解析】题目要求展开 (x + 3)(x - 5)。\n步骤1：使用 FOIL 法则展开。\n  F (First): x · x = x²\n  O (Outside): x · (-5) = -5x\n  I (Inside): 3 · x = 3x\n  L (Last): 3 · (-5) = -15\n步骤2：合并同类项，x² - 5x + 3x - 15 = x² - 2x - 15。\n【方法】展开两个二项式的乘积用 FOIL 法则：First（首项相乘）、Outside（外项相乘）、Inside（内项相乘）、Last（末项相乘）。最后合并同类项。"
    },
    {
      id: "m-adv-002", section: "math", topic: "advanced-math", difficulty: "medium",
      type: "multiple_choice",
      question: "If f(x) = x^2 - 4x + 1, what is f(3)?",
      choices: ["-2", "1", "2", "4"],
      answer: "A",
      explanation: "【解析】题目给出二次函数 f(x) = x² - 4x + 1，求 f(3)。\n步骤1：将 x = 3 代入函数，f(3) = 3² - 4(3) + 1。\n步骤2：计算 3² = 9。\n步骤3：计算 4 × 3 = 12。\n步骤4：f(3) = 9 - 12 + 1 = -2。\n【方法】函数求值就是"代入计算"，注意运算顺序：先算指数/乘方，再算乘法，最后加减。带负号时要小心符号。"
    },
    {
      id: "m-adv-003", section: "math", topic: "advanced-math", difficulty: "medium",
      type: "multiple_choice",
      question: "The function f is defined by f(x) = 2^x. What is f(5) - f(3)?",
      choices: ["8", "16", "24", "32"],
      answer: "C",
      explanation: "【解析】题目给出指数函数 f(x) = 2ˣ，求 f(5) - f(3)。\n步骤1：计算 f(5) = 2⁵ = 32。\n步骤2：计算 f(3) = 2³ = 8。\n步骤3：求差 32 - 8 = 24。\n【方法】指数函数求值要熟记2的幂：2¹=2, 2²=4, 2³=8, 2⁴=16, 2⁵=32, 2⁶=64。SAT中2、3、5的幂经常出现，建议背诵。"
    },
    {
      id: "m-adv-004", section: "math", topic: "advanced-math", difficulty: "hard",
      type: "multiple_choice",
      question: "The quadratic y = (x - 3)^2 - 4 has its minimum at which point?",
      choices: ["(-3, -4)", "(3, -4)", "(3, 4)", "(-3, 4)"],
      answer: "B",
      explanation: "【解析】题目给出顶点式二次函数 y = (x - 3)^2 - 4，求最小值点。\n步骤1：回忆顶点式标准形式 y = a(x - h)^2 + k，顶点坐标为 (h, k)。\n步骤2：对比题目中的式子，h = 3, k = -4。\n步骤3：由于 a = 1 > 0，抛物线开口向上，顶点就是最小值点。\n步骤4：最小值点为 (3, -4)。\n【方法】看到 (x - h)^2 的形式直接读顶点：横坐标取 h（注意符号：x - 3 对应 h = 3，x + 3 对应 h = -3），纵坐标取 k。如果 a > 0 是最小值，a < 0 是最大值。"
    },
    {
      id: "m-adv-005", section: "math", topic: "advanced-math", difficulty: "hard",
      type: "grid_in",
      question: "If x^2 - 10x + 21 = 0 and x > 0, what is the larger value of x?",
      choices: null,
      answer: "7",
      explanation: "【解析】题目要求解 x² - 10x + 21 = 0，且 x > 0，求较大的根。\n步骤1：尝试因式分解。找两个数，乘积为 21，和为 -10。这两个数是 -3 和 -7。\n步骤2：x² - 10x + 21 = (x - 3)(x - 7) = 0。\n步骤3：解得 x = 3 或 x = 7。\n步骤4：较大的根是 7。\n【方法】解二次方程优先考虑因式分解。找两个数 p 和 q，使得 p × q = c（常数项），p + q = b（一次项系数）。如果因式分解困难，再用求根公式 x = [-b ± √(b²-4ac)] / 2a。"
    },

    // ---------- Problem Solving & Data Analysis ----------
    {
      id: "m-psd-001", section: "math", topic: "problem-solving", difficulty: "easy",
      type: "multiple_choice",
      question: "A shirt costs $40. After a 25% discount, what is the sale price?",
      choices: ["$10", "$15", "$30", "$32"],
      answer: "C",
      explanation: "【解析】原价 $40，打 25% 折扣，求折后价。\n步骤1：计算折扣金额，40 × 25% = 40 × 0.25 = 10。\n步骤2：折后价 = 原价 - 折扣 = 40 - 10 = 30。\n【方法】百分比折扣问题的两种算法：① 先算折扣金额再减；② 直接算剩余比例（100% - 25% = 75%，40 × 0.75 = 30）。第二种方法更快捷。"
    },
    {
      id: "m-psd-002", section: "math", topic: "problem-solving", difficulty: "easy",
      type: "multiple_choice",
      question: "A car travels 180 miles in 3 hours. At this rate, how far will it travel in 5 hours?",
      choices: ["240", "270", "300", "360"],
      answer: "C",
      explanation: "【解析】汽车 3 小时行驶 180 英里，求 5 小时的距离。\n步骤1：先求速度，速度 = 路程 ÷ 时间 = 180 ÷ 3 = 60 英里/小时。\n步骤2：再求 5 小时路程，路程 = 速度 × 时间 = 60 × 5 = 300 英里。\n【方法】比例问题的核心是"先求单一量（单位量）"。看到"按此速率"就要先算单位速率，再乘以新的时间。注意单位一致性。"
    },
    {
      id: "m-psd-003", section: "math", topic: "problem-solving", difficulty: "medium",
      type: "multiple_choice",
      question: "The mean of five numbers is 12. If four of the numbers are 8, 10, 14, and 15, what is the fifth?",
      choices: ["11", "12", "13", "14"],
      answer: "C",
      explanation: "【解析】5 个数的平均数是 12，已知 4 个数是 8, 10, 14, 15，求第 5 个数。\n步骤1：平均数 = 总和 ÷ 个数，所以总和 = 平均数 × 个数 = 12 × 5 = 60。\n步骤2：已知 4 个数的和 = 8 + 10 + 14 + 15 = 47。\n步骤3：第 5 个数 = 60 - 47 = 13。\n【方法】平均数问题的核心公式：总和 = 平均数 × 个数。这是 SAT 数学最常考的公式之一。已知平均数和个数，先求总和，再减去已知部分。"
    },
    {
      id: "m-psd-004", section: "math", topic: "problem-solving", difficulty: "medium",
      type: "multiple_choice",
      question: "A bag has 4 red, 6 blue, and 10 green marbles. If one is chosen at random, what is the probability it is blue?",
      choices: ["1/5", "3/10", "1/3", "1/2"],
      answer: "B",
      explanation: "【解析】袋中有 4 红、6 蓝、10 绿弹珠，随机取一个，求是蓝色的概率。\n步骤1：计算总弹珠数，4 + 6 + 10 = 20。\n步骤2：蓝色弹珠有 6 个。\n步骤3：概率 = 有利结果 ÷ 总结果 = 6/20 = 3/10。\n【方法】古典概型：P(A) = 事件A发生的有利结果数 ÷ 所有可能结果数。注意要约分到最简分数。SAT 概率题通常是简单计数问题，关键是不要数错总数。"
    },
    {
      id: "m-psd-005", section: "math", topic: "problem-solving", difficulty: "hard",
      type: "multiple_choice",
      question: "A population of 800 grows by 15% in one year. What is the new population?",
      choices: ["812", "880", "920", "1200"],
      answer: "C",
      explanation: "【解析】人口 800，一年增长 15%，求新人口。\n步骤1：计算增长量，800 × 15% = 800 × 0.15 = 120。\n步骤2：新人口 = 原人口 + 增长量 = 800 + 120 = 920。\n【方法】百分比增长的两种算法：① 先算增长量再加；② 直接乘增长系数（1 + 15% = 1.15，800 × 1.15 = 920）。第二种更快捷，尤其适用于连续增长问题。"
    },

    // ---------- Geometry & Trigonometry ----------
    {
      id: "m-geo-001", section: "math", topic: "geometry", difficulty: "easy",
      type: "multiple_choice",
      question: "A circle has radius 6. What is its area? (Use pi)",
      choices: ["12*pi", "24*pi", "36*pi", "72*pi"],
      answer: "C",
      explanation: "【解析】已知圆半径 r = 6，求面积。\n步骤1：回忆圆面积公式 A = πr²。\n步骤2：代入 r = 6，A = π × 6² = π × 36 = 36π。\n【方法】SAT 几何公式必须熟记：圆面积 A = πr²，圆周长 C = 2πr。常见陷阱是把直径当半径用，或把面积公式和圆周长公式混淆。题目给半径直接代入，给直径要先除以2。"
    },
    {
      id: "m-geo-002", section: "math", topic: "geometry", difficulty: "medium",
      type: "multiple_choice",
      question: "A right triangle has legs 6 and 8. What is the length of the hypotenuse?",
      choices: ["10", "12", "14", "48"],
      answer: "A",
      explanation: "【解析】直角三角形两直角边为 6 和 8，求斜边。\n步骤1：回忆勾股定理 a² + b² = c²，其中 c 为斜边。\n步骤2：代入 a = 6, b = 8，c² = 6² + 8² = 36 + 64 = 100。\n步骤3：c = √100 = 10。\n【方法】勾股数是 SAT 高频考点。常见勾股数组合要牢记：3-4-5、5-12-13、6-8-10、7-24-25、8-15-17。看到 6 和 8 直接想到 10，无需计算。如果数字不在常见勾股数中，再用勾股定理计算。"
    },
    {
      id: "m-geo-003", section: "math", topic: "geometry", difficulty: "medium",
      type: "multiple_choice",
      question: "A rectangular prism has length 5, width 3, and height 4. What is its volume?",
      choices: ["12", "24", "47", "60"],
      answer: "D",
      explanation: "【解析】长方体长 5、宽 3、高 4，求体积。\n步骤1：回忆长方体体积公式 V = 长 × 宽 × 高 = lwh。\n步骤2：代入 V = 5 × 3 × 4 = 60。\n【方法】长方体体积 = 底面积 × 高。SAT 立体几何常考公式：长方体体积 V=lwh，表面积 SA=2(lw+lh+wh)；圆柱体积 V=πr²h。注意区分体积（立方单位）和表面积（平方单位）。"
    },
    {
      id: "m-geo-004", section: "math", topic: "geometry", difficulty: "hard",
      type: "grid_in",
      question: "Points A(1, 2) and B(4, 6) are in the xy-plane. What is the distance AB?",
      choices: null,
      answer: "5",
      explanation: "【解析】求两点 A(1,2) 和 B(4,6) 之间的距离。\n步骤1：回忆两点间距离公式 d = √[(x₂-x₁)² + (y₂-y₁)²]。\n步骤2：Δx = 4 - 1 = 3，Δy = 6 - 2 = 4。\n步骤3：d = √(3² + 4²) = √(9 + 16) = √25 = 5。\n【方法】两点距离公式本质是勾股定理在坐标系中的应用。水平距离和垂直距离构成直角边，两点连线为斜边。常见陷阱：忘记平方或开方。看到 3 和 4 直接想到 5（勾股数）。"
    },
  ],

  // ============================ WRITING ============================
  writing: [
    // ---------- Boundaries (Punctuation) ----------
    {
      id: "w-bnd-001", section: "writing", topic: "boundaries", difficulty: "easy",
      type: "multiple_choice",
      question: "Choose the option that completes the sentence with the most appropriate punctuation:\n\nThe museum opens at nine in the morning ___ visitors often arrive earlier to avoid lines.",
      choices: ["and,", "; however,", ", however", "however"],
      answer: "B",
      explanation: "【解析】本题考查独立分句之间的标点连接。前半句"The museum opens..."和后半句"visitors often arrive..."都是完整句子（有主语和谓语），构成两个独立分句。\n步骤1：选项A "and," 用逗号+并列连词连接独立分句，但逗号不够，需要分号或句号。\n步骤2：选项B "; however," 分号+转折副词+逗号，是连接两个独立分句的标准格式。\n步骤3：选项C ", however" 只有逗号，无法连接独立分句。\n步骤4：选项D "however" 缺少标点。\n【方法】独立分句连接的三种正确方式：① 句号+大写；② 分号；③ 逗号+并列连词（FANBOYS: for, and, nor, but, or, yet, so）。遇到 however/furthermore/therefore 等连接副词时，前面用分号，后面用逗号。"
    },
    {
      id: "w-bnd-002", section: "writing", topic: "boundaries", difficulty: "easy",
      type: "multiple_choice",
      question: "Which choice completes the text so it conforms to standard English?\n\nThe chef prepared three dishes ___ a salad, a soup, and a pasta course.",
      choices: [":", ";", ",", "-"],
      answer: "A",
      explanation: "【解析】本题考查冒号的使用规则。前半句"The chef prepared three dishes"是独立分句（完整句子），后面列举了三种菜肴。\n步骤1：冒号(:)用于在独立分句后引出列表、解释或引语。\n步骤2：分号(;)用于连接两个相关独立分句，不适合引出列表。\n步骤3：逗号(,)不能用于引出正式列表。\n步骤4：破折号(—)可用于强调性插入，但此处引出列表用冒号最规范。\n【方法】冒号的黄金规则：前面必须是独立分句（能单独成句的完整句子），后面可以是列表、解释、引语或同位语。常见错误：在动词后直接加冒号（如 "The chef prepared: a salad..." 是错误的，因为 prepared 后面不是独立分句）。"
    },
    {
      id: "w-bnd-003", section: "writing", topic: "boundaries", difficulty: "medium",
      type: "multiple_choice",
      question: "Which choice completes the text so it conforms to standard English?\n\nMarisol, who had been training for months ___ finally completed her first marathon last Sunday.",
      choices: [",", ";", ":", "—and"],
      answer: "A",
      explanation: "【解析】本题考查非限制性定语从句的标点。"who had been training for months" 是非限制性定语从句（去掉后不影响句子主要意思），需要用逗号前后隔开。\n步骤1：前面已有逗号在 Marisol 后，所以后面也需要逗号来闭合这个从句。\n步骤2：逗号(,)可以正确闭合非限制性定语从句。\n步骤3：分号(;)用于连接独立分句，不适合。\n步骤4：冒号(:)用于引出列表或解释，不适合。\n步骤5：破折号(—and)结构不对，破折号后不应直接加 and。\n【方法】非限制性定语从句（用 who/which/where 引导，提供额外信息）必须用逗号前后隔开。判断方法：去掉从句后，句子主干是否仍然完整且有明确指代。如果是，就是从句需要逗号。"
    },
    {
      id: "w-bnd-004", section: "writing", topic: "boundaries", difficulty: "medium",
      type: "multiple_choice",
      question: "Which choice completes the text so it conforms to standard English?\n\nThe engineer reviewed the blueprint carefully ___ she identified two structural issues that needed correction.",
      choices: [", and", "; and", ", however", "however,"],
      answer: "A",
      explanation: "【解析】本题考查独立分句的连接方式。"The engineer reviewed..." 和 "she identified..." 都是独立分句。\n步骤1：选项A ", and" 逗号+并列连词，是连接两个独立分句的标准方式之一（FANBOYS 规则）。\n步骤2："; and" 分号+and 冗余，用了分号就不需要连词。\n步骤3：", however" 只有逗号，however 不是并列连词，不能单独连接独立分句。\n步骤4："however," 缺少前面的标点，无法连接。\n【方法】连接两个独立分句的三种正确方式：① 句号+大写；② 分号；③ 逗号+FANBOYS 并列连词（for, and, nor, but, or, yet, so）。However/furthermore 等是副词，不是并列连词，不能单独用逗号连接独立分句，正确格式是：分号+however+逗号。"
    },
    {
      id: "w-bnd-005", section: "writing", topic: "boundaries", difficulty: "hard",
      type: "multiple_choice",
      question: "Which choice completes the text so it conforms to standard English?\n\nThe research team — led by Dr. Patel ___ published their findings in a major journal last spring.",
      choices: [",", "—", ";", ":"],
      answer: "B",
      explanation: "【解析】本题考查破折号的对称使用。"led by Dr. Patel" 是插入语（对主句的补充说明），前面用了破折号(—)开头，后面也必须用破折号闭合。\n步骤1：破折号(—)是正确选项，可以对称闭合插入语。\n步骤2：逗号(,)不能与前面对称的破折号匹配。\n步骤3：分号(;)用于连接独立分句，不适合插入语。\n步骤4：冒号(:)用于引出列表或解释，不适合。\n【方法】破折号的对称原则：如果一对破折号中间是插入语，开头和结尾的破折号必须成对出现。常见错误：开头用破折号，结尾用逗号。同理，括号()和逗号,也遵循对称原则。"
    },

    // ---------- Form, Structure, and Sense ----------
    {
      id: "w-form-001", section: "writing", topic: "form-structure", difficulty: "easy",
      type: "multiple_choice",
      question: "Which choice completes the text so it conforms to standard English?\n\nEach of the volunteers ___ a clipboard and a pen before entering the field.",
      choices: ["receive", "receives", "have received", "are receiving"],
      answer: "B",
      explanation: "【解析】本题考查主谓一致。主语是"Each of the volunteers"，each 是不定代词，表示"每一个"，属于单数主语。\n步骤1：Each 是单数，谓语动词必须用单数形式。\n步骤2：receives 是 receive 的第三人称单数形式，正确。\n步骤3：receive/have received/are receiving 都是复数或进行时形式，与单数主语不匹配。\n【方法】不定代词的主谓一致：each, either, neither, everyone, everybody, someone, anybody, no one 等作主语时，谓语动词一律用单数。常见陷阱：of 后面的名词是复数，但真正的主语是 each（单数）。"
    },
    {
      id: "w-form-002", section: "writing", topic: "form-structure", difficulty: "easy",
      type: "multiple_choice",
      question: "Which choice completes the text so it conforms to standard English?\n\nIn 1962, the architect Renata Quinn unveiled a design that ___ widely admired for its innovative use of natural light.",
      choices: ["are", "is", "were", "was"],
      answer: "D",
      explanation: "【解析】本题考查主谓一致和时态。主语是"a design"（单数），时间状语"In 1962"表明是过去时。\n步骤1：主语 design 是单数，排除复数形式 are/were。\n步骤2：时间状语 In 1962 是过去时，排除现在时 is。\n步骤3：was 是 am/is 的过去式，单数，符合要求。\n【方法】主谓一致+时态双重考查。解题步骤：① 找主语（去掉修饰语）；② 判断单复数；③ 看时间状语判断时态。注意：that 引导的定语从句中，关系代词 that 的先行词是 design（单数），所以从句谓语也用单数。"
    },
    {
      id: "w-form-003", section: "writing", topic: "form-structure", difficulty: "medium",
      type: "multiple_choice",
      question: "Which choice completes the text so it conforms to standard English?\n\nNeither the manager nor the assistants ___ ready to comment on the report.",
      choices: ["was", "is", "were", "has been"],
      answer: "C",
      explanation: "【解析】本题考查 neither...nor 的主谓一致。\n步骤1：neither...nor 连接两个主语时，谓语动词遵循"就近原则"，与靠近动词的主语一致。\n步骤2：靠近动词的主语是"the assistants"（复数），所以谓语用复数 were。\n步骤3：was/is/has been 都是单数形式，与复数主语 assistants 不匹配。\n【方法】并列主语的主谓一致规则：\n• Neither...nor / Either...or / Not only...but also → 就近原则\n• Both...and →  always 复数\n• A together with B / A as well as B → 就远原则（与 A 一致）\n常见陷阱：看到 neither 就以为是单数，忘了就近原则。"
    },
    {
      id: "w-form-004", section: "writing", topic: "form-structure", difficulty: "medium",
      type: "multiple_choice",
      question: "Which choice completes the text so it conforms to standard English?\n\nThe committee revised ___ recommendations after gathering additional public feedback.",
      choices: ["their", "its", "it's", "they're"],
      answer: "B",
      explanation: "【解析】本题考查代词一致。主语是 committee（集体名词），在美式英语中通常视为单数。\n步骤1：committee 是单数，需要单数物主代词 its。\n步骤2：their 是复数物主代词，与单数主语不一致。\n步骤3：it's = it is（它是），不是物主代词。\n步骤4：they're = they are，与主语不一致。\n【方法】集体名词（committee, team, group, family, audience 等）在美式英语中通常视为单数，用单数动词和单数代词。在英式英语中有时视为复数，但 SAT 采用美式英语标准。注意 it's（=it is）和 its（物主代词）的区别是 SAT 高频考点。"
    },
    {
      id: "w-form-005", section: "writing", topic: "form-structure", difficulty: "hard",
      type: "multiple_choice",
      question: "Which choice completes the text so it conforms to standard English?\n\nWalking briskly through the corridor, ___ overhead announcement startled the new intern.",
      choices: ["a sudden", "the loud, the", "the", "Marisol heard the"],
      answer: "D",
      explanation: "【解析】本题考查悬垂修饰语（Dangling Modifier）。句首的分词短语"Walking briskly through the corridor"的逻辑主语必须是能"快步走"的人。\n步骤1：分析各选项的主语：A/B/C 的主语都是 announcement（公告），公告不能走路，产生悬垂修饰语。\n步骤2：D 选项主语是 Marisol（人），人可以走路，逻辑正确。\n步骤3：悬垂修饰语是 SAT 高频考点，解题关键是确保句首短语的动作发出者与主句主语一致。\n【方法】悬垂修饰语判断三步法：① 确定句首短语的动作是谁发出的；② 看各选项的主语能否发出这个动作；③ 只有主语和动作匹配才正确。常见悬垂修饰语：Walking..., Having..., Based on..., After studying..."
    },

    // ---------- Rhetorical Synthesis ----------
    {
      id: "w-rs-001", section: "writing", topic: "rhetorical-synthesis", difficulty: "medium",
      type: "multiple_choice",
      question: "While researching the harvest practices of cacao farmers, a student took the following notes:\n• Cacao trees grow in tropical climates near the equator.\n• Harvested pods are split open to remove the beans.\n• The beans are fermented for several days.\n• Fermentation develops the flavor compounds used in chocolate.\n\nThe student wants to emphasize the role of fermentation in chocolate flavor. Which choice best uses the notes for that purpose?",
      choices: [
        "Cacao trees grow near the equator, and farmers harvest their pods.",
        "After cacao pods are split open, the beans are fermented for several days, a process that develops the flavor compounds used in chocolate.",
        "Cacao beans are removed from harvested pods and then dried.",
        "Tropical farmers grow cacao trees and harvest the pods carefully."
      ],
      answer: "B",
      explanation: "【解析】本题考查修辞综合（Rhetorical Synthesis），要求用笔记内容强调"发酵在巧克力风味中的作用"。\n步骤1：明确写作目的——强调 fermentation（发酵）与 flavor（风味）的关系。\n步骤2：选项A只提到种植和收获，没有涉及发酵。\n步骤3：选项B完整包含了"发酵"和"风味化合物"的关系，直接对应写作目的。\n步骤4：选项C缺少发酵内容。\n步骤5：选项D也没有提到发酵。\n【方法】修辞综合题的解题策略：① 先明确题目要求的写作目的（通常用"wants to"标出）；② 找出笔记中与目的相关的关键词；③ 选择既包含这些关键词、又逻辑连贯的选项。排除法：凡是不包含核心关键词的选项一律排除。"
    },
    {
      id: "w-rs-002", section: "writing", topic: "rhetorical-synthesis", difficulty: "medium",
      type: "multiple_choice",
      question: "Notes on city bike-share programs:\n• Cities A and B both launched programs in 2018.\n• City A reported 1.2 million rides in 2023.\n• City B reported 4.8 million rides in 2023.\n• Both cities expanded their fleet equally in 2021.\n\nThe writer wants to highlight a contrast in ridership outcomes despite similar starting conditions. Which choice best uses the notes?",
      choices: [
        "City A and City B both launched bike-share programs in 2018.",
        "Both cities expanded their fleets equally in 2021.",
        "Although Cities A and B launched programs in 2018 and expanded their fleets equally, City B recorded 4.8 million rides in 2023 compared to City A's 1.2 million.",
        "Bike-share programs are growing in popularity in many cities."
      ],
      answer: "C",
      explanation: "【解析】本题考查修辞综合，要求突出"尽管起点相似，但骑行量存在差异"的对比。\n步骤1：明确写作目的——highlight a contrast in ridership outcomes despite similar starting conditions（尽管起点相似，但结果有差异）。\n步骤2：需要同时包含两个要素：相似起点（2018年同时推出、2021年同等扩充）和差异结果（4.8M vs 1.2M）。\n步骤3：选项C用"Although"引导让步从句，既承认了相似起点，又用"compared to"突出了数量差异，完美满足写作目的。\n步骤4：其他选项要么只提共同点（A、B），要么完全跑题（D）。\n【方法】修辞综合中"对比"类题目的解题模板：寻找包含让步/转折连词（although/while/despite/however）的选项，确保选项同时包含"相似点"和"差异点"两个要素。"
    },
    {
      id: "w-rs-003", section: "writing", topic: "rhetorical-synthesis", difficulty: "hard",
      type: "multiple_choice",
      question: "Notes on a newly discovered fossil species (Levanus opalia):\n• Discovered in 2022 in northern Chile.\n• Estimated to be 14 million years old.\n• Skeletal features suggest a semi-aquatic lifestyle.\n• Differs from known species in skull shape and limb proportions.\n\nThe writer wants to introduce L. opalia to an audience unfamiliar with the species. Which choice best uses the notes?",
      choices: [
        "L. opalia's skull shape differs from known species.",
        "L. opalia, a 14-million-year-old semi-aquatic species discovered in northern Chile in 2022, has skeletal features distinct from previously known species.",
        "The discovery happened in northern Chile.",
        "Skeletal features may suggest a semi-aquatic lifestyle."
      ],
      answer: "B",
      explanation: "【解析】本题考查修辞综合，要求向不了解该物种的读者介绍 L. opalia。\n步骤1：明确写作目的——introduce L. opalia to an audience unfamiliar with the species（向不了解的读者介绍）。\n步骤2：介绍一个新物种需要包含：名称、年代、地点、特征等基本信息。\n步骤3：选项B在一个句子中整合了所有关键信息：名称（L. opalia）、年代（14-million-year-old）、地点（northern Chile）、发现时间（2022）、生活方式（semi-aquatic）、独特特征（distinct from previously known species）。\n步骤4：其他选项只涉及单一特征，信息不完整。\n【方法】"介绍"类修辞综合的解题策略：选择信息最全面、最概括的选项。向不了解某事物的读者介绍时，需要在一个句子中尽可能多地覆盖核心特征（who/what/when/where/how）。"
    },

    // ---------- Transitions ----------
    {
      id: "w-trn-001", section: "writing", topic: "transitions", difficulty: "easy",
      type: "multiple_choice",
      question: "Many amphibians lay their eggs in water. ___, the eggs would dry out before hatching. Which choice completes the text with the most logical transition?",
      choices: ["For example", "Otherwise", "Similarly", "In contrast"],
      answer: "B",
      explanation: "【解析】本题考查逻辑过渡词。前半句说"两栖动物在水中产卵"，后半句说"卵会在孵化前干涸"。\n步骤1：分析逻辑关系——后半句描述了如果没有前半句的条件（不在水中产卵）会发生什么，是一种"否则/不然"的假设。\n步骤2：Otherwise 表示"否则/不然"，用于引出没有前述条件时的结果，逻辑正确。\n步骤3：For example 表示举例，不符合。\n步骤4：Similarly 表示相似，不符合。\n步骤5：In contrast 表示对比，不符合。\n【方法】过渡词选择题的解题策略：① 先判断前后句的逻辑关系（因果/转折/并列/举例/递进/假设）；② 根据关系类型筛选选项；③ 把选项代入通读验证。常见过渡词分类：\n• 因果：therefore, thus, as a result, consequently\n• 转折：however, nevertheless, yet, although\n• 举例：for example, for instance\n• 假设/否则：otherwise"
    },
    {
      id: "w-trn-002", section: "writing", topic: "transitions", difficulty: "easy",
      type: "multiple_choice",
      question: "Solar panels work efficiently in direct sunlight. ___, on cloudy days their output can drop by as much as 75 percent. Which choice completes the text with the most logical transition?",
      choices: ["Therefore", "However", "In addition", "For instance"],
      answer: "B",
      explanation: "【解析】本题考查逻辑过渡词。前半句说"太阳能板在直射阳光下高效工作"，后半句说"阴天时输出下降75%"。\n步骤1：分析逻辑关系——后半句与前半句形成对比/转折：阳光充足时高效 vs 阴天时低效。\n步骤2：However 表示转折，逻辑正确。\n步骤3：Therefore 表示因果，不符合（后半句不是前半句的结果）。\n步骤4：In addition 表示递进，不符合。\n步骤5：For instance 表示举例，不符合。\n【方法】转折类过渡词的标志：前后句描述同一事物的相反情况、对比两种状态、或表达出乎意料的结果。看到"虽然...但是..."的逻辑时，选 however/nevertheless/yet。注意 however 后面通常有逗号，前面可以用句号或分号。"
    },
    {
      id: "w-trn-003", section: "writing", topic: "transitions", difficulty: "medium",
      type: "multiple_choice",
      question: "The dye produced unusually vivid colors at first. ___, the colors began to fade after only a few washes. Which choice completes the text with the most logical transition?",
      choices: ["Likewise", "Eventually", "Consequently", "Specifically"],
      answer: "B",
      explanation: "【解析】本题考查时间类过渡词。前半句说"染料最初产生异常鲜艳的颜色"，后半句说"只洗几次后颜色就开始褪色"。\n步骤1：分析逻辑关系——描述了随时间推移发生的变化：开始鲜艳 → 最终褪色。\n步骤2：Eventually 表示"最终/久而久之"，描述时间推移后的结果，逻辑正确。\n步骤3：Likewise 表示"同样地"，用于并列类比，不符合。\n步骤4：Consequently 表示"因此"，强调因果关系，但此处主要是时间推移而非直接因果。\n步骤5：Specifically 表示"具体地"，用于细化说明，不符合。\n【方法】时间类过渡词：Initially...Eventually...（最初...最终...）是 SAT 阅读语法中的常见搭配。看到描述过程、变化、发展的时间线时，用 eventually 表示最终结果。"
    },
    {
      id: "w-trn-004", section: "writing", topic: "transitions", difficulty: "medium",
      type: "multiple_choice",
      question: "Researchers initially found that the new alloy was extremely brittle. ___, by adjusting the cooling process, they were able to make it both strong and flexible. Which choice completes the text with the most logical transition?",
      choices: ["Furthermore", "Consequently", "However", "Similarly"],
      answer: "C",
      explanation: "【解析】本题考查转折过渡词。前半句说"新合金极其脆"（问题），后半句说"通过调整冷却工艺使其既坚固又柔韧"（解决方案）。\n步骤1：分析逻辑关系——从"有问题"到"解决了"，形成转折：尽管有缺陷，但通过方法克服了。\n步骤2：However 表示转折，正确。\n步骤3：Furthermore 表示递进，不符合。\n步骤4：Consequently 表示因果（前因后果），但此处后半句不是前半句的直接结果，而是通过额外努力实现的。\n步骤5：Similarly 表示相似，不符合。\n【方法】问题→解决方案的结构通常用转折词连接，因为解决方案克服了问题所描述的负面状态。常见搭配：X was difficult. However, by doing Y, Z succeeded."
    },
    {
      id: "w-trn-005", section: "writing", topic: "transitions", difficulty: "hard",
      type: "multiple_choice",
      question: "The committee's first proposal failed to gain support. The members revised the budget, narrowed the scope, and added a public consultation phase. ___, the revised proposal passed unanimously. Which choice completes the text with the most logical transition?",
      choices: ["Nevertheless", "As a result", "For example", "On the other hand"],
      answer: "B",
      explanation: "【解析】本题考查因果过渡词。前两句描述了委员会采取的改进措施（修订预算、缩小范围、增加公众咨询），最后一句描述了结果（修订方案全票通过）。\n步骤1：分析逻辑关系——前面的行动（因）导致了后面的结果（果），是因果关系。\n步骤2：As a result 表示"因此/结果是"，用于引出前文行动的直接结果，逻辑正确。\n步骤3：Nevertheless 表示转折，不符合。\n步骤4：For example 表示举例，不符合。\n步骤5：On the other hand 表示另一方面/对比，不符合。\n【方法】因果类过渡词的识别标志：前句描述行动/原因，后句描述结果/后果。常见表达：as a result, therefore, thus, consequently, for this reason。注意区分因果和转折：如果后句是前句的直接结果（好的或坏的），用因果；如果后句与前句相反或出乎意料，用转折。"
    },

    // ---------- Mixed (extra) ----------
    {
      id: "w-mix-001", section: "writing", topic: "form-structure", difficulty: "medium",
      type: "multiple_choice",
      question: "Which choice completes the text so it conforms to standard English?\n\nThe scientist's results were not only surprising ___ replicated by three independent labs the following year.",
      choices: ["but also", "and also", "but in addition", "however"],
      answer: "A",
      explanation: "【解析】本题考查关联词搭配。句子使用了"not only surprising"，根据英语语法规则，not only...but also... 是必须成对使用的关联词（correlative conjunctions）。\n步骤1：not only 后面必须跟 but also，构成并列结构。\n步骤2：and also 虽然意思相近，但不能与 not only 搭配。\n步骤3：but in addition 结构不正确。\n步骤4：however 表示转折，破坏并列结构。\n【方法】关联词搭配是 SAT 语法必考点，必须牢记以下固定搭配：\n• not only...but also...\n• either...or...\n• neither...nor...\n• both...and...\n• whether...or...\n解题技巧：看到 not only 直接找 but also，看到 neither 直接找 nor，看到 both 直接找 and。"
    },
    {
      id: "w-mix-002", section: "writing", topic: "boundaries", difficulty: "hard",
      type: "multiple_choice",
      question: "Which choice completes the text so it conforms to standard English?\n\nThe author's most famous novel ___ which was published in 1987 ___ remains in print today.",
      choices: [", , ", ", ;", ", ,", ", —"],
      answer: "C",
      explanation: "【解析】本题考查非限制性定语从句的标点。"which was published in 1987" 是非限制性定语从句，需要用成对的逗号前后隔开。\n步骤1：非限制性定语从句提供额外信息，去掉后主句仍然完整，必须用逗号隔开。\n步骤2：前面已有逗号在 novel 后，后面也需要逗号来闭合这个从句。\n步骤3：正确格式是：名词, which..., 动词。两个逗号必须成对出现。\n步骤4：分号/破折号不能与前面对称的逗号搭配。\n【方法】判断是否需要逗号的技巧：① 用 which/who/where 引导的从句通常是定语从句；② 如果先行词是特指的唯一事物（如"作者最著名的小说"），通常是非限制性，需要逗号；③ 如果去掉从句后主句意思仍然清楚完整，就是非限制性，需要逗号。成对原则：逗号(,), 破折号(—), 括号() 都必须成对出现。"
    },
  ],

  // ============================ READING ============================
  // Each passage is an ORIGINAL fictional text written for this app.
  reading: [
    // ---------- Passage 1: Literary Fiction ----------
    {
      id: "r-lit-001",
      section: "reading",
      topic: "literary-fiction",
      difficulty: "medium",
      type: "multiple_choice",
      passage: "The following text is from a recent short story. Aniyah, a botanist, has just returned from a year of fieldwork.\n\nAniyah set the suitcase down by the kitchen door and listened. The apartment was very quiet, and the quiet had a quality she had forgotten: not emptiness but a kind of patient waiting, like a room expecting its inhabitant to remember what each object was for. The bread board was where she had left it. The blue mug, however, had migrated from the second shelf to the first, and seeing it there gave her an unexpected lift, as if the kitchen had paid her the small compliment of noticing her absence.",
      question: "Which choice best describes the main purpose of the text?",
      choices: [
        "To explain why Aniyah moved out of the apartment.",
        "To depict Aniyah's quiet, attentive reunion with her familiar space.",
        "To describe a conflict between Aniyah and a roommate.",
        "To argue that long absences improve one's appreciation of objects."
      ],
      answer: "B",
      explanation: "【解析】本题考查文章主旨/写作目的。\n步骤1：通读全文，把握核心内容。文章描述 Aniyah 回到公寓后，注意到公寓的安静、面包板的位置、蓝杯子的移动等细节。\n步骤2：分析写作基调——描述性和反思性，没有争论（排除D），没有冲突（排除C），也没有解释搬家原因（排除A）。\n步骤3：B 选项"描绘 Aniyah 与她熟悉空间的安静、专注的重逢"准确概括了文章的主旨：通过细节描写展现人物与空间的重新连接。\n【方法】主旨题解题策略：① 忽略具体细节，抓住文章反复出现的核心主题；② 注意文章的开头和结尾，通常包含主旨线索；③ 排除过于具体（只涉及某一段）或过于宽泛（超出文章范围）的选项。本文开头"listened"和结尾"noticing her absence"都指向"重逢/回归"的主题。"
    },
    {
      id: "r-lit-002",
      section: "reading",
      topic: "literary-fiction",
      difficulty: "medium",
      type: "multiple_choice",
      passage: "The following text is from a recent short story. Aniyah, a botanist, has just returned from a year of fieldwork.\n\nAniyah set the suitcase down by the kitchen door and listened. The apartment was very quiet, and the quiet had a quality she had forgotten: not emptiness but a kind of patient waiting, like a room expecting its inhabitant to remember what each object was for. The bread board was where she had left it. The blue mug, however, had migrated from the second shelf to the first, and seeing it there gave her an unexpected lift, as if the kitchen had paid her the small compliment of noticing her absence.",
      question: "As used in the text, the word \"migrated\" most nearly means",
      choices: ["traveled long distances", "shifted positions", "vanished entirely", "evolved gradually"],
      answer: "B",
      explanation: "【解析】本题考查词汇在语境中的含义（Words in Context）。\n步骤1：定位原文——"The blue mug, however, had migrated from the second shelf to the first"，描述杯子从第二层架子移到了第一层。\n步骤2：分析语境——动作发生在同一厨房内，距离很短，只是位置变化。\n步骤3：排除法：A "长途跋涉" 过于夸张；C "完全消失" 与文意相反；D "逐渐进化" 不适用于杯子。\n步骤4：B "移动位置" 准确描述了在同一空间内的位置变化。\n【方法】词汇题解题策略：① 先读原句，理解上下文；② 用简单词替换目标词，看哪个选项最贴合；③ 排除过于夸张、过于狭隘或与文意相反的选项。注意：SAT 词汇题不考生僻含义，而是考词汇在具体语境中的合理引申。"
    },
    {
      id: "r-lit-003",
      section: "reading",
      topic: "literary-fiction",
      difficulty: "hard",
      type: "multiple_choice",
      passage: "The following text is from a recent short story. Aniyah, a botanist, has just returned from a year of fieldwork.\n\nAniyah set the suitcase down by the kitchen door and listened. The apartment was very quiet, and the quiet had a quality she had forgotten: not emptiness but a kind of patient waiting, like a room expecting its inhabitant to remember what each object was for. The bread board was where she had left it. The blue mug, however, had migrated from the second shelf to the first, and seeing it there gave her an unexpected lift, as if the kitchen had paid her the small compliment of noticing her absence.",
      question: "Based on the text, what can most reasonably be inferred about Aniyah's feelings on returning home?",
      choices: [
        "She regrets having spent a year away from the apartment.",
        "She is uneasy because objects have moved without her knowledge.",
        "She finds a quiet, welcome significance in small domestic details.",
        "She is determined to redesign the kitchen to suit her new habits."
      ],
      answer: "C",
      explanation: "【解析】本题考查推理判断（Inference）。\n步骤1：定位关键细节——"unexpected lift"（意外的振奋）、"as if the kitchen had paid her the small compliment"（仿佛厨房在恭维她）。\n步骤2：分析情感基调——这些描述都是正面的、温和的，表明 Aniyah 对这些小细节感到愉悦和安慰。\n步骤3：排除法：A "后悔离开" 无依据；B "不安" 与正面基调矛盾；D "决心重新设计厨房" 无依据。\n步骤4：C "在小的家庭细节中发现了安静而受欢迎的意义" 准确概括了她的情感。\n【方法】推理题解题策略：① 必须基于文本证据，不能凭常识臆测；② 找情感类关键词（lift, compliment, patient waiting）判断基调；③ 排除与文本基调矛盾的选项；④ 选择"最保守"的推断——只推断文本明确支持的，不过度解读。"
    },
    {
      id: "r-lit-004",
      section: "reading",
      topic: "literary-fiction",
      difficulty: "medium",
      type: "multiple_choice",
      passage: "The following text is from a recent short story. Aniyah, a botanist, has just returned from a year of fieldwork.\n\nAniyah set the suitcase down by the kitchen door and listened. The apartment was very quiet, and the quiet had a quality she had forgotten: not emptiness but a kind of patient waiting, like a room expecting its inhabitant to remember what each object was for. The bread board was where she had left it. The blue mug, however, had migrated from the second shelf to the first, and seeing it there gave her an unexpected lift, as if the kitchen had paid her the small compliment of noticing her absence.",
      question: "Which choice best describes the function of the simile \"like a room expecting its inhabitant to remember what each object was for\"?",
      choices: [
        "It introduces a flashback to Aniyah's childhood home.",
        "It characterizes the quiet as actively anticipatory rather than empty.",
        "It suggests that the apartment is in disrepair.",
        "It establishes a contrast with the noisy field site Aniyah just left."
      ],
      answer: "B",
      explanation: "【解析】本题考查修辞手法的作用（Text Structure）。\n步骤1：定位比喻——"like a room expecting its inhabitant to remember what each object was for"。\n步骤2：分析比喻的要素：本体是"quiet"（安静），喻体是"a room expecting..."（一个等待的房间）。\n步骤3：分析效果——将抽象的"安静"具象化为"有期待的等待"，赋予安静主动性和情感。\n步骤4：排除法：A "引入童年回忆" 无依据；C "暗示公寓失修" 与文意相反；D "与野外对比" 无依据。\n步骤5：B "将安静描绘为主动的期待而非空洞" 准确分析了比喻的功能。\n【方法】修辞手法题解题策略：① 识别修辞类型（明喻 like/as，暗喻 is，拟人，排比等）；② 分析本体和喻体/修辞对象；③ 判断修辞效果：是使抽象变具体？是增强情感？是强调某个特征？④ 排除只涉及字面意思或过度解读的选项。"
    },

    // ---------- Passage 2: Historical / Civic (fictional source) ----------
    {
      id: "r-hist-001",
      section: "reading",
      topic: "historical-civic",
      difficulty: "medium",
      type: "multiple_choice",
      passage: "The following text is adapted from an 1894 address delivered by Eulalia Brent, an advocate for municipal libraries in the fictional town of Hartshorn. (This is an original passage written for this app.)\n\nA library is not merely a chamber for books; it is a public bargain. The citizen who funds it expects, in return, neither favor nor entertainment but the steady, uninterested hospitality of knowledge. Other institutions promise to instruct only those who already belong. The library promises the stranger and the laborer the same patience it offers the clergyman. To withhold this hospitality on grounds of class or curriculum is to misunderstand the purpose of the project, which is not to elevate the few but to make the many less alone.",
      question: "Which choice best states the main idea of the text?",
      choices: [
        "Libraries are too expensive for small towns to maintain.",
        "Libraries should be reserved for scholars and the well-educated.",
        "A public library's value lies in offering knowledge equally to all citizens.",
        "Public institutions cannot succeed without favoring certain groups."
      ],
      answer: "C",
      explanation: "【解析】本题考查主旨大意（Central Idea）。\n步骤1：通读全文，找重复出现的核心概念。文中反复出现的关键词：public bargain（公共契约）、hospitality of knowledge（知识的款待）、same patience（同样的耐心）、not to elevate the few but to make the many less alone（不是抬高少数人，而是让多数人不再孤单）。\n步骤2：分析作者立场——Brent 强调图书馆对所有人一视同仁，反对按阶级或课程限制访问。\n步骤3：排除法：A "图书馆维护太贵" 无依据且与主旨矛盾；B "图书馆应保留给学者" 与作者立场完全相反；D "公共机构必须偏袒某些群体" 与主旨矛盾。\n步骤4：C "公共图书馆的价值在于向所有公民平等提供知识" 准确概括了全文主旨。\n【方法】主旨题解题策略：① 找重复出现的关键词和概念；② 注意作者的态度词（支持/反对/批判）；③ 排除与作者立场相反的选项；④ 选择覆盖面最广、最概括的选项。历史/公民类文章通常有明确的论点，注意演讲者的修辞手法（重复、对比、排比）。"
    },
    {
      id: "r-hist-002",
      section: "reading",
      topic: "historical-civic",
      difficulty: "medium",
      type: "multiple_choice",
      passage: "The following text is adapted from an 1894 address delivered by Eulalia Brent, an advocate for municipal libraries in the fictional town of Hartshorn. (This is an original passage written for this app.)\n\nA library is not merely a chamber for books; it is a public bargain. The citizen who funds it expects, in return, neither favor nor entertainment but the steady, uninterested hospitality of knowledge. Other institutions promise to instruct only those who already belong. The library promises the stranger and the laborer the same patience it offers the clergyman. To withhold this hospitality on grounds of class or curriculum is to misunderstand the purpose of the project, which is not to elevate the few but to make the many less alone.",
      question: "As used in the text, the word \"uninterested\" most nearly means",
      choices: ["bored or indifferent", "not seeking personal gain", "lacking expertise", "poorly funded"],
      answer: "B",
      explanation: "【解析】本题考查词汇在语境中的含义。\n步骤1：定位原文——"neither favor nor entertainment but the steady, uninterested hospitality of knowledge"。\n步骤2：分析结构——作者用"neither...nor...but..."结构，将 uninterested hospitality 与 favor（偏袒）和 entertainment（娱乐）对比。\n步骤3：推断词义——如果 hospitality 是"uninterested"的，且与"favor"（偏袒、谋求个人利益）相对，那么 uninterested 应表示"不谋私利的、公正的"。\n步骤4：排除法：A "无聊或冷漠" 是日常含义，但在此语境中 hospitality（款待）不能是"无聊的"；C "缺乏专业知识" 无依据；D "资金不足" 无依据。\n步骤5：B "不谋求个人利益" 准确反映了与 favor 的对比关系。\n【方法】词汇题在语境中的解题策略：① 找对比/并列结构（neither...nor...but, rather than, instead of）；② 利用反义词推断词义；③ 注意 SAT 常考词汇的学术含义与日常含义的区别（如 uninterested 在此不是"不感兴趣"而是"公正无私"）。"
    },
    {
      id: "r-hist-003",
      section: "reading",
      topic: "historical-civic",
      difficulty: "hard",
      type: "multiple_choice",
      passage: "The following text is adapted from an 1894 address delivered by Eulalia Brent, an advocate for municipal libraries in the fictional town of Hartshorn. (This is an original passage written for this app.)\n\nA library is not merely a chamber for books; it is a public bargain. The citizen who funds it expects, in return, neither favor nor entertainment but the steady, uninterested hospitality of knowledge. Other institutions promise to instruct only those who already belong. The library promises the stranger and the laborer the same patience it offers the clergyman. To withhold this hospitality on grounds of class or curriculum is to misunderstand the purpose of the project, which is not to elevate the few but to make the many less alone.",
      question: "Which choice best describes the function of the final sentence in the text?",
      choices: [
        "It introduces a new policy proposal for limiting library access.",
        "It illustrates the difficulty of funding public institutions.",
        "It restates the central claim and gives the library's purpose a social dimension.",
        "It concedes that critics of the library may have valid concerns."
      ],
      answer: "C",
      explanation: "【解析】本题考查句子的功能/作用（Function）。\n步骤1：定位末句——"which is not to elevate the few but to make the many less alone"。\n步骤2：分析结构——以 which 引导的非限制性定语从句，修饰"the purpose of the project"，对前文论点进行补充和升华。\n步骤3：分析内容——前半"not to elevate the few"重申了反对精英主义的核心论点，后半"make the many less alone"将论点从教育层面提升到社会层面。\n步骤4：排除法：A "提出限制访问的新政策" 与文意相反；B "说明资助公共机构的困难" 无依据；D "承认批评者可能有道理" 无依据。\n步骤5：C "重述核心论点并赋予图书馆目的以社会维度" 准确分析了末句的双重功能。\n【方法】句子功能题解题策略：① 看句子在段落中的位置（开头引入/中间过渡/结尾总结）；② 分析句子与前文的关系（重申/转折/递进/例证/因果）；③ 注意修辞功能：是否总结了前文？是否引入了新的角度？是否强化了论点？末句通常有总结+升华的功能。"
    },
    {
      id: "r-hist-004",
      section: "reading",
      topic: "historical-civic",
      difficulty: "medium",
      type: "multiple_choice",
      passage: "The following text is adapted from an 1894 address delivered by Eulalia Brent, an advocate for municipal libraries in the fictional town of Hartshorn. (This is an original passage written for this app.)\n\nA library is not merely a chamber for books; it is a public bargain. The citizen who funds it expects, in return, neither favor nor entertainment but the steady, uninterested hospitality of knowledge. Other institutions promise to instruct only those who already belong. The library promises the stranger and the laborer the same patience it offers the clergyman. To withhold this hospitality on grounds of class or curriculum is to misunderstand the purpose of the project, which is not to elevate the few but to make the many less alone.",
      question: "Based on the text, which statement would Brent most likely agree with?",
      choices: [
        "Library funding should depend on visitors' social standing.",
        "Libraries do their best work when they restrict admission to scholars.",
        "A library succeeds when it treats every reader with the same patience.",
        "Books are useful only when read inside an academic setting."
      ],
      answer: "C",
      explanation: "【解析】本题考查作者观点推断（Author's Claim）。\n步骤1：定位关键句——"The library promises the stranger and the laborer the same patience it offers the clergyman" 和 "To withhold this hospitality on grounds of class... is to misunderstand the purpose"。\n步骤2：分析作者立场——Brent 认为图书馆应该对所有人（陌生人、工人、牧师）一视同仁。\n步骤3：排除法：A "资金应取决于社会地位" 与作者立场相反；B "限制在学者中效果最好" 与作者立场相反；D "书只有在学校才有用" 无依据且与主旨矛盾。\n步骤4：C "图书馆成功在于对每个读者给予同样的耐心" 直接对应原文"same patience"。\n【方法】作者观点题的解题策略：① 找直接引述作者观点的句子（通常有评价性词汇：should, must, it is...to, the purpose is）；② 注意极端选项（only, never, always）通常错误；③ 选择与文本证据最直接对应的选项，避免过度推断。"
    },

    // ---------- Passage 3: Science Explanatory ----------
    {
      id: "r-sci-001",
      section: "reading",
      topic: "science",
      difficulty: "medium",
      type: "multiple_choice",
      passage: "Tardigrades — microscopic animals sometimes called 'water bears' — can survive extreme dehydration by entering a dormant state called anhydrobiosis. In a recent study (fictional, for this example), researchers exposed two groups of tardigrades to a slow drying process. Group A was supplied with extra trehalose, a sugar known to stabilize cell membranes; Group B received no supplement. After several days of dehydration and a rehydration step, 88 percent of Group A revived, compared with 51 percent of Group B.",
      question: "Which choice best states the main finding of the study?",
      choices: [
        "Tardigrades cannot survive any form of dehydration.",
        "Adding trehalose substantially improved tardigrade survival during dehydration.",
        "Slow drying is always more harmful than rapid drying.",
        "Group B tardigrades were healthier overall than Group A tardigrades."
      ],
      answer: "B",
      explanation: "【解析】本题考查文章主旨/研究发现。\n步骤1：定位实验结果——"88 percent of Group A revived, compared with 51 percent of Group B"。\n步骤2：分析变量——两组的唯一区别是 Group A 有 trehalose（海藻糖），Group B 没有。\n步骤3：分析结果——有海藻糖的组存活率（88%）显著高于没有海藻糖的组（51%），说明海藻糖提高了存活率。\n步骤4：排除法：A "水熊虫无法在任何脱水形式下存活" 与文意相反（两组都有存活）；C "慢速干燥总是比快速干燥更有害" 文中未比较快慢干燥；D "B组比A组更健康" 与数据矛盾。\n步骤5：B "添加海藻糖显著提高了水熊虫在脱水过程中的存活率" 准确概括了实验发现。\n【方法】科学类文章主旨题解题策略：① 找实验设计（变量、对照组、实验组）；② 找数据结果（数字对比是关键）；③ 排除与数据矛盾的选项；④ 选择只基于文本证据、不添加外部假设的选项。注意：科学文章中的"significantly""substantially"等词通常基于数据差异的大小来判断。"
    },
    {
      id: "r-sci-002",
      section: "reading",
      topic: "science",
      difficulty: "medium",
      type: "multiple_choice",
      passage: "Tardigrades — microscopic animals sometimes called 'water bears' — can survive extreme dehydration by entering a dormant state called anhydrobiosis. In a recent study (fictional, for this example), researchers exposed two groups of tardigrades to a slow drying process. Group A was supplied with extra trehalose, a sugar known to stabilize cell membranes; Group B received no supplement. After several days of dehydration and a rehydration step, 88 percent of Group A revived, compared with 51 percent of Group B.",
      question: "Based on the text, what is the most likely reason the researchers gave trehalose to Group A?",
      choices: [
        "To make the tardigrades grow larger before drying.",
        "To test whether trehalose could help stabilize cell membranes during dehydration.",
        "To attract predators that feed on tardigrades.",
        "To increase the amount of water in the tardigrades' tissues."
      ],
      answer: "B",
      explanation: "【解析】本题考查实验设计的目的推断。\n步骤1：定位关键信息——"Group A was supplied with extra trehalose, a sugar known to stabilize cell membranes"。\n步骤2：分析实验设计——研究人员给 A 组添加海藻糖，因为海藻糖"已知能稳定细胞膜"。实验的目的是测试这一已知特性在脱水环境下的保护作用。\n步骤3：排除法：A "让水熊虫在干燥前长得更大" 无依据；C "吸引捕食者" 荒谬；D "增加组织含水量" 与脱水实验目的矛盾。\n步骤4：B "测试海藻糖是否能在脱水过程中帮助稳定细胞膜" 准确推断出实验目的。\n【方法】实验目的推断题解题策略：① 找实验处理的依据（通常文中会说明"known to...""believed to...""hypothesized to..."）；② 区分"已知事实"和"实验要验证的假设"；③ 实验目的是验证已知特性在特定条件下的效果。注意：科学类文章中的实验通常基于一个既有理论或观察，实验目的是检验其在特定情境下的适用性。"
    },
    {
      id: "r-sci-003",
      section: "reading",
      topic: "science",
      difficulty: "hard",
      type: "multiple_choice",
      passage: "Tardigrades — microscopic animals sometimes called 'water bears' — can survive extreme dehydration by entering a dormant state called anhydrobiosis. In a recent study (fictional, for this example), researchers exposed two groups of tardigrades to a slow drying process. Group A was supplied with extra trehalose, a sugar known to stabilize cell membranes; Group B received no supplement. After several days of dehydration and a rehydration step, 88 percent of Group A revived, compared with 51 percent of Group B.",
      question: "Which finding, if true, would most strongly support the hypothesis that trehalose helps tardigrades survive dehydration?",
      choices: [
        "Tardigrades produce trehalose naturally before entering anhydrobiosis.",
        "Trehalose levels in tardigrades have no relation to survival rates.",
        "Group B tardigrades were larger than Group A tardigrades.",
        "Tardigrades can survive in space for limited periods."
      ],
      answer: "A",
      explanation: "【解析】本题考查支持假设的证据判断。\n步骤1：明确假设——海藻糖帮助水熊虫在脱水过程中存活。\n步骤2：分析选项：A "水熊虫在进入无水生物状态前自然产生海藻糖"——如果生物自身在脱水前就产生海藻糖，这说明海藻糖是生物自然防御机制的一部分，强烈支持其保护作用。\n步骤3：排除法：B "海藻糖水平与存活率无关" 直接反驳假设；C "B组比A组大" 与海藻糖的作用无关；D "水熊虫可以在太空中存活有限时间" 与海藻糖假设无关。\n【方法】支持假设题（Support the Hypothesis）解题策略：① 先明确假设的核心主张；② 找能直接加强核心因果关系的证据；③ 最强支持通常是"生物自身就具备该机制"或"该因素与结果有正相关"；④ 排除削弱项和无关项。注意：科学类题目中，"如果X在自然状态下就发生"是最强的支持证据之一，因为它排除了人工干预的干扰。"
    },
    {
      id: "r-sci-004",
      section: "reading",
      topic: "science",
      difficulty: "medium",
      type: "multiple_choice",
      passage: "Tardigrades — microscopic animals sometimes called 'water bears' — can survive extreme dehydration by entering a dormant state called anhydrobiosis. In a recent study (fictional, for this example), researchers exposed two groups of tardigrades to a slow drying process. Group A was supplied with extra trehalose, a sugar known to stabilize cell membranes; Group B received no supplement. After several days of dehydration and a rehydration step, 88 percent of Group A revived, compared with 51 percent of Group B.",
      question: "Which choice best describes the overall structure of the text?",
      choices: [
        "It rejects a popular theory about tardigrades.",
        "It describes a phenomenon, then summarizes a study and its result.",
        "It compares tardigrades to other dehydration-resistant animals.",
        "It outlines a proposal for future tardigrade research."
      ],
      answer: "B",
      explanation: "【解析】本题考查文章结构（Text Structure）。\n步骤1：分析段落结构：\n  第1句：介绍背景——水熊虫通过无水生物状态在极端脱水下存活。\n  第2-3句：描述实验设计——两组、海藻糖处理、干燥过程。\n  第4句：报告结果——88% vs 51% 的存活率。\n步骤2：总结结构——背景介绍 → 实验设计 → 结果报告。\n步骤3：排除法：A "反驳一个关于水熊虫的流行理论" 文中没有反驳；C "将水熊虫与其他脱水抗性动物比较" 文中没有比较；D "概述未来研究提案" 文中没有提案。\n步骤4：B "描述一种现象，然后总结一项研究及其结果" 准确概括了文章结构。\n【方法】结构题解题策略：① 快速浏览每句话的功能（是背景？实验设计？结果？结论？）；② 注意标志性词汇："In a recent study"（引出实验）、"researchers exposed..."（实验方法）、"After..."（结果）；③ 排除只涉及局部内容的选项，选择概括全文结构的选项。科学说明文的常见结构：背景→假设→方法→结果→结论。"
    },

    // ---------- Passage 4: Social Science ----------
    {
      id: "r-soc-001",
      section: "reading",
      topic: "social-science",
      difficulty: "medium",
      type: "multiple_choice",
      passage: "A 2024 city-level survey (fictional, for this example) asked residents how often they visited their nearest park. Respondents who lived within a five-minute walk reported visiting on average 9 times per month. Those who lived between five and fifteen minutes away reported an average of 3 times per month, and those farther than fifteen minutes reported less than 1 visit per month. The survey controlled for age, income, and household size.",
      question: "Which choice best describes the main idea of the text?",
      choices: [
        "Park visits are unrelated to where people live.",
        "Proximity to a park is strongly associated with how often residents visit it.",
        "Most respondents lived farther than fifteen minutes from any park.",
        "Older residents visited parks more often than younger residents."
      ],
      answer: "B",
      explanation: "【解析】本题考查主旨大意。\n步骤1：定位数据——5分钟步行距离：9次/月；5-15分钟：3次/月；超过15分钟：少于1次/月。\n步骤2：分析数据趋势——距离越近，访问频率越高，呈明显正相关。\n步骤3：排除法：A "公园访问与居住地无关" 与数据直接矛盾；C "大多数受访者住得离公园超过15分钟" 无依据；D "老年人比年轻人更常去公园" 文中未比较年龄。\n步骤4：B "公园 proximity（邻近性）与居民访问频率强烈相关" 准确概括了数据趋势。\n【方法】数据类文章主旨题解题策略：① 找出数据的趋势（上升/下降/波动/稳定）；② 注意控制变量——文中提到"controlled for age, income, and household size"，说明这些变量已被排除，距离是主导因素；③ 选择只基于数据、不添加外部假设的选项。"
    },
    {
      id: "r-soc-002",
      section: "reading",
      topic: "social-science",
      difficulty: "medium",
      type: "multiple_choice",
      passage: "A 2024 city-level survey (fictional, for this example) asked residents how often they visited their nearest park. Respondents who lived within a five-minute walk reported visiting on average 9 times per month. Those who lived between five and fifteen minutes away reported an average of 3 times per month, and those farther than fifteen minutes reported less than 1 visit per month. The survey controlled for age, income, and household size.",
      question: "Why does the text mention that the survey controlled for age, income, and household size?",
      choices: [
        "To suggest that these factors had no effect on park use.",
        "To indicate that the association between distance and visits is not explained by those variables.",
        "To argue that older residents tend to visit parks less.",
        "To recommend that future surveys ignore those variables."
      ],
      answer: "B",
      explanation: "【解析】本题考查实验设计中"控制变量"的作用。\n步骤1：理解"controlled for"的含义——在统计分析中排除某些变量的影响，确保观察到的差异不是由这些因素造成的。\n步骤2：文中控制了 age（年龄）、income（收入）、household size（家庭规模）三个变量。\n步骤3：分析目的——如果不控制这些变量，可能会有人认为"收入高的人住得近且去公园多"或"大家庭需要去公园更多"。控制了这些因素后，距离与访问频率的关系更加可信。\n步骤4：排除法：A "暗示这些因素对公园使用无影响" 错误，控制变量不等于说它们无影响，而是排除它们作为干扰因素；C "论证老年人去公园更少" 无依据；D "建议未来调查忽略这些变量" 与文意相反。\n步骤5：B "表明距离与访问之间的关联不能用这些变量来解释" 准确说明了控制变量的作用。\n【方法】"控制变量"类题目解题策略：① 控制变量的目的是排除其他可能的解释；② 控制变量后，如果结果仍然成立，说明自变量（距离）与因变量（访问频率）的关系更可靠；③ 常见干扰项：说控制变量"无效""无影响"或"应该忽略"都是错误的。"
    },
    {
      id: "r-soc-003",
      section: "reading",
      topic: "social-science",
      difficulty: "hard",
      type: "multiple_choice",
      passage: "A 2024 city-level survey (fictional, for this example) asked residents how often they visited their nearest park. Respondents who lived within a five-minute walk reported visiting on average 9 times per month. Those who lived between five and fifteen minutes away reported an average of 3 times per month, and those farther than fifteen minutes reported less than 1 visit per month. The survey controlled for age, income, and household size.",
      question: "Which conclusion is best supported by the survey's findings?",
      choices: [
        "Adding more parks to underserved neighborhoods could increase park usage in those areas.",
        "Park usage in the city is uniformly high regardless of neighborhood.",
        "Most parks in the city are within a five-minute walk for everyone.",
        "Residents farther than fifteen minutes from a park dislike parks in general."
      ],
      answer: "A",
      explanation: "【解析】本题考查基于数据的合理推断。\n步骤1：数据趋势——距离越近，访问频率越高（5分钟:9次 → 5-15分钟:3次 → 超过15分钟:<1次）。\n步骤2：分析选项：A "在欠服务社区增加公园可能提高这些地区的公园使用率"——基于"距离越近访问越多"的趋势，增加公园数量可以缩短居民与公园的距离，合理推断使用率会上升。\n步骤3：排除法：B "无论社区如何，城市公园使用率都很高" 与数据矛盾（远距离地区<1次/月）；C "大多数公园都在步行5分钟内" 无依据；D "住得超过15分钟的人普遍不喜欢公园" 过度推断，数据中只说明他们访问少，不等于"不喜欢"。\n【方法】数据推断题解题策略：① 基于数据趋势做合理延伸，不添加外部假设；② "合理推断"的边界：可以推断数据支持的趋势会继续，但不能推断数据未涉及的因果关系或主观态度；③ 排除"过度推断"（如把"访问少"推断为"不喜欢"）和"与数据矛盾"的选项。"
    },
  ]
};

// Helpful flat list and by-section helpers used by the rest of the app.
const ALL_QUESTIONS = [
  ...QUESTION_BANK.math,
  ...QUESTION_BANK.writing,
  ...QUESTION_BANK.reading,
];

function questionsBySection(section) {
  return QUESTION_BANK[section] || [];
}

function questionById(id) {
  return ALL_QUESTIONS.find(q => q.id === id) || null;
}

// Expose to global so non-module scripts can use them.
window.QUESTION_BANK = QUESTION_BANK;
window.ALL_QUESTIONS = ALL_QUESTIONS;
window.questionsBySection = questionsBySection;
window.questionById = questionById;
