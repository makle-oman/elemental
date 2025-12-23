
import React, { useState } from 'react';
import { ColorEntry } from '../types';

interface ColorChartProps {
    onClose: () => void;
}

const DATA: ColorEntry[] = [
    { id: '1', name: 'K⁺ (钾离子)', colorHex: '#A855F7', category: 'flame', description: '透过蓝色钴玻璃观察为紫色' },
    { id: '2', name: 'Na⁺ (钠离子)', colorHex: '#EAB308', category: 'flame', description: '明亮的黄色火焰' },
    { id: '3', name: 'Cu²⁺ (铜离子)', colorHex: '#22C55E', category: 'flame', description: '绿色火焰' },
    { id: '4', name: 'Cu²⁺ (溶液)', colorHex: '#3B82F6', category: 'solution', description: '蓝色溶液 (如硫酸铜)' },
    { id: '5', name: 'Fe³⁺ (溶液)', colorHex: '#EAB308', category: 'solution', description: '黄色溶液 (如氯化铁)' },
    { id: '6', name: 'Fe²⁺ (溶液)', colorHex: '#86EFAC', category: 'solution', description: '浅绿色溶液' },
    { id: '7', name: 'MnO₄⁻ (溶液)', colorHex: '#DB2777', category: 'solution', description: '紫红色 (高锰酸钾)' },
    { id: '8', name: 'AgCl (沉淀)', colorHex: '#FFFFFF', category: 'precipitate', description: '白色沉淀，不溶于稀硝酸' },
    { id: '9', name: 'AgBr (沉淀)', colorHex: '#FEF08A', category: 'precipitate', description: '淡黄色沉淀' },
    { id: '10', name: 'AgI (沉淀)', colorHex: '#FACC15', category: 'precipitate', description: '黄色沉淀' },
    { id: '11', name: 'Cu(OH)₂ (沉淀)', colorHex: '#3B82F6', category: 'precipitate', description: '蓝色絮状沉淀' },
    { id: '12', name: 'Fe(OH)₃ (沉淀)', colorHex: '#9A3412', category: 'precipitate', description: '红褐色沉淀' },
    { id: '13', name: 'BaSO₄ (沉淀)', colorHex: '#FFFFFF', category: 'precipitate', description: '白色沉淀，不溶于酸' },
    { id: '14', name: 'Cl₂ (气体)', colorHex: '#bef264', category: 'gas', description: '黄绿色有毒气体' },
    { id: '15', name: 'NO₂ (气体)', colorHex: '#92400E', category: 'gas', description: '红棕色气体' },
    { id: '16', name: 'I₂ (蒸气)', colorHex: '#A855F7', category: 'gas', description: '紫红色蒸气' },
];

const ColorChart: React.FC<ColorChartProps> = ({ onClose }) => {
    const [filter, setFilter] = useState<'all' | 'flame' | 'precipitate' | 'solution' | 'gas'>('all');
    const [search, setSearch] = useState('');

    const filteredData = DATA.filter(item => {
        const matchesType = filter === 'all' || item.category === filter;
        const matchesSearch = item.name.toLowerCase().includes(search.toLowerCase()) || item.description.includes(search);
        return matchesType && matchesSearch;
    });

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm transition-opacity duration-300">
            <div className="w-full max-w-4xl h-[85vh] bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl flex flex-col overflow-hidden">
                
                <div className="p-6 bg-slate-800 border-b border-slate-700 flex flex-col md:flex-row gap-4 justify-between items-center">
                    <div>
                        <h2 className="text-xl font-bold text-white flex items-center gap-2">
                            <span className="w-6 h-6 rounded bg-gradient-to-br from-red-500 to-blue-500 block"></span>
                            颜色反应对照表
                        </h2>
                    </div>
                    
                    <div className="flex gap-2 overflow-x-auto max-w-full pb-1 md:pb-0">
                        {(['all', 'flame', 'solution', 'precipitate', 'gas'] as const).map(cat => (
                            <button
                                key={cat}
                                onClick={() => setFilter(cat)}
                                className={`px-3 py-1 rounded-full text-sm font-medium capitalize transition-colors ${filter === cat ? 'bg-white text-black' : 'bg-slate-700 text-slate-300 hover:bg-slate-600'}`}
                            >
                                {cat === 'all' ? '全部' : cat === 'flame' ? '焰色' : cat === 'solution' ? '溶液' : cat === 'precipitate' ? '沉淀' : '气体'}
                            </button>
                        ))}
                    </div>

                    <button onClick={onClose} className="text-slate-400 hover:text-white absolute top-6 right-6 md:static">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                    </button>
                </div>

                <div className="p-4 bg-slate-800/50 border-b border-slate-700">
                    <input 
                        type="text" 
                        placeholder="搜索离子、颜色或描述..." 
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                        className="w-full bg-slate-900 border border-slate-600 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-blue-500 outline-none"
                    />
                </div>

                <div className="flex-1 overflow-y-auto p-6 custom-scrollbar">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {filteredData.map(item => (
                            <div key={item.id} className="bg-slate-800 rounded-xl overflow-hidden border border-slate-700 hover:border-blue-500/50 transition-colors flex flex-col group">
                                {/* Color Sample */}
                                <div 
                                    className="h-24 w-full relative flex items-center justify-center"
                                    style={{ backgroundColor: item.colorHex }}
                                >
                                    {/* Darken overlay if color is too bright */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                                    <span className="relative z-10 text-white font-bold text-xl drop-shadow-md">{item.name}</span>
                                    <span className="absolute top-2 right-2 text-[10px] bg-black/50 text-white px-2 py-0.5 rounded uppercase backdrop-blur-sm">
                                        {item.category}
                                    </span>
                                </div>
                                <div className="p-4">
                                    <div className="flex items-center gap-2 mb-2">
                                        <div className="w-3 h-3 rounded-full border border-slate-500" style={{backgroundColor: item.colorHex}}></div>
                                        <span className="text-slate-400 text-xs font-mono uppercase">{item.colorHex}</span>
                                    </div>
                                    <p className="text-sm text-slate-300 leading-relaxed">{item.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                    {filteredData.length === 0 && (
                         <div className="text-center text-slate-500 py-10">未找到匹配的颜色数据</div>
                    )}
                </div>

            </div>
        </div>
    );
};

export default ColorChart;