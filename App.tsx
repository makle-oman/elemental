
import React, { useState, useMemo, useEffect, useRef } from 'react';
import { ELEMENTS } from './constants';
import { ChemicalElement, ElementCategory, CATEGORY_NAMES_CN, Achievement } from './types';
import ElementCard from './components/ElementCard';
import ElementModal from './components/ElementModal';
import QuizModal from './components/QuizModal';
import MistakesBook from './components/MistakesBook';
import AIExamModal from './components/AIExamModal';
import IonicSplitter from './components/IonicSplitter';
import ColorChart from './components/ColorChart';
import UnitCellGame from './components/UnitCellGame';
import ElectronSketchpad from './components/ElectronSketchpad';

const App: React.FC = () => {
  const [selectedElement, setSelectedElement] = useState<ChemicalElement | null>(null);
  const [hoveredCategory, setHoveredCategory] = useState<ElementCategory | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [isQuizOpen, setIsQuizOpen] = useState(false);
  const [isMistakesOpen, setIsMistakesOpen] = useState(false);
  const [isExamGenOpen, setIsExamGenOpen] = useState(false);
  const [toolsMenuOpen, setToolsMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  // Feature Modals
  const [activeTool, setActiveTool] = useState<'ionic' | 'color' | 'unitcell' | 'electron' | null>(null);
  
  // New Feature States
  const [isHeatmapMode, setIsHeatmapMode] = useState(false);
  const [isNightMode, setIsNightMode] = useState(false); // Night Mode State

  const [viewedCount, setViewedCount] = useState(0);
  const [achievements, setAchievements] = useState<Achievement[]>([
      { id: 'novice', title: '初识元素', desc: '查看 5 个元素', icon: '🌱', unlocked: false },
      { id: 'collector', title: '元素收藏家', desc: '收藏 5 个元素', icon: '⭐', unlocked: false },
      { id: 'scholar', title: '化学学霸', desc: '查看 20 个元素', icon: '🎓', unlocked: false },
  ]);
  const [showAchievementToast, setShowAchievementToast] = useState<Achievement | null>(null);
  
  // Favorites system
  const [favorites, setFavorites] = useState<number[]>(() => {
    const saved = localStorage.getItem('gemini-periodic-favorites');
    return saved ? JSON.parse(saved) : [];
  });

  // Trigger entrance animation
  useEffect(() => {
      setMounted(true);
  }, []);

  // Track viewed elements for achievements (simple session based)
  const handleElementClick = (el: ChemicalElement) => {
      setSelectedElement(el);
      setViewedCount(prev => prev + 1);
  };

  // Achievement Logic
  useEffect(() => {
    const newAchievements = [...achievements];
    let updated = false;

    if (viewedCount >= 5 && !newAchievements.find(a => a.id === 'novice')?.unlocked) {
        const ach = newAchievements.find(a => a.id === 'novice')!;
        ach.unlocked = true;
        setShowAchievementToast(ach);
        updated = true;
    }
    if (viewedCount >= 20 && !newAchievements.find(a => a.id === 'scholar')?.unlocked) {
        const ach = newAchievements.find(a => a.id === 'scholar')!;
        ach.unlocked = true;
        setShowAchievementToast(ach);
        updated = true;
    }
    if (favorites.length >= 5 && !newAchievements.find(a => a.id === 'collector')?.unlocked) {
        const ach = newAchievements.find(a => a.id === 'collector')!;
        ach.unlocked = true;
        setShowAchievementToast(ach);
        updated = true;
    }

    if (updated) {
        setAchievements(newAchievements);
        setTimeout(() => setShowAchievementToast(null), 4000);
    }
  }, [viewedCount, favorites]);

  useEffect(() => {
    localStorage.setItem('gemini-periodic-favorites', JSON.stringify(favorites));
  }, [favorites]);

  const toggleFavorite = (num: number) => {
    setFavorites(prev => 
      prev.includes(num) ? prev.filter(n => n !== num) : [...prev, num]
    );
  };

  const removeFavorite = (num: number) => {
      setFavorites(prev => prev.filter(n => n !== num));
  };

  // Daily Blind Box
  const handleDailyDrop = () => {
      const randomEl = ELEMENTS[Math.floor(Math.random() * ELEMENTS.length)];
      setSelectedElement(randomEl);
      setViewedCount(prev => prev + 1);
  };

  const elementRefs = useRef<Record<number, HTMLDivElement | null>>({});

  const filteredElements = useMemo(() => {
    if (!searchTerm) return ELEMENTS;
    const lowerTerm = searchTerm.toLowerCase().trim();
    if (!lowerTerm) return ELEMENTS;

    // 1. Exact Match Logic
    if (lowerTerm.length >= 1) {
        const exactMatch = ELEMENTS.find(el => 
            el.nameCN === lowerTerm || 
            el.nameEN.toLowerCase() === lowerTerm || 
            el.symbol.toLowerCase() === lowerTerm
        );
        if (exactMatch) {
            return [exactMatch];
        }
    }

    // 2. Broad Search
    return ELEMENTS.filter(el => 
      el.nameEN.toLowerCase().includes(lowerTerm) ||
      el.nameCN.includes(lowerTerm) ||
      el.symbol.toLowerCase().includes(lowerTerm) ||
      el.number.toString() === lowerTerm ||
      el.commonFormulas.toLowerCase().includes(lowerTerm) ||
      CATEGORY_NAMES_CN[el.category].includes(lowerTerm) ||
      el.category.replace(/-/g, ' ').includes(lowerTerm)
    );
  }, [searchTerm]);

  const checkIsDimmed = (el: ChemicalElement) => {
      // 1. Search Dimming
      if (searchTerm && !filteredElements.includes(el)) return true;
      
      // 2. Category Hover Dimming
      if (hoveredCategory && el.category !== hoveredCategory && !isHeatmapMode) return true;

      return false;
  };

  const handleCategoryClick = (cat: ElementCategory) => {
    if (isHeatmapMode) return;
    setHoveredCategory(prev => prev === cat ? null : cat);
    if (hoveredCategory !== cat) {
      const firstEl = ELEMENTS.find(el => el.category === cat);
      if (firstEl && elementRefs.current[firstEl.number]) {
        elementRefs.current[firstEl.number]?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  };

  const categories = Object.values(ElementCategory);

  return (
    <div className={`min-h-screen font-sans selection:bg-purple-500 selection:text-white flex flex-col transition-colors duration-500 ${isNightMode ? 'bg-black text-slate-300' : 'bg-[#0f172a] text-slate-200'}`}>
      
      {/* Achievement Toast */}
      {showAchievementToast && (
          <div className="fixed top-20 right-4 z-50 bg-gradient-to-r from-yellow-600 to-amber-600 text-white p-4 rounded-lg shadow-2xl animate-bounce flex items-center gap-4 border border-yellow-400/30">
              <div className="text-2xl">{showAchievementToast.icon}</div>
              <div>
                  <div className="font-bold text-sm">解锁成就: {showAchievementToast.title}</div>
                  <div className="text-xs text-yellow-100">{showAchievementToast.desc}</div>
              </div>
          </div>
      )}

      {/* Header */}
      <header className={`sticky top-0 z-40 w-full backdrop-blur-md border-b transition-colors duration-500 ${isNightMode ? 'bg-black/80 border-slate-800 shadow-[0_4px_20px_rgba(0,0,0,0.8)]' : 'bg-[#0f172a]/80 border-slate-800'}`}>
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => window.location.reload()}>
            <div className={`p-2 rounded-lg shadow-lg ${isNightMode ? 'bg-black border border-cyan-500 shadow-[0_0_10px_rgba(6,182,212,0.5)]' : 'bg-gradient-to-tr from-blue-500 to-purple-600 shadow-purple-500/20'}`}>
                <svg className={`w-6 h-6 ${isNightMode ? 'text-cyan-400' : 'text-white'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.384-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"></path></svg>
            </div>
            <h1 className={`text-xl md:text-2xl font-bold bg-clip-text text-transparent ${isNightMode ? 'bg-gradient-to-r from-cyan-400 to-blue-500' : 'bg-gradient-to-r from-blue-400 to-purple-400'}`}>
             元素周期表
            </h1>
          </div>
          
          <div className="flex flex-wrap gap-3 items-center w-full md:w-auto justify-center md:justify-end">
            {/* Tools Dropdown */}
            <div className="relative">
                <button 
                    onClick={() => setToolsMenuOpen(!toolsMenuOpen)}
                    className={`flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium transition-colors border ${isNightMode ? 'bg-black border-slate-700 text-slate-300 hover:border-cyan-500 hover:text-cyan-400' : 'bg-slate-800 hover:bg-slate-700 border-slate-700'}`}
                >
                    <span>Exam Tools</span>
                    <svg className={`w-4 h-4 transition-transform ${toolsMenuOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                </button>
                
                {toolsMenuOpen && (
                    <div className="absolute top-full right-0 mt-2 w-48 bg-slate-800 border border-slate-700 rounded-xl shadow-xl overflow-hidden z-50 flex flex-col">
                        <button onClick={() => { setActiveTool('ionic'); setToolsMenuOpen(false); }} className="px-4 py-3 text-left hover:bg-slate-700 flex items-center gap-2 text-sm">
                            <span className="text-emerald-400">⚡</span> 离子方程拆分
                        </button>
                        <button onClick={() => { setActiveTool('electron'); setToolsMenuOpen(false); }} className="px-4 py-3 text-left hover:bg-slate-700 flex items-center gap-2 text-sm">
                            <span className="text-blue-400">⚛️</span> 电子式速写板
                        </button>
                        <button onClick={() => { setActiveTool('unitcell'); setToolsMenuOpen(false); }} className="px-4 py-3 text-left hover:bg-slate-700 flex items-center gap-2 text-sm">
                            <span className="text-red-400">🧊</span> 晶胞计数游戏
                        </button>
                        <button onClick={() => { setActiveTool('color'); setToolsMenuOpen(false); }} className="px-4 py-3 text-left hover:bg-slate-700 flex items-center gap-2 text-sm">
                            <span className="text-yellow-400">🎨</span> 颜色反应表
                        </button>
                        <button onClick={() => { setIsExamGenOpen(true); setToolsMenuOpen(false); }} className="px-4 py-3 text-left hover:bg-slate-700 flex items-center gap-2 text-sm border-t border-slate-700">
                            <span className="text-purple-400">📝</span> AI 出卷
                        </button>
                    </div>
                )}
            </div>

            {/* Daily Drop */}
            <button 
                onClick={handleDailyDrop}
                className={`p-2 rounded-full transition-colors ${isNightMode ? 'bg-black border border-slate-700 text-slate-400 hover:border-purple-500 hover:text-purple-400' : 'bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white'}`}
                title="每日随机元素"
            >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"></path></svg>
            </button>

            {/* Heatmap Toggle */}
            <button 
                onClick={() => { setIsHeatmapMode(!isHeatmapMode); if(isNightMode) setIsNightMode(false); }}
                className={`p-2 rounded-full transition-colors ${isHeatmapMode ? 'bg-amber-600 text-white shadow-[0_0_10px_rgba(217,119,6,0.5)]' : (isNightMode ? 'bg-black border border-slate-700 text-slate-400 hover:text-amber-500 hover:border-amber-500' : 'bg-slate-800 text-slate-300 hover:bg-slate-700')}`}
                title="宇宙丰度热力图"
            >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.879 16.121A3 3 0 1012.015 11L11 14H9c0 .768.293 1.536.879 2.121z"></path></svg>
            </button>

            {/* Night Mode Toggle */}
            <button 
                onClick={() => { setIsNightMode(!isNightMode); if(!isNightMode && isHeatmapMode) setIsHeatmapMode(false); }}
                className={`p-2 rounded-full transition-colors ${isNightMode ? 'bg-black text-cyan-400 border border-cyan-500 shadow-[0_0_10px_rgba(6,182,212,0.5)]' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}
                title={isNightMode ? "关闭夜间霓虹模式" : "开启夜间霓虹模式 (护眼)"}
            >
                {isNightMode ? (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"></path></svg>
                ) : (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"></path></svg>
                )}
            </button>

            <div className="relative w-32 md:w-48">
              <input
                type="text"
                placeholder="搜元素、类别、用途..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className={`w-full border rounded-full py-2 px-4 pl-10 focus:outline-none focus:ring-2 text-sm ${isNightMode ? 'bg-black border-slate-700 text-white focus:ring-cyan-500' : 'bg-slate-800 border-slate-700 focus:ring-purple-500'}`}
              />
              <svg className="absolute left-3 top-2.5 w-4 h-4 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
            </div>
            
            <button 
               onClick={() => setIsQuizOpen(true)}
               className={`flex items-center gap-1 px-4 py-2 rounded-full text-sm font-bold transition-all transform hover:scale-105 ${isNightMode ? 'bg-black border border-pink-500 text-pink-500 hover:shadow-[0_0_15px_rgba(236,72,153,0.5)]' : 'bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:shadow-[0_0_15px_rgba(192,38,211,0.5)]'}`}
            >
               考试
            </button>
          </div>
        </div>
      </header>

      {/* Legend / Filter Bar */}
      <div className={`border-b transition-colors duration-500 ${isNightMode ? 'bg-black border-slate-800' : 'bg-[#0f172a] border-slate-800'}`}>
        <div className="max-w-7xl mx-auto px-4 py-3 overflow-x-auto custom-scrollbar">
           <div className="flex items-center justify-start md:justify-center gap-2 min-w-max">
             {isHeatmapMode ? (
                 <div className="flex items-center gap-4 text-sm animate-fadeIn select-none">
                    <div className="flex items-center gap-2">
                         <span className="text-amber-500 font-bold flex items-center gap-1.5">
                             <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.879 16.121A3 3 0 1012.015 11L11 14H9c0 .768.293 1.536.879 2.121z"></path></svg>
                             宇宙丰度热力图
                         </span>
                         <div className="h-2 w-24 bg-gradient-to-r from-slate-800 to-amber-500 rounded-full border border-slate-700/50"></div>
                    </div>
                    <span className="text-slate-400 text-xs">亮=高丰度 / 暗=低丰度</span>
                    <span className="text-slate-500 text-xs border-l border-slate-700 pl-3 ml-1 hidden md:inline-block">
                        元素在宇宙质量占比直观感受，了解宇宙元素排行 (氢/氦占据 98%+)
                    </span>
                 </div>
             ) : (
                 categories.map(cat => (
                <button
                    key={cat}
                    onMouseEnter={() => setHoveredCategory(cat)}
                    onMouseLeave={() => setHoveredCategory(null)}
                    onClick={() => handleCategoryClick(cat)}
                    className={`
                    px-3 py-1 rounded-full text-[10px] md:text-xs font-medium transition-all border flex items-center
                    ${isNightMode 
                        ? (hoveredCategory === cat ? 'bg-slate-800 border-cyan-500 text-cyan-400 shadow-[0_0_10px_rgba(6,182,212,0.3)]' : 'bg-black border-slate-800 text-slate-500 hover:border-slate-600')
                        : (hoveredCategory === cat ? 'bg-white text-black border-transparent scale-105 shadow-lg' : 'bg-slate-800 text-slate-400 border-transparent hover:bg-slate-700')
                    }
                    `}
                >
                    <span className={`inline-block w-2 h-2 rounded-full mr-1.5 bg-${cat}`}></span>
                    {CATEGORY_NAMES_CN[cat]}
                </button>
                ))
             )}
           </div>
        </div>
      </div>

      {/* Main Table Area */}
      <main className="flex-grow p-2 md:p-6 overflow-auto flex items-center justify-center">
        <div className="relative w-full max-w-[1400px] aspect-[18/10] min-w-[800px]">
          <div className="grid grid-cols-18 grid-rows-10 gap-1 md:gap-1.5 w-full h-full">
            {ELEMENTS.map((el) => {
                // Staggered Entrance Animation Style
                const delay = Math.min(el.number * 10, 1500); // Cap at 1.5s
                const style = {
                    display: 'contents',
                    opacity: mounted ? 1 : 0,
                    transform: mounted ? 'translateY(0) scale(1)' : 'translateY(20px) scale(0.9)',
                    transition: `opacity 0.5s ease-out ${delay}ms, transform 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275) ${delay}ms`
                };

                return (
                  <div key={el.number} style={style} ref={(r) => { elementRefs.current[el.number] = r; }}>
                    <ElementCard 
                      element={el} 
                      onClick={handleElementClick}
                      isMuted={checkIsDimmed(el)}
                      isFavorite={favorites.includes(el.number)}
                      isHeatmapMode={isHeatmapMode}
                      isNightMode={isNightMode}
                    />
                  </div>
                );
            })}
            
            <div className={`col-start-3 row-start-6 flex items-center justify-center text-xs md:text-sm font-bold select-none opacity-0 ${mounted ? 'opacity-100' : ''} transition-opacity duration-1000 delay-[1000ms] ${isNightMode ? 'text-slate-700' : 'text-slate-600'}`}>57-71</div>
            <div className={`col-start-3 row-start-7 flex items-center justify-center text-xs md:text-sm font-bold select-none opacity-0 ${mounted ? 'opacity-100' : ''} transition-opacity duration-1000 delay-[1200ms] ${isNightMode ? 'text-slate-700' : 'text-slate-600'}`}>89-103</div>
          </div>
        </div>
      </main>

      <footer className={`py-6 text-center text-sm border-t transition-colors duration-500 ${isNightMode ? 'bg-black border-slate-900 text-slate-700' : 'bg-[#0f172a] border-slate-800 text-slate-600'}`}>
        <div className="flex justify-center gap-4 mb-2">
           {favorites.length > 0 && (
               <button 
                 onClick={() => setIsMistakesOpen(true)}
                 className="group flex items-center gap-2 bg-amber-500/10 hover:bg-amber-500/20 text-amber-500 px-4 py-2 rounded-full transition-all border border-amber-500/30"
               >
                 我的错题本 ({favorites.length})
               </button>
           )}
        </div>
        <p>Powered by Google Gemini API</p>
      </footer>

      {selectedElement && (
        <ElementModal 
          element={selectedElement} 
          onClose={() => setSelectedElement(null)}
          isFavorite={favorites.includes(selectedElement.number)}
          onToggleFavorite={() => toggleFavorite(selectedElement.number)}
        />
      )}

      {isQuizOpen && (
        <QuizModal
            elements={favorites.length > 0 && favorites.length < 5 ? ELEMENTS : (favorites.length >= 5 ? ELEMENTS.filter(e => favorites.includes(e.number)) : ELEMENTS)}
            onClose={() => setIsQuizOpen(false)}
            favorites={favorites}
            onToggleFavorite={toggleFavorite}
        />
      )}

      {isMistakesOpen && (
        <MistakesBook
            favorites={favorites}
            allElements={ELEMENTS}
            onClose={() => setIsMistakesOpen(false)}
            onRemove={removeFavorite}
            onReview={(el) => { setIsMistakesOpen(false); setSelectedElement(el); }}
        />
      )}

      {isExamGenOpen && <AIExamModal allElements={ELEMENTS} onClose={() => setIsExamGenOpen(false)} />}
      {activeTool === 'ionic' && <IonicSplitter onClose={() => setActiveTool(null)} />}
      {activeTool === 'unitcell' && <UnitCellGame onClose={() => setActiveTool(null)} />}
      {activeTool === 'color' && <ColorChart onClose={() => setActiveTool(null)} />}
      {activeTool === 'electron' && <ElectronSketchpad onClose={() => setActiveTool(null)} />}
    </div>
  );
};

export default App;
