
import React, { useState, useEffect, useMemo } from 'react';
import { ChemicalElement } from '../types';

interface QuizModalProps {
  elements: ChemicalElement[];
  onClose: () => void;
  onToggleFavorite: (atomicNumber: number) => void;
  favorites: number[];
}

type QuestionType = 'SYMBOL' | 'MASS' | 'VALENCE';

interface Question {
  element: ChemicalElement;
  type: QuestionType;
  questionText: string;
  correctAnswer: string;
  hint?: string;
}

const QuizModal: React.FC<QuizModalProps> = ({ elements, onClose, onToggleFavorite, favorites }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [userAnswer, setUserAnswer] = useState('');
  const [showResult, setShowResult] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  
  // Generate questions
  const questions: Question[] = useMemo(() => {
    // Helper to get valence electrons (simplified for main groups)
    const getValence = (group: number) => {
        if (group <= 2) return group;
        if (group >= 13 && group <= 18) return group - 10;
        return -1; // Skip transition metals for simple valence questions
    };

    const shuffled = [...elements].sort(() => 0.5 - Math.random());
    
    return shuffled.map(el => {
        const rand = Math.random();
        // 40% Symbol, 30% Mass Rounding, 30% Valence (if applicable)
        let type: QuestionType = 'SYMBOL';
        
        if (rand > 0.7) {
             type = 'MASS';
        } else if (rand > 0.4) {
             const v = getValence(el.group);
             if (v !== -1) type = 'VALENCE';
        }

        switch (type) {
            case 'MASS':
                return {
                    element: el,
                    type,
                    questionText: `计算题：${el.nameCN} (${el.nameEN}) 的相对原子质量取整是多少？`,
                    correctAnswer: Math.round(parseFloat(el.atomicMass)).toString(),
                    hint: '用于摩尔质量计算，请四舍五入到个位'
                };
            case 'VALENCE':
                return {
                    element: el,
                    type,
                    questionText: `结构题：${el.nameCN} (第 ${el.group} 族) 最外层有几个电子？`,
                    correctAnswer: (el.group > 10 ? el.group - 10 : el.group).toString(),
                    hint: '主族元素最外层电子数 = 族序数 (个位数)'
                };
            default:
                return {
                    element: el,
                    type: 'SYMBOL',
                    questionText: `记忆题：元素 "${el.nameCN}" 的化学符号是什么？`,
                    correctAnswer: el.symbol,
                    hint: '注意大小写'
                };
        }
    });
  }, [elements]);

  const currentQ = questions[currentQuestionIndex];
  const isFavorite = favorites.includes(currentQ.element.number);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userAnswer.trim()) return;

    const cleanUser = userAnswer.trim().toLowerCase();
    const cleanCorrect = currentQ.correctAnswer.toLowerCase();

    const correct = cleanUser === cleanCorrect;
    setIsCorrect(correct);
    if (correct) setScore(s => s + 10); // 10 points per question
    setShowResult(true);
  };

  const handleNext = () => {
    setShowResult(false);
    setUserAnswer('');
    setCurrentQuestionIndex(prev => (prev + 1) % questions.length);
  };

  // Analysis content
  const getAnalysis = () => {
      if (currentQ.type === 'MASS') {
          return `相对原子质量精确值为 ${currentQ.element.atomicMass}。在化学计算中，通常四舍五入使用整数 ${currentQ.correctAnswer} (Cl除外，常取35.5)。`;
      }
      if (currentQ.type === 'VALENCE') {
          return `${currentQ.element.nameCN} 位于第 ${currentQ.element.period} 周期，第 ${currentQ.element.group} 族。对于主族元素，最外层电子数等于族序数的个位数。`;
      }
      return `${currentQ.element.nameCN} (${currentQ.element.nameEN})，原子序数 ${currentQ.element.number}。常见化合物包括: ${currentQ.element.commonFormulas}。`;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm transition-opacity duration-300">
      <div className="w-full max-w-2xl bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl overflow-hidden flex flex-col">
        
        {/* Header */}
        <div className="p-4 bg-slate-800 border-b border-slate-700 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <span className="bg-gradient-to-r from-purple-600 to-pink-600 text-white text-xs font-bold px-2 py-1 rounded animate-pulse">EXAM MODE</span>
            <span className="text-slate-400 text-sm">Q {currentQuestionIndex + 1} / {questions.length}</span>
          </div>
          <div className="flex items-center gap-4">
             <span className="text-emerald-400 font-mono font-bold text-lg">Score: {score}</span>
             <button onClick={onClose} className="text-slate-400 hover:text-white">
               <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
             </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-8 flex flex-col items-center text-center flex-grow">
          
          {/* Question Card */}
          <div className="mb-8 w-full">
             <div className="text-slate-500 font-mono text-sm mb-2 uppercase tracking-widest">
                {currentQ.type === 'SYMBOL' ? 'Symbol Recall' : currentQ.type === 'MASS' ? 'Calculation' : 'Atomic Structure'}
             </div>
             <h2 className="text-2xl md:text-3xl font-bold text-white mb-4 leading-normal">{currentQ.questionText}</h2>
             
             {currentQ.type === 'SYMBOL' && (
                <div className="text-6xl font-bold text-slate-800 select-none mb-4">?</div>
             )}
          </div>

          {/* Input Section */}
          {!showResult ? (
            <form onSubmit={handleSubmit} className="w-full max-w-sm space-y-4">
              <div className="relative">
                <input 
                  type={currentQ.type === 'SYMBOL' ? "text" : "number"}
                  value={userAnswer}
                  onChange={(e) => setUserAnswer(e.target.value)}
                  placeholder="在此输入答案..."
                  className="w-full bg-slate-800 border-2 border-slate-600 rounded-xl py-4 px-6 text-center text-2xl font-bold tracking-wider text-white focus:border-purple-500 focus:outline-none placeholder:text-base placeholder:font-normal placeholder:text-slate-500"
                  autoFocus
                />
              </div>
              <button 
                type="submit"
                className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white font-bold py-3 px-6 rounded-xl shadow-lg transform transition hover:scale-105"
              >
                确认提交
              </button>
            </form>
          ) : (
            <div className="w-full animate-fadeIn">
              {/* Result Feedback */}
              <div className={`mb-6 p-4 rounded-xl border ${isCorrect ? 'bg-emerald-900/30 border-emerald-500/50' : 'bg-red-900/30 border-red-500/50'}`}>
                <div className="flex items-center justify-center gap-3 mb-2">
                    {isCorrect ? (
                        <svg className="w-8 h-8 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                    ) : (
                        <svg className="w-8 h-8 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                    )}
                    <span className={`text-2xl font-bold ${isCorrect ? 'text-emerald-400' : 'text-red-400'}`}>
                        {isCorrect ? '回答正确 +10' : '回答错误'}
                    </span>
                </div>
                
                <div className="text-slate-300 flex flex-col items-center gap-1">
                    <span>正确答案:</span> 
                    <span className="text-4xl font-bold text-white">{currentQ.correctAnswer}</span>
                </div>
              </div>

              {/* Analysis Section */}
              <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700 text-left mb-6">
                <h3 className="text-sm font-bold text-blue-400 uppercase tracking-wider mb-3 border-b border-slate-700 pb-2 flex items-center gap-2">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                    答案解析
                </h3>
                <p className="text-slate-300 leading-relaxed">
                    {getAnalysis()}
                </p>
              </div>

              {/* Actions */}
              <div className="flex justify-center gap-4">
                 <button
                    onClick={() => onToggleFavorite(currentQ.element.number)}
                    className={`px-4 py-3 rounded-xl font-medium border transition-colors flex items-center gap-2 ${isFavorite ? 'bg-amber-500/20 border-amber-500 text-amber-400' : 'border-slate-600 text-slate-400 hover:border-amber-500 hover:text-amber-400'}`}
                 >
                    <svg className={`w-5 h-5 ${isFavorite ? 'fill-current' : 'fill-none'}`} stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"></path></svg>
                    {isFavorite ? '已收藏' : '加入错题本'}
                 </button>
                 <button 
                    onClick={handleNext}
                    className="px-8 py-3 bg-white text-slate-900 rounded-xl font-bold hover:bg-blue-50 transition-colors shadow-lg w-full max-w-[200px]"
                 >
                    下一题 &rarr;
                 </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default QuizModal;