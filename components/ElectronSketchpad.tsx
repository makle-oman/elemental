
import React, { useState, useEffect, useRef } from 'react';

interface ElectronSketchpadProps {
    onClose: () => void;
}

const ELEMENTS_DATA = [
    { symbol: 'H', valence: 1, name: '氢' },
    { symbol: 'C', valence: 4, name: '碳' },
    { symbol: 'N', valence: 5, name: '氮' },
    { symbol: 'O', valence: 6, name: '氧' },
    { symbol: 'F', valence: 7, name: '氟' },
    { symbol: 'Na', valence: 1, name: '钠' },
    { symbol: 'Cl', valence: 7, name: '氯' },
];

const ElectronSketchpad: React.FC<ElectronSketchpadProps> = ({ onClose }) => {
    const [currentElementIndex, setCurrentElementIndex] = useState(1); // Start with Carbon
    const [userDots, setUserDots] = useState<{x: number, y: number}[]>([]);
    const [message, setMessage] = useState('');
    const [status, setStatus] = useState<'playing' | 'success' | 'error'>('playing');
    const canvasRef = useRef<HTMLCanvasElement>(null);
    
    const element = ELEMENTS_DATA[currentElementIndex];

    const reset = () => {
        setUserDots([]);
        setMessage('点击四周添加最外层电子');
        setStatus('playing');
    };

    useEffect(() => {
        reset();
    }, [currentElementIndex]);

    const draw = () => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const W = canvas.width;
        const H = canvas.height;
        const CX = W / 2;
        const CY = H / 2;

        // Clear
        ctx.clearRect(0, 0, W, H);

        // Draw Symbol
        ctx.fillStyle = 'white';
        ctx.font = 'bold 80px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(element.symbol, CX, CY);

        // Draw Target Boxes (Guides) - North, South, East, West
        // For simplicity in this game, we allow free placement but visualize quadrants
        ctx.strokeStyle = 'rgba(255,255,255,0.1)';
        ctx.setLineDash([5, 5]);
        ctx.beginPath();
        ctx.moveTo(CX, 0); ctx.lineTo(CX, H);
        ctx.moveTo(0, CY); ctx.lineTo(W, CY);
        ctx.stroke();
        ctx.setLineDash([]);

        // Draw User Dots
        ctx.fillStyle = '#60a5fa'; // Blue
        ctx.shadowColor = '#60a5fa';
        ctx.shadowBlur = 15;
        
        userDots.forEach(dot => {
            ctx.beginPath();
            ctx.arc(dot.x, dot.y, 8, 0, Math.PI * 2);
            ctx.fill();
        });
        ctx.shadowBlur = 0;
    };

    useEffect(() => {
        draw();
    }, [userDots, element]);

    const handleCanvasClick = (e: React.MouseEvent) => {
        if (status === 'success') return;

        const canvas = canvasRef.current;
        if (!canvas) return;
        const rect = canvas.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        // Add dot
        const newDots = [...userDots, {x, y}];
        setUserDots(newDots);

        // Instant Check Logic
        if (newDots.length === element.valence) {
            setStatus('success');
            setMessage(`正确! ${element.name} 最外层有 ${element.valence} 个电子。`);
        } else if (newDots.length > element.valence) {
            setStatus('error');
            setMessage(`多了! ${element.name} 只有 ${element.valence} 个价电子。`);
        } else {
            setStatus('playing');
            setMessage(`还少 ${element.valence - newDots.length} 个...`);
        }
    };

    const handleNext = () => {
        setCurrentElementIndex((prev) => (prev + 1) % ELEMENTS_DATA.length);
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm transition-opacity duration-300">
            <div className="w-full max-w-lg bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl flex flex-col overflow-hidden">
                <div className="p-5 bg-slate-800 border-b border-slate-700 flex justify-between items-center">
                    <h2 className="text-xl font-bold text-white">电子式速写板</h2>
                    <button onClick={onClose} className="text-slate-400 hover:text-white">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                    </button>
                </div>

                <div className="flex-1 p-6 flex flex-col items-center bg-slate-900 relative">
                    <div className={`mb-4 px-4 py-2 rounded-full text-sm font-bold transition-colors ${status === 'success' ? 'bg-emerald-500 text-white' : status === 'error' ? 'bg-red-500 text-white' : 'bg-slate-700 text-slate-300'}`}>
                        {message}
                    </div>

                    <canvas 
                        ref={canvasRef}
                        width={300}
                        height={300}
                        onClick={handleCanvasClick}
                        className="bg-slate-800 rounded-xl border border-slate-700 cursor-crosshair shadow-inner"
                    />

                    <div className="mt-6 flex gap-4">
                        <button onClick={reset} className="px-4 py-2 border border-slate-600 text-slate-300 rounded hover:bg-slate-700">
                            重置
                        </button>
                        {status === 'success' && (
                            <button onClick={handleNext} className="px-6 py-2 bg-emerald-600 text-white rounded font-bold hover:bg-emerald-500 animate-bounce">
                                下一个元素 &rarr;
                            </button>
                        )}
                        {status !== 'success' && (
                            <button onClick={handleNext} className="px-4 py-2 bg-slate-700 text-white rounded hover:bg-slate-600">
                                跳过
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ElectronSketchpad;