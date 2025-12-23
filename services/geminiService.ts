import { ChemicalElement, AIElementDetails, IonicAnalysis, AIExamPaper } from "../types";
import { getElementDetails } from "../data/elementDetails";

// 使用本地数据替代AI API调用
export const fetchElementDetails = async (element: ChemicalElement): Promise<AIElementDetails | null> => {
  // 模拟网络延迟，给用户更好的体验
  await new Promise(resolve => setTimeout(resolve, 500));
  
  try {
    const details = getElementDetails(element.number);
    return details;
  } catch (error) {
    console.error("Error fetching element details:", error);
    return null;
  }
};

// 本地预设试卷数据
export const generateAIExam = async (elements: ChemicalElement[]): Promise<AIExamPaper | null> => {
    await new Promise(resolve => setTimeout(resolve, 800));
    
    const shuffled = [...elements].sort(() => 0.5 - Math.random());
    const el1 = shuffled[0] || { nameCN: '钠', symbol: 'Na' };
    const el2 = shuffled[1] || { nameCN: '铁', symbol: 'Fe' };
    const el3 = shuffled[2] || { nameCN: '氯', symbol: 'Cl' };

    return {
        title: "2025年普通高等学校招生全国统一考试（全国乙卷）化学仿真模拟",
        notices: ["本试卷共4道题，满分40分", "可以使用计算器", "答题时请注意书写规范"],
        duration: "30分钟",
        totalScore: 40,
        sections: [
            {
                title: "第一部分 选择题",
                desc: "本题共3小题，每小题6分，共18分。每小题只有一个选项符合题意。",
                questions: [
                    {
                        id: 1,
                        type: "choice" as const,
                        question: `下列关于${el1.nameCN}(${el1.symbol})的说法正确的是`,
                        options: [
                            "A. 该元素在自然界中以单质形式存在",
                            "B. 该元素的原子核外电子数等于质子数",
                            "C. 该元素不能与水发生反应",
                            "D. 该元素的氧化物都是碱性氧化物"
                        ],
                        answer: "B",
                        analysis: "原子核外电子数等于质子数是所有中性原子的基本性质，B选项正确。",
                        score: 6
                    },
                    {
                        id: 2,
                        type: "choice" as const,
                        question: `下列关于${el2.nameCN}(${el2.symbol})及其化合物的叙述错误的是`,
                        options: [
                            "A. 该元素可以形成多种氧化物",
                            "B. 该元素的离子可能有多种价态",
                            "C. 该元素在所有反应中只能作还原剂",
                            "D. 该元素的化合物在工业上有重要应用"
                        ],
                        answer: "C",
                        analysis: "大多数金属元素在不同反应条件下可以表现出不同的化学性质，C选项过于绝对，错误。",
                        score: 6
                    },
                    {
                        id: 3,
                        type: "choice" as const,
                        question: `实验室中，下列操作正确的是`,
                        options: [
                            "A. 用燃着的酒精灯点燃另一盏酒精灯",
                            "B. 稀释浓硫酸时，将水沿器壁慢慢注入浓硫酸中",
                            "C. 用pH试纸测溶液pH时，先用水润湿试纸",
                            "D. 蒸发结晶时，当出现大量晶体后停止加热，利用余热蒸干"
                        ],
                        answer: "D",
                        analysis: "A错误，应用火柴点燃；B错误，应将酸入水；C错误，pH试纸不能润湿；D正确，利用余热可防止晶体飞溅。",
                        score: 6
                    }
                ]
            },
            {
                title: "第二部分 非选择题",
                desc: "本题共1大题，共22分。",
                questions: [
                    {
                        id: 4,
                        type: "text" as const,
                        question: `${el3.nameCN}(${el3.symbol})及其化合物的性质与应用`,
                        context: `${el3.nameCN}是一种重要的化学元素，在工业生产和日常生活中有广泛应用。某化学兴趣小组对${el3.nameCN}及其化合物进行了探究实验。`,
                        subQuestions: [
                            { id: "(1)", text: `写出${el3.nameCN}元素的一种常见化合物的化学式`, answer: "答案因元素而异，如NaCl、HCl等", score: 4 },
                            { id: "(2)", text: "该元素在元素周期表中的位置（周期、族）", answer: "根据原子序数确定", score: 4 },
                            { id: "(3)", text: "写出一个包含该元素的化学方程式", answer: "答案因元素而异", score: 6 },
                            { id: "(4)", text: "该元素或其化合物在生活中的一种应用", answer: "答案因元素而异", score: 8 }
                        ],
                        answer: "",
                        analysis: "本题考查元素化合物的基本性质、周期表位置以及实际应用，需要综合运用所学知识。",
                        score: 22
                    }
                ]
            }
        ]
    };
};

