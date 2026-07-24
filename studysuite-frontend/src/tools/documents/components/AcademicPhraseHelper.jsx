import React, { useState } from 'react';
import { BookMarked, ChevronDown, Plus, Sparkles } from 'lucide-react';

const AcademicPhraseHelper = ({ onSelect }) => {
    const categories = [
        {
            title: "Transitions & Addition",
            phrases: ["Furthermore,", "Moreover,", "In addition,", "Additionally,", "Correspondingly,"]
        },
        {
            title: "Contrast & Comparison",
            phrases: ["Conversely,", "On the other hand,", "In contrast,", "Nevertheless,", "Notwithstanding,"]
        },
        {
            title: "Causality & Result",
            phrases: ["Consequently,", "Therefore,", "As a result,", "Accordingly,", "Henceforth,"]
        },
        {
            title: "Evidence & Analysis",
            phrases: ["Empirical evidence suggests...", "This illustrates...", "Notably,", "Interestingly,", "Arguably,"]
        }
    ];

    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="relative">
            <button 
                onClick={() => setIsOpen(!isOpen)}
                className="flex items-center gap-2 px-4 py-2 bg-indigo-600/10 text-indigo-400 rounded-xl border border-indigo-500/20 hover:bg-indigo-600/20 transition-all font-bold text-xs"
            >
                <BookMarked size={14} />
                Academic Phrases
                <ChevronDown size={12} className={`transition-transform ${isOpen ? 'rotate-180' : ''}`} />
            </button>

            {isOpen && (
                <div className="absolute top-12 left-0 w-80 bg-[#1E293B] border border-slate-700 rounded-2xl shadow-2xl z-[200] overflow-hidden animate-in fade-in zoom-in-95">
                    <div className="p-4 bg-slate-800/50 border-b border-slate-700 flex items-center gap-2">
                        <Sparkles size={14} className="text-amber-500" />
                        <span className="text-[10px] font-black uppercase tracking-widest text-slate-300">Sophisticated Transitions</span>
                    </div>
                    <div className="max-h-[300px] overflow-y-auto p-2 custom-scrollbar">
                        {categories.map((cat, i) => (
                            <div key={i} className="mb-4 last:mb-0">
                                <div className="px-3 py-1 text-[9px] font-black text-slate-500 uppercase tracking-widest mb-1">{cat.title}</div>
                                <div className="flex flex-wrap gap-1">
                                    {cat.phrases.map(phrase => (
                                        <button 
                                            key={phrase}
                                            onClick={() => { onSelect(phrase); setIsOpen(false); }}
                                            className="px-2 py-1 bg-slate-800 hover:bg-indigo-600 text-slate-300 hover:text-white rounded-md text-[10px] font-bold transition-all border border-slate-700"
                                        >
                                            {phrase}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default AcademicPhraseHelper;
