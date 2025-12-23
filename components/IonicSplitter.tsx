
import React, { useState } from 'react';
import { analyzeIonicEquation } from '../services/geminiService';
import { IonicAnalysis } from '../types';

interface IonicSplitterProps {
    onClose: () => void;
}

const IonicSplitter: React.FC<IonicSplitterProps> = ({ onClose }) => {
    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState<IonicAnalysis | null>(null);

    const handleAnalyze = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim()) return;
        setLoading(true);
        const data = await analyzeIonicEquation(input);
        setResult(data);
        setLoading(false);
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm transition-opacity duration-300">
            <div className="w-full max-w-2xl bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl flex flex-col max-h-[90vh] overflow-hidden">
                <div className="p-5 bg-slate-800 border-b border-slate-700 flex justify-between items-center shrink-0">
                    <h2 className="text-xl font-bold text-white flex items-center gap-2">
                        <svg className="w-6 h-6 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.384-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"></path></svg>
                        离子方程式拆分器
                    </h2>
                    <button onClick={onClose} className="text-slate-400 hover:text-white">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                    </button>
                </div>

                <div className="p-6 overflow-y-auto custom-scrollbar">
                    <form onSubmit={handleAnalyze} className="mb-8">
                        <label className="block text-slate-400 text-sm mb-2">输入化学方程式 (支持中文或符号)</label>
                        <div className="flex gap-2">
                            <input 
                                type="text" 
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                placeholder="例如: CuSO4 + 2NaOH -> Cu(OH)2 + Na2SO4"
                                className="flex-1 bg-slate-800 border border-slate-600 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-emerald-500 outline-none font-mono"
                            />
                            <button 
                                type="submit" 
                                disabled={loading}
                                className="bg-emerald-600 hover:bg-emerald-500 text-white px-6 py-3 rounded-lg font-bold transition-colors disabled:opacity-50"
                            >
                                {loading ? '拆分中...' : '一键拆分'}
                            </button>
                        </div>
                    </form>

                    {result && (
                        <div className="space-y-6 animate-fadeIn">
                            {/* Step 1 */}
                            <div className="bg-slate-800/50 rounded-xl p-5 border border-slate-700">
                                <div className="flex items-center gap-2 mb-2">
                                    <div className="bg-blue-500/20 text-blue-400 px-2 py-0.5 rounded text-xs font-bold">Step 1</div>
                                    <h3 className="text-slate-300 font-bold">化学方程式</h3>
                                </div>
                                <div className="font-mono text-xl text-white tracking-wide">{result.molecular}</div>
                            </div>

                            {/* Step 2 */}
                            <div className="bg-slate-800/50 rounded-xl p-5 border border-slate-700">
                                <div className="flex items-center gap-2 mb-2">
                                    <div className="bg-purple-500/20 text-purple-400 px-2 py-0.5 rounded text-xs font-bold">Step 2</div>
                                    <h3 className="text-slate-300 font-bold">完全离子方程式 (拆分强电解质)</h3>
                                </div>
                                <div className="font-mono text-lg text-white mb-3 break-words">{result.completeIonic.text}</div>
                                <div className="text-sm text-slate-400 bg-black/20 p-3 rounded border border-slate-700/50 flex gap-2 items-start">
                                    <svg className="w-5 h-5 text-yellow-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                                    {result.completeIonic.explanation}
                                </div>
                            </div>

                            {/* Step 3 */}
                            <div className="bg-gradient-to-r from-emerald-900/20 to-slate-800 rounded-xl p-5 border border-emerald-500/30 relative overflow-hidden">
                                <div className="absolute -right-10 -top-10 w-32 h-32 bg-emerald-500/10 rounded-full blur-2xl"></div>
                                <div className="relative z-10">
                                    <div className="flex items-center gap-2 mb-3">
                                        <div className="bg-emerald-500 text-black px-2 py-0.5 rounded text-xs font-bold">Final</div>
                                        <h3 className="text-emerald-400 font-bold">净离子方程式 (Net Ionic Equation)</h3>
                                    </div>
                                    <div className="font-mono text-2xl text-white font-bold mb-4 break-words">{result.netIonic.text}</div>
                                    
                                    {result.netIonic.spectators.length > 0 && (
                                        <div className="flex items-center gap-2 text-sm text-slate-500">
                                            <span className="line-through decoration-red-500 decoration-2">已删去旁观离子:</span>
                                            <div className="flex gap-2">
                                                {result.netIonic.spectators.map((ion, i) => (
                                                    <span key={i} className="bg-slate-700 px-2 py-1 rounded text-slate-300">{ion}</span>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default IonicSplitter;