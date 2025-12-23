
import React from 'react';
import { ChemicalElement, ElementCategory } from '../types';

interface ElementCardProps {
  element: ChemicalElement;
  onClick: (element: ChemicalElement) => void;
  isMuted?: boolean;
  isFavorite?: boolean;
  isHeatmapMode?: boolean;
  isNightMode?: boolean;
}

const categoryColors: Record<ElementCategory, string> = {
  [ElementCategory.AlkaliMetal]: 'bg-red-500 border-red-400 text-white',
  [ElementCategory.AlkalineEarthMetal]: 'bg-orange-500 border-orange-400 text-white',
  [ElementCategory.TransitionMetal]: 'bg-blue-500 border-blue-400 text-white',
  [ElementCategory.PostTransitionMetal]: 'bg-emerald-500 border-emerald-400 text-white',
  [ElementCategory.Metalloid]: 'bg-cyan-600 border-cyan-500 text-white',
  [ElementCategory.Nonmetal]: 'bg-indigo-500 border-indigo-400 text-white',
  [ElementCategory.Halogen]: 'bg-yellow-600 border-yellow-500 text-white',
  [ElementCategory.NobleGas]: 'bg-fuchsia-600 border-fuchsia-500 text-white',
  [ElementCategory.Lanthanide]: 'bg-pink-500 border-pink-400 text-white',
  [ElementCategory.Actinide]: 'bg-rose-600 border-rose-500 text-white',
  [ElementCategory.Unknown]: 'bg-slate-500 border-slate-400 text-white',
};

// Neon Mode: Black background + Colored Border + Glow + Colored Text
const categoryNeonClasses: Record<ElementCategory, string> = {
  [ElementCategory.AlkaliMetal]: 'bg-black border border-red-500 text-red-500 shadow-[0_0_10px_rgba(239,68,68,0.4)] hover:bg-red-900/20',
  [ElementCategory.AlkalineEarthMetal]: 'bg-black border border-orange-500 text-orange-500 shadow-[0_0_10px_rgba(249,115,22,0.4)] hover:bg-orange-900/20',
  [ElementCategory.TransitionMetal]: 'bg-black border border-blue-500 text-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.4)] hover:bg-blue-900/20',
  [ElementCategory.PostTransitionMetal]: 'bg-black border border-emerald-500 text-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.4)] hover:bg-emerald-900/20',
  [ElementCategory.Metalloid]: 'bg-black border border-cyan-500 text-cyan-400 shadow-[0_0_10px_rgba(6,182,212,0.4)] hover:bg-cyan-900/20',
  [ElementCategory.Nonmetal]: 'bg-black border border-indigo-500 text-indigo-400 shadow-[0_0_10px_rgba(99,102,241,0.4)] hover:bg-indigo-900/20',
  [ElementCategory.Halogen]: 'bg-black border border-yellow-500 text-yellow-400 shadow-[0_0_10px_rgba(234,179,8,0.4)] hover:bg-yellow-900/20',
  [ElementCategory.NobleGas]: 'bg-black border border-fuchsia-500 text-fuchsia-400 shadow-[0_0_10px_rgba(217,70,239,0.4)] hover:bg-fuchsia-900/20',
  [ElementCategory.Lanthanide]: 'bg-black border border-pink-500 text-pink-400 shadow-[0_0_10px_rgba(236,72,153,0.4)] hover:bg-pink-900/20',
  [ElementCategory.Actinide]: 'bg-black border border-rose-600 text-rose-500 shadow-[0_0_10px_rgba(225,29,72,0.4)] hover:bg-rose-900/20',
  [ElementCategory.Unknown]: 'bg-black border border-slate-600 text-slate-500 hover:bg-slate-900',
};

const ElementCard: React.FC<ElementCardProps> = ({ element, onClick, isMuted, isFavorite, isHeatmapMode, isNightMode }) => {
  let colorClass = '';
  
  if (isNightMode) {
     colorClass = categoryNeonClasses[element.category] || categoryNeonClasses[ElementCategory.Unknown];
  } else {
     colorClass = categoryColors[element.category] || categoryColors[ElementCategory.Unknown];
  }

  let opacityClass = isMuted ? 'opacity-20 grayscale' : 'opacity-100';

  // Heatmap Logic override
  if (isHeatmapMode) {
    colorClass = 'bg-amber-500 text-white border-transparent';
    const n = element.number;
    let opacity = 0.1;
    
    if (n <= 2) opacity = 1;
    else if ([6, 7, 8, 10, 12, 14, 16, 26].includes(n)) opacity = 0.9;
    else if (n < 30) opacity = 0.6;
    else if (n < 60) opacity = 0.3;
    else opacity = 0.1;

    opacityClass = ''; 
    if (opacity === 1) opacityClass = 'opacity-100 saturate-200';
    else if (opacity === 0.9) opacityClass = 'opacity-90 saturate-150';
    else if (opacity === 0.6) opacityClass = 'opacity-60';
    else if (opacity === 0.3) opacityClass = 'opacity-30 grayscale-[0.5]';
    else opacityClass = 'opacity-10 grayscale';
  }
  
  const style: React.CSSProperties = {
    gridColumnStart: element.xpos,
    gridRowStart: element.ypos,
  };

  return (
    <div
      style={style}
      onClick={() => onClick(element)}
      className={`
        relative flex flex-col justify-between p-1 md:p-2 cursor-pointer transition-all duration-300 ease-out
        ${isNightMode ? 'rounded-lg' : 'rounded-sm md:rounded border border-opacity-30'}
        hover:z-10 hover:scale-125 hover:opacity-100 hover:grayscale-0
        ${isNightMode ? 'hover:shadow-[0_0_20px_rgba(255,255,255,0.3)]' : 'hover:shadow-[0_0_15px_rgba(255,255,255,0.5)]'}
        ${colorClass}
        ${opacityClass}
        select-none group
      `}
    >
      {isFavorite && !isHeatmapMode && (
        <div className={`absolute -top-1 -right-1 z-20 drop-shadow-md ${isNightMode ? 'text-yellow-400 animate-pulse' : 'text-amber-300'}`}>
          <svg className="w-3 h-3 md:w-4 md:h-4 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
        </div>
      )}
      <div className="flex justify-between items-start leading-none">
        <span className="text-[8px] md:text-xs font-light opacity-90">{element.number}</span>
      </div>
      <div className="flex-grow flex items-center justify-center">
        <span className={`text-sm md:text-xl lg:text-2xl font-bold tracking-tighter ${isNightMode ? 'drop-shadow-[0_0_3px_rgba(255,255,255,0.5)]' : ''}`}>{element.symbol}</span>
      </div>
      <div className="text-center leading-none">
        <span className="text-[8px] md:text-[10px] font-medium truncate w-full block opacity-90">{element.nameCN}</span>
      </div>
    </div>
  );
};

export default ElementCard;
