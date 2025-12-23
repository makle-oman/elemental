
export enum ElementCategory {
  AlkaliMetal = "alkali-metal",
  AlkalineEarthMetal = "alkaline-earth",
  TransitionMetal = "transition-metal",
  PostTransitionMetal = "post-transition",
  Metalloid = "metalloid",
  Nonmetal = "nonmetal", 
  Halogen = "halogen", 
  NobleGas = "noble-gas",
  Lanthanide = "lanthanide",
  Actinide = "actinide",
  Unknown = "unknown"
}

export const CATEGORY_NAMES_CN: Record<ElementCategory, string> = {
  [ElementCategory.AlkaliMetal]: "碱金属",
  [ElementCategory.AlkalineEarthMetal]: "碱土金属",
  [ElementCategory.TransitionMetal]: "过渡金属",
  [ElementCategory.PostTransitionMetal]: "贫金属",
  [ElementCategory.Metalloid]: "类金属",
  [ElementCategory.Nonmetal]: "非金属",
  [ElementCategory.Halogen]: "卤素",
  [ElementCategory.NobleGas]: "稀有气体",
  [ElementCategory.Lanthanide]: "镧系元素",
  [ElementCategory.Actinide]: "锕系元素",
  [ElementCategory.Unknown]: "人造/未知"
};

export interface ChemicalElement {
  number: number;
  symbol: string;
  nameCN: string;
  nameEN: string;
  atomicMass: string;
  category: ElementCategory;
  group: number; // 1-18
  period: number; // 1-7
  xpos: number; // 1-18 (Grid column)
  ypos: number; // 1-10 (Grid row, including lanthanides/actinides offset)
  summary: string;
  electronConfig: string;
  commonFormulas: string;
}

export interface AIEquation {
  equation: string;
  condition: string;
  phenomenon: string;
  safety: 'green' | 'yellow' | 'red'; // Safety level
}

export interface AICompound {
  name: string;
  formula: string;
  usage: string;
}

export interface AIElementDetails {
  basicInfo: {
    state: string;
    discoveryYear: string;
    nameOrigin: string;
  };
  mnemonic: string;
  equations: AIEquation[];
  compounds: AICompound[];
  examPoints: string[];
  story: string;
  shells: number[]; // e.g., [2, 8, 1]
  spectrum: string[]; // Array of hex colors for spectrum
  abundance: string; // Description of abundance
}

export interface AIResponseState {
  loading: boolean;
  content: AIElementDetails | null;
  error: string | null;
}

export interface Achievement {
    id: string;
    title: string;
    desc: string;
    icon: string;
    unlocked: boolean;
}

// --- New Types for v3.0 ---

export interface IonicAnalysis {
    molecular: string;
    completeIonic: {
        text: string;
        explanation: string; // Why certain things split (strong acid/base/salt) and others didn't (precipitate/gas/weak)
    };
    netIonic: {
        text: string;
        spectators: string[]; // List of ions removed
    };
}

export interface ColorEntry {
    id: string;
    name: string;
    colorHex: string;
    category: 'flame' | 'precipitate' | 'solution' | 'gas';
    description: string;
}

// --- Exam Types (v4.0 - Gaokao Style) ---

export interface ExamSubQuestion {
    id: string; // e.g. "(1)"
    text: string;
    answer: string;
    score: number;
}

export interface ExamQuestion {
    id: number;
    type: 'choice' | 'text'; // 'choice' for Part 1, 'text' for Part 2/3 (big questions)
    question: string; // Main stem or Big Question Title
    context?: string; // Paragraph text for big questions
    options?: string[]; // Only for choice
    subQuestions?: ExamSubQuestion[]; // For big questions
    answer: string; // For choice (e.g. "A"). For text, this is the main analysis or empty.
    analysis: string;
    score: number;
}

export interface ExamSection {
    title: string;
    desc: string; // e.g. "本题共7小题..."
    questions: ExamQuestion[];
}

export interface AIExamPaper {
    title: string;
    notices: string[];
    duration: string;
    totalScore: number;
    sections: ExamSection[];
}