import { AIElementDetails } from '../types';

// 默认数据模板生成函数
const createDefaultDetails = (
  state: string, year: string, origin: string, mnemonic: string,
  shells: number[], abundance: string
): AIElementDetails => ({
  basicInfo: { state, discoveryYear: year, nameOrigin: origin },
  mnemonic,
  equations: [{ equation: "详见教材", condition: "-", phenomenon: "-", safety: "green" as const }],
  compounds: [{ name: "常见化合物", formula: "-", usage: "详见教材" }],
  examPoints: ["查看教材获取更多考点"],
  story: "详细故事请查阅化学史资料。",
  shells,
  spectrum: ["#4FC3F7", "#29B6F6"],
  abundance
});

// 本地元素详细数据
export const ELEMENT_DETAILS: Record<number, AIElementDetails> = {
  1: {
    basicInfo: { state: "气体", discoveryYear: "1766年", nameOrigin: "希腊语hydro+genes，意为形成水的" },
    mnemonic: "氢气最轻飘上天，无色无味可燃烧",
    equations: [
      { equation: "2H₂ + O₂ → 2H₂O", condition: "点燃", phenomenon: "淡蓝色火焰", safety: "yellow" },
      { equation: "Zn + H₂SO₄ → ZnSO₄ + H₂↑", condition: "常温", phenomenon: "产生气泡", safety: "green" }
    ],
    compounds: [
      { name: "水", formula: "H₂O", usage: "生命之源" },
      { name: "氨", formula: "NH₃", usage: "化肥原料" }
    ],
    examPoints: ["氢气验纯：收集试管点燃听声", "氢气是最轻的气体", "氢气还原CuO先通H₂后加热"],
    story: "1766年卡文迪什首次制得纯氢气，称为可燃空气。",
    shells: [1],
    spectrum: ["#FF0000", "#00FFFF", "#FF00FF"],
    abundance: "宇宙中最丰富，占75%"
  },
  2: {
    basicInfo: { state: "气体", discoveryYear: "1868年", nameOrigin: "希腊语helios(太阳)" },
    mnemonic: "氦气惰性不反应，气球飞艇最轻盈",
    equations: [{ equation: "无化学反应", condition: "-", phenomenon: "惰性气体", safety: "green" }],
    compounds: [{ name: "无稳定化合物", formula: "-", usage: "惰性气体不形成化合物" }],
    examPoints: ["氦气密度小，用于气球", "液氦用于超导研究"],
    story: "1868年在太阳光谱中首次发现。",
    shells: [2],
    spectrum: ["#FFFF00", "#FF6600"],
    abundance: "宇宙第二丰富，占24%"
  },
  3: {
    basicInfo: { state: "固体", discoveryYear: "1817年", nameOrigin: "希腊语lithos(石头)" },
    mnemonic: "锂钠钾铷铯钫，碱金属一家亲",
    equations: [
      { equation: "4Li + O₂ → 2Li₂O", condition: "点燃", phenomenon: "红色火焰", safety: "yellow" },
      { equation: "2Li + 2H₂O → 2LiOH + H₂↑", condition: "常温", phenomenon: "较缓慢反应", safety: "yellow" }
    ],
    compounds: [{ name: "碳酸锂", formula: "Li₂CO₃", usage: "锂电池原料" }],
    examPoints: ["锂是最轻金属", "锂燃烧只生成Li₂O不生成Li₂O₂"],
    story: "1817年在矿石中发现，现广泛用于锂电池。",
    shells: [2, 1],
    spectrum: ["#FF0000", "#FF3300"],
    abundance: "地壳中0.0017%"
  },
  4: createDefaultDetails("固体", "1798年", "源自绿柱石beryl", "铍轻硬耐高温，航空航天显身手", [2, 2], "地壳中0.00028%"),
  5: createDefaultDetails("固体", "1808年", "阿拉伯语buraq(硼砂)", "硼砂硼酸用途广，耐热玻璃它帮忙", [2, 3], "地壳中0.001%"),
  6: {
    basicInfo: { state: "固体", discoveryYear: "远古", nameOrigin: "拉丁语carbo(煤炭)" },
    mnemonic: "碳有金刚石石墨，有机化学它为主",
    equations: [
      { equation: "C + O₂ → CO₂", condition: "点燃", phenomenon: "完全燃烧", safety: "green" },
      { equation: "C + 2CuO → 2Cu + CO₂↑", condition: "高温", phenomenon: "黑变红", safety: "yellow" }
    ],
    compounds: [
      { name: "二氧化碳", formula: "CO₂", usage: "灭火剂" },
      { name: "甲烷", formula: "CH₄", usage: "天然气" }
    ],
    examPoints: ["同素异形体：金刚石、石墨、C60", "CO有毒，CO₂不支持燃烧"],
    story: "碳是人类最早认识的元素之一。",
    shells: [2, 4],
    spectrum: ["#FF6600", "#FFCC00"],
    abundance: "地壳中0.02%"
  },
  7: {
    basicInfo: { state: "气体", discoveryYear: "1772年", nameOrigin: "希腊语nitron(硝石)" },
    mnemonic: "氮气七八空气中，惰性保护用途多",
    equations: [
      { equation: "N₂ + 3H₂ ⇌ 2NH₃", condition: "高温高压催化剂", phenomenon: "合成氨", safety: "yellow" }
    ],
    compounds: [
      { name: "氨", formula: "NH₃", usage: "化肥原料" },
      { name: "硝酸", formula: "HNO₃", usage: "强酸" }
    ],
    examPoints: ["N≡N键能大，常温稳定", "氮的固定：N₂→含氮化合物"],
    story: "合成氨技术被誉为从空气中制造面包。",
    shells: [2, 5],
    spectrum: ["#FF0000", "#0000FF"],
    abundance: "大气中占78%"
  },
  8: {
    basicInfo: { state: "气体", discoveryYear: "1774年", nameOrigin: "希腊语oxy+genes(形成酸)" },
    mnemonic: "氧气助燃不可燃，生命呼吸第一关",
    equations: [
      { equation: "2H₂O₂ → 2H₂O + O₂↑", condition: "MnO₂催化", phenomenon: "产生气泡", safety: "green" }
    ],
    compounds: [
      { name: "水", formula: "H₂O", usage: "生命必需" },
      { name: "臭氧", formula: "O₃", usage: "杀菌" }
    ],
    examPoints: ["氧气检验：带火星木条复燃", "O₂和O₃是同素异形体"],
    story: "1774年普里斯特利和舍勒同时发现。",
    shells: [2, 6],
    spectrum: ["#FF0000", "#00FF00"],
    abundance: "地壳中最多(46%)"
  },
  9: {
    basicInfo: { state: "气体", discoveryYear: "1886年", nameOrigin: "拉丁语fluere(流动)" },
    mnemonic: "氟气剧毒最活泼，牙膏特氟含有它",
    equations: [
      { equation: "H₂ + F₂ → 2HF", condition: "暗处即可", phenomenon: "爆炸反应", safety: "red" }
    ],
    compounds: [
      { name: "氢氟酸", formula: "HF", usage: "蚀刻玻璃" },
      { name: "聚四氟乙烯", formula: "(CF₂)n", usage: "不粘锅涂层" }
    ],
    examPoints: ["氟是最活泼的非金属", "HF是弱酸但腐蚀性强", "HF腐蚀玻璃"],
    story: "多位化学家为制取氟而牺牲，1886年莫瓦桑终于成功。",
    shells: [2, 7],
    spectrum: ["#00FFFF", "#FFFF00"],
    abundance: "地壳中0.065%"
  },
  10: createDefaultDetails("气体", "1898年", "希腊语neos(新)", "霓虹灯里氖发光，红橙颜色最闪亮", [2, 8], "大气中0.0018%"),
  11: {
    basicInfo: { state: "固体", discoveryYear: "1807年", nameOrigin: "英语soda的拉丁化" },
    mnemonic: "钠银白软如蜡，遇水起火莫怕它",
    equations: [
      { equation: "2Na + 2H₂O → 2NaOH + H₂↑", condition: "常温", phenomenon: "浮熔游响红", safety: "red" },
      { equation: "2Na + O₂ → Na₂O₂", condition: "点燃", phenomenon: "黄色火焰", safety: "yellow" }
    ],
    compounds: [
      { name: "氯化钠", formula: "NaCl", usage: "食盐" },
      { name: "氢氧化钠", formula: "NaOH", usage: "强碱" }
    ],
    examPoints: ["钠保存在煤油中", "焰色反应：黄色", "钠与水反应现象"],
    story: "1807年戴维用电解法首次制得金属钠。",
    shells: [2, 8, 1],
    spectrum: ["#FFFF00", "#FFD700"],
    abundance: "地壳中2.3%"
  },
  12: {
    basicInfo: { state: "固体", discoveryYear: "1808年", nameOrigin: "古希腊城市Magnesia" },
    mnemonic: "镁条燃烧白光闪，照明弹里它最亮",
    equations: [
      { equation: "2Mg + O₂ → 2MgO", condition: "点燃", phenomenon: "耀眼白光", safety: "yellow" },
      { equation: "Mg + CO₂ → MgO + C", condition: "点燃", phenomenon: "在CO₂中燃烧", safety: "yellow" }
    ],
    compounds: [{ name: "氧化镁", formula: "MgO", usage: "耐火材料" }],
    examPoints: ["镁能在CO₂中燃烧", "镁燃烧不能直视"],
    story: "镁的闪光效应曾用于摄影闪光粉。",
    shells: [2, 8, 2],
    spectrum: ["#00FF00", "#00FFFF"],
    abundance: "地壳中2.1%"
  },
  13: {
    basicInfo: { state: "固体", discoveryYear: "1825年", nameOrigin: "拉丁语alumen(明矾)" },
    mnemonic: "铝轻导电又导热，易拉罐头是铝做",
    equations: [
      { equation: "2Al + 6HCl → 2AlCl₃ + 3H₂↑", condition: "常温", phenomenon: "产生气泡", safety: "green" },
      { equation: "2Al + 2NaOH + 2H₂O → 2NaAlO₂ + 3H₂↑", condition: "常温", phenomenon: "两性金属", safety: "green" }
    ],
    compounds: [
      { name: "氧化铝", formula: "Al₂O₃", usage: "刚玉" },
      { name: "氢氧化铝", formula: "Al(OH)₃", usage: "抗酸药" }
    ],
    examPoints: ["铝是两性金属", "铝热反应焊接铁轨"],
    story: "铝曾比黄金还贵，1886年电解铝发明后才普及。",
    shells: [2, 8, 3],
    spectrum: ["#0000FF", "#00FF00"],
    abundance: "地壳中含量最高的金属(8.1%)"
  },
  14: {
    basicInfo: { state: "固体", discoveryYear: "1824年", nameOrigin: "拉丁语silex(燧石)" },
    mnemonic: "硅是沙石主成分，半导体界它称王",
    equations: [
      { equation: "SiO₂ + 2NaOH → Na₂SiO₃ + H₂O", condition: "加热", phenomenon: "碱腐蚀玻璃", safety: "yellow" }
    ],
    compounds: [{ name: "二氧化硅", formula: "SiO₂", usage: "玻璃石英" }],
    examPoints: ["硅是半导体", "SiO₂是酸性氧化物但不溶于水", "HF能腐蚀玻璃"],
    story: "硅是现代电子工业的基础，硅谷因此得名。",
    shells: [2, 8, 4],
    spectrum: ["#FF0000", "#0000FF"],
    abundance: "地壳中27.7%"
  },
  15: {
    basicInfo: { state: "固体", discoveryYear: "1669年", nameOrigin: "希腊语phosphoros(带来光明)" },
    mnemonic: "白磷剧毒会自燃，火柴头里红磷现",
    equations: [
      { equation: "4P + 5O₂ → 2P₂O₅", condition: "点燃", phenomenon: "白烟弥漫", safety: "yellow" }
    ],
    compounds: [{ name: "磷酸", formula: "H₃PO₄", usage: "食品添加剂" }],
    examPoints: ["白磷红磷是同素异形体", "白磷有毒红磷无毒", "白磷着火点40°C"],
    story: "1669年在尿液中发现，白磷在黑暗中发光。",
    shells: [2, 8, 5],
    spectrum: ["#00FF00", "#FFFF00"],
    abundance: "地壳中0.1%"
  },
  16: {
    basicInfo: { state: "固体", discoveryYear: "远古", nameOrigin: "拉丁语sulphur" },
    mnemonic: "硫黄色火药里见，硫酸工业之母称",
    equations: [
      { equation: "S + O₂ → SO₂", condition: "点燃", phenomenon: "蓝紫色火焰", safety: "yellow" }
    ],
    compounds: [
      { name: "硫酸", formula: "H₂SO₄", usage: "工业之母" },
      { name: "二氧化硫", formula: "SO₂", usage: "漂白剂" }
    ],
    examPoints: ["SO₂使品红褪色，加热恢复", "浓硫酸有吸水性脱水性氧化性", "稀释浓硫酸酸入水"],
    story: "硫酸的大规模生产是化工发展的标志。",
    shells: [2, 8, 6],
    spectrum: ["#0000FF", "#FFFF00"],
    abundance: "地壳中0.026%"
  },
  17: {
    basicInfo: { state: "气体", discoveryYear: "1774年", nameOrigin: "希腊语chloros(黄绿色)" },
    mnemonic: "氯气黄绿有毒性，自来水中消毒用",
    equations: [
      { equation: "Cl₂ + H₂O ⇌ HCl + HClO", condition: "常温", phenomenon: "氯水黄绿色", safety: "red" }
    ],
    compounds: [
      { name: "盐酸", formula: "HCl", usage: "胃酸成分" },
      { name: "次氯酸钠", formula: "NaClO", usage: "84消毒液" }
    ],
    examPoints: ["氯气有毒", "氯水漂白性来自HClO", "干燥氯气不能漂白"],
    story: "一战中氯气被用作化学武器。",
    shells: [2, 8, 7],
    spectrum: ["#00FF00", "#FFFF00"],
    abundance: "地壳中0.013%"
  },
  18: createDefaultDetails("气体", "1894年", "希腊语argos(不活泼)", "氩气惰性灯里用，焊接保护气氛浓", [2, 8, 8], "大气中0.93%"),
  19: {
    basicInfo: { state: "固体", discoveryYear: "1807年", nameOrigin: "英语potash的拉丁化" },
    mnemonic: "钾比钠更活泼，焰色反应紫色火",
    equations: [
      { equation: "2K + 2H₂O → 2KOH + H₂↑", condition: "常温", phenomenon: "剧烈反应可能起火", safety: "red" }
    ],
    compounds: [{ name: "氯化钾", formula: "KCl", usage: "钾肥" }],
    examPoints: ["钾焰色反应紫色(透过蓝色钴玻璃)", "钾比钠更活泼"],
    story: "1807年戴维电解氢氧化钾得到钾。",
    shells: [2, 8, 8, 1],
    spectrum: ["#9900FF", "#FF00FF"],
    abundance: "地壳中2.1%"
  },
  20: {
    basicInfo: { state: "固体", discoveryYear: "1808年", nameOrigin: "拉丁语calx(石灰)" },
    mnemonic: "钙是骨骼主成分，石灰石里钙化身",
    equations: [
      { equation: "CaCO₃ → CaO + CO₂↑", condition: "高温", phenomenon: "石灰石分解", safety: "yellow" },
      { equation: "CaO + H₂O → Ca(OH)₂", condition: "常温", phenomenon: "放出大量热", safety: "yellow" }
    ],
    compounds: [
      { name: "碳酸钙", formula: "CaCO₃", usage: "石灰石大理石" },
      { name: "氧化钙", formula: "CaO", usage: "生石灰" }
    ],
    examPoints: ["焰色反应：砖红色", "石灰水吸收CO₂变浑浊"],
    story: "钙主要存在于骨骼和牙齿中。",
    shells: [2, 8, 8, 2],
    spectrum: ["#FF6600", "#FF0000"],
    abundance: "地壳中3.6%"
  },
  26: {
    basicInfo: { state: "固体", discoveryYear: "远古", nameOrigin: "拉丁语ferrum" },
    mnemonic: "铁是工业脊梁骨，赤橙黄绿化合物",
    equations: [
      { equation: "3Fe + 2O₂ → Fe₃O₄", condition: "点燃", phenomenon: "火星四射", safety: "yellow" },
      { equation: "Fe₂O₃ + 3CO → 2Fe + 3CO₂", condition: "高温", phenomenon: "炼铁原理", safety: "yellow" }
    ],
    compounds: [
      { name: "氧化铁", formula: "Fe₂O₃", usage: "铁红颜料" },
      { name: "四氧化三铁", formula: "Fe₃O₄", usage: "磁铁矿" }
    ],
    examPoints: ["Fe²⁺浅绿色，Fe³⁺黄色", "检验Fe³⁺用KSCN血红色", "铁在O₂中燃烧生成Fe₃O₄"],
    story: "铁器时代标志人类文明重大进步。",
    shells: [2, 8, 14, 2],
    spectrum: ["#FF0000", "#FF6600"],
    abundance: "地壳中5%"
  },
  29: {
    basicInfo: { state: "固体", discoveryYear: "远古", nameOrigin: "拉丁语cuprum(塞浦路斯)" },
    mnemonic: "铜是人类老朋友，导电导热一流货",
    equations: [
      { equation: "Cu + 4HNO₃(浓) → Cu(NO₃)₂ + 2NO₂↑ + 2H₂O", condition: "常温", phenomenon: "红棕色气体", safety: "red" }
    ],
    compounds: [{ name: "硫酸铜", formula: "CuSO₄·5H₂O", usage: "胆矾" }],
    examPoints: ["Cu²⁺蓝色", "铜不与稀硫酸反应", "电解精炼铜"],
    story: "铜器时代是人类文明的重要阶段。",
    shells: [2, 8, 18, 1],
    spectrum: ["#00FF00", "#00FFFF"],
    abundance: "地壳中0.006%"
  },
  47: {
    basicInfo: { state: "固体", discoveryYear: "远古", nameOrigin: "拉丁语argentum" },
    mnemonic: "银白闪亮导电强，照相首饰用途广",
    equations: [
      { equation: "AgNO₃ + NaCl → AgCl↓ + NaNO₃", condition: "常温", phenomenon: "白色沉淀", safety: "green" }
    ],
    compounds: [{ name: "硝酸银", formula: "AgNO₃", usage: "检验Cl⁻" }],
    examPoints: ["Ag⁺检验Cl⁻白色沉淀", "银的导电性最强"],
    story: "银自古以来就是贵重金属。",
    shells: [2, 8, 18, 18, 1],
    spectrum: ["#FFFFFF", "#C0C0C0"],
    abundance: "地壳中0.000007%"
  },
  79: {
    basicInfo: { state: "固体", discoveryYear: "远古", nameOrigin: "拉丁语aurum" },
    mnemonic: "金黄闪闪不变色，货币首饰最珍贵",
    equations: [
      { equation: "Au + HNO₃ + 4HCl → HAuCl₄ + NO↑ + 2H₂O", condition: "王水", phenomenon: "金溶解", safety: "red" }
    ],
    compounds: [{ name: "氯金酸", formula: "HAuCl₄", usage: "镀金" }],
    examPoints: ["金不与单一酸反应", "王水能溶解金", "金的延展性最好"],
    story: "金是人类最早使用的金属之一。",
    shells: [2, 8, 18, 32, 18, 1],
    spectrum: ["#FFD700", "#FFA500"],
    abundance: "地壳中0.0000004%"
  },
  // 21-30 过渡金属
  21: {
    basicInfo: { state: "固体", discoveryYear: "1879年", nameOrigin: "拉丁语Scandia(斯堪的纳维亚)" },
    mnemonic: "钪是稀土第一个，铝合金里提性能",
    equations: [
      { equation: "4Sc + 3O₂ → 2Sc₂O₃", condition: "高温", phenomenon: "生成白色氧化物", safety: "yellow" }
    ],
    compounds: [{ name: "氧化钪", formula: "Sc₂O₃", usage: "高强度陶瓷" }],
    examPoints: ["钪是第一个过渡金属", "钪铝合金用于航空航天"],
    story: "1879年瑞典化学家尼尔森发现钪，填补了门捷列夫周期表的空缺。",
    shells: [2, 8, 9, 2],
    spectrum: ["#FF0000", "#00FF00"],
    abundance: "地壳中0.0022%"
  },
  22: {
    basicInfo: { state: "固体", discoveryYear: "1791年", nameOrigin: "希腊神话泰坦神族Titans" },
    mnemonic: "钛轻硬耐腐蚀，航空植入好材质",
    equations: [
      { equation: "TiCl₄ + 2Mg → Ti + 2MgCl₂", condition: "高温氩气", phenomenon: "克罗尔法制钛", safety: "yellow" }
    ],
    compounds: [
      { name: "二氧化钛", formula: "TiO₂", usage: "白色颜料，防晒霜" },
      { name: "四氯化钛", formula: "TiCl₄", usage: "制取金属钛" }
    ],
    examPoints: ["钛的比强度高", "钛合金用于航空航天和人体植入", "TiO₂是重要白色颜料"],
    story: "钛的名字来源于希腊神话中的泰坦巨神，象征其强大。",
    shells: [2, 8, 10, 2],
    spectrum: ["#00FFFF", "#0000FF"],
    abundance: "地壳中0.63%"
  },
  23: {
    basicInfo: { state: "固体", discoveryYear: "1801年", nameOrigin: "北欧女神Vanadis" },
    mnemonic: "钒钢坚硬又耐磨，弹簧工具不可缺",
    equations: [
      { equation: "4V + 5O₂ → 2V₂O₅", condition: "高温", phenomenon: "生成黄色固体", safety: "yellow" }
    ],
    compounds: [{ name: "五氧化二钒", formula: "V₂O₅", usage: "接触法制硫酸催化剂" }],
    examPoints: ["V₂O₅是接触法制硫酸的催化剂", "钒钢用于制造工具和弹簧"],
    story: "钒有多种氧化态，化合物颜色丰富多彩。",
    shells: [2, 8, 11, 2],
    spectrum: ["#FFFF00", "#00FF00"],
    abundance: "地壳中0.012%"
  },
  24: {
    basicInfo: { state: "固体", discoveryYear: "1797年", nameOrigin: "希腊语chroma(颜色)" },
    mnemonic: "铬亮铬硬不锈钢，重铬酸钾橙红光",
    equations: [
      { equation: "4Cr + 3O₂ → 2Cr₂O₃", condition: "高温", phenomenon: "生成绿色氧化物", safety: "yellow" },
      { equation: "K₂Cr₂O₇ + 14HCl(浓) → 2KCl + 2CrCl₃ + 3Cl₂↑ + 7H₂O", condition: "加热", phenomenon: "制氯气", safety: "red" }
    ],
    compounds: [
      { name: "三氧化二铬", formula: "Cr₂O₃", usage: "绿色颜料" },
      { name: "重铬酸钾", formula: "K₂Cr₂O₇", usage: "氧化剂，橙红色" }
    ],
    examPoints: ["铬是不锈钢的主要合金元素", "Cr³⁺绿色，Cr₂O₇²⁻橙色，CrO₄²⁻黄色", "重铬酸钾有毒"],
    story: "铬的化合物颜色丰富多彩，因此以'颜色'命名。",
    shells: [2, 8, 13, 1],
    spectrum: ["#00FF00", "#FF0000"],
    abundance: "地壳中0.01%"
  },
  25: {
    basicInfo: { state: "固体", discoveryYear: "1774年", nameOrigin: "拉丁语magnes(磁石)" },
    mnemonic: "锰紫高锰酸钾强，二氧化锰催化王",
    equations: [
      { equation: "MnO₂ + 4HCl(浓) → MnCl₂ + Cl₂↑ + 2H₂O", condition: "加热", phenomenon: "实验室制氯气", safety: "red" },
      { equation: "2KMnO₄ → K₂MnO₄ + MnO₂ + O₂↑", condition: "加热", phenomenon: "制氧气", safety: "yellow" }
    ],
    compounds: [
      { name: "二氧化锰", formula: "MnO₂", usage: "催化剂，干电池" },
      { name: "高锰酸钾", formula: "KMnO₄", usage: "强氧化剂，消毒剂" }
    ],
    examPoints: ["MnO₂是H₂O₂分解的催化剂", "KMnO₄溶液紫红色，强氧化性", "高锰酸钾见光分解"],
    story: "高锰酸钾的紫色溶液是化学实验室的标志性试剂。",
    shells: [2, 8, 13, 2],
    spectrum: ["#FF00FF", "#0000FF"],
    abundance: "地壳中0.095%"
  },
  27: {
    basicInfo: { state: "固体", discoveryYear: "1735年", nameOrigin: "德语Kobold(妖精)" },
    mnemonic: "钴蓝颜色真好看，锂电池里它关键",
    equations: [
      { equation: "3Co + 2O₂ → Co₃O₄", condition: "高温", phenomenon: "生成黑色氧化物", safety: "yellow" }
    ],
    compounds: [
      { name: "氯化钴", formula: "CoCl₂", usage: "变色干燥剂（蓝→粉）" },
      { name: "钴酸锂", formula: "LiCoO₂", usage: "锂电池正极材料" }
    ],
    examPoints: ["钴蓝是著名蓝色颜料", "CoCl₂干燥时蓝色，吸水后粉红色", "钴是维生素B12组成元素"],
    story: "钴的名字来源于德国矿工传说中的妖精Kobold。",
    shells: [2, 8, 15, 2],
    spectrum: ["#0000FF", "#FF00FF"],
    abundance: "地壳中0.0025%"
  },
  28: {
    basicInfo: { state: "固体", discoveryYear: "1751年", nameOrigin: "德语Kupfernickel(假铜)" },
    mnemonic: "镍是硬币好材料，不锈钢里添光彩",
    equations: [
      { equation: "Ni + 2HCl → NiCl₂ + H₂↑", condition: "常温", phenomenon: "绿色溶液，产生气泡", safety: "green" }
    ],
    compounds: [
      { name: "硫酸镍", formula: "NiSO₄", usage: "电镀液" },
      { name: "氯化镍", formula: "NiCl₂", usage: "催化剂" }
    ],
    examPoints: ["镍是不锈钢的重要合金元素", "Ni²⁺溶液呈绿色", "镍用于硬币和电镀"],
    story: "矿工曾把镍矿误认为铜矿，因炼不出铜而称之为'假铜矿'。",
    shells: [2, 8, 16, 2],
    spectrum: ["#00FF00", "#00FFFF"],
    abundance: "地壳中0.0084%"
  },
  30: {
    basicInfo: { state: "固体", discoveryYear: "远古", nameOrigin: "德语Zinke(尖刺)" },
    mnemonic: "锌白皮肤不怕晒，镀锌铁皮防腐蚀",
    equations: [
      { equation: "Zn + 2HCl → ZnCl₂ + H₂↑", condition: "常温", phenomenon: "剧烈产生气泡", safety: "green" },
      { equation: "Zn + 2NaOH → Na₂ZnO₂ + H₂↑", condition: "加热", phenomenon: "锌是两性金属", safety: "yellow" },
      { equation: "Zn + CuSO₄ → ZnSO₄ + Cu", condition: "常温", phenomenon: "红色铜析出", safety: "green" }
    ],
    compounds: [
      { name: "氧化锌", formula: "ZnO", usage: "防晒霜，白色颜料" },
      { name: "硫酸锌", formula: "ZnSO₄", usage: "眼药水" }
    ],
    examPoints: ["锌是两性金属", "锌比铁活泼，镀锌可防腐", "干电池负极是锌"],
    story: "锌在中国古代就用于制造黄铜。",
    shells: [2, 8, 18, 2],
    spectrum: ["#0000FF", "#00FFFF"],
    abundance: "地壳中0.007%"
  },
  // 31-36 第四周期
  31: {
    basicInfo: { state: "固体", discoveryYear: "1875年", nameOrigin: "拉丁语Gallia(法国)" },
    mnemonic: "镓熔点低又稀奇，手心温度能融它",
    equations: [
      { equation: "4Ga + 3O₂ → 2Ga₂O₃", condition: "高温", phenomenon: "生成白色氧化物", safety: "yellow" }
    ],
    compounds: [{ name: "砷化镓", formula: "GaAs", usage: "半导体，LED" }],
    examPoints: ["镓熔点29.76°C，可在手中融化", "镓是门捷列夫预测的eka-aluminium"],
    story: "1875年法国化学家布瓦博德朗发现镓，证实了门捷列夫的预言。",
    shells: [2, 8, 18, 3],
    spectrum: ["#FF00FF", "#00FFFF"],
    abundance: "地壳中0.0019%"
  },
  32: {
    basicInfo: { state: "固体", discoveryYear: "1886年", nameOrigin: "拉丁语Germania(德国)" },
    mnemonic: "锗是半导体先驱，光纤红外它来帮",
    equations: [
      { equation: "Ge + O₂ → GeO₂", condition: "高温", phenomenon: "生成白色氧化物", safety: "yellow" }
    ],
    compounds: [{ name: "二氧化锗", formula: "GeO₂", usage: "光纤材料" }],
    examPoints: ["锗是第一代半导体材料", "锗透过红外线", "门捷列夫预言的eka-silicon"],
    story: "1886年德国化学家温克勒发现锗，验证了周期律的正确性。",
    shells: [2, 8, 18, 4],
    spectrum: ["#FF0000", "#FFFF00"],
    abundance: "地壳中0.00015%"
  },
  33: {
    basicInfo: { state: "固体", discoveryYear: "约1250年", nameOrigin: "希腊语arsenikon(雄黄)" },
    mnemonic: "砒霜剧毒千古传，半导体里也有它",
    equations: [
      { equation: "4As + 3O₂ → 2As₂O₃", condition: "加热", phenomenon: "生成白色砒霜", safety: "red" }
    ],
    compounds: [
      { name: "三氧化二砷", formula: "As₂O₃", usage: "砒霜，剧毒" },
      { name: "砷化镓", formula: "GaAs", usage: "半导体" }
    ],
    examPoints: ["砷及其化合物大多有毒", "As₂O₃俗称砒霜", "砷化镓是重要半导体"],
    story: "砷因其毒性在历史上臭名昭著，被称为'继承粉'。",
    shells: [2, 8, 18, 5],
    spectrum: ["#FFFF00", "#00FF00"],
    abundance: "地壳中0.00018%"
  },
  34: {
    basicInfo: { state: "固体", discoveryYear: "1817年", nameOrigin: "希腊语selene(月亮)" },
    mnemonic: "硒是健康微量素，光电复印它帮助",
    equations: [
      { equation: "Se + O₂ → SeO₂", condition: "加热", phenomenon: "生成白色氧化物", safety: "yellow" }
    ],
    compounds: [
      { name: "二氧化硒", formula: "SeO₂", usage: "氧化剂" },
      { name: "硒化氢", formula: "H₂Se", usage: "有毒气体" }
    ],
    examPoints: ["硒是人体必需微量元素", "硒的光电导性用于复印机", "硒过量有毒"],
    story: "硒以月亮女神命名，因为它与碲(以地球命名)性质相似。",
    shells: [2, 8, 18, 6],
    spectrum: ["#FF0000", "#FF6600"],
    abundance: "地壳中0.00005%"
  },
  35: {
    basicInfo: { state: "液体", discoveryYear: "1826年", nameOrigin: "希腊语bromos(恶臭)" },
    mnemonic: "溴是液态非金属，红棕颜色味道臭",
    equations: [
      { equation: "Cl₂ + 2NaBr → 2NaCl + Br₂", condition: "常温", phenomenon: "氯置换溴", safety: "yellow" },
      { equation: "Br₂ + H₂O ⇌ HBr + HBrO", condition: "常温", phenomenon: "溴水", safety: "yellow" }
    ],
    compounds: [
      { name: "溴化银", formula: "AgBr", usage: "感光材料" },
      { name: "溴化钠", formula: "NaBr", usage: "镇静剂" }
    ],
    examPoints: ["溴是常温下唯一液态非金属", "溴水呈橙红色", "AgBr感光用于胶卷"],
    story: "溴因其刺鼻的气味而以'恶臭'命名。",
    shells: [2, 8, 18, 7],
    spectrum: ["#FF0000", "#FF6600"],
    abundance: "地壳中0.00024%"
  },
  36: {
    basicInfo: { state: "气体", discoveryYear: "1898年", nameOrigin: "希腊语kryptos(隐藏)" },
    mnemonic: "氪气惰性灯里亮，激光闪光它帮忙",
    equations: [
      { equation: "无常见反应", condition: "-", phenomenon: "惰性气体", safety: "green" }
    ],
    compounds: [{ name: "二氟化氪", formula: "KrF₂", usage: "强氧化剂(不稳定)" }],
    examPoints: ["氪是惰性气体", "氪气用于闪光灯和激光", "氪可以形成少量化合物"],
    story: "氪以'隐藏'命名，因为它难以被发现。",
    shells: [2, 8, 18, 8],
    spectrum: ["#00FF00", "#00FFFF"],
    abundance: "大气中0.0001%"
  },
  // 37-54 第五周期重要元素
  37: {
    basicInfo: { state: "固体", discoveryYear: "1861年", nameOrigin: "拉丁语rubidus(深红色)" },
    mnemonic: "铷比钾更活泼，光谱红线它发出",
    equations: [
      { equation: "2Rb + 2H₂O → 2RbOH + H₂↑", condition: "常温", phenomenon: "剧烈反应起火", safety: "red" }
    ],
    compounds: [{ name: "氯化铷", formula: "RbCl", usage: "光电管" }],
    examPoints: ["铷比钾更活泼", "铷的焰色反应紫红色", "铷用于原子钟"],
    story: "铷因其光谱中特征红线而得名。",
    shells: [2, 8, 18, 8, 1],
    spectrum: ["#FF0000", "#9900FF"],
    abundance: "地壳中0.009%"
  },
  38: {
    basicInfo: { state: "固体", discoveryYear: "1790年", nameOrigin: "苏格兰村庄Strontian" },
    mnemonic: "锶红烟花最漂亮，骨骼扫描它帮忙",
    equations: [
      { equation: "Sr + 2H₂O → Sr(OH)₂ + H₂↑", condition: "常温", phenomenon: "反应较剧烈", safety: "yellow" }
    ],
    compounds: [{ name: "碳酸锶", formula: "SrCO₃", usage: "烟火，显像管" }],
    examPoints: ["锶的焰色反应洋红色", "锶用于红色烟火", "锶-90是放射性同位素"],
    story: "锶以苏格兰的斯特朗申村命名。",
    shells: [2, 8, 18, 8, 2],
    spectrum: ["#FF0000", "#FF3300"],
    abundance: "地壳中0.036%"
  },
  39: {
    basicInfo: { state: "固体", discoveryYear: "1794年", nameOrigin: "瑞典村庄Ytterby" },
    mnemonic: "钇是稀土好帮手，LED荧光它来凑",
    equations: [
      { equation: "4Y + 3O₂ → 2Y₂O₃", condition: "高温", phenomenon: "生成白色氧化物", safety: "yellow" }
    ],
    compounds: [{ name: "氧化钇", formula: "Y₂O₃", usage: "荧光粉，超导材料" }],
    examPoints: ["钇属于稀土元素", "钇用于LED和激光", "钇钡铜氧是高温超导材料"],
    story: "钇以瑞典的伊特比村命名，该村发现了多种稀土元素。",
    shells: [2, 8, 18, 9, 2],
    spectrum: ["#00FF00", "#00FFFF"],
    abundance: "地壳中0.0033%"
  },
  40: {
    basicInfo: { state: "固体", discoveryYear: "1789年", nameOrigin: "矿物锆石zircon" },
    mnemonic: "锆石闪亮像钻石，核反应堆它护驾",
    equations: [
      { equation: "Zr + O₂ → ZrO₂", condition: "高温", phenomenon: "生成白色氧化物", safety: "yellow" }
    ],
    compounds: [{ name: "氧化锆", formula: "ZrO₂", usage: "人造钻石，陶瓷" }],
    examPoints: ["氧化锆硬度高，用于人造宝石", "锆合金用于核反应堆", "锆对中子吸收少"],
    story: "锆石自古就被用作宝石，氧化锆是钻石的替代品。",
    shells: [2, 8, 18, 10, 2],
    spectrum: ["#FFFFFF", "#E0E0E0"],
    abundance: "地壳中0.019%"
  },
  41: {
    basicInfo: { state: "固体", discoveryYear: "1801年", nameOrigin: "希腊神话Niobe(尼俄伯)" },
    mnemonic: "铌是超导好材料，MRI里它最俏",
    equations: [
      { equation: "4Nb + 5O₂ → 2Nb₂O₅", condition: "高温", phenomenon: "生成白色氧化物", safety: "yellow" }
    ],
    compounds: [{ name: "五氧化二铌", formula: "Nb₂O₅", usage: "光学玻璃" }],
    examPoints: ["铌钛合金用于超导磁体", "铌用于MRI设备", "铌是钽的姊妹元素"],
    story: "铌以希腊神话中坦塔罗斯的女儿尼俄伯命名。",
    shells: [2, 8, 18, 12, 1],
    spectrum: ["#00FFFF", "#0000FF"],
    abundance: "地壳中0.002%"
  },
  42: {
    basicInfo: { state: "固体", discoveryYear: "1781年", nameOrigin: "希腊语molybdos(铅)" },
    mnemonic: "钼是钢铁好伙伴，润滑耐热它最棒",
    equations: [
      { equation: "2Mo + 3O₂ → 2MoO₃", condition: "高温", phenomenon: "生成白色氧化物", safety: "yellow" }
    ],
    compounds: [
      { name: "二硫化钼", formula: "MoS₂", usage: "固体润滑剂" },
      { name: "三氧化钼", formula: "MoO₃", usage: "催化剂" }
    ],
    examPoints: ["钼钢耐高温", "MoS₂是固体润滑剂", "钼是人体必需微量元素"],
    story: "钼最初被误认为是铅矿，因此以铅命名。",
    shells: [2, 8, 18, 13, 1],
    spectrum: ["#C0C0C0", "#808080"],
    abundance: "地壳中0.00012%"
  },
  43: {
    basicInfo: { state: "固体(放射性)", discoveryYear: "1937年", nameOrigin: "希腊语technetos(人造)" },
    mnemonic: "锝是人造第一个，医学成像它出力",
    equations: [
      { equation: "放射性衰变", condition: "-", phenomenon: "β衰变", safety: "red" }
    ],
    compounds: [{ name: "高锝酸钾", formula: "KTcO₄", usage: "医学成像" }],
    examPoints: ["锝是第一个人工合成元素", "锝-99m用于医学成像", "锝没有稳定同位素"],
    story: "1937年意大利科学家用氘轰击钼首次合成锝，是首个人造元素。",
    shells: [2, 8, 18, 13, 2],
    spectrum: ["#FF00FF", "#FF0000"],
    abundance: "地壳中极微量(人造)"
  },
  44: {
    basicInfo: { state: "固体", discoveryYear: "1844年", nameOrigin: "拉丁语Ruthenia(俄罗斯)" },
    mnemonic: "钌是铂族好成员，催化电极它来显",
    equations: [
      { equation: "Ru + 2O₂ → RuO₄", condition: "高温", phenomenon: "生成挥发性氧化物", safety: "red" }
    ],
    compounds: [{ name: "二氧化钌", formula: "RuO₂", usage: "电极材料" }],
    examPoints: ["钌属于铂族元素", "钌用于电触点和催化剂", "RuO₄有毒且挥发"],
    story: "钌以俄罗斯命名，是在俄罗斯铂矿中发现的。",
    shells: [2, 8, 18, 15, 1],
    spectrum: ["#C0C0C0", "#A0A0A0"],
    abundance: "地壳中0.0000001%"
  },
  45: {
    basicInfo: { state: "固体", discoveryYear: "1803年", nameOrigin: "希腊语rhodon(玫瑰)" },
    mnemonic: "铑是最贵金属王，尾气净化它最强",
    equations: [
      { equation: "化学性质极稳定", condition: "-", phenomenon: "不与一般酸反应", safety: "green" }
    ],
    compounds: [{ name: "氯化铑", formula: "RhCl₃", usage: "催化剂" }],
    examPoints: ["铑是最昂贵的金属之一", "铑用于汽车尾气催化转化器", "铑化学性质极稳定"],
    story: "铑因其盐溶液呈玫瑰色而得名。",
    shells: [2, 8, 18, 16, 1],
    spectrum: ["#E8E8E8", "#D0D0D0"],
    abundance: "地壳中0.0000001%"
  },
  46: {
    basicInfo: { state: "固体", discoveryYear: "1803年", nameOrigin: "小行星Pallas(帕拉斯)" },
    mnemonic: "钯能吸氢九百倍，催化加氢它最配",
    equations: [
      { equation: "Pd + H₂ → PdH₀.₆", condition: "常温", phenomenon: "吸收氢气", safety: "green" }
    ],
    compounds: [{ name: "氯化钯", formula: "PdCl₂", usage: "催化剂" }],
    examPoints: ["钯能吸收900倍体积的氢气", "钯用于催化加氢反应", "钯用于汽车尾气处理"],
    story: "钯以当时新发现的小行星帕拉斯命名。",
    shells: [2, 8, 18, 18],
    spectrum: ["#D4AF37", "#C0C0C0"],
    abundance: "地壳中0.0000015%"
  },
  48: {
    basicInfo: { state: "固体", discoveryYear: "1817年", nameOrigin: "希腊语kadmeia(菱锌矿)" },
    mnemonic: "镉黄颜色真漂亮，但是有毒要提防",
    equations: [
      { equation: "Cd + 2HCl → CdCl₂ + H₂↑", condition: "常温", phenomenon: "产生气泡", safety: "red" }
    ],
    compounds: [
      { name: "硫化镉", formula: "CdS", usage: "镉黄颜料" },
      { name: "氧化镉", formula: "CdO", usage: "电池材料" }
    ],
    examPoints: ["镉及其化合物有毒", "镉黄是重要颜料", "镍镉电池含镉"],
    story: "镉因痛痛病而闻名，长期摄入会导致骨骼软化。",
    shells: [2, 8, 18, 18, 2],
    spectrum: ["#FFD700", "#FFA500"],
    abundance: "地壳中0.000015%"
  },
  49: {
    basicInfo: { state: "固体", discoveryYear: "1863年", nameOrigin: "拉丁语indicum(靛蓝)" },
    mnemonic: "铟是触屏好材料，ITO玻璃它来造",
    equations: [
      { equation: "4In + 3O₂ → 2In₂O₃", condition: "高温", phenomenon: "生成氧化物", safety: "yellow" }
    ],
    compounds: [{ name: "氧化铟锡", formula: "ITO", usage: "触摸屏透明导电膜" }],
    examPoints: ["ITO用于触摸屏", "铟是稀散金属", "铟熔点低，易熔合金"],
    story: "铟因其光谱中的靛蓝色谱线而得名。",
    shells: [2, 8, 18, 18, 3],
    spectrum: ["#4B0082", "#0000FF"],
    abundance: "地壳中0.000021%"
  },
  50: {
    basicInfo: { state: "固体", discoveryYear: "远古", nameOrigin: "拉丁语stannum" },
    mnemonic: "锡是焊接好帮手，马口铁罐它来护",
    equations: [
      { equation: "Sn + 2HCl → SnCl₂ + H₂↑", condition: "常温", phenomenon: "缓慢产生气泡", safety: "green" },
      { equation: "Sn + 4HNO₃(浓) → SnO₂ + 4NO₂↑ + 2H₂O", condition: "加热", phenomenon: "生成白色沉淀", safety: "red" }
    ],
    compounds: [
      { name: "氯化亚锡", formula: "SnCl₂", usage: "还原剂" },
      { name: "二氧化锡", formula: "SnO₂", usage: "锡石" }
    ],
    examPoints: ["锡有灰锡白锡两种同素异形体", "低温下白锡变灰锡(锡疫)", "锡用于焊接和镀锡"],
    story: "青铜器时代锡与铜合金制成青铜，推动了人类文明。",
    shells: [2, 8, 18, 18, 4],
    spectrum: ["#C0C0C0", "#A0A0A0"],
    abundance: "地壳中0.00022%"
  },
  51: {
    basicInfo: { state: "固体", discoveryYear: "远古", nameOrigin: "希腊语anti+monos(不单独)" },
    mnemonic: "锑是阻燃好材料，铅蓄电池它添彩",
    equations: [
      { equation: "4Sb + 3O₂ → 2Sb₂O₃", condition: "加热", phenomenon: "生成白色氧化物", safety: "yellow" }
    ],
    compounds: [
      { name: "三氧化二锑", formula: "Sb₂O₃", usage: "阻燃剂" },
      { name: "辉锑矿", formula: "Sb₂S₃", usage: "锑的主要矿石" }
    ],
    examPoints: ["锑用于阻燃剂", "锑铅合金用于蓄电池极板", "锑是半金属"],
    story: "锑自古就被用于化妆品，埃及人用辉锑矿描眉。",
    shells: [2, 8, 18, 18, 5],
    spectrum: ["#C0C0C0", "#808080"],
    abundance: "地壳中0.00002%"
  },
  52: {
    basicInfo: { state: "固体", discoveryYear: "1782年", nameOrigin: "拉丁语tellus(地球)" },
    mnemonic: "碲是太阳能新星，半导体里它来拼",
    equations: [
      { equation: "Te + O₂ → TeO₂", condition: "加热", phenomenon: "生成白色氧化物", safety: "yellow" }
    ],
    compounds: [
      { name: "碲化镉", formula: "CdTe", usage: "薄膜太阳能电池" },
      { name: "二氧化碲", formula: "TeO₂", usage: "光学材料" }
    ],
    examPoints: ["碲化镉用于太阳能电池", "碲是半金属", "碲与硒是姊妹元素"],
    story: "碲以地球女神命名，与以月亮女神命名的硒相对应。",
    shells: [2, 8, 18, 18, 6],
    spectrum: ["#C0C0C0", "#A0A0A0"],
    abundance: "地壳中0.000001%"
  },
  53: {
    basicInfo: { state: "固体", discoveryYear: "1811年", nameOrigin: "希腊语iodes(紫色)" },
    mnemonic: "碘是紫黑有光泽，甲状腺素不可缺",
    equations: [
      { equation: "Cl₂ + 2KI → 2KCl + I₂", condition: "常温", phenomenon: "氯置换碘", safety: "green" },
      { equation: "I₂ + 淀粉 → 蓝色", condition: "常温", phenomenon: "碘遇淀粉变蓝", safety: "green" }
    ],
    compounds: [
      { name: "碘化钾", formula: "KI", usage: "补碘剂" },
      { name: "碘酒", formula: "I₂/C₂H₅OH", usage: "消毒剂" }
    ],
    examPoints: ["碘遇淀粉变蓝色", "碘易升华", "碘是人体必需微量元素"],
    story: "碘因其蒸气呈紫色而得名。碘缺乏会导致甲状腺肿大。",
    shells: [2, 8, 18, 18, 7],
    spectrum: ["#9900FF", "#FF00FF"],
    abundance: "地壳中0.000045%"
  },
  54: {
    basicInfo: { state: "气体", discoveryYear: "1898年", nameOrigin: "希腊语xenos(陌生的)" },
    mnemonic: "氙气惰性能发光，麻醉推进它都行",
    equations: [
      { equation: "Xe + 2F₂ → XeF₄", condition: "加热加压", phenomenon: "生成氟化物", safety: "yellow" }
    ],
    compounds: [{ name: "四氟化氙", formula: "XeF₄", usage: "强氧化剂" }],
    examPoints: ["氙是最早合成化合物的惰性气体", "氙气用于闪光灯", "氙气可做麻醉剂"],
    story: "1962年巴特利特首次合成氙的化合物，打破了惰性气体不反应的观念。",
    shells: [2, 8, 18, 18, 8],
    spectrum: ["#00FFFF", "#0000FF"],
    abundance: "大气中0.0000087%"
  },
  // 55-56 第六周期碱金属碱土金属
  55: {
    basicInfo: { state: "固体", discoveryYear: "1860年", nameOrigin: "拉丁语caesius(天蓝色)" },
    mnemonic: "铯是最活泼金属，原子钟里它最准",
    equations: [
      { equation: "2Cs + 2H₂O → 2CsOH + H₂↑", condition: "常温", phenomenon: "爆炸性反应", safety: "red" }
    ],
    compounds: [{ name: "氯化铯", formula: "CsCl", usage: "原子钟" }],
    examPoints: ["铯是最活泼的稳定金属", "铯原子钟极其精确", "铯与水剧烈反应"],
    story: "铯因其光谱中的蓝色谱线而得名，用于最精确的原子钟。",
    shells: [2, 8, 18, 18, 8, 1],
    spectrum: ["#0000FF", "#00FFFF"],
    abundance: "地壳中0.0003%"
  },
  56: {
    basicInfo: { state: "固体", discoveryYear: "1808年", nameOrigin: "希腊语barys(重)" },
    mnemonic: "钡餐检查胃肠道，绿色烟火它最好",
    equations: [
      { equation: "Ba + 2H₂O → Ba(OH)₂ + H₂↑", condition: "常温", phenomenon: "反应剧烈", safety: "yellow" }
    ],
    compounds: [
      { name: "硫酸钡", formula: "BaSO₄", usage: "钡餐，X射线造影" },
      { name: "氯化钡", formula: "BaCl₂", usage: "检验SO₄²⁻" }
    ],
    examPoints: ["钡的焰色反应黄绿色", "BaSO₄不溶于酸用于钡餐", "Ba²⁺有毒，BaSO₄无毒"],
    story: "钡以'重'命名，因为它的密度较大。",
    shells: [2, 8, 18, 18, 8, 2],
    spectrum: ["#00FF00", "#FFFF00"],
    abundance: "地壳中0.034%"
  },
  // 78-82 贵金属和常见重金属
  78: {
    basicInfo: { state: "固体", discoveryYear: "1735年", nameOrigin: "西班牙语platina(小银)" },
    mnemonic: "铂金首饰最名贵，催化转化它来配",
    equations: [
      { equation: "3Pt + 4HNO₃ + 18HCl → 3H₂PtCl₆ + 4NO↑ + 8H₂O", condition: "王水", phenomenon: "铂溶解", safety: "red" }
    ],
    compounds: [{ name: "氯铂酸", formula: "H₂PtCl₆", usage: "催化剂原料" }],
    examPoints: ["铂是贵金属，化学性质稳定", "铂用于汽车尾气催化转化器", "铂金首饰"],
    story: "铂最初被西班牙人认为是'劣等银'而丢弃。",
    shells: [2, 8, 18, 32, 17, 1],
    spectrum: ["#E5E4E2", "#C0C0C0"],
    abundance: "地壳中0.0000005%"
  },
  80: {
    basicInfo: { state: "液体", discoveryYear: "远古", nameOrigin: "罗马神Mercury(墨丘利)" },
    mnemonic: "汞是液态金属王，温度计里它帮忙",
    equations: [
      { equation: "Hg + S → HgS", condition: "研磨", phenomenon: "生成黑色硫化汞", safety: "red" }
    ],
    compounds: [
      { name: "氯化汞", formula: "HgCl₂", usage: "升汞，剧毒" },
      { name: "硫化汞", formula: "HgS", usage: "朱砂，颜料" }
    ],
    examPoints: ["汞是常温下唯一液态金属", "汞蒸气有毒", "汞的化合物大多有毒"],
    story: "汞以罗马神使墨丘利命名，因其流动性像飞翔。",
    shells: [2, 8, 18, 32, 18, 2],
    spectrum: ["#C0C0C0", "#00FFFF"],
    abundance: "地壳中0.000008%"
  },
  82: {
    basicInfo: { state: "固体", discoveryYear: "远古", nameOrigin: "拉丁语plumbum" },
    mnemonic: "铅重软又耐腐蚀，蓄电池里不可少",
    equations: [
      { equation: "Pb + 2HCl → PbCl₂ + H₂↑", condition: "加热", phenomenon: "生成白色沉淀", safety: "yellow" }
    ],
    compounds: [
      { name: "氧化铅", formula: "PbO", usage: "黄丹，颜料" },
      { name: "四氧化三铅", formula: "Pb₃O₄", usage: "红丹，防锈漆" }
    ],
    examPoints: ["铅及其化合物有毒", "铅蓄电池用于汽车", "铅能防辐射"],
    story: "铅是人类最早使用的金属之一，罗马人用铅管输水。",
    shells: [2, 8, 18, 32, 18, 4],
    spectrum: ["#808080", "#A0A0A0"],
    abundance: "地壳中0.0014%"
  },
  // 57-71 镧系元素
  57: {
    basicInfo: { state: "固体", discoveryYear: "1839年", nameOrigin: "希腊语lanthanein(隐藏)" },
    mnemonic: "镧系元素第一位，混合稀土它来配",
    equations: [{ equation: "4La + 3O₂ → 2La₂O₃", condition: "高温", phenomenon: "生成白色氧化物", safety: "yellow" }],
    compounds: [{ name: "氧化镧", formula: "La₂O₃", usage: "光学玻璃，催化剂" }],
    examPoints: ["镧是镧系元素第一个", "镧用于混合动力汽车电池", "稀土元素化学性质相似"],
    story: "镧以'隐藏'命名，因为它长期隐藏在铈矿中未被发现。",
    shells: [2, 8, 18, 18, 9, 2],
    spectrum: ["#00FF00", "#00FFFF"],
    abundance: "地壳中0.0039%"
  },
  58: {
    basicInfo: { state: "固体", discoveryYear: "1803年", nameOrigin: "小行星Ceres(谷神星)" },
    mnemonic: "铈是打火石主角，抛光粉里它最好",
    equations: [{ equation: "Ce + O₂ → CeO₂", condition: "加热", phenomenon: "生成黄色氧化物", safety: "yellow" }],
    compounds: [{ name: "二氧化铈", formula: "CeO₂", usage: "抛光粉，汽车尾气催化" }],
    examPoints: ["铈是稀土中含量最多的", "打火石主要成分是铈", "CeO₂用于玻璃抛光"],
    story: "铈以谷神星命名，与当时刚发现的小行星同名。",
    shells: [2, 8, 18, 19, 9, 2],
    spectrum: ["#FFFF00", "#FFD700"],
    abundance: "地壳中0.0066%"
  },
  59: {
    basicInfo: { state: "固体", discoveryYear: "1885年", nameOrigin: "希腊语prasios+didymos(绿色双生)" },
    mnemonic: "镨绿颜色很特别，护目玻璃它来设",
    equations: [{ equation: "4Pr + 3O₂ → 2Pr₂O₃", condition: "高温", phenomenon: "生成绿色氧化物", safety: "yellow" }],
    compounds: [{ name: "氧化镨", formula: "Pr₆O₁₁", usage: "陶瓷颜料，磁铁" }],
    examPoints: ["镨用于护目镜", "镨钕磁铁性能优异", "镨的化合物呈绿色"],
    story: "镨从原来的'双生元素'中分离出来，以绿色命名。",
    shells: [2, 8, 18, 21, 8, 2],
    spectrum: ["#00FF00", "#008000"],
    abundance: "地壳中0.00092%"
  },
  60: {
    basicInfo: { state: "固体", discoveryYear: "1885年", nameOrigin: "希腊语neos+didymos(新双生)" },
    mnemonic: "钕磁铁力最强，电机耳机它帮忙",
    equations: [{ equation: "4Nd + 3O₂ → 2Nd₂O₃", condition: "高温", phenomenon: "生成淡紫色氧化物", safety: "yellow" }],
    compounds: [{ name: "钕铁硼", formula: "Nd₂Fe₁₄B", usage: "最强永磁体" }],
    examPoints: ["钕磁铁是最强永磁体", "钕用于电动汽车电机", "钕激光用于眼科手术"],
    story: "钕磁铁的发明使小型化电机成为可能，改变了现代科技。",
    shells: [2, 8, 18, 22, 8, 2],
    spectrum: ["#9900FF", "#FF00FF"],
    abundance: "地壳中0.0042%"
  },
  61: {
    basicInfo: { state: "固体(放射性)", discoveryYear: "1945年", nameOrigin: "希腊神话Prometheus(普罗米修斯)" },
    mnemonic: "钷是稀土放射性，核电池里显身影",
    equations: [{ equation: "放射性衰变", condition: "-", phenomenon: "β衰变", safety: "red" }],
    compounds: [{ name: "氯化钷", formula: "PmCl₃", usage: "核电池" }],
    examPoints: ["钷是唯一没有稳定同位素的稀土", "钷用于核电池", "自然界几乎不存在"],
    story: "钷以盗火的普罗米修斯命名，象征核能的力量。",
    shells: [2, 8, 18, 23, 8, 2],
    spectrum: ["#FF0000", "#FF6600"],
    abundance: "地壳中极微量(放射性)"
  },
  62: {
    basicInfo: { state: "固体", discoveryYear: "1879年", nameOrigin: "矿物学家Samarsky(萨马尔斯基)" },
    mnemonic: "钐钴磁铁耐高温，中子吸收它最行",
    equations: [{ equation: "4Sm + 3O₂ → 2Sm₂O₃", condition: "高温", phenomenon: "生成淡黄色氧化物", safety: "yellow" }],
    compounds: [{ name: "钐钴磁铁", formula: "SmCo₅", usage: "耐高温磁铁" }],
    examPoints: ["钐钴磁铁耐高温", "钐用于中子吸收", "钐是第一个以人名命名的元素"],
    story: "钐是第一个以人名命名的元素，纪念俄国矿物学家萨马尔斯基。",
    shells: [2, 8, 18, 24, 8, 2],
    spectrum: ["#FFFF00", "#FFD700"],
    abundance: "地壳中0.00077%"
  },
  63: {
    basicInfo: { state: "固体", discoveryYear: "1901年", nameOrigin: "欧洲Europe" },
    mnemonic: "铕是荧光好材料，红色发光它来带",
    equations: [{ equation: "4Eu + 3O₂ → 2Eu₂O₃", condition: "高温", phenomenon: "生成粉红色氧化物", safety: "yellow" }],
    compounds: [{ name: "氧化铕", formula: "Eu₂O₃", usage: "红色荧光粉" }],
    examPoints: ["铕用于红色荧光粉", "铕是稀土中最活泼的", "欧元纸币含铕防伪"],
    story: "铕以欧洲命名，是稀土元素中最活泼的。",
    shells: [2, 8, 18, 25, 8, 2],
    spectrum: ["#FF0000", "#FF3300"],
    abundance: "地壳中0.00022%"
  },
  64: {
    basicInfo: { state: "固体", discoveryYear: "1880年", nameOrigin: "化学家Gadolin(加多林)" },
    mnemonic: "钆是MRI造影剂，磁制冷里它神奇",
    equations: [{ equation: "4Gd + 3O₂ → 2Gd₂O₃", condition: "高温", phenomenon: "生成白色氧化物", safety: "yellow" }],
    compounds: [{ name: "钆喷酸", formula: "Gd-DTPA", usage: "MRI造影剂" }],
    examPoints: ["钆用于MRI造影剂", "钆有最高的热中子俘获截面", "钆用于磁制冷"],
    story: "钆以芬兰化学家加多林命名，他是稀土化学的先驱。",
    shells: [2, 8, 18, 25, 9, 2],
    spectrum: ["#FFFFFF", "#E0E0E0"],
    abundance: "地壳中0.00062%"
  },
  65: {
    basicInfo: { state: "固体", discoveryYear: "1843年", nameOrigin: "瑞典村庄Ytterby" },
    mnemonic: "铽绿荧光亮又好，磁致伸缩它最妙",
    equations: [{ equation: "4Tb + 3O₂ → 2Tb₂O₃", condition: "高温", phenomenon: "生成白色氧化物", safety: "yellow" }],
    compounds: [{ name: "氧化铽", formula: "Tb₄O₇", usage: "绿色荧光粉" }],
    examPoints: ["铽用于绿色荧光粉", "铽用于磁致伸缩材料", "铽以伊特比村命名"],
    story: "铽是在伊特比村矿石中发现的多种元素之一。",
    shells: [2, 8, 18, 27, 8, 2],
    spectrum: ["#00FF00", "#00FF00"],
    abundance: "地壳中0.00012%"
  },
  66: {
    basicInfo: { state: "固体", discoveryYear: "1886年", nameOrigin: "希腊语dysprositos(难以获得)" },
    mnemonic: "镝是磁铁添加剂，耐高温性它提升",
    equations: [{ equation: "4Dy + 3O₂ → 2Dy₂O₃", condition: "高温", phenomenon: "生成白色氧化物", safety: "yellow" }],
    compounds: [{ name: "氧化镝", formula: "Dy₂O₃", usage: "磁铁添加剂" }],
    examPoints: ["镝提高钕磁铁的耐温性", "镝是最难分离的稀土", "镝用于激光材料"],
    story: "镝以'难以获得'命名，因为它很难从其他稀土中分离。",
    shells: [2, 8, 18, 28, 8, 2],
    spectrum: ["#FFFF00", "#FFD700"],
    abundance: "地壳中0.00052%"
  },
  67: {
    basicInfo: { state: "固体", discoveryYear: "1878年", nameOrigin: "拉丁语Holmia(斯德哥尔摩)" },
    mnemonic: "钬磁性强激光好，医学手术它来到",
    equations: [{ equation: "4Ho + 3O₂ → 2Ho₂O₃", condition: "高温", phenomenon: "生成淡黄色氧化物", safety: "yellow" }],
    compounds: [{ name: "氧化钬", formula: "Ho₂O₃", usage: "激光材料" }],
    examPoints: ["钬有最强的磁性", "钬激光用于医学手术", "以斯德哥尔摩命名"],
    story: "钬以斯德哥尔摩的拉丁名命名。",
    shells: [2, 8, 18, 29, 8, 2],
    spectrum: ["#FFFF00", "#FFA500"],
    abundance: "地壳中0.00013%"
  },
  68: {
    basicInfo: { state: "固体", discoveryYear: "1843年", nameOrigin: "瑞典村庄Ytterby" },
    mnemonic: "铒是光纤放大器，粉红颜色很漂亮",
    equations: [{ equation: "4Er + 3O₂ → 2Er₂O₃", condition: "高温", phenomenon: "生成粉红色氧化物", safety: "yellow" }],
    compounds: [{ name: "氧化铒", formula: "Er₂O₃", usage: "光纤放大器，粉红颜料" }],
    examPoints: ["铒用于光纤放大器", "铒的化合物呈粉红色", "铒激光用于皮肤治疗"],
    story: "铒在光纤通信中起关键作用，使长距离传输成为可能。",
    shells: [2, 8, 18, 30, 8, 2],
    spectrum: ["#FF69B4", "#FF1493"],
    abundance: "地壳中0.00035%"
  },
  69: {
    basicInfo: { state: "固体", discoveryYear: "1879年", nameOrigin: "拉丁语Thule(极北之地)" },
    mnemonic: "铥是最稀稀土素，X射线源它来做",
    equations: [{ equation: "4Tm + 3O₂ → 2Tm₂O₃", condition: "高温", phenomenon: "生成淡绿色氧化物", safety: "yellow" }],
    compounds: [{ name: "氧化铥", formula: "Tm₂O₃", usage: "X射线源" }],
    examPoints: ["铥是最稀有的稀土之一", "铥用于便携X射线源", "以传说中的极北之地命名"],
    story: "铥以古代传说中的极北之地'图勒'命名。",
    shells: [2, 8, 18, 31, 8, 2],
    spectrum: ["#00FF00", "#90EE90"],
    abundance: "地壳中0.000052%"
  },
  70: {
    basicInfo: { state: "固体", discoveryYear: "1878年", nameOrigin: "瑞典村庄Ytterby" },
    mnemonic: "镱是原子钟材料，激光冷却它来搞",
    equations: [{ equation: "4Yb + 3O₂ → 2Yb₂O₃", condition: "高温", phenomenon: "生成白色氧化物", safety: "yellow" }],
    compounds: [{ name: "氧化镱", formula: "Yb₂O₃", usage: "激光材料，冶金添加剂" }],
    examPoints: ["镱用于高精度原子钟", "镱用于激光冷却", "第四个以伊特比村命名的元素"],
    story: "镱是第四个以伊特比村命名的元素（钇、铽、铒、镱）。",
    shells: [2, 8, 18, 32, 8, 2],
    spectrum: ["#FFFFFF", "#E0E0E0"],
    abundance: "地壳中0.00032%"
  },
  71: {
    basicInfo: { state: "固体", discoveryYear: "1907年", nameOrigin: "巴黎古名Lutetia" },
    mnemonic: "镥是稀土最后一，PET扫描它帮你",
    equations: [{ equation: "4Lu + 3O₂ → 2Lu₂O₃", condition: "高温", phenomenon: "生成白色氧化物", safety: "yellow" }],
    compounds: [{ name: "氧化镥", formula: "Lu₂O₃", usage: "PET扫描探测器" }],
    examPoints: ["镥是最重的稀土元素", "镥用于PET扫描", "以巴黎古名命名"],
    story: "镥以巴黎的拉丁语古名Lutetia命名。",
    shells: [2, 8, 18, 32, 9, 2],
    spectrum: ["#FFFFFF", "#C0C0C0"],
    abundance: "地壳中0.00008%"
  },
  // 72-77 第六周期过渡金属
  72: {
    basicInfo: { state: "固体", discoveryYear: "1923年", nameOrigin: "拉丁语Hafnia(哥本哈根)" },
    mnemonic: "铪是核反应控制棒，耐高温性它最强",
    equations: [{ equation: "Hf + O₂ → HfO₂", condition: "高温", phenomenon: "生成白色氧化物", safety: "yellow" }],
    compounds: [{ name: "氧化铪", formula: "HfO₂", usage: "耐火材料，半导体" }],
    examPoints: ["铪用于核反应堆控制棒", "铪与锆性质极相似", "铪用于高级半导体"],
    story: "铪以哥本哈根的拉丁名命名，在那里被发现。",
    shells: [2, 8, 18, 32, 10, 2],
    spectrum: ["#C0C0C0", "#A0A0A0"],
    abundance: "地壳中0.00033%"
  },
  73: {
    basicInfo: { state: "固体", discoveryYear: "1802年", nameOrigin: "希腊神话Tantalus(坦塔罗斯)" },
    mnemonic: "钽是电容好材料，人体植入它无害",
    equations: [{ equation: "4Ta + 5O₂ → 2Ta₂O₅", condition: "高温", phenomenon: "生成白色氧化物", safety: "yellow" }],
    compounds: [{ name: "五氧化二钽", formula: "Ta₂O₅", usage: "电容器，手术器械" }],
    examPoints: ["钽电容性能优异", "钽与人体组织相容性好", "钽化学性质极稳定"],
    story: "钽以希腊神话中永受饥渴折磨的坦塔罗斯命名。",
    shells: [2, 8, 18, 32, 11, 2],
    spectrum: ["#C0C0C0", "#808080"],
    abundance: "地壳中0.0002%"
  },
  74: {
    basicInfo: { state: "固体", discoveryYear: "1783年", nameOrigin: "瑞典语tung sten(重石)" },
    mnemonic: "钨丝灯泡亮又耐，熔点最高它最帅",
    equations: [{ equation: "2W + 3O₂ → 2WO₃", condition: "高温", phenomenon: "生成黄色氧化物", safety: "yellow" }],
    compounds: [
      { name: "三氧化钨", formula: "WO₃", usage: "颜料" },
      { name: "碳化钨", formula: "WC", usage: "硬质合金" }
    ],
    examPoints: ["钨熔点最高(3422°C)", "钨丝用于白炽灯", "碳化钨硬度极高"],
    story: "钨以'重石'命名，是熔点最高的金属。",
    shells: [2, 8, 18, 32, 12, 2],
    spectrum: ["#C0C0C0", "#808080"],
    abundance: "地壳中0.00013%"
  },
  75: {
    basicInfo: { state: "固体", discoveryYear: "1925年", nameOrigin: "拉丁语Rhenus(莱茵河)" },
    mnemonic: "铼是超高温合金，喷气发动机它帮忙",
    equations: [{ equation: "4Re + 7O₂ → 2Re₂O₇", condition: "高温", phenomenon: "生成挥发性氧化物", safety: "yellow" }],
    compounds: [{ name: "七氧化二铼", formula: "Re₂O₇", usage: "催化剂" }],
    examPoints: ["铼用于喷气发动机", "铼是最后发现的稳定元素", "铼熔点仅次于钨"],
    story: "铼以莱茵河命名，是自然界中最后被发现的稳定元素。",
    shells: [2, 8, 18, 32, 13, 2],
    spectrum: ["#C0C0C0", "#A0A0A0"],
    abundance: "地壳中0.0000007%"
  },
  76: {
    basicInfo: { state: "固体", discoveryYear: "1803年", nameOrigin: "希腊语osme(气味)" },
    mnemonic: "锇是最重金属王，笔尖耐磨它最强",
    equations: [{ equation: "Os + 2O₂ → OsO₄", condition: "加热", phenomenon: "生成挥发性有毒氧化物", safety: "red" }],
    compounds: [{ name: "四氧化锇", formula: "OsO₄", usage: "催化剂，染色剂(剧毒)" }],
    examPoints: ["锇是密度最大的元素", "OsO₄剧毒且挥发", "锇用于钢笔笔尖"],
    story: "锇以其氧化物的刺鼻气味命名，是密度最大的元素。",
    shells: [2, 8, 18, 32, 14, 2],
    spectrum: ["#4040FF", "#0000FF"],
    abundance: "地壳中0.0000015%"
  },
  77: {
    basicInfo: { state: "固体", discoveryYear: "1803年", nameOrigin: "希腊语iris(彩虹)" },
    mnemonic: "铱是陨石好标志，恐龙灭绝它见证",
    equations: [{ equation: "化学性质极稳定", condition: "-", phenomenon: "耐腐蚀性极强", safety: "green" }],
    compounds: [{ name: "氯化铱", formula: "IrCl₃", usage: "催化剂" }],
    examPoints: ["铱是最耐腐蚀的金属", "铱异常层证明恐龙灭绝", "铱用于火花塞"],
    story: "铱因其盐的多彩颜色而以彩虹命名，陨石中铱含量高。",
    shells: [2, 8, 18, 32, 15, 2],
    spectrum: ["#FF0000", "#FFFF00", "#00FF00"],
    abundance: "地壳中0.0000001%"
  },
  81: {
    basicInfo: { state: "固体", discoveryYear: "1861年", nameOrigin: "希腊语thallos(绿芽)" },
    mnemonic: "铊是剧毒重金属，光谱绿线它发出",
    equations: [{ equation: "4Tl + 3O₂ → 2Tl₂O₃", condition: "加热", phenomenon: "生成黑色氧化物", safety: "red" }],
    compounds: [{ name: "硫酸铊", formula: "Tl₂SO₄", usage: "杀鼠剂(已禁用)" }],
    examPoints: ["铊及其化合物剧毒", "铊中毒会导致脱发", "铊曾用于谋杀"],
    story: "铊因其光谱中明亮的绿色谱线而以'绿芽'命名。",
    shells: [2, 8, 18, 32, 18, 3],
    spectrum: ["#00FF00", "#32CD32"],
    abundance: "地壳中0.000085%"
  },
  83: {
    basicInfo: { state: "固体", discoveryYear: "1753年", nameOrigin: "德语Wismut" },
    mnemonic: "铋是彩虹金属王，胃药化妆它帮忙",
    equations: [{ equation: "4Bi + 3O₂ → 2Bi₂O₃", condition: "加热", phenomenon: "生成黄色氧化物", safety: "green" }],
    compounds: [
      { name: "次水杨酸铋", formula: "C₇H₅BiO₄", usage: "胃药(如碧护)" },
      { name: "氧化铋", formula: "Bi₂O₃", usage: "化妆品，颜料" }
    ],
    examPoints: ["铋是最重的稳定元素", "铋氧化后呈彩虹色", "铋用于胃药和化妆品"],
    story: "铋是最后一个被认为稳定的元素(2003年发现其微弱放射性)。",
    shells: [2, 8, 18, 32, 18, 5],
    spectrum: ["#FF69B4", "#DDA0DD", "#87CEEB"],
    abundance: "地壳中0.0000085%"
  },
  84: {
    basicInfo: { state: "固体(放射性)", discoveryYear: "1898年", nameOrigin: "拉丁语Polonia(波兰)" },
    mnemonic: "钋是放射危险品，居里夫人发现它",
    equations: [{ equation: "放射性衰变", condition: "-", phenomenon: "α衰变", safety: "red" }],
    compounds: [{ name: "氧化钋", formula: "PoO₂", usage: "消除静电" }],
    examPoints: ["钋是居里夫人发现的", "钋放射性极强", "以波兰命名表达爱国情"],
    story: "钋由居里夫妇发现，以玛丽居里的祖国波兰命名。",
    shells: [2, 8, 18, 32, 18, 6],
    spectrum: ["#FF0000", "#FF6600"],
    abundance: "地壳中极微量(放射性)"
  },
  85: {
    basicInfo: { state: "固体(放射性)", discoveryYear: "1940年", nameOrigin: "希腊语astatos(不稳定)" },
    mnemonic: "砹是卤素放射性，自然界里最稀少",
    equations: [{ equation: "放射性衰变", condition: "-", phenomenon: "α衰变", safety: "red" }],
    compounds: [{ name: "砹化氢", formula: "HAt", usage: "研究用" }],
    examPoints: ["砹是最稀有的自然元素", "砹是放射性卤素", "地壳中砹不超过30克"],
    story: "砹以'不稳定'命名，是自然界中最稀有的元素。",
    shells: [2, 8, 18, 32, 18, 7],
    spectrum: ["#800080", "#4B0082"],
    abundance: "地壳中极微量(约25克)"
  },
  86: {
    basicInfo: { state: "气体(放射性)", discoveryYear: "1900年", nameOrigin: "radium emanation(镭射气)" },
    mnemonic: "氡是放射惰气体，地下室里要通风",
    equations: [{ equation: "放射性衰变", condition: "-", phenomenon: "α衰变", safety: "red" }],
    compounds: [{ name: "氟化氡", formula: "RnF₂", usage: "研究用" }],
    examPoints: ["氡是放射性惰性气体", "氡是室内空气污染物", "氡会导致肺癌"],
    story: "氡从镭衰变产生，是室内空气中的放射性污染源。",
    shells: [2, 8, 18, 32, 18, 8],
    spectrum: ["#FFFF00", "#00FF00"],
    abundance: "大气中极微量(放射性)"
  },
  // 87-92 第七周期重要元素
  87: {
    basicInfo: { state: "固体(放射性)", discoveryYear: "1939年", nameOrigin: "法国France" },
    mnemonic: "钫是碱金属最后一，放射性强难研究",
    equations: [{ equation: "放射性衰变", condition: "-", phenomenon: "β衰变", safety: "red" }],
    compounds: [{ name: "几乎无法研究", formula: "-", usage: "半衰期太短" }],
    examPoints: ["钫是最不稳定的碱金属", "钫以法国命名", "自然界钫不超过30克"],
    story: "钫由法国科学家发现，是最后发现的自然元素之一。",
    shells: [2, 8, 18, 32, 18, 8, 1],
    spectrum: ["#FF0000", "#FF6600"],
    abundance: "地壳中极微量"
  },
  88: {
    basicInfo: { state: "固体(放射性)", discoveryYear: "1898年", nameOrigin: "拉丁语radius(射线)" },
    mnemonic: "镭是放射元素王，居里夫人把它找",
    equations: [{ equation: "放射性衰变", condition: "-", phenomenon: "α衰变，发光", safety: "red" }],
    compounds: [{ name: "氯化镭", formula: "RaCl₂", usage: "历史上用于发光涂料" }],
    examPoints: ["镭由居里夫妇发现", "镭会发出蓝色辉光", "镭衰变产生氡气"],
    story: "居里夫人从数吨沥青铀矿中提炼出镭，并因此两获诺贝尔奖。",
    shells: [2, 8, 18, 32, 18, 8, 2],
    spectrum: ["#00FFFF", "#0000FF"],
    abundance: "地壳中极微量"
  },
  89: {
    basicInfo: { state: "固体(放射性)", discoveryYear: "1899年", nameOrigin: "希腊语aktis(射线)" },
    mnemonic: "锕是锕系第一位，放射研究它开头",
    equations: [{ equation: "放射性衰变", condition: "-", phenomenon: "β衰变", safety: "red" }],
    compounds: [{ name: "氧化锕", formula: "Ac₂O₃", usage: "研究用" }],
    examPoints: ["锕是锕系元素第一个", "锕具有放射性", "锕用于中子源"],
    story: "锕以'射线'命名，开启了锕系元素的研究。",
    shells: [2, 8, 18, 32, 18, 9, 2],
    spectrum: ["#00FFFF", "#00FF00"],
    abundance: "地壳中极微量"
  },
  90: {
    basicInfo: { state: "固体(放射性)", discoveryYear: "1829年", nameOrigin: "北欧雷神Thor(托尔)" },
    mnemonic: "钍是核能好燃料，比铀更安全",
    equations: [{ equation: "放射性衰变", condition: "-", phenomenon: "α衰变", safety: "red" }],
    compounds: [{ name: "二氧化钍", formula: "ThO₂", usage: "核燃料，气灯纱罩" }],
    examPoints: ["钍可用于核反应堆", "钍比铀更丰富", "钍-232可转化为铀-233"],
    story: "钍以北欧雷神托尔命名，是潜在的清洁核能来源。",
    shells: [2, 8, 18, 32, 18, 10, 2],
    spectrum: ["#FF6600", "#FF0000"],
    abundance: "地壳中0.0009%"
  },
  91: {
    basicInfo: { state: "固体(放射性)", discoveryYear: "1913年", nameOrigin: "希腊语protos+aktis(第一射线)" },
    mnemonic: "镤是锕前面一位，放射研究它珍贵",
    equations: [{ equation: "放射性衰变", condition: "-", phenomenon: "α衰变", safety: "red" }],
    compounds: [{ name: "氧化镤", formula: "Pa₂O₅", usage: "研究用" }],
    examPoints: ["镤是锕的母体同位素", "镤非常稀少", "镤的化学性质复杂"],
    story: "镤意为'锕的前身'，因为它衰变会产生锕。",
    shells: [2, 8, 18, 32, 20, 9, 2],
    spectrum: ["#00FFFF", "#FF00FF"],
    abundance: "地壳中极微量"
  },
  92: {
    basicInfo: { state: "固体(放射性)", discoveryYear: "1789年", nameOrigin: "天王星Uranus" },
    mnemonic: "铀是核武原材料，能源危机它解开",
    equations: [
      { equation: "²³⁵U + n → 裂变产物 + 能量", condition: "中子轰击", phenomenon: "核裂变", safety: "red" }
    ],
    compounds: [
      { name: "二氧化铀", formula: "UO₂", usage: "核燃料" },
      { name: "六氟化铀", formula: "UF₆", usage: "铀浓缩" }
    ],
    examPoints: ["铀-235可发生核裂变", "铀浓缩用于核武器和核电", "铀是最重的自然元素"],
    story: "铀在发现天王星后被命名，后来成为核时代的标志。",
    shells: [2, 8, 18, 32, 21, 9, 2],
    spectrum: ["#00FF00", "#FFFF00"],
    abundance: "地壳中0.00027%"
  },
  93: {
    basicInfo: { state: "固体(放射性)", discoveryYear: "1940年", nameOrigin: "海王星Neptune" },
    mnemonic: "镎是人造超铀素，核反应堆产生它",
    equations: [{ equation: "放射性衰变", condition: "-", phenomenon: "α/β衰变", safety: "red" }],
    compounds: [{ name: "二氧化镎", formula: "NpO₂", usage: "研究用" }],
    examPoints: ["镎是第一个人造超铀元素", "以海王星命名(铀后)", "镎-237半衰期214万年"],
    story: "镎以海王星命名，因为它在周期表中位于铀之后。",
    shells: [2, 8, 18, 32, 22, 9, 2],
    spectrum: ["#0000FF", "#00FFFF"],
    abundance: "地壳中极微量(人造)"
  },
  94: {
    basicInfo: { state: "固体(放射性)", discoveryYear: "1940年", nameOrigin: "冥王星Pluto" },
    mnemonic: "钚是核弹关键料，长崎原子弹用它",
    equations: [{ equation: "²³⁹Pu + n → 裂变产物 + 能量", condition: "中子轰击", phenomenon: "核裂变", safety: "red" }],
    compounds: [{ name: "二氧化钚", formula: "PuO₂", usage: "核燃料，核武器" }],
    examPoints: ["钚-239可发生核裂变", "长崎原子弹用钚", "钚极度危险"],
    story: "钚以冥王星命名，是核武器的关键材料。",
    shells: [2, 8, 18, 32, 24, 8, 2],
    spectrum: ["#FF0000", "#FF6600"],
    abundance: "人造元素"
  },
  // 95-103 超铀元素（锕系后半部分）
  95: {
    basicInfo: { state: "固体(放射性)", discoveryYear: "1944年", nameOrigin: "美洲Americas" },
    mnemonic: "镅是烟雾报警器，放射衰变它来检",
    equations: [{ equation: "放射性衰变", condition: "-", phenomenon: "α衰变", safety: "red" }],
    compounds: [{ name: "二氧化镅", formula: "AmO₂", usage: "烟雾探测器" }],
    examPoints: ["镅-241用于烟雾报警器", "以美洲命名(对应铕-欧洲)", "镅是最常用的超铀元素"],
    story: "镅以美洲命名，与位于其上方的铕(欧洲)对应。",
    shells: [2, 8, 18, 32, 25, 8, 2],
    spectrum: ["#FF00FF", "#FF0000"],
    abundance: "人造元素"
  },
  96: {
    basicInfo: { state: "固体(放射性)", discoveryYear: "1944年", nameOrigin: "居里夫妇Curie" },
    mnemonic: "锔纪念居里夫妇，放射化学先驱者",
    equations: [{ equation: "放射性衰变", condition: "-", phenomenon: "α衰变", safety: "red" }],
    compounds: [{ name: "氧化锔", formula: "Cm₂O₃", usage: "航天器热源" }],
    examPoints: ["锔用于航天器核电池", "以居里夫妇命名", "锔-244半衰期18年"],
    story: "锔以居里夫妇命名，纪念他们在放射性研究上的贡献。",
    shells: [2, 8, 18, 32, 25, 9, 2],
    spectrum: ["#00FFFF", "#0000FF"],
    abundance: "人造元素"
  },
  97: {
    basicInfo: { state: "固体(放射性)", discoveryYear: "1949年", nameOrigin: "加州伯克利Berkeley" },
    mnemonic: "锫在伯克利发现，超铀研究新里程",
    equations: [{ equation: "放射性衰变", condition: "-", phenomenon: "α衰变", safety: "red" }],
    compounds: [{ name: "氧化锫", formula: "BkO₂", usage: "研究用" }],
    examPoints: ["锫以伯克利命名", "对应镧系的铽(Terbium)", "锫很难大量制备"],
    story: "锫以加州大学伯克利分校命名，那里合成了许多超铀元素。",
    shells: [2, 8, 18, 32, 27, 8, 2],
    spectrum: ["#FFFF00", "#00FF00"],
    abundance: "人造元素"
  },
  98: {
    basicInfo: { state: "固体(放射性)", discoveryYear: "1950年", nameOrigin: "加州California" },
    mnemonic: "锎是中子源之王，石油勘探它帮忙",
    equations: [{ equation: "放射性衰变", condition: "-", phenomenon: "自发裂变，中子源", safety: "red" }],
    compounds: [{ name: "氧化锎", formula: "CfO₂", usage: "中子源" }],
    examPoints: ["锎-252是强中子源", "锎用于石油勘探", "每克锎价值数百万美元"],
    story: "锎以加利福尼亚州命名，是最昂贵的元素之一。",
    shells: [2, 8, 18, 32, 28, 8, 2],
    spectrum: ["#FF6600", "#FF0000"],
    abundance: "人造元素"
  },
  99: {
    basicInfo: { state: "固体(放射性)", discoveryYear: "1952年", nameOrigin: "爱因斯坦Einstein" },
    mnemonic: "锿纪念爱因斯坦，核爆残骸中发现",
    equations: [{ equation: "放射性衰变", condition: "-", phenomenon: "α衰变", safety: "red" }],
    compounds: [{ name: "氯化锿", formula: "EsCl₃", usage: "研究用" }],
    examPoints: ["锿在氢弹试验中发现", "以爱因斯坦命名", "锿极难制备"],
    story: "锿在1952年第一颗氢弹试验的残骸中被发现。",
    shells: [2, 8, 18, 32, 29, 8, 2],
    spectrum: ["#00FF00", "#FFFF00"],
    abundance: "人造元素"
  },
  100: {
    basicInfo: { state: "固体(放射性)", discoveryYear: "1952年", nameOrigin: "费米Fermi" },
    mnemonic: "镄纪念费米大师，核反应堆之父",
    equations: [{ equation: "放射性衰变", condition: "-", phenomenon: "α衰变", safety: "red" }],
    compounds: [{ name: "几乎无法研究", formula: "-", usage: "产量极少" }],
    examPoints: ["镄在氢弹试验中发现", "以费米命名", "镄是第100号元素"],
    story: "镄以核反应堆之父费米命名，与锿同时在氢弹残骸中发现。",
    shells: [2, 8, 18, 32, 30, 8, 2],
    spectrum: ["#FF00FF", "#0000FF"],
    abundance: "人造元素"
  },
  101: {
    basicInfo: { state: "固体(放射性)", discoveryYear: "1955年", nameOrigin: "门捷列夫Mendeleev" },
    mnemonic: "钔纪念门捷列夫，周期表之父尊敬",
    equations: [{ equation: "放射性衰变", condition: "-", phenomenon: "α衰变", safety: "red" }],
    compounds: [{ name: "无法制备化合物", formula: "-", usage: "产量太少" }],
    examPoints: ["钔以门捷列夫命名", "只能逐个原子研究", "半衰期约51天"],
    story: "钔以周期表之父门捷列夫命名，是对他伟大贡献的致敬。",
    shells: [2, 8, 18, 32, 31, 8, 2],
    spectrum: ["#00FFFF", "#FF00FF"],
    abundance: "人造元素"
  },
  102: {
    basicInfo: { state: "固体(放射性)", discoveryYear: "1958年", nameOrigin: "诺贝尔Nobel" },
    mnemonic: "锘纪念诺贝尔奖，化学物理都沾光",
    equations: [{ equation: "放射性衰变", condition: "-", phenomenon: "α衰变", safety: "red" }],
    compounds: [{ name: "无法制备化合物", formula: "-", usage: "产量太少" }],
    examPoints: ["锘以诺贝尔命名", "锘是第一个+2价稳定的锕系元素", "发现存在争议"],
    story: "锘以诺贝尔命名，其发现曾引起国际争议。",
    shells: [2, 8, 18, 32, 32, 8, 2],
    spectrum: ["#FFD700", "#FF6600"],
    abundance: "人造元素"
  },
  103: {
    basicInfo: { state: "固体(放射性)", discoveryYear: "1961年", nameOrigin: "劳伦斯Lawrence" },
    mnemonic: "铹纪念劳伦斯，回旋加速器发明者",
    equations: [{ equation: "放射性衰变", condition: "-", phenomenon: "α衰变", safety: "red" }],
    compounds: [{ name: "无法制备化合物", formula: "-", usage: "产量太少" }],
    examPoints: ["铹是锕系最后一个元素", "以劳伦斯命名", "铹后是超锕系元素"],
    story: "铹以回旋加速器发明者劳伦斯命名，他使超铀元素的合成成为可能。",
    shells: [2, 8, 18, 32, 32, 9, 2],
    spectrum: ["#0000FF", "#00FFFF"],
    abundance: "人造元素"
  },
  // 104-118 超锕系元素
  104: {
    basicInfo: { state: "固体(放射性)", discoveryYear: "1964年", nameOrigin: "卢瑟福Rutherford" },
    mnemonic: "𬬻纪念卢瑟福，原子核模型之父",
    equations: [{ equation: "放射性衰变", condition: "-", phenomenon: "α衰变", safety: "red" }],
    compounds: [{ name: "RfCl₄(理论)", formula: "RfCl₄", usage: "研究用" }],
    examPoints: ["𬬻是第一个超锕系元素", "以卢瑟福命名", "化学性质类似锆和铪"],
    story: "𬬻以原子物理学之父卢瑟福命名。",
    shells: [2, 8, 18, 32, 32, 10, 2],
    spectrum: ["#FF0000", "#FFFF00"],
    abundance: "人造元素"
  },
  105: {
    basicInfo: { state: "固体(放射性)", discoveryYear: "1967年", nameOrigin: "杜布纳Dubna" },
    mnemonic: "𬭊在杜布纳合成，俄美竞争新元素",
    equations: [{ equation: "放射性衰变", condition: "-", phenomenon: "α衰变", safety: "red" }],
    compounds: [{ name: "DbCl₅(理论)", formula: "DbCl₅", usage: "研究用" }],
    examPoints: ["𬭊以俄罗斯杜布纳命名", "美苏冷战期间合成", "化学性质类似钽"],
    story: "𬭊的发现是美苏核科学竞争的产物。",
    shells: [2, 8, 18, 32, 32, 11, 2],
    spectrum: ["#00FF00", "#0000FF"],
    abundance: "人造元素"
  },
  106: {
    basicInfo: { state: "固体(放射性)", discoveryYear: "1974年", nameOrigin: "西博格Seaborg" },
    mnemonic: "𬭳纪念西博格，超铀元素之父",
    equations: [{ equation: "放射性衰变", condition: "-", phenomenon: "α衰变", safety: "red" }],
    compounds: [{ name: "SgO₃(理论)", formula: "SgO₃", usage: "研究用" }],
    examPoints: ["𬭳以西博格命名", "西博格发现了10个超铀元素", "是首个以在世科学家命名的元素"],
    story: "𬭳是第一个以在世科学家命名的元素，引发了争议。",
    shells: [2, 8, 18, 32, 32, 12, 2],
    spectrum: ["#FF00FF", "#00FFFF"],
    abundance: "人造元素"
  },
  107: {
    basicInfo: { state: "固体(放射性)", discoveryYear: "1981年", nameOrigin: "玻尔Bohr" },
    mnemonic: "𬭛纪念玻尔大师，量子原子模型师",
    equations: [{ equation: "放射性衰变", condition: "-", phenomenon: "α衰变", safety: "red" }],
    compounds: [{ name: "无法制备", formula: "-", usage: "寿命太短" }],
    examPoints: ["𬭛以玻尔命名", "玻尔提出原子轨道理论", "𬭛半衰期约1分钟"],
    story: "𬭛以量子力学先驱玻尔命名。",
    shells: [2, 8, 18, 32, 32, 13, 2],
    spectrum: ["#FFFF00", "#FF0000"],
    abundance: "人造元素"
  },
  108: {
    basicInfo: { state: "固体(放射性)", discoveryYear: "1984年", nameOrigin: "黑森Hesse(德国州)" },
    mnemonic: "𬭶在德国合成，黑森州名来命名",
    equations: [{ equation: "放射性衰变", condition: "-", phenomenon: "α衰变", safety: "red" }],
    compounds: [{ name: "无法制备", formula: "-", usage: "寿命太短" }],
    examPoints: ["𬭶以德国黑森州命名", "在达姆施塔特合成", "化学性质类似锇"],
    story: "𬭶以德国黑森州命名，在该州的达姆施塔特发现。",
    shells: [2, 8, 18, 32, 32, 14, 2],
    spectrum: ["#0000FF", "#FF00FF"],
    abundance: "人造元素"
  },
  109: {
    basicInfo: { state: "固体(放射性)", discoveryYear: "1982年", nameOrigin: "迈特纳Meitner" },
    mnemonic: "鿏纪念迈特纳，核裂变女先驱",
    equations: [{ equation: "放射性衰变", condition: "-", phenomenon: "α衰变", safety: "red" }],
    compounds: [{ name: "无法制备", formula: "-", usage: "寿命太短" }],
    examPoints: ["鿏以迈特纳命名", "迈特纳解释了核裂变", "是第一个以女性命名的元素"],
    story: "鿏以核物理学家迈特纳命名，她解释了核裂变现象却未获诺贝尔奖。",
    shells: [2, 8, 18, 32, 32, 15, 2],
    spectrum: ["#00FFFF", "#00FF00"],
    abundance: "人造元素"
  },
  110: {
    basicInfo: { state: "固体(放射性)", discoveryYear: "1994年", nameOrigin: "达姆施塔特Darmstadt" },
    mnemonic: "鐽在德国合成，达姆施塔特得名",
    equations: [{ equation: "放射性衰变", condition: "-", phenomenon: "α衰变", safety: "red" }],
    compounds: [{ name: "无法制备", formula: "-", usage: "寿命太短" }],
    examPoints: ["鐽以达姆施塔特命名", "化学性质可能类似铂", "半衰期约11秒"],
    story: "鐽以德国城市达姆施塔特命名，那里合成了多个重元素。",
    shells: [2, 8, 18, 32, 32, 17, 1],
    spectrum: ["#C0C0C0", "#808080"],
    abundance: "人造元素"
  },
  111: {
    basicInfo: { state: "固体(放射性)", discoveryYear: "1994年", nameOrigin: "伦琴Röntgen" },
    mnemonic: "錀纪念伦琴，X射线发现者",
    equations: [{ equation: "放射性衰变", condition: "-", phenomenon: "α衰变", safety: "red" }],
    compounds: [{ name: "无法制备", formula: "-", usage: "寿命太短" }],
    examPoints: ["錀以伦琴命名", "伦琴发现X射线", "化学性质可能类似金"],
    story: "錀以X射线发现者伦琴命名。",
    shells: [2, 8, 18, 32, 32, 18, 1],
    spectrum: ["#FFD700", "#FFA500"],
    abundance: "人造元素"
  },
  112: {
    basicInfo: { state: "气体(放射性)", discoveryYear: "1996年", nameOrigin: "哥白尼Copernicus" },
    mnemonic: "鎶纪念哥白尼，日心说创立者",
    equations: [{ equation: "放射性衰变", condition: "-", phenomenon: "α衰变", safety: "red" }],
    compounds: [{ name: "无法制备", formula: "-", usage: "寿命太短" }],
    examPoints: ["鎶以哥白尼命名", "鎶可能是挥发性金属", "化学性质可能类似汞"],
    story: "鎶以日心说提出者哥白尼命名。",
    shells: [2, 8, 18, 32, 32, 18, 2],
    spectrum: ["#4169E1", "#00BFFF"],
    abundance: "人造元素"
  },
  113: {
    basicInfo: { state: "固体(放射性)", discoveryYear: "2003年", nameOrigin: "日本Nihon" },
    mnemonic: "鉨是日本发现，亚洲首个新元素",
    equations: [{ equation: "放射性衰变", condition: "-", phenomenon: "α衰变", safety: "red" }],
    compounds: [{ name: "无法制备", formula: "-", usage: "寿命太短" }],
    examPoints: ["鉨是亚洲发现的第一个元素", "以日本命名", "化学性质可能类似铊"],
    story: "鉨是日本理化学研究所发现的，是亚洲首个命名的元素。",
    shells: [2, 8, 18, 32, 32, 18, 3],
    spectrum: ["#FF0000", "#FFFFFF"],
    abundance: "人造元素"
  },
  114: {
    basicInfo: { state: "气体(放射性)", discoveryYear: "1998年", nameOrigin: "弗列罗夫Flerov" },
    mnemonic: "鈇纪念弗列罗夫，苏联核物理学家",
    equations: [{ equation: "放射性衰变", condition: "-", phenomenon: "α衰变", safety: "red" }],
    compounds: [{ name: "无法制备", formula: "-", usage: "寿命太短" }],
    examPoints: ["鈇以弗列罗夫命名", "可能是稳定岛元素", "化学性质可能类似铅"],
    story: "鈇位于理论上的'稳定岛'附近，可能有较长寿命的同位素。",
    shells: [2, 8, 18, 32, 32, 18, 4],
    spectrum: ["#808080", "#A0A0A0"],
    abundance: "人造元素"
  },
  115: {
    basicInfo: { state: "固体(放射性)", discoveryYear: "2003年", nameOrigin: "莫斯科Moscow" },
    mnemonic: "镆以莫斯科命名，俄美合作新成就",
    equations: [{ equation: "放射性衰变", condition: "-", phenomenon: "α衰变", safety: "red" }],
    compounds: [{ name: "无法制备", formula: "-", usage: "寿命太短" }],
    examPoints: ["镆以莫斯科命名", "俄美联合合成", "化学性质可能类似铋"],
    story: "镆以莫斯科命名，纪念俄罗斯在超重元素研究中的贡献。",
    shells: [2, 8, 18, 32, 32, 18, 5],
    spectrum: ["#FF0000", "#0000FF"],
    abundance: "人造元素"
  },
  116: {
    basicInfo: { state: "固体(放射性)", discoveryYear: "2000年", nameOrigin: "利弗莫尔Livermore" },
    mnemonic: "鉝以利弗莫尔名，美国实验室发现",
    equations: [{ equation: "放射性衰变", condition: "-", phenomenon: "α衰变", safety: "red" }],
    compounds: [{ name: "无法制备", formula: "-", usage: "寿命太短" }],
    examPoints: ["鉝以利弗莫尔命名", "劳伦斯利弗莫尔国家实验室", "化学性质可能类似钋"],
    story: "鉝以美国劳伦斯利弗莫尔国家实验室命名。",
    shells: [2, 8, 18, 32, 32, 18, 6],
    spectrum: ["#00FF00", "#FFFF00"],
    abundance: "人造元素"
  },
  117: {
    basicInfo: { state: "固体(放射性)", discoveryYear: "2010年", nameOrigin: "田纳西Tennessee" },
    mnemonic: "Ts以田纳西命名，橡树岭实验室在此",
    equations: [{ equation: "放射性衰变", condition: "-", phenomenon: "α衰变", safety: "red" }],
    compounds: [{ name: "无法制备", formula: "-", usage: "寿命太短" }],
    examPoints: ["Ts以田纳西州命名", "第二重的卤素", "橡树岭国家实验室提供了锫靶"],
    story: "Ts以田纳西州命名，橡树岭国家实验室位于该州。",
    shells: [2, 8, 18, 32, 32, 18, 7],
    spectrum: ["#800080", "#FF00FF"],
    abundance: "人造元素"
  },
  118: {
    basicInfo: { state: "气体(放射性)", discoveryYear: "2002年", nameOrigin: "奥加涅相Oganessian" },
    mnemonic: "Og是周期表终点，惰性气体放射性",
    equations: [{ equation: "放射性衰变", condition: "-", phenomenon: "α衰变", safety: "red" }],
    compounds: [{ name: "无法制备", formula: "-", usage: "寿命太短" }],
    examPoints: ["Og是目前最重的元素", "以奥加涅相命名", "是第二个以在世科学家命名的元素"],
    story: "Og以合成超重元素的先驱奥加涅相命名，是目前周期表的最后一个元素。",
    shells: [2, 8, 18, 32, 32, 18, 8],
    spectrum: ["#00FFFF", "#FF00FF", "#FFFF00"],
    abundance: "人造元素"
  }
};

// 为未定义的元素生成默认数据
export const getElementDetails = (atomicNumber: number): AIElementDetails => {
  if (ELEMENT_DETAILS[atomicNumber]) {
    return ELEMENT_DETAILS[atomicNumber];
  }
  
  // 根据原子序数生成电子层
  const shells: number[] = [];
  let remaining = atomicNumber;
  const maxPerShell = [2, 8, 18, 32, 32, 18, 8];
  for (let i = 0; i < maxPerShell.length && remaining > 0; i++) {
    const electrons = Math.min(remaining, maxPerShell[i]);
    shells.push(electrons);
    remaining -= electrons;
  }
  
  return {
    basicInfo: { state: atomicNumber > 86 ? "固体(放射性)" : "固体", discoveryYear: "现代", nameOrigin: "科学命名" },
    mnemonic: "元素周期表中的一员",
    equations: [{ equation: "详见教材", condition: "-", phenomenon: "-", safety: "green" }],
    compounds: [{ name: "常见化合物", formula: "-", usage: "详见教材" }],
    examPoints: ["查看教材获取考点"],
    story: "详细信息请查阅化学资料。",
    shells,
    spectrum: ["#4FC3F7", "#29B6F6", "#03A9F4"],
    abundance: "详见资料"
  };
};
