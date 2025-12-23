
import React from 'react';
import { ChemicalElement } from '../types';

interface MistakesBookProps {
  favorites: number[];
  allElements: ChemicalElement[];
  onClose: () => void;
  onRemove: (id: number) => void;
  onReview: (element: ChemicalElement) => void;
}

const MistakesBook: React.FC<MistakesBookProps> = ({ favorites, allElements, onClose, onRemove, onReview }) => {
  const mistakes = allElements.filter(el => favorites.includes(el.number));

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm transition-opacity duration-300">
      <div className="w-full max-w-4xl h-[85vh] bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl flex flex-col overflow-hidden">
        
        {/* Header */}
        <div className="p-6 bg-slate-800 border-b border-slate-700 flex justify-between items-center shrink-0">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-amber-500/20 rounded-lg text-amber-500">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path></svg>
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">我的错题本</h2>
              <p className="text-sm text-slate-400">共收藏 {mistakes.length} 个重点/易错元素</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-slate-700 rounded-full text-slate-400 hover:text-white transition-colors">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
          </button>
        </div>

        {/* Content List */}
        <div className="flex-1 overflow-y-auto p-6 custom-scrollbar">
          {mistakes.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-slate-500 opacity-50">
              <svg className="w-20 h-20 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"></path></svg>
              <p className="text-lg">错题本空空如也，去考试模式挑战一下吧！</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4">
              {mistakes.map((el) => (
                <div key={el.number} className="bg-slate-800/50 border border-slate-700 rounded-xl p-4 flex flex-col md:flex-row items-start md:items-center gap-4 hover:border-blue-500/50 transition-all group">
                  
                  {/* Left: Element Identity */}
                  <div className="flex items-center gap-4 min-w-[150px]">
                    <div className="w-14 h-14 rounded-lg bg-gradient-to-br from-slate-700 to-slate-800 flex flex-col items-center justify-center border border-slate-600 font-bold shadow-lg">
                      <span className="text-xs text-slate-400">{el.number}</span>
                      <span className="text-xl text-white">{el.symbol}</span>
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white">{el.nameCN}</h3>
                      <p className="text-xs text-slate-400">{el.nameEN}</p>
                    </div>
                  </div>

                  {/* Middle: Key Data / Analysis Preview */}
                  <div className="flex-1 w-full border-t md:border-t-0 md:border-l border-slate-700/50 pt-3 md:pt-0 md:pl-6">
                    <div className="grid grid-cols-2 gap-y-2 gap-x-6 text-sm">
                        <div>
                            <span className="text-slate-500 text-xs block">相对原子质量 (计算常用)</span>
                            <span className="font-mono text-blue-300">{el.atomicMass}</span>
                        </div>
                        <div>
                            <span className="text-slate-500 text-xs block">常见化合物</span>
                            <span className="text-slate-300 truncate block max-w-[200px]">{el.commonFormulas}</span>
                        </div>
                        <div className="col-span-2 mt-1">
                            <span className="text-slate-500 text-xs block">电子排布 (反应原理)</span>
                            <span className="font-mono text-emerald-400/80 text-xs">{el.electronConfig}</span>
                        </div>
                    </div>
                  </div>

                  {/* Right: Actions */}
                  <div className="flex items-center gap-3 w-full md:w-auto justify-end mt-3 md:mt-0">
                    <button 
                      onClick={() => onReview(el)}
                      className="px-4 py-2 bg-blue-600/20 text-blue-400 hover:bg-blue-600 hover:text-white rounded-lg text-sm font-medium transition-colors flex items-center gap-1"
                    >
                       <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                       查看解析
                    </button>
                    <button 
                      onClick={() => onRemove(el.number)}
                      className="p-2 text-slate-500 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-colors"
                      title="移出错题本"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                    </button>
                  </div>

                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-800 border-t border-slate-700 text-center text-xs text-slate-500">
            定期复习错题本中的元素，熟记原子量和电子排布是解题关键。
        </div>

      </div>
    </div>
  );
};

export default MistakesBook;