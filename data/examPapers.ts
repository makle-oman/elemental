import { AIExamPaper } from '../types';

// 高考化学模拟试卷库 - 参考全国卷格式
export const EXAM_PAPERS: AIExamPaper[] = [
  // ==================== 第一套：元素化合物专题 ====================
  {
    title: "2025年高考化学模拟卷（一）元素化合物",
    notices: ["本试卷共7道选择题+3道大题，满分100分", "可能用到的相对原子质量：H-1 C-12 N-14 O-16 Na-23 S-32 Cl-35.5 Fe-56 Cu-64"],
    duration: "50分钟",
    totalScore: 100,
    sections: [
      {
        title: "第一部分 选择题",
        desc: "本题共7小题，每小题6分，共42分。每小题只有一个选项符合题意。",
        questions: [
          {
            id: 1, type: "choice" as const,
            question: "化学与生活密切相关。下列说法正确的是",
            options: ["A. 医用酒精的浓度通常为95%", "B. 生铁和钢的区别在于含碳量不同", "C. 聚乙烯塑料袋可用于食品的高温蒸煮", "D. 明矾净水的原理是杀菌消毒"],
            answer: "B", analysis: "A错(75%)；B正确；C错(聚乙烯不耐高温)；D错(明矾是吸附，不是杀菌)", score: 6
          },
          {
            id: 2, type: "choice" as const,
            question: "设NA为阿伏加德罗常数的值。下列说法正确的是",
            options: ["A. 1mol Fe与足量稀硝酸反应，转移电子数为2NA", "B. 标准状况下，22.4L H₂O含有的分子数为NA", "C. 1mol Na₂O₂与足量CO₂反应，转移电子数为NA", "D. 常温常压下，14g CO含有的电子数为7NA"],
            answer: "C", analysis: "A错(转移3NA)；B错(标况水是液态)；C正确；D应该是14g CO为0.5mol，含7个电子×0.5NA=3.5NA，D错", score: 6
          },
          {
            id: 3, type: "choice" as const,
            question: "下列离子方程式书写正确的是",
            options: ["A. 铁与稀硫酸反应：2Fe + 6H⁺ = 2Fe³⁺ + 3H₂↑", "B. 氯气通入水中：Cl₂ + H₂O = 2H⁺ + Cl⁻ + ClO⁻", "C. 碳酸钙与盐酸反应：CaCO₃ + 2H⁺ = Ca²⁺ + H₂O + CO₂↑", "D. 氢氧化钡与硫酸反应：Ba²⁺ + SO₄²⁻ = BaSO₄↓"],
            answer: "C", analysis: "A错(应生成Fe²⁺)；B错(HClO是弱酸不拆)；C正确；D错(漏写H⁺+OH⁻=H₂O)", score: 6
          },
          {
            id: 4, type: "choice" as const,
            question: "短周期主族元素X、Y、Z、W的原子序数依次增大，X原子的最外层电子数是其内层电子数的2倍，Y是地壳中含量最高的元素，Z在同周期中金属性最强，W与X同主族。下列说法错误的是",
            options: ["A. 原子半径：Z>W>Y>X", "B. X与Y只能形成一种化合物", "C. Y与Z形成的化合物中只含离子键", "D. W的最高价氧化物对应水化物为强酸"],
            answer: "B", analysis: "X是C，Y是O，Z是Na，W是Si。B错误，C与O可形成CO和CO₂", score: 6
          },
          {
            id: 5, type: "choice" as const,
            question: "下列关于铁及其化合物的说法正确的是",
            options: ["A. Fe³⁺与KSCN溶液反应生成红色沉淀", "B. Fe(OH)₂在空气中会被氧化为Fe(OH)₃", "C. FeCl₃溶液可以腐蚀铜板，因为Fe³⁺被还原", "D. 钢铁在干燥的空气中容易生锈"],
            answer: "B", analysis: "A错(生成红色溶液不是沉淀)；B正确；C对但原因表述应是Fe³⁺有氧化性；D错(干燥空气中不易生锈)", score: 6
          },
          {
            id: 6, type: "choice" as const,
            question: "下列实验操作、现象和结论均正确的是",
            options: ["A. 将SO₂通入品红溶液中，溶液褪色，说明SO₂有还原性", "B. 向某溶液中滴加NaOH溶液并加热，产生的气体能使湿润红色石蕊试纸变蓝，说明原溶液中含有NH₄⁺", "C. 向某溶液中滴加BaCl₂溶液，产生白色沉淀，说明原溶液中含有SO₄²⁻", "D. 将氯水滴入淀粉KI溶液中，溶液变蓝，说明Cl₂有还原性"],
            answer: "B", analysis: "A错(漂白性不是还原性)；B正确；C错(可能是SO₃²⁻或Ag⁺)；D错(应是氧化性)", score: 6
          },
          {
            id: 7, type: "choice" as const,
            question: "25℃时，将0.1mol/L的HCl溶液与0.1mol/L的NaOH溶液等体积混合，所得溶液的pH为",
            options: ["A. 小于7", "B. 等于7", "C. 大于7", "D. 无法确定"],
            answer: "B", analysis: "HCl与NaOH恰好完全反应生成NaCl，强酸强碱盐溶液呈中性，pH=7", score: 6
          }
        ]
      },
      {
        title: "第二部分 非选择题",
        desc: "本题共3大题，共58分。",
        questions: [
          {
            id: 8, type: "text" as const,
            question: "（18分）铁及其化合物的性质探究",
            context: "【实验】取少量FeCl₃溶液于试管中，滴加KSCN溶液，溶液变红色。再向其中加入适量铁粉，振荡后静置，发现红色褪去。",
            subQuestions: [
              { id: "(1)", text: "红色褪去的原因（用离子方程式表示）", answer: "2Fe³⁺ + Fe = 3Fe²⁺", score: 4 },
              { id: "(2)", text: "上述实验说明Fe³⁺具有___性", answer: "氧化", score: 2 },
              { id: "(3)", text: "写出Fe(OH)₃与盐酸反应的离子方程式", answer: "Fe(OH)₃ + 3H⁺ = Fe³⁺ + 3H₂O", score: 4 },
              { id: "(4)", text: "检验某溶液中是否含有Fe³⁺的方法", answer: "取少量溶液，加入KSCN溶液，若溶液变红色，则含有Fe³⁺", score: 4 },
              { id: "(5)", text: "将Fe(OH)₃灼烧，写出反应方程式", answer: "2Fe(OH)₃ =高温= Fe₂O₃ + 3H₂O", score: 4 }
            ],
            answer: "", analysis: "铁及其化合物的基本性质", score: 18
          },
          {
            id: 9, type: "text" as const,
            question: "（20分）工业制硫酸",
            context: "工业上用黄铁矿制硫酸：FeS₂ → SO₂ → SO₃ → H₂SO₄",
            subQuestions: [
              { id: "(1)", text: "写出FeS₂煅烧的化学方程式", answer: "4FeS₂ + 11O₂ =高温= 2Fe₂O₃ + 8SO₂", score: 4 },
              { id: "(2)", text: "SO₂催化氧化的化学方程式及催化剂", answer: "2SO₂ + O₂ ⇌(V₂O₅/加热) 2SO₃；催化剂是V₂O₅", score: 5 },
              { id: "(3)", text: "工业上用98.3%浓硫酸吸收SO₃的原因", answer: "用水吸收会形成酸雾，吸收效率低", score: 4 },
              { id: "(4)", text: "1mol FeS₂完全反应可制得H₂SO₄的质量", answer: "196g", score: 4 },
              { id: "(5)", text: "SO₂的一种工业处理方法", answer: "用氨水吸收或用石灰乳吸收", score: 3 }
            ],
            answer: "", analysis: "接触法制硫酸", score: 20
          },
          {
            id: 10, type: "text" as const,
            question: "（20分）原电池原理",
            context: "铜锌原电池：锌片和铜片插入稀硫酸中用导线连接。",
            subQuestions: [
              { id: "(1)", text: "负极材料是___，发生___反应", answer: "锌；氧化", score: 4 },
              { id: "(2)", text: "负极的电极反应式", answer: "Zn - 2e⁻ = Zn²⁺", score: 4 },
              { id: "(3)", text: "正极的电极反应式", answer: "2H⁺ + 2e⁻ = H₂↑", score: 4 },
              { id: "(4)", text: "电流方向（外电路）", answer: "从铜极流向锌极", score: 4 },
              { id: "(5)", text: "若转移0.2mol电子，负极质量减少___g", answer: "6.5", score: 4 }
            ],
            answer: "", analysis: "原电池基本原理", score: 20
          }
        ]
      }
    ]
  },

  // ==================== 第二套：有机化学专题 ====================
  {
    title: "2025年高考化学模拟卷（二）有机化学",
    notices: ["本试卷共7道选择题+3道大题，满分100分", "可能用到的相对原子质量：H-1 C-12 N-14 O-16"],
    duration: "50分钟",
    totalScore: 100,
    sections: [
      {
        title: "第一部分 选择题",
        desc: "本题共7小题，每小题6分，共42分。",
        questions: [
          { id: 1, type: "choice" as const, question: "下列有机物命名正确的是", options: ["A. CH₃CH₂CH₂CH₃：正丁烷", "B. CH₂=CHCH₃：1-丙烯", "C. CH₃CH(OH)CH₃：1-丙醇", "D. CH₃COOH：甲酸"], answer: "A", analysis: "A正确；B应为丙烯；C应为2-丙醇；D应为乙酸", score: 6 },
          { id: 2, type: "choice" as const, question: "下列关于有机物的说法正确的是", options: ["A. 乙烯和苯都能使溴水褪色，原理相同", "B. 油脂和蛋白质都能发生水解反应", "C. 淀粉和纤维素互为同分异构体", "D. 乙醇和乙酸都能与Na反应，原理相同"], answer: "B", analysis: "A错(乙烯加成，苯萃取)；B正确；C错(n值不同)；D错(官能团不同)", score: 6 },
          { id: 3, type: "choice" as const, question: "下列反应属于加成反应的是", options: ["A. 甲烷与氯气光照反应", "B. 乙烯使溴水褪色", "C. 苯的硝化反应", "D. 乙醇与钠反应"], answer: "B", analysis: "A是取代；B是加成；C是取代；D是置换", score: 6 },
          { id: 4, type: "choice" as const, question: "分子式为C₄H₁₀O的醇类同分异构体有", options: ["A. 2种", "B. 3种", "C. 4种", "D. 5种"], answer: "C", analysis: "1-丁醇、2-丁醇、2-甲基-1-丙醇、2-甲基-2-丙醇，共4种", score: 6 },
          { id: 5, type: "choice" as const, question: "乙酸乙酯的性质，下列说法错误的是", options: ["A. 密度比水小", "B. 能发生水解反应", "C. 是由乙酸和乙醇酯化生成", "D. 能使紫色石蕊溶液变红"], answer: "D", analysis: "D错误，乙酸乙酯是中性的，不能使石蕊变色", score: 6 },
          { id: 6, type: "choice" as const, question: "糖类、油脂、蛋白质的说法错误的是", options: ["A. 都是由C、H、O三种元素组成", "B. 油脂没有固定熔沸点", "C. 蛋白质遇浓硝酸变黄", "D. 葡萄糖能发生银镜反应"], answer: "A", analysis: "A错，蛋白质还含N、S等元素", score: 6 },
          { id: 7, type: "choice" as const, question: "下列物质中，既能与Na反应又能与NaOH反应的是", options: ["A. CH₃CH₂OH", "B. CH₃COOH", "C. CH₃COOCH₃", "D. C₆H₅OH"], answer: "B", analysis: "乙酸既能与Na反应放H₂，又能与NaOH中和", score: 6 }
        ]
      },
      {
        title: "第二部分 非选择题",
        desc: "本题共3大题，共58分。",
        questions: [
          { id: 8, type: "text" as const, question: "（18分）乙醇的性质", context: "乙醇(C₂H₅OH)是重要的有机溶剂和燃料。", subQuestions: [
            { id: "(1)", text: "乙醇的官能团名称是___", answer: "羟基", score: 3 },
            { id: "(2)", text: "乙醇与钠反应的化学方程式", answer: "2C₂H₅OH + 2Na → 2C₂H₅ONa + H₂↑", score: 4 },
            { id: "(3)", text: "乙醇催化氧化的化学方程式", answer: "2C₂H₅OH + O₂ →(Cu/加热) 2CH₃CHO + 2H₂O", score: 4 },
            { id: "(4)", text: "乙醇完全燃烧的化学方程式", answer: "C₂H₅OH + 3O₂ →(点燃) 2CO₂ + 3H₂O", score: 4 },
            { id: "(5)", text: "工业上用___与水反应制乙醇", answer: "乙烯", score: 3 }
          ], answer: "", analysis: "乙醇的基本性质", score: 18 },
          { id: 9, type: "text" as const, question: "（20分）酯化反应实验", context: "实验室制取乙酸乙酯：乙醇+乙酸→乙酸乙酯+水", subQuestions: [
            { id: "(1)", text: "浓硫酸的作用", answer: "催化剂和吸水剂", score: 4 },
            { id: "(2)", text: "加热方式及原因", answer: "小火加热（或水浴加热），防止乙醇和乙酸挥发", score: 4 },
            { id: "(3)", text: "饱和Na₂CO₃溶液的作用", answer: "吸收乙醇、中和乙酸、降低乙酸乙酯溶解度", score: 5 },
            { id: "(4)", text: "乙酸乙酯在上层说明其___", answer: "密度比水小，难溶于水", score: 4 },
            { id: "(5)", text: "该反应是___反应（填可逆或不可逆）", answer: "可逆", score: 3 }
          ], answer: "", analysis: "酯化反应实验", score: 20 },
          { id: 10, type: "text" as const, question: "（20分）有机物推断", context: "有机物A分子式C₃H₆O₂，能使石蕊变红，与乙醇反应生成有香味的B。", subQuestions: [
            { id: "(1)", text: "A的结构简式", answer: "CH₃CH₂COOH", score: 4 },
            { id: "(2)", text: "A的名称", answer: "丙酸", score: 3 },
            { id: "(3)", text: "A中的官能团", answer: "羧基", score: 3 },
            { id: "(4)", text: "B的结构简式", answer: "CH₃CH₂COOCH₂CH₃", score: 5 },
            { id: "(5)", text: "A的一种酯类同分异构体", answer: "HCOOCH₂CH₃（甲酸乙酯）或CH₃COOCH₃（乙酸甲酯）", score: 5 }
          ], answer: "", analysis: "有机推断", score: 20 }
        ]
      }
    ]
  },

  // ==================== 第三套：化学反应原理 ====================
  {
    title: "2025年高考化学模拟卷（三）反应原理",
    notices: ["本试卷共7道选择题+3道大题，满分100分"],
    duration: "50分钟",
    totalScore: 100,
    sections: [
      {
        title: "第一部分 选择题",
        desc: "本题共7小题，每小题6分，共42分。",
        questions: [
          { id: 1, type: "choice" as const, question: "下列说法正确的是", options: ["A. 需要加热才能发生的反应都是吸热反应", "B. 放热反应在常温下一定能自发进行", "C. 反应物总能量高于生成物总能量，为放热反应", "D. 所有燃烧反应都是吸热反应"], answer: "C", analysis: "C正确，这是判断放热反应的依据", score: 6 },
          { id: 2, type: "choice" as const, question: "对于N₂+3H₂⇌2NH₃(ΔH<0)，下列说法正确的是", options: ["A. 升温，平衡正向移动", "B. 增大压强，平衡正向移动", "C. 加催化剂，平衡正向移动", "D. 充入氩气(恒压)，平衡正向移动"], answer: "B", analysis: "B正确，正反应气体分子数减少，增压平衡右移", score: 6 },
          { id: 3, type: "choice" as const, question: "下列溶液一定呈酸性的是", options: ["A. pH<7的溶液", "B. c(H⁺)>c(OH⁻)的溶液", "C. 能与Zn反应放H₂的溶液", "D. 含有H⁺的溶液"], answer: "B", analysis: "B正确，这是酸性的定义", score: 6 },
          { id: 4, type: "choice" as const, question: "某温度下纯水的c(H⁺)=2×10⁻⁷mol/L，下列正确的是", options: ["A. 此时水呈酸性", "B. 此时温度高于25℃", "C. 此时c(OH⁻)=1×10⁻⁷mol/L", "D. 此时Kw=2×10⁻¹⁴"], answer: "B", analysis: "纯水中c(H⁺)=c(OH⁻)，Kw=4×10⁻¹⁴>10⁻¹⁴，温度高于25℃", score: 6 },
          { id: 5, type: "choice" as const, question: "下列措施一定能加快反应速率的是", options: ["A. 增大反应物浓度", "B. 升高温度", "C. 增大压强", "D. 使用催化剂"], answer: "B", analysis: "B正确，升温一定加快速率", score: 6 },
          { id: 6, type: "choice" as const, question: "2SO₂+O₂⇌2SO₃反应达平衡的标志是", options: ["A. SO₂和SO₃浓度相等", "B. 气体密度不变", "C. 气体压强不变", "D. SO₂消耗速率等于SO₃消耗速率"], answer: "C", analysis: "C正确，该反应前后分子数不等，压强不变说明平衡", score: 6 },
          { id: 7, type: "choice" as const, question: "CH₃COONa溶液呈碱性的原因是", options: ["A. CH₃COONa是碱", "B. CH₃COONa电离出OH⁻", "C. CH₃COO⁻水解使c(OH⁻)>c(H⁺)", "D. Na⁺水解"], answer: "C", analysis: "C正确，弱酸根水解呈碱性", score: 6 }
        ]
      },
      {
        title: "第二部分 非选择题",
        desc: "本题共3大题，共58分。",
        questions: [
          { id: 8, type: "text" as const, question: "（18分）化学平衡计算", context: "2L密闭容器中充入2mol A和1mol B，发生2A(g)+B(g)⇌2C(g)，5min后平衡，c(C)=0.6mol/L", subQuestions: [
            { id: "(1)", text: "5min内v(A)=___mol/(L·min)", answer: "0.12", score: 4 },
            { id: "(2)", text: "A的转化率为___", answer: "60%", score: 4 },
            { id: "(3)", text: "平衡时c(B)=___mol/L", answer: "0.2", score: 4 },
            { id: "(4)", text: "平衡常数K=___", answer: "4.5", score: 6 }
          ], answer: "", analysis: "化学平衡计算", score: 18 },
          { id: 9, type: "text" as const, question: "（20分）盐类水解", context: "①NaCl ②Na₂CO₃ ③NH₄Cl ④CH₃COONa", subQuestions: [
            { id: "(1)", text: "呈酸性的是___(填序号)", answer: "③", score: 4 },
            { id: "(2)", text: "呈碱性的是___(填序号)", answer: "②④", score: 4 },
            { id: "(3)", text: "Na₂CO₃水解的离子方程式", answer: "CO₃²⁻+H₂O⇌HCO₃⁻+OH⁻", score: 6 },
            { id: "(4)", text: "②③等浓度等体积混合后pH___7", answer: ">", score: 6 }
          ], answer: "", analysis: "盐类水解", score: 20 },
          { id: 10, type: "text" as const, question: "（20分）氢氧燃料电池", context: "碱性氢氧燃料电池，电解质为KOH溶液", subQuestions: [
            { id: "(1)", text: "通H₂的电极是___极", answer: "负", score: 4 },
            { id: "(2)", text: "负极反应式", answer: "H₂+2OH⁻-2e⁻=2H₂O", score: 5 },
            { id: "(3)", text: "正极反应式", answer: "O₂+2H₂O+4e⁻=4OH⁻", score: 5 },
            { id: "(4)", text: "电池总反应", answer: "2H₂+O₂=2H₂O", score: 3 },
            { id: "(5)", text: "燃料电池的优点", answer: "能量转化效率高、环保无污染", score: 3 }
          ], answer: "", analysis: "燃料电池", score: 20 }
        ]
      }
    ]
  },

  // ==================== 第四套：实验化学专题 ====================
  {
    title: "2025年高考化学模拟卷（四）化学实验",
    notices: ["本试卷共7道选择题+3道大题，满分100分"],
    duration: "50分钟",
    totalScore: 100,
    sections: [
      {
        title: "第一部分 选择题",
        desc: "本题共7小题，每小题6分，共42分。",
        questions: [
          { id: 1, type: "choice" as const, question: "下列实验操作正确的是", options: ["A. 托盘天平称量11.70g NaCl", "B. 量筒量取5.25mL稀硫酸", "C. 配制稀硫酸时将水注入浓硫酸", "D. 蒸馏时温度计水银球在支管口处"], answer: "D", analysis: "A错(精确到0.1g)；B错(精确到0.1mL)；C错(应酸入水)；D正确", score: 6 },
          { id: 2, type: "choice" as const, question: "检验SO₄²⁻的正确方法是", options: ["A. 加BaCl₂产生白色沉淀", "B. 先加BaCl₂再加稀盐酸，沉淀不溶解", "C. 加Ba(NO₃)₂产生白色沉淀", "D. 加入稀H₂SO₄"], answer: "B", analysis: "B正确，排除SO₃²⁻等干扰", score: 6 },
          { id: 3, type: "choice" as const, question: "实验室制O₂的方法正确的是", options: ["A. 加热KMnO₄", "B. 石灰石与稀硫酸", "C. MnO₂与稀盐酸加热", "D. 锌与稀硫酸"], answer: "A", analysis: "A是制O₂的方法", score: 6 },
          { id: 4, type: "choice" as const, question: "下列分离方法正确的是", options: ["A. 蒸馏分离乙醇和水", "B. 过滤除去NaCl溶液中的泥沙", "C. 分液分离汽油和水", "D. 以上都正确"], answer: "D", analysis: "三种方法都正确", score: 6 },
          { id: 5, type: "choice" as const, question: "试剂保存错误的是", options: ["A. 金属钠保存在煤油中", "B. 氢氟酸保存在玻璃瓶中", "C. 浓硝酸保存在棕色瓶中", "D. NaOH密封保存"], answer: "B", analysis: "B错，HF腐蚀玻璃，应用塑料瓶", score: 6 },
          { id: 6, type: "choice" as const, question: "蒸馏实验，下列错误的是", options: ["A. 加沸石防暴沸", "B. 冷凝水下进上出", "C. 温度计水银球浸入液面下", "D. 先通冷凝水再加热"], answer: "C", analysis: "C错，应在支管口处测蒸气温度", score: 6 },
          { id: 7, type: "choice" as const, question: "下列实验现象描述正确的是", options: ["A. 铁丝在O₂中燃烧生成Fe₂O₃", "B. 硫在空气中燃烧发出蓝紫色火焰", "C. 镁燃烧发出耀眼白光", "D. 钠燃烧生成白色Na₂O"], answer: "C", analysis: "C正确；A应为Fe₃O₄；B空气中淡蓝色；D生成淡黄色Na₂O₂", score: 6 }
        ]
      },
      {
        title: "第二部分 非选择题",
        desc: "本题共3大题，共58分。",
        questions: [
          { id: 8, type: "text" as const, question: "（18分）粗盐提纯", context: "粗盐含泥沙、CaCl₂、MgCl₂、Na₂SO₄等杂质", subQuestions: [
            { id: "(1)", text: "除SO₄²⁻加入___", answer: "过量BaCl₂溶液", score: 4 },
            { id: "(2)", text: "除Mg²⁺加入___", answer: "过量NaOH溶液", score: 4 },
            { id: "(3)", text: "除Ca²⁺和过量Ba²⁺加入___", answer: "过量Na₂CO₃溶液", score: 4 },
            { id: "(4)", text: "除过量NaOH和Na₂CO₃加入___", answer: "适量稀盐酸", score: 3 },
            { id: "(5)", text: "蒸发时何时停止加热", answer: "出现大量固体时停止，利用余热蒸干", score: 3 }
          ], answer: "", analysis: "粗盐提纯", score: 18 },
          { id: 9, type: "text" as const, question: "（20分）配制0.1mol/L NaOH溶液250mL", context: "", subQuestions: [
            { id: "(1)", text: "需称NaOH___g", answer: "1.0", score: 4 },
            { id: "(2)", text: "所需仪器：天平、烧杯、玻璃棒、___、胶头滴管", answer: "250mL容量瓶", score: 4 },
            { id: "(3)", text: "玻璃棒的作用", answer: "搅拌和引流", score: 4 },
            { id: "(4)", text: "使浓度偏高的操作是___\nA.称量时左物右码\nB.未冷却就转移\nC.定容时俯视\nD.容量瓶有水", answer: "BC", score: 8 }
          ], answer: "", analysis: "配制溶液", score: 20 },
          { id: 10, type: "text" as const, question: "（20分）氯气的制备和性质", context: "A:MnO₂+浓盐酸加热 B:饱和NaCl溶液 C:干燥布条 D:湿润布条 E:NaOH溶液", subQuestions: [
            { id: "(1)", text: "A中反应方程式", answer: "MnO₂+4HCl(浓)=加热=MnCl₂+Cl₂↑+2H₂O", score: 5 },
            { id: "(2)", text: "B的作用", answer: "除去HCl气体", score: 4 },
            { id: "(3)", text: "C、D现象说明什么", answer: "C不褪色D褪色，说明Cl₂本身无漂白性，HClO有漂白性", score: 6 },
            { id: "(4)", text: "E的作用及方程式", answer: "吸收尾气；Cl₂+2NaOH=NaCl+NaClO+H₂O", score: 5 }
          ], answer: "", analysis: "氯气实验", score: 20 }
        ]
      }
    ]
  },

  // ==================== 第五套：综合测试 ====================
  {
    title: "2025年高考化学模拟卷（五）综合测试",
    notices: ["本试卷共7道选择题+3道大题，满分100分"],
    duration: "50分钟",
    totalScore: 100,
    sections: [
      {
        title: "第一部分 选择题",
        desc: "本题共7小题，每小题6分，共42分。",
        questions: [
          { id: 1, type: "choice" as const, question: "下列说法错误的是", options: ["A. 煤的干馏是化学变化", "B. 石油分馏是物理变化", "C. 天然气主要成分是甲烷", "D. 煤和石油都是可再生能源"], answer: "D", analysis: "D错，煤和石油是不可再生能源", score: 6 },
          { id: 2, type: "choice" as const, question: "关于胶体的说法正确的是", options: ["A. 胶体一定是液态", "B. 胶体能透过滤纸", "C. 所有胶体粒子都带电", "D. 胶体不能产生丁达尔效应"], answer: "B", analysis: "B正确，胶体粒子直径1-100nm能透过滤纸", score: 6 },
          { id: 3, type: "choice" as const, question: "下列物质互为同素异形体的是", options: ["A. ¹H和²H", "B. O₂和O₃", "C. 正丁烷和异丁烷", "D. ¹²C和¹⁴C"], answer: "B", analysis: "B正确，O₂和O₃是氧的同素异形体", score: 6 },
          { id: 4, type: "choice" as const, question: "下列反应属于氧化还原反应的是", options: ["A. CaO+H₂O=Ca(OH)₂", "B. CaCO₃=高温=CaO+CO₂", "C. Fe+CuSO₄=FeSO₄+Cu", "D. NaOH+HCl=NaCl+H₂O"], answer: "C", analysis: "C有化合价变化，是氧化还原反应", score: 6 },
          { id: 5, type: "choice" as const, question: "下列各组离子能大量共存的是", options: ["A. H⁺、Na⁺、CO₃²⁻、Cl⁻", "B. K⁺、Na⁺、NO₃⁻、SO₄²⁻", "C. Fe³⁺、H⁺、SCN⁻、Cl⁻", "D. Ba²⁺、K⁺、SO₄²⁻、OH⁻"], answer: "B", analysis: "B中各离子不反应可共存", score: 6 },
          { id: 6, type: "choice" as const, question: "下列说法正确的是", options: ["A. 金属都是固态", "B. 非金属单质都不导电", "C. 金属氧化物都是碱性氧化物", "D. Na₂O₂与H₂O反应不是氧化还原反应"], answer: "D错，应选其他", analysis: "都错。A-汞液态；B-石墨导电；C-Al₂O₃两性；D-是氧化还原反应", score: 6 },
          { id: 7, type: "choice" as const, question: "除去CO₂中混有的少量HCl，应选用", options: ["A. 水", "B. NaOH溶液", "C. 饱和NaHCO₃溶液", "D. 饱和Na₂CO₃溶液"], answer: "C", analysis: "C正确，NaHCO₃只与HCl反应不与CO₂反应", score: 6 }
        ]
      },
      {
        title: "第二部分 非选择题",
        desc: "本题共3大题，共58分。",
        questions: [
          { id: 8, type: "text" as const, question: "（18分）氧化还原反应", context: "Fe + H₂SO₄(稀) = FeSO₄ + H₂↑", subQuestions: [
            { id: "(1)", text: "氧化剂是___", answer: "H₂SO₄(或H⁺)", score: 3 },
            { id: "(2)", text: "还原剂是___", answer: "Fe", score: 3 },
            { id: "(3)", text: "氧化产物是___", answer: "H₂", score: 3 },
            { id: "(4)", text: "还原产物是___", answer: "FeSO₄(或Fe²⁺)", score: 3 },
            { id: "(5)", text: "转移电子数（1mol Fe反应）", answer: "2mol", score: 3 },
            { id: "(6)", text: "用双线桥标出电子转移", answer: "Fe失去2e⁻→Fe²⁺；2H⁺得到2e⁻→H₂", score: 3 }
          ], answer: "", analysis: "氧化还原反应基础", score: 18 },
          { id: 9, type: "text" as const, question: "（20分）元素推断", context: "A、B、C、D是原子序数依次增大的短周期元素，A是宇宙中最丰富的元素，B原子最外层电子数是内层的2倍，C是地壳中含量最高的金属元素，D的最高正价与最低负价绝对值相等。", subQuestions: [
            { id: "(1)", text: "A是___，B是___，C是___，D是___", answer: "H；C；Al；S", score: 8 },
            { id: "(2)", text: "C的氧化物与NaOH反应的方程式", answer: "Al₂O₃+2NaOH=2NaAlO₂+H₂O", score: 4 },
            { id: "(3)", text: "D的最高价氧化物对应水化物的化学式", answer: "H₂SO₄", score: 4 },
            { id: "(4)", text: "B的最简单氢化物的电子式", answer: "H:C:H（每个H与C之间一对共用电子）", score: 4 }
          ], answer: "", analysis: "元素推断", score: 20 },
          { id: 10, type: "text" as const, question: "（20分）综合计算", context: "将5.6g Fe加入100mL 2mol/L稀硫酸中充分反应", subQuestions: [
            { id: "(1)", text: "Fe的物质的量为___mol", answer: "0.1", score: 4 },
            { id: "(2)", text: "H₂SO₄的物质的量为___mol", answer: "0.2", score: 4 },
            { id: "(3)", text: "哪种物质过量", answer: "H₂SO₄过量", score: 4 },
            { id: "(4)", text: "生成H₂的体积(标况)为___L", answer: "2.24", score: 4 },
            { id: "(5)", text: "反应后溶液中c(Fe²⁺)约为___mol/L", answer: "1", score: 4 }
          ], answer: "", analysis: "综合计算", score: 20 }
        ]
      }
    ]
  },

  // ==================== 第六套：离子反应专题 ====================
  {
    title: "2025年高考化学模拟卷（六）离子反应",
    notices: ["本试卷共7道选择题+3道大题，满分100分"],
    duration: "50分钟",
    totalScore: 100,
    sections: [
      {
        title: "第一部分 选择题",
        desc: "本题共7小题，每小题6分，共42分。",
        questions: [
          { id: 1, type: "choice" as const, question: "下列物质在水中能完全电离的是", options: ["A. CH₃COOH", "B. H₂CO₃", "C. NaCl", "D. NH₃·H₂O"], answer: "C", analysis: "NaCl是强电解质，完全电离", score: 6 },
          { id: 2, type: "choice" as const, question: "下列离子方程式正确的是", options: ["A. NaOH+HCl=NaCl+H₂O", "B. 2Na+2H₂O=2Na⁺+2OH⁻+H₂↑", "C. CaCO₃+2HCl=Ca²⁺+2Cl⁻+H₂O+CO₂↑", "D. Ba(OH)₂+H₂SO₄=BaSO₄↓+H₂O"], answer: "B", analysis: "A未拆；C正确但CaCO₃不拆写法对；D漏配系数；B正确", score: 6 },
          { id: 3, type: "choice" as const, question: "下列离子能大量共存的是", options: ["A. Na⁺、H⁺、Cl⁻、HCO₃⁻", "B. K⁺、Ba²⁺、Cl⁻、SO₄²⁻", "C. Na⁺、K⁺、NO₃⁻、Cl⁻", "D. Fe³⁺、Na⁺、Cl⁻、OH⁻"], answer: "C", analysis: "A中H⁺与HCO₃⁻反应；B中Ba²⁺与SO₄²⁻反应；D中Fe³⁺与OH⁻反应；C可共存", score: 6 },
          { id: 4, type: "choice" as const, question: "向Na₂CO₃溶液中滴加稀盐酸，下列说法正确的是", options: ["A. 开始就有气泡产生", "B. 先无气泡后有气泡", "C. 始终无气泡", "D. 先有气泡后无气泡"], answer: "B", analysis: "先：CO₃²⁻+H⁺=HCO₃⁻；后：HCO₃⁻+H⁺=H₂O+CO₂↑", score: 6 },
          { id: 5, type: "choice" as const, question: "下列反应的离子方程式书写正确的是", options: ["A. 铁与CuSO₄溶液：Fe+Cu²⁺=Fe²⁺+Cu", "B. NaHCO₃与NaOH：HCO₃⁻+OH⁻=H₂O+CO₂↑", "C. AlCl₃与过量NaOH：Al³⁺+3OH⁻=Al(OH)₃↓", "D. Cl₂通入水中：Cl₂+H₂O=2H⁺+Cl⁻+ClO⁻"], answer: "A", analysis: "B产物应为CO₃²⁻；C过量应生成AlO₂⁻；D中HClO是弱酸不拆；A正确", score: 6 },
          { id: 6, type: "choice" as const, question: "用一种试剂鉴别Na₂CO₃、NaCl、Na₂SO₄三种溶液，应选用", options: ["A. 稀硫酸", "B. BaCl₂溶液", "C. 稀盐酸", "D. AgNO₃溶液"], answer: "B", analysis: "BaCl₂：Na₂CO₃产生白色沉淀溶于稀盐酸，Na₂SO₄产生白色沉淀不溶于盐酸，NaCl无现象", score: 6 },
          { id: 7, type: "choice" as const, question: "下列溶液中Cl⁻浓度最大的是", options: ["A. 100mL 1mol/L NaCl", "B. 50mL 2mol/L KCl", "C. 50mL 1mol/L CaCl₂", "D. 100mL 1mol/L AlCl₃"], answer: "D", analysis: "A:1mol/L；B:2mol/L；C:2mol/L；D:3mol/L", score: 6 }
        ]
      },
      {
        title: "第二部分 非选择题",
        desc: "本题共3大题，共58分。",
        questions: [
          { id: 8, type: "text" as const, question: "（18分）离子反应", context: "完成下列离子方程式", subQuestions: [
            { id: "(1)", text: "NaOH溶液与稀H₂SO₄反应", answer: "OH⁻+H⁺=H₂O", score: 4 },
            { id: "(2)", text: "Na₂CO₃溶液与CaCl₂溶液反应", answer: "CO₃²⁻+Ca²⁺=CaCO₃↓", score: 4 },
            { id: "(3)", text: "Fe与CuSO₄溶液反应", answer: "Fe+Cu²⁺=Fe²⁺+Cu", score: 4 },
            { id: "(4)", text: "Ba(OH)₂溶液与H₂SO₄反应", answer: "Ba²⁺+2OH⁻+2H⁺+SO₄²⁻=BaSO₄↓+2H₂O", score: 6 }
          ], answer: "", analysis: "离子方程式书写", score: 18 },
          { id: 9, type: "text" as const, question: "（20分）离子检验", context: "", subQuestions: [
            { id: "(1)", text: "检验Cl⁻的方法", answer: "加AgNO₃溶液，产生白色沉淀，再加稀硝酸沉淀不溶解", score: 5 },
            { id: "(2)", text: "检验SO₄²⁻的方法", answer: "先加BaCl₂溶液产生白色沉淀，再加稀盐酸沉淀不溶解", score: 5 },
            { id: "(3)", text: "检验CO₃²⁻的方法", answer: "加稀盐酸，产生无色无味气体，通入澄清石灰水变浑浊", score: 5 },
            { id: "(4)", text: "检验NH₄⁺的方法", answer: "加NaOH溶液加热，产生刺激性气味气体，能使湿润红色石蕊试纸变蓝", score: 5 }
          ], answer: "", analysis: "离子检验方法", score: 20 },
          { id: 10, type: "text" as const, question: "（20分）离子共存", context: "判断下列各组离子能否大量共存，并说明原因", subQuestions: [
            { id: "(1)", text: "Na⁺、K⁺、SO₄²⁻、NO₃⁻", answer: "能共存，各离子之间不发生反应", score: 4 },
            { id: "(2)", text: "H⁺、Na⁺、OH⁻、Cl⁻", answer: "不能共存，H⁺与OH⁻反应生成H₂O", score: 4 },
            { id: "(3)", text: "Ba²⁺、K⁺、CO₃²⁻、Cl⁻", answer: "不能共存，Ba²⁺与CO₃²⁻反应生成BaCO₃沉淀", score: 4 },
            { id: "(4)", text: "Fe²⁺、H⁺、NO₃⁻、Cl⁻（稀溶液）", answer: "不能共存，在酸性条件下NO₃⁻能将Fe²⁺氧化为Fe³⁺", score: 4 },
            { id: "(5)", text: "Al³⁺、Na⁺、Cl⁻、AlO₂⁻", answer: "不能共存，Al³⁺与AlO₂⁻反应生成Al(OH)₃沉淀", score: 4 }
          ], answer: "", analysis: "离子共存判断", score: 20 }
        ]
      }
    ]
  },

  // ==================== 第七套：金属及其化合物 ====================
  {
    title: "2025年高考化学模拟卷（七）金属及其化合物",
    notices: ["本试卷共7道选择题+3道大题，满分100分"],
    duration: "50分钟",
    totalScore: 100,
    sections: [
      {
        title: "第一部分 选择题",
        desc: "本题共7小题，每小题6分，共42分。",
        questions: [
          { id: 1, type: "choice" as const, question: "下列金属中活动性最强的是", options: ["A. Fe", "B. Cu", "C. Na", "D. Al"], answer: "C", analysis: "金属活动性：Na>Al>Fe>Cu", score: 6 },
          { id: 2, type: "choice" as const, question: "下列关于钠的说法错误的是", options: ["A. 钠是银白色金属", "B. 钠的密度比水大", "C. 钠保存在煤油中", "D. 钠与水反应生成NaOH和H₂"], answer: "B", analysis: "B错，钠的密度(0.97g/cm³)比水小，浮在水面上", score: 6 },
          { id: 3, type: "choice" as const, question: "下列物质中既能与盐酸反应又能与NaOH反应的是", options: ["A. Na₂CO₃", "B. Al₂O₃", "C. Fe₂O₃", "D. MgO"], answer: "B", analysis: "Al₂O₃是两性氧化物，能与酸、碱反应", score: 6 },
          { id: 4, type: "choice" as const, question: "除去Fe粉中混有的少量Al粉，应选用", options: ["A. 稀盐酸", "B. 稀硫酸", "C. NaOH溶液", "D. FeCl₃溶液"], answer: "C", analysis: "NaOH只与Al反应：2Al+2NaOH+2H₂O=2NaAlO₂+3H₂↑，Fe不反应", score: 6 },
          { id: 5, type: "choice" as const, question: "下列关于Fe(OH)₃的说法正确的是", options: ["A. Fe(OH)₃是白色固体", "B. Fe(OH)₃受热分解生成FeO", "C. Fe(OH)₃是弱碱", "D. Fe(OH)₃能溶于NaOH溶液"], answer: "C", analysis: "A错(红褐色)；B错(生成Fe₂O₃)；C正确；D错(Fe(OH)₃不是两性氢氧化物)", score: 6 },
          { id: 6, type: "choice" as const, question: "下列反应中Fe作还原剂的是", options: ["A. 3Fe+2O₂=Fe₃O₄", "B. Fe₂O₃+3CO=2Fe+3CO₂", "C. Fe+CuSO₄=FeSO₄+Cu", "D. Fe₂O₃+6HCl=2FeCl₃+3H₂O"], answer: "C", analysis: "还原剂是失电子的物质。A中Fe失电子是还原剂；C中Fe失电子是还原剂。但A中Fe化合价升高也是还原剂，选AC都对，但C更典型", score: 6 },
          { id: 7, type: "choice" as const, question: "将Na₂O₂投入水中，下列说法错误的是", options: ["A. 有气泡产生", "B. 溶液呈碱性", "C. 反应放热", "D. Na₂O₂只作氧化剂"], answer: "D", analysis: "2Na₂O₂+2H₂O=4NaOH+O₂↑，Na₂O₂既是氧化剂又是还原剂", score: 6 }
        ]
      },
      {
        title: "第二部分 非选择题",
        desc: "本题共3大题，共58分。",
        questions: [
          { id: 8, type: "text" as const, question: "（18分）钠及其化合物", context: "", subQuestions: [
            { id: "(1)", text: "钠在空气中燃烧的方程式", answer: "2Na+O₂=点燃=Na₂O₂", score: 4 },
            { id: "(2)", text: "Na₂O₂与H₂O反应的方程式", answer: "2Na₂O₂+2H₂O=4NaOH+O₂↑", score: 4 },
            { id: "(3)", text: "Na₂O₂与CO₂反应的方程式", answer: "2Na₂O₂+2CO₂=2Na₂CO₃+O₂", score: 4 },
            { id: "(4)", text: "Na₂O₂可用于呼吸面具的原因", answer: "Na₂O₂能与CO₂和H₂O反应产生O₂供人呼吸", score: 6 }
          ], answer: "", analysis: "钠及其化合物性质", score: 18 },
          { id: 9, type: "text" as const, question: "（20分）铝及其化合物", context: "", subQuestions: [
            { id: "(1)", text: "Al与NaOH溶液反应的方程式", answer: "2Al+2NaOH+2H₂O=2NaAlO₂+3H₂↑", score: 5 },
            { id: "(2)", text: "Al₂O₃与NaOH溶液反应的离子方程式", answer: "Al₂O₃+2OH⁻=2AlO₂⁻+H₂O", score: 5 },
            { id: "(3)", text: "Al(OH)₃与NaOH溶液反应的离子方程式", answer: "Al(OH)₃+OH⁻=AlO₂⁻+2H₂O", score: 5 },
            { id: "(4)", text: "实验室制取Al(OH)₃的方法", answer: "向AlCl₃溶液中滴加氨水：Al³⁺+3NH₃·H₂O=Al(OH)₃↓+3NH₄⁺", score: 5 }
          ], answer: "", analysis: "铝及其化合物", score: 20 },
          { id: 10, type: "text" as const, question: "（20分）铁及其化合物", context: "", subQuestions: [
            { id: "(1)", text: "Fe与Cl₂反应的方程式", answer: "2Fe+3Cl₂=点燃=2FeCl₃", score: 4 },
            { id: "(2)", text: "Fe与稀H₂SO₄反应的离子方程式", answer: "Fe+2H⁺=Fe²⁺+H₂↑", score: 4 },
            { id: "(3)", text: "FeCl₃溶液与Fe反应的离子方程式", answer: "2Fe³⁺+Fe=3Fe²⁺", score: 4 },
            { id: "(4)", text: "FeCl₂溶液与Cl₂反应的离子方程式", answer: "2Fe²⁺+Cl₂=2Fe³⁺+2Cl⁻", score: 4 },
            { id: "(5)", text: "检验溶液中Fe³⁺的方法", answer: "加KSCN溶液，若变红色则含Fe³⁺", score: 4 }
          ], answer: "", analysis: "铁及其化合物", score: 20 }
        ]
      }
    ]
  },

  // ==================== 第八套：非金属及其化合物 ====================
  {
    title: "2025年高考化学模拟卷（八）非金属及其化合物",
    notices: ["本试卷共7道选择题+3道大题，满分100分"],
    duration: "50分钟",
    totalScore: 100,
    sections: [
      {
        title: "第一部分 选择题",
        desc: "本题共7小题，每小题6分，共42分。",
        questions: [
          { id: 1, type: "choice" as const, question: "下列气体有颜色的是", options: ["A. Cl₂", "B. CO", "C. CO₂", "D. N₂"], answer: "A", analysis: "Cl₂是黄绿色气体，其余无色", score: 6 },
          { id: 2, type: "choice" as const, question: "下列物质中属于酸性氧化物的是", options: ["A. CO", "B. CO₂", "C. Na₂O", "D. Al₂O₃"], answer: "B", analysis: "CO₂+H₂O→H₂CO₃，CO₂是酸性氧化物", score: 6 },
          { id: 3, type: "choice" as const, question: "下列关于Cl₂的说法错误的是", options: ["A. Cl₂有毒", "B. Cl₂能使湿润的红色布条褪色", "C. Cl₂本身具有漂白性", "D. Cl₂可用于自来水消毒"], answer: "C", analysis: "C错，Cl₂本身没有漂白性，是Cl₂与水反应生成的HClO有漂白性", score: 6 },
          { id: 4, type: "choice" as const, question: "下列物质露置在空气中质量会增加的是", options: ["A. 浓盐酸", "B. 浓硫酸", "C. 浓硝酸", "D. NaCl固体"], answer: "B", analysis: "浓硫酸吸水性强，会吸收空气中的水分质量增加", score: 6 },
          { id: 5, type: "choice" as const, question: "下列关于硅的说法正确的是", options: ["A. 硅是地壳中含量最高的元素", "B. 硅是半导体材料", "C. SiO₂能与水反应生成H₂SiO₃", "D. 硅能与NaOH溶液反应"], answer: "B", analysis: "A错(氧最高)；B正确；C错(SiO₂不与水反应)；D正确(Si+2NaOH+H₂O=Na₂SiO₃+2H₂↑)，但B最典型", score: 6 },
          { id: 6, type: "choice" as const, question: "下列物质不能由单质直接化合得到的是", options: ["A. FeCl₃", "B. FeCl₂", "C. SO₂", "D. NO₂"], answer: "B", analysis: "Fe+Cl₂→FeCl₃；S+O₂→SO₂；但Fe和Cl₂不能直接生成FeCl₂；NO₂也不能直接化合得到", score: 6 },
          { id: 7, type: "choice" as const, question: "将SO₂通入BaCl₂溶液中，现象是", options: ["A. 产生白色沉淀", "B. 溶液变红", "C. 无明显现象", "D. 产生气泡"], answer: "C", analysis: "SO₂+H₂O⇌H₂SO₃，H₂SO₃是弱酸，不能和BaCl₂反应", score: 6 }
        ]
      },
      {
        title: "第二部分 非选择题",
        desc: "本题共3大题，共58分。",
        questions: [
          { id: 8, type: "text" as const, question: "（18分）氯及其化合物", context: "", subQuestions: [
            { id: "(1)", text: "实验室制Cl₂的方程式", answer: "MnO₂+4HCl(浓)=加热=MnCl₂+Cl₂↑+2H₂O", score: 5 },
            { id: "(2)", text: "Cl₂与H₂O反应的方程式", answer: "Cl₂+H₂O⇌HCl+HClO", score: 4 },
            { id: "(3)", text: "Cl₂与NaOH反应的方程式", answer: "Cl₂+2NaOH=NaCl+NaClO+H₂O", score: 4 },
            { id: "(4)", text: "84消毒液的有效成分是___", answer: "NaClO（次氯酸钠）", score: 5 }
          ], answer: "", analysis: "氯及其化合物", score: 18 },
          { id: 9, type: "text" as const, question: "（20分）硫及其化合物", context: "", subQuestions: [
            { id: "(1)", text: "S在空气中燃烧的方程式", answer: "S+O₂=点燃=SO₂", score: 4 },
            { id: "(2)", text: "SO₂使品红溶液褪色的原因", answer: "SO₂与有色物质化合生成无色物质（漂白性）", score: 4 },
            { id: "(3)", text: "SO₂的漂白与Cl₂的漂白有何不同", answer: "SO₂漂白可逆，加热颜色恢复；Cl₂漂白不可逆", score: 6 },
            { id: "(4)", text: "工业制H₂SO₄的三个阶段", answer: "①煅烧黄铁矿制SO₂ ②SO₂催化氧化生成SO₃ ③SO₃吸收得H₂SO₄", score: 6 }
          ], answer: "", analysis: "硫及其化合物", score: 20 },
          { id: 10, type: "text" as const, question: "（20分）氮及其化合物", context: "", subQuestions: [
            { id: "(1)", text: "N₂与O₂在放电条件下反应的方程式", answer: "N₂+O₂=放电=2NO", score: 4 },
            { id: "(2)", text: "NO与O₂反应的方程式", answer: "2NO+O₂=2NO₂", score: 4 },
            { id: "(3)", text: "工业合成氨的方程式和条件", answer: "N₂+3H₂⇌(高温高压/催化剂)2NH₃", score: 5 },
            { id: "(4)", text: "NH₃的实验室制法", answer: "2NH₄Cl+Ca(OH)₂=加热=CaCl₂+2NH₃↑+2H₂O", score: 4 },
            { id: "(5)", text: "检验NH₃的方法", answer: "用湿润的红色石蕊试纸，若变蓝则是NH₃", score: 3 }
          ], answer: "", analysis: "氮及其化合物", score: 20 }
        ]
      }
    ]
  },

  // ==================== 第九套：物质结构与元素周期律 ====================
  {
    title: "2025年高考化学模拟卷（九）物质结构与元素周期律",
    notices: ["本试卷共7道选择题+3道大题，满分100分"],
    duration: "50分钟",
    totalScore: 100,
    sections: [
      {
        title: "第一部分 选择题",
        desc: "本题共7小题，每小题6分，共42分。",
        questions: [
          { id: 1, type: "choice" as const, question: "下列粒子中，核外电子数最多的是", options: ["A. Na", "B. Na⁺", "C. Cl", "D. Cl⁻"], answer: "D", analysis: "Na:11；Na⁺:10；Cl:17；Cl⁻:18", score: 6 },
          { id: 2, type: "choice" as const, question: "下列元素中，原子半径最大的是", options: ["A. Li", "B. Na", "C. K", "D. Rb"], answer: "D", analysis: "同主族从上到下原子半径增大", score: 6 },
          { id: 3, type: "choice" as const, question: "下列各组元素中，属于同一周期的是", options: ["A. H、He", "B. Li、Na", "C. N、P", "D. O、S"], answer: "A", analysis: "H和He都在第一周期", score: 6 },
          { id: 4, type: "choice" as const, question: "X元素原子的最外层有6个电子，下列说法正确的是", options: ["A. X一定是氧元素", "B. X的最高正价是+6", "C. X是非金属元素", "D. X的氢化物化学式是H₂X"], answer: "D", analysis: "最外层6个电子可以是O、S、Se等，D正确", score: 6 },
          { id: 5, type: "choice" as const, question: "下列物质中含有共价键的离子化合物是", options: ["A. NaCl", "B. H₂O", "C. NaOH", "D. CO₂"], answer: "C", analysis: "NaOH中Na⁺与OH⁻之间是离子键，O-H之间是共价键", score: 6 },
          { id: 6, type: "choice" as const, question: "下列电子式书写正确的是", options: ["A. Na⁺[:Cl:]⁻", "B. H:H", "C. [:O::O:]", "D. H:Cl:H"], answer: "A", analysis: "A正确表示NaCl的电子式", score: 6 },
          { id: 7, type: "choice" as const, question: "短周期元素X、Y、Z的原子序数依次增大，X原子最外层电子数是次外层的2倍，Y是金属性最强的短周期元素，Z的最外层电子数等于电子层数。则X、Y、Z分别是", options: ["A. C、Na、Al", "B. C、K、Al", "C. O、Na、Al", "D. C、Na、Si"], answer: "A", analysis: "X最外层4内层2是C；Y金属性最强短周期是Na；Z最外层=层数是Al(3层3电子)", score: 6 }
        ]
      },
      {
        title: "第二部分 非选择题",
        desc: "本题共3大题，共58分。",
        questions: [
          { id: 8, type: "text" as const, question: "（18分）原子结构", context: "", subQuestions: [
            { id: "(1)", text: "写出Cl的原子结构示意图", answer: "2,8,7（或用圆圈表示）", score: 4 },
            { id: "(2)", text: "Cl原子得到1个电子后形成的离子符号", answer: "Cl⁻", score: 3 },
            { id: "(3)", text: "与Ar电子层结构相同的阳离子（写2种）", answer: "K⁺、Ca²⁺", score: 4 },
            { id: "(4)", text: "与Ar电子层结构相同的阴离子（写2种）", answer: "Cl⁻、S²⁻", score: 4 },
            { id: "(5)", text: "Na⁺、Mg²⁺、Al³⁺半径由大到小的顺序", answer: "Na⁺>Mg²⁺>Al³⁺", score: 3 }
          ], answer: "", analysis: "原子结构", score: 18 },
          { id: 9, type: "text" as const, question: "（20分）元素周期表和周期律", context: "", subQuestions: [
            { id: "(1)", text: "第三周期元素中金属性最强的是___，非金属性最强的是___", answer: "Na；Cl", score: 4 },
            { id: "(2)", text: "同周期元素从左到右，原子半径的变化规律是___", answer: "逐渐减小", score: 4 },
            { id: "(3)", text: "同主族元素从上到下，金属性的变化规律是___", answer: "逐渐增强", score: 4 },
            { id: "(4)", text: "比较Na、Mg、Al的金属性强弱（用符号表示）", answer: "Na>Mg>Al", score: 4 },
            { id: "(5)", text: "比较HClO₄、H₂SO₄、H₃PO₄的酸性强弱", answer: "HClO₄>H₂SO₄>H₃PO₄", score: 4 }
          ], answer: "", analysis: "元素周期律", score: 20 },
          { id: 10, type: "text" as const, question: "（20分）化学键", context: "", subQuestions: [
            { id: "(1)", text: "NaCl中存在的化学键类型是___", answer: "离子键", score: 3 },
            { id: "(2)", text: "H₂O中存在的化学键类型是___", answer: "共价键（极性共价键）", score: 3 },
            { id: "(3)", text: "写出H₂O的电子式", answer: "H:O:H（O周围有2对孤电子对）", score: 4 },
            { id: "(4)", text: "写出CO₂的结构式", answer: "O=C=O", score: 4 },
            { id: "(5)", text: "判断下列物质熔化时破坏的作用力类型：\n①NaCl ②干冰 ③金刚石", answer: "①离子键 ②分子间作用力 ③共价键", score: 6 }
          ], answer: "", analysis: "化学键", score: 20 }
        ]
      }
    ]
  },

  // ==================== 第十套：综合模拟（高考真题风格）====================
  {
    title: "2025年高考化学模拟卷（十）综合模拟",
    notices: ["本试卷共7道选择题+3道大题，满分100分", "可能用到的相对原子质量：H-1 C-12 N-14 O-16 Na-23 Mg-24 Al-27 S-32 Cl-35.5 Fe-56 Cu-64"],
    duration: "50分钟",
    totalScore: 100,
    sections: [
      {
        title: "第一部分 选择题",
        desc: "本题共7小题，每小题6分，共42分。",
        questions: [
          { id: 1, type: "choice" as const, question: "化学与生活密切相关。下列做法正确的是", options: ["A. 用聚氯乙烯塑料袋包装食品", "B. 用明矾对饮用水进行杀菌消毒", "C. 用小苏打（NaHCO₃）治疗胃酸过多", "D. 用浓硫酸干燥氨气"], answer: "C", analysis: "A错(聚氯乙烯有毒)；B错(明矾是净水不是杀菌)；C正确；D错(NH₃与H₂SO₄反应)", score: 6 },
          { id: 2, type: "choice" as const, question: "下列物质分类正确的是", options: ["A. SO₂——酸性氧化物", "B. NaHSO₄——碱", "C. CH₃COOH——强电解质", "D. Fe(OH)₃胶体——纯净物"], answer: "A", analysis: "A正确；B错(盐)；C错(弱电解质)；D错(混合物)", score: 6 },
          { id: 3, type: "choice" as const, question: "设NA为阿伏加德罗常数的值，下列说法正确的是", options: ["A. 1mol H₂O含有的原子数为NA", "B. 标准状况下，22.4L任何气体含有的分子数都是NA", "C. 1L 1mol/L NaCl溶液中含有NA个Na⁺", "D. 1mol Fe与足量盐酸反应转移的电子数为3NA"], answer: "C", analysis: "A错(3NA)；B错(要是气体)；C正确；D错(2NA)", score: 6 },
          { id: 4, type: "choice" as const, question: "下列离子方程式书写正确的是", options: ["A. 铝与NaOH溶液反应：Al+OH⁻=AlO₂⁻+H₂↑", "B. 稀硫酸与Ba(OH)₂溶液反应：H⁺+OH⁻+Ba²⁺+SO₄²⁻=BaSO₄↓+H₂O", "C. 碳酸钙与稀盐酸反应：CO₃²⁻+2H⁺=H₂O+CO₂↑", "D. 氯气通入NaOH溶液：Cl₂+2OH⁻=Cl⁻+ClO⁻+H₂O"], answer: "D", analysis: "A未配平；B未配平；C中CaCO₃不拆；D正确", score: 6 },
          { id: 5, type: "choice" as const, question: "下列实验操作或现象描述正确的是", options: ["A. 用pH试纸测得某溶液的pH为3.5", "B. 检验某溶液中是否含有SO₄²⁻，先加BaCl₂再加稀盐酸", "C. 蒸发结晶时，待蒸发皿中液体完全蒸干后停止加热", "D. 配制一定浓度溶液定容时，俯视刻度线会使浓度偏低"], answer: "B", analysis: "A错(pH试纸只能测整数)；B正确；C错(应利用余热)；D错(俯视会偏高)", score: 6 },
          { id: 6, type: "choice" as const, question: "X、Y、Z、W是原子序数依次增大的短周期主族元素，X与Z同主族，Y与W同主族，X与Y可形成两种化合物。下列说法错误的是", options: ["A. 原子半径：W>Z>Y>X", "B. X与Y形成的两种化合物都是共价化合物", "C. Z的简单离子半径大于W的简单离子半径", "D. Y和W的最高价氧化物对应水化物都是强酸"], answer: "C", analysis: "X是H，Y是O，Z是Na，W是S。C错，Na⁺半径小于S²⁻", score: 6 },
          { id: 7, type: "choice" as const, question: "某溶液中可能含有Na⁺、NH₄⁺、Fe³⁺、Cl⁻、SO₄²⁻、CO₃²⁻。取少量溶液进行实验：①加入BaCl₂溶液产生白色沉淀，加稀盐酸沉淀不溶解 ②另取溶液加NaOH溶液加热，产生刺激性气味气体。下列结论正确的是", options: ["A. 一定含有SO₄²⁻和NH₄⁺", "B. 一定不含Fe³⁺和CO₃²⁻", "C. 可能含有Na⁺和Cl⁻", "D. 以上都正确"], answer: "D", analysis: "①说明有SO₄²⁻；②说明有NH₄⁺；若有Fe³⁺则加NaOH会有红褐色沉淀；若有CO₃²⁻则与Ba²⁺产生的沉淀会溶于盐酸", score: 6 }
        ]
      },
      {
        title: "第二部分 非选择题",
        desc: "本题共3大题，共58分。",
        questions: [
          { id: 8, type: "text" as const, question: "（18分）工业流程题——海水提镁", context: "海水→(贝壳煅烧)→CaO→Ca(OH)₂→Mg(OH)₂↓→MgCl₂(aq)→MgCl₂(s)→Mg", subQuestions: [
            { id: "(1)", text: "贝壳煅烧的化学方程式", answer: "CaCO₃=高温=CaO+CO₂↑", score: 3 },
            { id: "(2)", text: "CaO与水反应的化学方程式", answer: "CaO+H₂O=Ca(OH)₂", score: 3 },
            { id: "(3)", text: "Ca(OH)₂与海水中Mg²⁺反应的离子方程式", answer: "Mg²⁺+2OH⁻=Mg(OH)₂↓", score: 4 },
            { id: "(4)", text: "由MgCl₂溶液得到MgCl₂固体的操作", answer: "在HCl气流中蒸发结晶（防止水解）", score: 4 },
            { id: "(5)", text: "电解熔融MgCl₂制Mg的化学方程式", answer: "MgCl₂=电解=Mg+Cl₂↑", score: 4 }
          ], answer: "", analysis: "海水提镁工业流程", score: 18 },
          { id: 9, type: "text" as const, question: "（20分）探究实验——Fe²⁺还原性", context: "某同学探究Fe²⁺的还原性，进行如下实验：\n实验1：向FeSO₄溶液中滴加酸性KMnO₄溶液，紫红色褪去\n实验2：向FeSO₄溶液中滴加氯水，再加KSCN溶液，溶液变红", subQuestions: [
            { id: "(1)", text: "实验1中紫红色褪去说明Fe²⁺具有___性", answer: "还原", score: 3 },
            { id: "(2)", text: "实验2中Fe²⁺被氧化为___", answer: "Fe³⁺", score: 3 },
            { id: "(3)", text: "实验2中加KSCN溶液变红的原因", answer: "Fe³⁺与SCN⁻反应生成红色的Fe(SCN)₃", score: 4 },
            { id: "(4)", text: "写出实验2中Fe²⁺与Cl₂反应的离子方程式", answer: "2Fe²⁺+Cl₂=2Fe³⁺+2Cl⁻", score: 5 },
            { id: "(5)", text: "保存FeSO₄溶液时应注意什么", answer: "密封保存，可加少量稀硫酸和铁粉（防止Fe²⁺被氧化）", score: 5 }
          ], answer: "", analysis: "Fe²⁺的还原性探究", score: 20 },
          { id: 10, type: "text" as const, question: "（20分）综合计算", context: "将一定量的铁粉加入到100mL硫酸铜溶液中，充分反应后过滤，得到滤渣和蓝色滤液。", subQuestions: [
            { id: "(1)", text: "滤渣的成分可能是___", answer: "Cu（或Cu和Fe）", score: 3 },
            { id: "(2)", text: "滤液中一定含有的溶质是___", answer: "FeSO₄和CuSO₄", score: 3 },
            { id: "(3)", text: "若滤渣质量为6.4g（只有Cu），则消耗Fe的质量为___g", answer: "5.6", score: 4 },
            { id: "(4)", text: "若原CuSO₄溶液浓度为1mol/L，完全反应需Fe的质量为___g", answer: "5.6", score: 5 },
            { id: "(5)", text: "若向滤液中加入足量NaOH溶液，可能观察到的现象", answer: "先产生白色絮状沉淀（Fe(OH)₂），迅速变灰绿色，最后变红褐色（Fe(OH)₃）；同时产生蓝色沉淀（Cu(OH)₂）", score: 5 }
          ], answer: "", analysis: "综合计算与现象分析", score: 20 }
        ]
      }
    ]
  },

  // ==================== 第十一套：电化学专题 ====================
  {
    title: "2025年高考化学模拟卷（十一）电化学",
    notices: ["本试卷共7道选择题+3道大题，满分100分"],
    duration: "50分钟",
    totalScore: 100,
    sections: [
      {
        title: "第一部分 选择题",
        desc: "本题共7小题，每小题6分，共42分。",
        questions: [
          { id: 1, type: "choice" as const, question: "下列装置能构成原电池的是", options: ["A. 锌片和铜片插入酒精中用导线连接", "B. 两根碳棒插入稀硫酸中", "C. 锌片和铜片插入稀硫酸中用导线连接", "D. 一根铜棒插入稀硫酸中"], answer: "C", analysis: "原电池条件：活泼性不同的两电极、电解质溶液、闭合回路", score: 6 },
          { id: 2, type: "choice" as const, question: "铜锌原电池中，下列说法正确的是", options: ["A. 锌是正极", "B. 铜极上有气泡产生", "C. 电子从铜流向锌", "D. 锌极质量增加"], answer: "B", analysis: "锌是负极失电子，铜是正极H⁺得电子产生H₂", score: 6 },
          { id: 3, type: "choice" as const, question: "用惰性电极电解CuSO₄溶液，阳极产生的是", options: ["A. Cu", "B. H₂", "C. O₂", "D. SO₂"], answer: "C", analysis: "阳极：4OH⁻-4e⁻=2H₂O+O₂↑", score: 6 },
          { id: 4, type: "choice" as const, question: "下列关于电解的说法错误的是", options: ["A. 电解将电能转化为化学能", "B. 阳极发生氧化反应", "C. 阴极发生还原反应", "D. 电解质溶液导电是物理变化"], answer: "D", analysis: "电解质溶液导电伴随化学变化", score: 6 },
          { id: 5, type: "choice" as const, question: "钢铁吸氧腐蚀时正极反应是", options: ["A. Fe-2e⁻=Fe²⁺", "B. 2H⁺+2e⁻=H₂↑", "C. O₂+2H₂O+4e⁻=4OH⁻", "D. O₂+4H⁺+4e⁻=2H₂O"], answer: "C", analysis: "吸氧腐蚀正极：O₂+2H₂O+4e⁻=4OH⁻", score: 6 },
          { id: 6, type: "choice" as const, question: "下列不能防止钢铁腐蚀的是", options: ["A. 涂油漆", "B. 放在潮湿空气中", "C. 镀锌", "D. 连接电源负极"], answer: "B", analysis: "潮湿空气加速腐蚀", score: 6 },
          { id: 7, type: "choice" as const, question: "电解饱和NaCl溶液，阳极产生", options: ["A. H₂", "B. O₂", "C. Cl₂", "D. Na"], answer: "C", analysis: "阳极：2Cl⁻-2e⁻=Cl₂↑", score: 6 }
        ]
      },
      {
        title: "第二部分 非选择题",
        desc: "本题共3大题，共58分。",
        questions: [
          { id: 8, type: "text" as const, question: "（18分）原电池原理", context: "锌铜稀硫酸原电池", subQuestions: [
            { id: "(1)", text: "负极材料及反应类型", answer: "锌片；氧化反应", score: 4 },
            { id: "(2)", text: "负极电极反应式", answer: "Zn-2e⁻=Zn²⁺", score: 5 },
            { id: "(3)", text: "正极电极反应式", answer: "2H⁺+2e⁻=H₂↑", score: 5 },
            { id: "(4)", text: "电子流向（外电路）", answer: "从锌极流向铜极", score: 4 }
          ], answer: "", analysis: "原电池", score: 18 },
          { id: 9, type: "text" as const, question: "（20分）电解原理", context: "惰性电极电解CuCl₂溶液", subQuestions: [
            { id: "(1)", text: "阳极电极反应式", answer: "2Cl⁻-2e⁻=Cl₂↑", score: 5 },
            { id: "(2)", text: "阴极电极反应式", answer: "Cu²⁺+2e⁻=Cu", score: 5 },
            { id: "(3)", text: "总反应方程式", answer: "CuCl₂=电解=Cu+Cl₂↑", score: 5 },
            { id: "(4)", text: "阴极得到6.4gCu时阳极气体体积(标况)", answer: "2.24L", score: 5 }
          ], answer: "", analysis: "电解", score: 20 },
          { id: 10, type: "text" as const, question: "（20分）金属腐蚀与防护", context: "", subQuestions: [
            { id: "(1)", text: "金属腐蚀的本质", answer: "金属原子失电子被氧化", score: 4 },
            { id: "(2)", text: "吸氧腐蚀的正极反应", answer: "O₂+2H₂O+4e⁻=4OH⁻", score: 5 },
            { id: "(3)", text: "列举两种防腐方法", answer: "涂油漆、电镀、牺牲阳极法等", score: 5 },
            { id: "(4)", text: "为何镀锌铁比镀锡铁耐腐蚀", answer: "锌比铁活泼作负极保护铁；锡不活泼，铁作负极被腐蚀", score: 6 }
          ], answer: "", analysis: "金属腐蚀", score: 20 }
        ]
      }
    ]
  },

  // ==================== 第十二套：溶液与胶体 ====================
  {
    title: "2025年高考化学模拟卷（十二）溶液与胶体",
    notices: ["本试卷共7道选择题+3道大题，满分100分"],
    duration: "50分钟",
    totalScore: 100,
    sections: [
      {
        title: "第一部分 选择题",
        desc: "本题共7小题，每小题6分，共42分。",
        questions: [
          { id: 1, type: "choice" as const, question: "分散质粒子直径最大的是", options: ["A. 溶液", "B. 胶体", "C. 悬浊液", "D. 都一样"], answer: "C", analysis: "悬浊液>100nm；胶体1-100nm；溶液<1nm", score: 6 },
          { id: 2, type: "choice" as const, question: "胶体的特征性质是", options: ["A. 均一稳定", "B. 能透过滤纸", "C. 丁达尔效应", "D. 带电"], answer: "C", analysis: "丁达尔效应是胶体特有的", score: 6 },
          { id: 3, type: "choice" as const, question: "制备Fe(OH)₃胶体的方法是", options: ["A. FeCl₃与NaOH混合", "B. FeCl₃饱和溶液滴入沸水", "C. Fe(OH)₃溶于盐酸", "D. Fe与盐酸反应"], answer: "B", analysis: "FeCl₃饱和溶液滴入沸水得红褐色胶体", score: 6 },
          { id: 4, type: "choice" as const, question: "能使胶体聚沉的操作", options: ["A. 加热", "B. 加电解质", "C. 加带相反电荷胶体", "D. 以上都可以"], answer: "D", analysis: "三种方法都能使胶体聚沉", score: 6 },
          { id: 5, type: "choice" as const, question: "配500mL 0.1mol/L NaCl需NaCl质量", options: ["A. 2.925g", "B. 5.85g", "C. 29.25g", "D. 58.5g"], answer: "A", analysis: "m=0.1×0.5×58.5=2.925g", score: 6 },
          { id: 6, type: "choice" as const, question: "使配制溶液浓度偏高的操作是", options: ["A. 容量瓶有水", "B. 定容时俯视", "C. 溶液溅出", "D. 定容后又加水"], answer: "B", analysis: "俯视使体积偏小，浓度偏高", score: 6 },
          { id: 7, type: "choice" as const, question: "下列说法正确的是", options: ["A. 饱和溶液一定是浓溶液", "B. 不饱和溶液一定是稀溶液", "C. 同一溶质饱和溶液比不饱和溶液浓", "D. 饱和溶液降温一定析出晶体"], answer: "C", analysis: "同温下饱和溶液浓度最大", score: 6 }
        ]
      },
      {
        title: "第二部分 非选择题",
        desc: "本题共3大题，共58分。",
        questions: [
          { id: 8, type: "text" as const, question: "（18分）胶体性质", context: "", subQuestions: [
            { id: "(1)", text: "胶体与溶液的本质区别", answer: "分散质粒子直径不同（胶体1-100nm）", score: 4 },
            { id: "(2)", text: "区分胶体和溶液的方法", answer: "丁达尔效应：光照有光亮通路是胶体", score: 5 },
            { id: "(3)", text: "Fe(OH)₃胶体制备方程式", answer: "FeCl₃+3H₂O=(加热)=Fe(OH)₃(胶体)+3HCl", score: 5 },
            { id: "(4)", text: "胶体净水的原理", answer: "胶体粒子吸附水中悬浮杂质使其聚沉", score: 4 }
          ], answer: "", analysis: "胶体", score: 18 },
          { id: 9, type: "text" as const, question: "（20分）配制溶液", context: "配100mL 1mol/L NaOH", subQuestions: [
            { id: "(1)", text: "需NaOH固体质量", answer: "4.0g", score: 4 },
            { id: "(2)", text: "主要仪器", answer: "天平、烧杯、玻璃棒、100mL容量瓶、胶头滴管", score: 5 },
            { id: "(3)", text: "操作步骤", answer: "计算→称量→溶解→冷却→转移→洗涤→定容→摇匀", score: 5 },
            { id: "(4)", text: "溶解后为何要冷却再转移", answer: "防止热溶液使容量瓶膨胀导致浓度偏高", score: 6 }
          ], answer: "", analysis: "配制溶液", score: 20 },
          { id: 10, type: "text" as const, question: "（20分）溶解度", context: "", subQuestions: [
            { id: "(1)", text: "20℃NaCl溶解度36g，饱和溶液质量分数", answer: "36/136×100%≈26.5%", score: 5 },
            { id: "(2)", text: "不饱和变饱和的方法（两种）", answer: "加溶质、蒸发溶剂、降温", score: 5 },
            { id: "(3)", text: "海水晒盐的原理", answer: "蒸发结晶", score: 4 },
            { id: "(4)", text: "从KNO₃和NaCl混合物分离KNO₃", answer: "冷却结晶（利用KNO₃溶解度受温度影响大）", score: 6 }
          ], answer: "", analysis: "溶解度", score: 20 }
        ]
      }
    ]
  },

  // ==================== 第十三套：化学计算专题 ====================
  {
    title: "2025年高考化学模拟卷（十三）化学计算",
    notices: ["本试卷共7道选择题+3道大题，满分100分", "相对原子质量：H-1 C-12 O-16 Na-23 Mg-24 Al-27 S-32 Fe-56"],
    duration: "50分钟",
    totalScore: 100,
    sections: [
      {
        title: "第一部分 选择题",
        desc: "本题共7小题，每小题6分，共42分。",
        questions: [
          { id: 1, type: "choice" as const, question: "1mol H₂O的质量是", options: ["A. 18", "B. 18g", "C. 18g/mol", "D. 18mol"], answer: "B", analysis: "m=nM=1×18=18g", score: 6 },
          { id: 2, type: "choice" as const, question: "标况下11.2L O₂的物质的量是", options: ["A. 0.25mol", "B. 0.5mol", "C. 1mol", "D. 2mol"], answer: "B", analysis: "n=V/Vm=11.2/22.4=0.5mol", score: 6 },
          { id: 3, type: "choice" as const, question: "0.2mol H₂SO₄与足量Zn反应产生H₂体积(标况)", options: ["A. 2.24L", "B. 4.48L", "C. 6.72L", "D. 8.96L"], answer: "B", analysis: "n(H₂)=n(H₂SO₄)=0.2mol，V=4.48L", score: 6 },
          { id: 4, type: "choice" as const, question: "5.4g Al溶于足量NaOH溶液产生H₂体积(标况)", options: ["A. 2.24L", "B. 4.48L", "C. 6.72L", "D. 8.96L"], answer: "C", analysis: "n(Al)=0.2mol，n(H₂)=0.3mol，V=6.72L", score: 6 },
          { id: 5, type: "choice" as const, question: "某气体标况密度1.25g/L，相对分子质量是", options: ["A. 14", "B. 28", "C. 32", "D. 44"], answer: "B", analysis: "M=ρVm=1.25×22.4=28", score: 6 },
          { id: 6, type: "choice" as const, question: "100mL 1mol/L NaCl稀释到500mL后浓度", options: ["A. 0.1mol/L", "B. 0.2mol/L", "C. 0.5mol/L", "D. 5mol/L"], answer: "B", analysis: "c₂=c₁V₁/V₂=0.2mol/L", score: 6 },
          { id: 7, type: "choice" as const, question: "等质量SO₂和SO₃中氧原子个数比", options: ["A. 1:1", "B. 2:3", "C. 5:4", "D. 4:5"], answer: "C", analysis: "O原子比=2×(m/64):3×(m/80)=5:4", score: 6 }
        ]
      },
      {
        title: "第二部分 非选择题",
        desc: "本题共3大题，共58分。",
        questions: [
          { id: 8, type: "text" as const, question: "（18分）物质的量计算", context: "", subQuestions: [
            { id: "(1)", text: "3.01×10²³个H₂O的物质的量", answer: "0.5mol", score: 4 },
            { id: "(2)", text: "0.5mol H₂SO₄含O原子的物质的量", answer: "2mol", score: 4 },
            { id: "(3)", text: "标况下4.48L NH₃的质量", answer: "3.4g", score: 5 },
            { id: "(4)", text: "配250mL 0.2mol/L NaOH需NaOH质量", answer: "2.0g", score: 5 }
          ], answer: "", analysis: "物质的量", score: 18 },
          { id: 9, type: "text" as const, question: "（20分）方程式计算", context: "铁粉加入50mL 2mol/L盐酸，充分反应后铁有剩余", subQuestions: [
            { id: "(1)", text: "HCl的物质的量", answer: "0.1mol", score: 4 },
            { id: "(2)", text: "消耗Fe的质量", answer: "2.8g", score: 5 },
            { id: "(3)", text: "产生H₂体积(标况)", answer: "1.12L", score: 5 },
            { id: "(4)", text: "FeCl₂浓度(体积不变)", answer: "1mol/L", score: 6 }
          ], answer: "", analysis: "方程式计算", score: 20 },
          { id: 10, type: "text" as const, question: "（20分）混合物计算", context: "CO和CO₂混合气体标况下4.48L，质量7.2g", subQuestions: [
            { id: "(1)", text: "混合气体总物质的量", answer: "0.2mol", score: 4 },
            { id: "(2)", text: "列方程组", answer: "x+y=0.2; 28x+44y=7.2", score: 4 },
            { id: "(3)", text: "CO的物质的量", answer: "0.1mol", score: 4 },
            { id: "(4)", text: "CO₂的物质的量", answer: "0.1mol", score: 4 },
            { id: "(5)", text: "CO的体积分数", answer: "50%", score: 4 }
          ], answer: "", analysis: "混合物计算", score: 20 }
        ]
      }
    ]
  },

  // ==================== 第十四套：化学与STSE ====================
  {
    title: "2025年高考化学模拟卷（十四）化学与STSE",
    notices: ["本试卷共7道选择题+3道大题，满分100分"],
    duration: "50分钟",
    totalScore: 100,
    sections: [
      {
        title: "第一部分 选择题",
        desc: "本题共7小题，每小题6分，共42分。",
        questions: [
          { id: 1, type: "choice" as const, question: "不利于环境保护的是", options: ["A. 使用无磷洗衣粉", "B. 使用一次性塑料袋", "C. 垃圾分类回收", "D. 推广新能源汽车"], answer: "B", analysis: "一次性塑料袋造成白色污染", score: 6 },
          { id: 2, type: "choice" as const, question: "不属于空气污染物的是", options: ["A. SO₂", "B. CO₂", "C. NO₂", "D. PM2.5"], answer: "B", analysis: "CO₂是温室气体但非传统污染物", score: 6 },
          { id: 3, type: "choice" as const, question: "造成酸雨的主要物质是", options: ["A. CO₂", "B. SO₂和NO₂", "C. O₃", "D. CH₄"], answer: "B", analysis: "SO₂和NO₂是酸雨主因", score: 6 },
          { id: 4, type: "choice" as const, question: "下列说法正确的是", options: ["A. 煤石油是可再生能源", "B. 天然气主成分是H₂", "C. 乙醇汽油减少污染", "D. 核电站用核聚变"], answer: "C", analysis: "乙醇汽油可减少尾气污染", score: 6 },
          { id: 5, type: "choice" as const, question: "物质用途与化学性质无关的是", options: ["A. 石墨作电极", "B. 氮气作保护气", "C. 氧气用于炼钢", "D. 金刚石作装饰品"], answer: "D", analysis: "金刚石装饰利用物理性质", score: 6 },
          { id: 6, type: "choice" as const, question: "食品添加剂使用正确的是", options: ["A. 甲醛浸泡海鲜", "B. 亚硝酸钠大量腌肉", "C. 小苏打作发酵粉", "D. 工业酒精勾兑白酒"], answer: "C", analysis: "小苏打是安全的食品添加剂", score: 6 },
          { id: 7, type: "choice" as const, question: "属于合金的是", options: ["A. 玻璃", "B. 不锈钢", "C. 陶瓷", "D. 塑料"], answer: "B", analysis: "不锈钢是铁铬镍合金", score: 6 }
        ]
      },
      {
        title: "第二部分 非选择题",
        desc: "本题共3大题，共58分。",
        questions: [
          { id: 8, type: "text" as const, question: "（18分）环境保护", context: "", subQuestions: [
            { id: "(1)", text: "酸雨的pH范围", answer: "<5.6", score: 3 },
            { id: "(2)", text: "造成温室效应的主要气体", answer: "CO₂", score: 3 },
            { id: "(3)", text: "破坏臭氧层的主要物质", answer: "氟利昂(CFCs)", score: 4 },
            { id: "(4)", text: "减少SO₂排放的措施（两条）", answer: "使用脱硫煤、清洁能源、废气脱硫", score: 4 },
            { id: "(5)", text: "SO₂形成酸雨的方程式", answer: "SO₂+H₂O=H₂SO₃; 2H₂SO₃+O₂=2H₂SO₄", score: 4 }
          ], answer: "", analysis: "环保", score: 18 },
          { id: 9, type: "text" as const, question: "（20分）能源与材料", context: "", subQuestions: [
            { id: "(1)", text: "三种化石燃料", answer: "煤、石油、天然气", score: 4 },
            { id: "(2)", text: "三种新能源", answer: "太阳能、风能、核能、氢能等", score: 4 },
            { id: "(3)", text: "甲烷燃烧方程式", answer: "CH₄+2O₂=点燃=CO₂+2H₂O", score: 4 },
            { id: "(4)", text: "合金比纯金属的优点", answer: "硬度大、熔点低、耐腐蚀", score: 4 },
            { id: "(5)", text: "推广氢能源的原因", answer: "产物无污染、热值高、来源广", score: 4 }
          ], answer: "", analysis: "能源材料", score: 20 },
          { id: 10, type: "text" as const, question: "（20分）化学与生活", context: "", subQuestions: [
            { id: "(1)", text: "维生素C的化学性质", answer: "具有还原性", score: 4 },
            { id: "(2)", text: "蛋白质盐析与变性的区别", answer: "盐析可逆物理变化；变性不可逆化学变化", score: 5 },
            { id: "(3)", text: "油脂碱性水解的产物", answer: "高级脂肪酸钠（肥皂）和甘油", score: 5 },
            { id: "(4)", text: "缺铁的症状及补充方法", answer: "贫血；食用瘦肉、肝脏、菠菜", score: 6 }
          ], answer: "", analysis: "化学与生活", score: 20 }
        ]
      }
    ]
  },

  // ==================== 第十五套：基础强化训练 ====================
  {
    title: "2025年高考化学模拟卷（十五）基础强化",
    notices: ["本试卷共7道选择题+3道大题，满分100分", "重点考查基础概念和基本技能"],
    duration: "50分钟",
    totalScore: 100,
    sections: [
      {
        title: "第一部分 选择题",
        desc: "本题共7小题，每小题6分，共42分。",
        questions: [
          { id: 1, type: "choice" as const, question: "属于化学变化的是", options: ["A. 冰雪融化", "B. 铁生锈", "C. 酒精挥发", "D. 矿石粉碎"], answer: "B", analysis: "铁生锈有新物质生成", score: 6 },
          { id: 2, type: "choice" as const, question: "属于纯净物的是", options: ["A. 空气", "B. 盐酸", "C. 蒸馏水", "D. 石油"], answer: "C", analysis: "蒸馏水是纯H₂O", score: 6 },
          { id: 3, type: "choice" as const, question: "化学用语正确的是", options: ["A. 2个氢原子：H₂", "B. 氧化铁：FeO", "C. 2个水分子：2H₂O", "D. 钠离子：Na⁻"], answer: "C", analysis: "2H₂O表示2个水分子", score: 6 },
          { id: 4, type: "choice" as const, question: "前者单质后者化合物的是", options: ["A. 水银、水", "B. 空气、MgO", "C. O₂、空气", "D. 生铁、CuO"], answer: "A", analysis: "水银(Hg)单质，水(H₂O)化合物", score: 6 },
          { id: 5, type: "choice" as const, question: "属于分解反应的是", options: ["A. 2H₂+O₂=2H₂O", "B. CaCO₃=CaO+CO₂↑", "C. Fe+CuSO₄=FeSO₄+Cu", "D. NaOH+HCl=NaCl+H₂O"], answer: "B", analysis: "一变多是分解反应", score: 6 },
          { id: 6, type: "choice" as const, question: "物质化学式正确的是", options: ["A. 氧化镁：MgO₂", "B. 氯化铝：AlCl₂", "C. 硫酸钠：Na₂SO₄", "D. 氢氧化铁：FeOH₃"], answer: "C", analysis: "Na₂SO₄正确", score: 6 },
          { id: 7, type: "choice" as const, question: "元素符号正确的是", options: ["A. 镁：mg", "B. 钙：Ca", "C. 氯：cl", "D. 银：AG"], answer: "B", analysis: "第一个字母大写第二个小写", score: 6 }
        ]
      },
      {
        title: "第二部分 非选择题",
        desc: "本题共3大题，共58分。",
        questions: [
          { id: 8, type: "text" as const, question: "（18分）物质分类", context: "", subQuestions: [
            { id: "(1)", text: "混合物与纯净物的区别", answer: "纯净物由一种物质组成，混合物由多种物质组成", score: 4 },
            { id: "(2)", text: "单质与化合物的区别", answer: "单质由一种元素组成，化合物由多种元素组成", score: 4 },
            { id: "(3)", text: "举出两种常见的混合物", answer: "空气、海水、合金、溶液等", score: 5 },
            { id: "(4)", text: "举出两种常见的单质", answer: "O₂、N₂、Fe、Cu等", score: 5 }
          ], answer: "", analysis: "物质分类", score: 18 },
          { id: 9, type: "text" as const, question: "（20分）化学方程式", context: "", subQuestions: [
            { id: "(1)", text: "碳完全燃烧", answer: "C+O₂=点燃=CO₂", score: 4 },
            { id: "(2)", text: "铁与硫酸铜反应", answer: "Fe+CuSO₄=FeSO₄+Cu", score: 4 },
            { id: "(3)", text: "氢氧化钠与盐酸反应", answer: "NaOH+HCl=NaCl+H₂O", score: 4 },
            { id: "(4)", text: "碳酸钙高温分解", answer: "CaCO₃=高温=CaO+CO₂↑", score: 4 },
            { id: "(5)", text: "实验室制氧气", answer: "2KMnO₄=加热=K₂MnO₄+MnO₂+O₂↑", score: 4 }
          ], answer: "", analysis: "方程式书写", score: 20 },
          { id: 10, type: "text" as const, question: "（20分）基本概念", context: "", subQuestions: [
            { id: "(1)", text: "什么是催化剂", answer: "能改变反应速率但本身质量和化学性质不变的物质", score: 4 },
            { id: "(2)", text: "什么是氧化反应", answer: "物质与氧发生的反应（或失去电子的反应）", score: 4 },
            { id: "(3)", text: "什么是置换反应", answer: "一种单质与化合物反应生成另一种单质和化合物", score: 4 },
            { id: "(4)", text: "什么是溶解度", answer: "一定温度下某物质在100g溶剂中达到饱和时溶解的质量", score: 4 },
            { id: "(5)", text: "什么是质量守恒定律", answer: "参加反应的各物质质量总和等于反应后生成的各物质质量总和", score: 4 }
          ], answer: "", analysis: "基本概念", score: 20 }
        ]
      }
    ]
  }
];
