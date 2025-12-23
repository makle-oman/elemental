
import React, { useRef, useEffect, useState } from 'react';
import { ChemicalElement, AIElementDetails, ElementCategory } from '../types';

interface PosterModalProps {
  element: ChemicalElement;
  aiDetails: AIElementDetails;
  onClose: () => void;
}

const PosterModal: React.FC<PosterModalProps> = ({ element, aiDetails, onClose }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isGenerating, setIsGenerating] = useState(true);

  const categoryColorsHex: Record<ElementCategory, string> = {
    [ElementCategory.AlkaliMetal]: '#ef4444',
    [ElementCategory.AlkalineEarthMetal]: '#f97316',
    [ElementCategory.TransitionMetal]: '#3b82f6',
    [ElementCategory.PostTransitionMetal]: '#10b981',
    [ElementCategory.Metalloid]: '#06b6d4',
    [ElementCategory.Nonmetal]: '#8b5cf6',
    [ElementCategory.Halogen]: '#d97706',
    [ElementCategory.NobleGas]: '#d946ef',
    [ElementCategory.Lanthanide]: '#ec4899',
    [ElementCategory.Actinide]: '#f43f5e',
    [ElementCategory.Unknown]: '#64748b'
  };

  const drawPoster = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      // Settings
      const W = 1080;
      const H = 1920;
      canvas.width = W;
      canvas.height = H;

      // 1. Background
      const mainColor = categoryColorsHex[element.category] || '#64748b';
      const gradient = ctx.createLinearGradient(0, 0, 0, H);
      gradient.addColorStop(0, '#0f172a'); // Slate 900
      gradient.addColorStop(1, '#1e293b'); // Slate 800
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, W, H);

      // Decorative Circle
      const gradCircle = ctx.createRadialGradient(W/2, 400, 50, W/2, 400, 600);
      gradCircle.addColorStop(0, `${mainColor}44`); // 20% opacity
      gradCircle.addColorStop(1, 'transparent');
      ctx.fillStyle = gradCircle;
      ctx.beginPath();
      ctx.arc(W/2, 400, 600, 0, Math.PI*2);
      ctx.fill();

      // 2. Header Info
      ctx.fillStyle = 'rgba(255,255,255,0.6)';
      ctx.font = '40px "Noto Sans SC"';
      ctx.textAlign = 'left';
      ctx.fillText(`No.${element.number}`, 80, 120);
      
      ctx.textAlign = 'right';
      ctx.fillText(`${element.atomicMass}`, W - 80, 120);

      // 3. Big Symbol
      ctx.fillStyle = 'white';
      ctx.font = 'bold 400px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      // Add shadow
      ctx.shadowColor = mainColor;
      ctx.shadowBlur = 100;
      ctx.fillText(element.symbol, W/2, 450);
      ctx.shadowBlur = 0;

      // 4. Names
      ctx.font = 'bold 120px "Noto Sans SC"';
      ctx.textBaseline = 'top';
      ctx.fillText(element.nameCN, W/2, 700);
      
      ctx.fillStyle = mainColor;
      ctx.font = 'italic 60px serif';
      ctx.fillText(element.nameEN, W/2, 850);

      // 5. Divider
      ctx.strokeStyle = 'rgba(255,255,255,0.2)';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(100, 950);
      ctx.lineTo(W-100, 950);
      ctx.stroke();

      // 6. Mnemonic Section (The Core Value)
      ctx.fillStyle = 'white';
      ctx.textAlign = 'center';
      
      // Label
      ctx.font = 'bold 40px "Noto Sans SC"';
      ctx.fillStyle = '#94a3b8';
      ctx.fillText("记忆口诀", W/2, 1030);

      // Content - Wrap text manually
      ctx.font = 'bold 70px "Ma Shan Zheng", "Noto Sans SC"';
      ctx.fillStyle = '#fcd34d'; // Amber 300
      
      // Simple wrapping logic for poster
      const maxWidth = 800;
      let line = '';
      let y = 1130;
      const lineHeight = 100;
      
      let currentLine = '';
      for(let i=0; i<aiDetails.mnemonic.length; i++) {
          const char = aiDetails.mnemonic[i];
          if(ctx.measureText(currentLine + char).width < maxWidth) {
              currentLine += char;
          } else {
              ctx.fillText(currentLine, W/2, y);
              currentLine = char;
              y += lineHeight;
          }
      }
      ctx.fillText(currentLine, W/2, y);

      // 7. Equation Section
      y += 150;
      ctx.font = 'bold 40px "Noto Sans SC"';
      ctx.fillStyle = '#94a3b8';
      ctx.fillText("高频反应", W/2, y);
      y += 80;

      if (aiDetails.equations && aiDetails.equations.length > 0) {
          const eq = aiDetails.equations[0];
          ctx.fillStyle = '#e2e8f0';
          ctx.font = '40px monospace';
          ctx.fillText(eq.equation, W/2, y);
          y += 60;
          ctx.fillStyle = '#64748b';
          ctx.font = '30px "Noto Sans SC"';
          ctx.fillText(eq.phenomenon.substring(0, 35) + (eq.phenomenon.length>35?"...":""), W/2, y);
      }

      // 8. Footer
      const footerY = H - 100;
      ctx.fillStyle = 'rgba(0,0,0,0.3)';
      ctx.fillRect(0, H-200, W, 200);
      
      ctx.fillStyle = 'rgba(255,255,255,0.5)';
      ctx.font = '30px "Noto Sans SC"';
      ctx.fillText(" 元素周期表 · AI 助学", W/2, footerY);
      
      // QR Code Placeholder (Optional visual)
      ctx.strokeStyle = 'white';
      ctx.lineWidth = 2;
      ctx.strokeRect(W - 150, H - 150, 100, 100);
      ctx.font = '20px "Noto Sans SC"';
      ctx.fillText("扫码学习", W - 100, H - 90);

      setIsGenerating(false);
  };

  useEffect(() => {
      // Load font first if possible, but just delay slightly to ensure render
      setTimeout(drawPoster, 500);
  }, [element]);

  const handleDownload = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      
      const link = document.createElement('a');
      link.download = `${element.symbol}_海报.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
      <div className="flex flex-col items-center gap-4 max-h-full">
         <div className="flex justify-between w-full max-w-[400px] text-white items-center">
             <h3 className="text-xl font-bold">元素海报生成器</h3>
             <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full">
                 <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
             </button>
         </div>
         
         <div className="relative shadow-2xl rounded-lg overflow-hidden border border-slate-700 bg-slate-900">
             {isGenerating && (
                 <div className="absolute inset-0 flex items-center justify-center bg-slate-900 z-10">
                     <div className="animate-spin w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full"></div>
                 </div>
             )}
             <canvas 
                ref={canvasRef} 
                className="w-auto h-[60vh] md:h-[70vh] object-contain block"
                style={{ aspectRatio: '9/16' }}
             />
         </div>

         <button 
            onClick={handleDownload}
            className="px-8 py-3 bg-gradient-to-r from-amber-500 to-orange-600 text-white rounded-full font-bold shadow-lg hover:scale-105 transition-transform flex items-center gap-2"
         >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path></svg>
            保存海报到相册 (1080x1920)
         </button>
      </div>
    </div>
  );
};

export default PosterModal;