// 本地离子方程式分析（预设常见反应）
const IONIC_EQUATIONS: Record<string, IonicAnalysis> = {
    "NaOH + HCl": {
        molecular: "NaOH + HCl → NaCl + H₂O",
        completeIonic: {
            text: "Na⁺ + OH⁻ + H⁺ + Cl⁻ → Na⁺ + Cl⁻ + H₂O",
            explanation: "NaOH是强碱完全电离，HCl是强酸完全电离，NaCl是可溶盐完全电离"
        },
        netIonic: {
            text: "H⁺ + OH⁻ → H₂O",
            spectators: ["Na⁺", "Cl⁻"]
        }
    },
    "NaCl + AgNO3": {
        molecular: "NaCl + AgNO₃ → AgCl↓ + NaNO₃",
        completeIonic: {
            text: "Na⁺ + Cl⁻ + Ag⁺ + NO₃⁻ → AgCl↓ + Na⁺ + NO₃⁻",
            explanation: "NaCl和AgNO₃都是可溶盐完全电离，AgCl是沉淀不拆"
        },
        netIonic: {
            text: "Ag⁺ + Cl⁻ → AgCl↓",
            spectators: ["Na⁺", "NO₃⁻"]
        }
    },
    "Na2CO3 + HCl": {
        molecular: "Na₂CO₃ + 2HCl → 2NaCl + H₂O + CO₂↑",
        completeIonic: {
            text: "2Na⁺ + CO₃²⁻ + 2H⁺ + 2Cl⁻ → 2Na⁺ + 2Cl⁻ + H₂O + CO₂↑",
            explanation: "Na₂CO₃是可溶盐完全电离，HCl是强酸完全电离，CO₂是气体不拆"
        },
        netIonic: {
            text: "CO₃²⁻ + 2H⁺ → H₂O + CO₂↑",
            spectators: ["Na⁺", "Cl⁻"]
        }
    },
    "BaCl2 + Na2SO4": {
        molecular: "BaCl₂ + Na₂SO₄ → BaSO₄↓ + 2NaCl",
        completeIonic: {
            text: "Ba²⁺ + 2Cl⁻ + 2Na⁺ + SO₄²⁻ → BaSO₄↓ + 2Na⁺ + 2Cl⁻",
            explanation: "BaCl₂和Na₂SO₄都是可溶盐完全电离，BaSO₄是沉淀不拆"
        },
        netIonic: {
            text: "Ba²⁺ + SO₄²⁻ → BaSO₄↓",
            spectators: ["Na⁺", "Cl⁻"]
        }
    },
    "Fe + CuSO4": {
        molecular: "Fe + CuSO₄ → FeSO₄ + Cu",
        completeIonic: {
            text: "Fe + Cu²⁺ + SO₄²⁻ → Fe²⁺ + SO₄²⁻ + Cu",
            explanation: "单质不拆，CuSO₄和FeSO₄都是可溶盐完全电离"
        },
        netIonic: {
            text: "Fe + Cu²⁺ → Fe²⁺ + Cu",
            spectators: ["SO₄²⁻"]
        }
    }
};

export const analyzeIonicEquation = async (equation: string): Promise<IonicAnalysis | null> => {
    await new Promise(resolve => setTimeout(resolve, 600));
    
    // 尝试匹配预设方程式
    const normalizedEq = equation.replace(/\s+/g, ' ').trim();
    
    for (const [key, value] of Object.entries(IONIC_EQUATIONS)) {
        if (normalizedEq.toLowerCase().includes(key.toLowerCase().replace(/\s+/g, '')) ||
            key.toLowerCase().replace(/\s+/g, '').includes(normalizedEq.toLowerCase().replace(/\s+/g, ''))) {
            return value;
        }
    }
    
    // 默认返回一个通用分析结果
    return {
        molecular: equation,
        completeIonic: {
            text: "请根据以下规则自行分析：强酸、强碱、可溶性盐要拆成离子形式",
            explanation: "拆分规则：1.强电解质在水中完全电离要拆 2.弱电解质、沉淀、气体、水不拆 3.单质不拆"
        },
        netIonic: {
            text: "去掉反应前后不变的离子（旁观离子）即可得到净离子方程式",
            spectators: ["需要具体分析"]
        }
    };
};
