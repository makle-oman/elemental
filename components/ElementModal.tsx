
import React, { useEffect, useState, useRef } from 'react';
import { ChemicalElement, AIResponseState } from '../types';
import { fetchElementDetails } from '../services/geminiService';
import ReactMarkdown from 'react-markdown';
import VisualShells from './VisualShells';
import PosterModal from './PosterModal';

interface ElementModalProps {
  element: ChemicalElement;
  onClose: () => void;
  isFavorite: boolean;
  onToggleFavorite: () => void;
}

const ElementModal: React.FC<ElementModalProps> = ({ element, onClose, isFavorite, onToggleFavorite }) => {
  const [aiState, setAiState] = useState<AIResponseState>({
    loading: false,
    content: null,
    error: null,
  });
  const [examMode, setExamMode] = useState(false);
  const [showPoster, setShowPoster] = useState(false);
  const [loadingText, setLoadingText] = useState("AI 正在查阅化学文献...");
  const contentRef = useRef<HTMLDivElement>(null);

  // Reset state when element changes
  useEffect(() => {
    setAiState({ loading: false, content: null, error: null });
    setExamMode(false);
    setShowPoster(false);
    handleAskAI();
  }, [element]);

  // Loading text animation
  useEffect(() => {
      if (!aiState.loading) return;
      const texts = [
          "AI 正在查阅化学文献...",
          "正在分析原子结构...",
          "正在检索反应方程式...",
          "正在归纳高考考点...",
          "正在编写记忆口诀..."
      ];
      let i = 0;
      const interval = setInterval(() => {
          i = (i + 1) % texts.length;
          setLoadingText(texts[i]);
      }, 1500);
      return () => clearInterval(interval);
  }, [aiState.loading]);

  const handleAskAI = async () => {
    setAiState({ loading: true, content: null, error: null });
    const result = await fetchElementDetails(element);
    if (result) {
        setAiState({ loading: false, content: result, error: null });
    } else {
        setAiState({ loading: false, content: null, error: "获取数据失败，请重试。" });
    }
  };

  const handleSpeak = () => {
    if (!window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const mnemonic = aiState.content?.mnemonic || "暂无口诀";
    const text = `${element.nameCN}。符号 ${element.symbol}。记忆口诀：${mnemonic}`;
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'zh-CN';
    utterance.rate = 1.0;
    window.speechSynthesis.speak(utterance);
  };

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !showPoster) onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose, showPoster]);

  const getSafetyBadge = (level: string) => {
      switch(level) {
          case 'green': return <span className="text-[10px] font-bold text-emerald-400 bg-emerald-400/10 px-2 py-0.5 rounded border border-emerald-400/30">安全/常温</span>;
          case 'yellow': return <span className="text-[10px] font-bold text-yellow-400 bg-yellow-400/10 px-2 py-0.5 rounded border border-yellow-400/30">需加热/小心</span>;
          case 'red': return <span className="text-[10px] font-bold text-red-400 bg-red-400/10 px-2 py-0.5 rounded border border-red-400/30 flex items-center gap-1"><span className="animate-pulse">●</span> 危险/剧毒</span>;
          default: return null;
      }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm transition-opacity duration-300">
      <div className="relative w-full max-w-6xl h-[90vh] bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl flex flex-col md:flex-row overflow-hidden text-slate-100">
        
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-30 p-2 text-slate-400 hover:text-white bg-black/20 hover:bg-slate-700 rounded-full transition-colors backdrop-blur-sm"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
        </button>

        {/* Left Panel */}
        <div className="w-full md:w-[350px] bg-gradient-to-b from-slate-800 to-slate-900 p-6 flex flex-col border-b md:border-b-0 md:border-r border-slate-700 shrink-0 relative overflow-hidden">
            
            {/* Background decoration */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none opacity-10">
                <div className="absolute -top-20 -left-20 w-60 h-60 bg-blue-500 rounded-full blur-3xl"></div>
                <div className="absolute top-40 right-0 w-40 h-40 bg-purple-500 rounded-full blur-3xl"></div>
            </div>

            {/* Toolbar */}
            <div className="flex justify-between items-center mb-8 z-10">
                 <button 
                    onClick={onToggleFavorite}
                    className={`p-2 rounded-full transition-colors flex items-center gap-2 text-sm font-medium ${isFavorite ? 'text-amber-400 bg-amber-400/10 ring-1 ring-amber-400/50' : 'text-slate-400 hover:text-white hover:bg-slate-700'}`}
                 >
                    <svg className={`w-5 h-5 ${isFavorite ? 'fill-current' : 'fill-none'}`} stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"></path></svg>
                    {isFavorite ? '已收藏' : '收藏'}
                 </button>
                 
                 <div className="flex items-center gap-2 bg-slate-800/80 p-1.5 rounded-full border border-slate-700">
                    <span className={`text-xs font-medium px-2 ${!examMode ? 'text-blue-400' : 'text-slate-500'}`}>学习</span>
                    <button 
                        onClick={() => setExamMode(!examMode)}
                        className={`w-10 h-5 rounded-full relative transition-colors duration-300 focus:outline-none ${examMode ? 'bg-purple-600' : 'bg-slate-600'}`}
                    >
                        <span className={`absolute top-1 left-1 w-3 h-3 bg-white rounded-full transition-transform duration-300 ${examMode ? 'translate-x-5' : 'translate-x-0'}`} />
                    </button>
                    <span className={`text-xs font-medium px-2 ${examMode ? 'text-purple-400' : 'text-slate-500'}`}>考点</span>
                 </div>
            </div>

            {/* Element Hero */}
            <div className="flex-grow flex flex-col items-center text-center z-10 mb-6">
                <div className="relative w-32 h-32 md:w-36 md:h-36 border-4 border-slate-600/50 bg-slate-800 rounded-xl flex flex-col items-center justify-center shadow-2xl mb-6 group">
                    <div className="absolute top-2 left-3 text-slate-400 font-mono text-lg">{element.number}</div>
                    <div className="text-6xl md:text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-br from-white to-slate-400">{element.symbol}</div>
                    <div className="absolute bottom-2 text-slate-400 font-mono text-sm">{element.atomicMass}</div>
                </div>
                
                <div className="space-y-1 mb-6">
                    <h2 className="text-4xl font-bold text-white">{element.nameCN}</h2>
                    <p className="text-xl text-slate-400 font-light">{element.nameEN}</p>
                </div>

                {/* Visual Shells Component (3D) */}
                {aiState.content?.shells && (
                   <div className="animate-fadeIn w-full relative z-20">
                       <VisualShells shells={aiState.content.shells} symbol={element.symbol} />
                   </div>
                )}
                
                {/* Spectrum Bar */}
                {aiState.content?.spectrum && aiState.content.spectrum.length > 0 && (
                    <div className="w-full mt-4 px-2 animate-fadeIn">
                        <div className="text-[10px] text-slate-500 mb-1 text-left uppercase">发射光谱 (EMISSION SPECTRUM)</div>
                        <div className="h-4 w-full rounded flex overflow-hidden border border-slate-700/50">
                            {aiState.content.spectrum.map((color, i) => (
                                <div key={i} style={{ backgroundColor: color, flex: 1, boxShadow: `0 0 10px ${color}` }} />
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>

        {/* Right Panel: AI Content */}
        <div ref={contentRef} className="flex-1 overflow-y-auto custom-scrollbar bg-slate-900 p-6 md:p-10 relative">
            
            {/* Loading Overlay - Centered & Big */}
            {aiState.loading && (
                <div className="absolute inset-0 z-50 bg-slate-900/95 flex flex-col items-center justify-center animate-fadeIn">
                    <div className="relative mb-8 transform scale-150">
                        <div className="w-20 h-20 border-4 border-blue-500/30 rounded-full"></div>
                        <div className="absolute top-0 left-0 w-20 h-20 border-4 border-t-blue-500 rounded-full animate-spin"></div>
                    </div>
                    <h3 className="text-2xl font-bold text-white animate-pulse tracking-wide">{loadingText}</h3>
                    <p className="text-base text-slate-400 mt-4 font-light">正在生成 {element.nameCN} 的专属知识卡片</p>
                </div>
            )}

            {/* AI Enhanced Content */}
            {aiState.content ? (
                <div className="space-y-8 animate-fadeIn">
                    <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-3">
                            <div className="w-1 h-8 bg-blue-500 rounded-full"></div>
                            <h3 className="text-xl font-bold text-white">教科书级必背</h3>
                        </div>
                        <button 
                            onClick={() => setShowPoster(true)}
                            className="flex items-center gap-2 px-3 py-1.5 bg-amber-500/10 hover:bg-amber-500/20 text-amber-500 border border-amber-500/30 rounded-lg text-sm transition-colors"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                            生成口诀海报
                        </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                        <div className="bg-slate-800 p-4 rounded-xl border border-slate-700/50">
                            <span className="text-slate-400 text-xs block mb-1 uppercase tracking-wider">常温状态</span>
                            <span className="text-lg font-medium text-blue-200">{aiState.content.basicInfo.state}</span>
                        </div>
                        <div className="bg-slate-800 p-4 rounded-xl border border-slate-700/50">
                            <span className="text-slate-400 text-xs block mb-1 uppercase tracking-wider">发现年份</span>
                            <span className="text-lg font-medium text-blue-200">{aiState.content.basicInfo.discoveryYear}</span>
                        </div>
                        <div className="bg-slate-800 p-4 rounded-xl border border-slate-700/50 flex flex-col">
                            <span className="text-slate-400 text-xs block mb-1 uppercase tracking-wider">命名来源</span>
                            <span className="text-sm font-medium text-blue-200 break-words leading-snug" title={aiState.content.basicInfo.nameOrigin}>
                                {aiState.content.basicInfo.nameOrigin}
                            </span>
                        </div>
                    </div>
                    <div className="bg-blue-900/20 border border-blue-500/20 p-4 rounded-xl mb-6">
                         <span className="text-slate-400 text-xs block mb-1 uppercase tracking-wider">宇宙/地壳丰度</span>
                         <span className="text-blue-200">{aiState.content.abundance || "暂无数据"}</span>
                    </div>

                    {/* Mnemonic */}
                    <div className="bg-gradient-to-r from-purple-900/30 to-blue-900/30 p-5 rounded-xl border border-purple-500/20 relative overflow-hidden">
                        <div className="flex justify-between items-start relative z-10">
                            <div>
                                <h4 className="text-purple-300 font-bold mb-2 flex items-center gap-2">
                                    记忆口诀
                                </h4>
                                <p className="text-xl text-white font-serif italic leading-relaxed">"{aiState.content.mnemonic}"</p>
                            </div>
                            <button 
                                onClick={handleSpeak}
                                className="p-3 bg-purple-600 hover:bg-purple-500 rounded-full text-white shadow-lg hover:scale-105 transition-all"
                            >
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z"></path></svg>
                            </button>
                        </div>
                    </div>

                    {/* Equations with Safety Lights */}
                    <div>
                        <div className="flex items-center gap-2 mb-4 text-emerald-400">
                             <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.384-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"></path></svg>
                             <h3 className="text-lg font-bold">高频反应方程式</h3>
                        </div>
                        <div className="grid gap-4">
                            {aiState.content.equations.map((eq, idx) => (
                                <div key={idx} className="bg-slate-800/50 rounded-lg p-4 border border-slate-700 hover:border-emerald-500/50 transition-colors group">
                                    <div className="flex items-center justify-between mb-2">
                                        <div className="flex items-center gap-2">
                                            <span className="text-xs text-emerald-500 font-medium px-2 py-0.5 bg-emerald-500/10 rounded">反应 {idx + 1}</span>
                                            {getSafetyBadge(eq.safety)}
                                        </div>
                                        <span className="text-xs text-slate-500">{eq.condition}</span>
                                    </div>
                                    <div className="font-mono text-lg md:text-xl text-white mb-3 tracking-wide">{eq.equation}</div>
                                    <div className="text-sm text-slate-400 flex gap-2">
                                        <span className="text-emerald-500/80">现象:</span> 
                                        {eq.phenomenon}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Compounds */}
                    <div>
                        <div className="flex items-center gap-2 mb-4 text-cyan-400">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
                            <h3 className="text-lg font-bold">常见化合物与生活</h3>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            {aiState.content.compounds.map((comp, idx) => (
                                <div key={idx} className="bg-slate-800/50 p-3 rounded-lg border border-slate-700 flex flex-col">
                                    <div className="flex justify-between items-start mb-1">
                                        <span className="text-white font-medium">{comp.name}</span>
                                        <span className="font-mono text-cyan-300 text-sm">{comp.formula}</span>
                                    </div>
                                    <p className="text-xs text-slate-400 mt-auto pt-2 border-t border-slate-700/50">{comp.usage}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Exam Points */}
                    <div className="bg-amber-900/20 border border-amber-600/30 rounded-xl p-5">
                        <div className="flex items-center gap-2 mb-3 text-amber-400">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v1m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path></svg>
                            <h3 className="text-lg font-bold">易错考点</h3>
                        </div>
                        <ul className="list-disc list-inside space-y-2 text-slate-300">
                            {aiState.content.examPoints.map((point, idx) => (
                                <li key={idx} className="marker:text-amber-500">{point}</li>
                            ))}
                        </ul>
                    </div>

                    {/* Story */}
                    {!examMode && (
                        <div className="pb-8 border-t border-slate-800 pt-6">
                            <div className="flex items-center gap-2 mb-3 text-pink-400">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path></svg>
                                <h3 className="text-lg font-bold">发现故事 & 趣闻</h3>
                            </div>
                            <div className="prose prose-invert prose-sm max-w-none text-slate-300 leading-relaxed">
                                <ReactMarkdown>{aiState.content.story}</ReactMarkdown>
                            </div>
                        </div>
                    )}
                </div>
            ) : (
                aiState.error ? (
                     <div className="text-red-400 bg-red-900/20 p-4 rounded-xl border border-red-500/20">
                         {aiState.error}
                         <button onClick={handleAskAI} className="ml-4 underline hover:text-red-300">重试</button>
                     </div>
                ) : (
                    // Initial Placeholder Skeleton (Behind the loading overlay, or when null)
                    <div className="space-y-4 opacity-50">
                         <div className="grid grid-cols-3 gap-4">
                             <div className="h-20 bg-slate-800 rounded-xl"></div>
                             <div className="h-20 bg-slate-800 rounded-xl"></div>
                             <div className="h-20 bg-slate-800 rounded-xl"></div>
                         </div>
                         <div className="h-24 bg-slate-800 rounded-xl"></div>
                    </div>
                )
            )}
            <div className="h-10"></div>
        </div>

        {/* Poster Modal */}
        {showPoster && aiState.content && (
            <PosterModal 
                element={element} 
                aiDetails={aiState.content} 
                onClose={() => setShowPoster(false)} 
            />
        )}
      </div>
    </div>
  );
};

export default ElementModal;
