import { ChemicalElement, AIElementDetails, IonicAnalysis, AIExamPaper } from "../types";
import { getElementDetails } from "../data/elementDetails";
import { EXAM_PAPERS } from "../data/examPapers";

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

// 从10套试卷中随机抽取一套
export const generateAIExam = async (elements: ChemicalElement[]): Promise<AIExamPaper | null> => {
    // 模拟加载延迟
    await new Promise(resolve => setTimeout(resolve, 800));
    
    // 随机选择一套试卷
    const randomIndex = Math.floor(Math.random() * EXAM_PAPERS.length);
    const selectedPaper = EXAM_PAPERS[randomIndex];
    
    console.log(`📝 随机抽取试卷: 第${randomIndex + 1}套 - ${selectedPaper.title}`);
    
    return selectedPaper;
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
