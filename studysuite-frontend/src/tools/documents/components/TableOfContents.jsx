import React, { useMemo } from 'react';
import { List, ChevronRight, Hash } from 'lucide-react';

const TableOfContents = ({ blocks, activeDocId, onNavigate }) => {
    const headings = useMemo(() => {
        return blocks
            .map((b, idx) => ({ ...b, originalIndex: idx }))
            .filter(b => ['h1', 'h2', 'h3'].includes(b.type));
    }, [blocks]);

    if (headings.length === 0) {
        return (
            <div className="p-8 text-center">
                <div className="w-12 h-12 bg-slate-800/50 rounded-2xl flex items-center justify-center text-slate-600 mx-auto mb-4">
                    <List size={20} />
                </div>
                <p className="text-[10px] font-black text-slate-600 uppercase tracking-widest leading-relaxed">
                    Add headings to generate<br/>a table of contents
                </p>
            </div>
        );
    }

    return (
        <div className="py-6 px-4">
            <div className="flex items-center gap-3 px-4 mb-8 text-indigo-400">
                <Hash size={16} strokeWidth={3} />
                <span className="text-[10px] font-black uppercase tracking-[0.2em]">Table of Contents</span>
            </div>

            <div className="space-y-1">
                {headings.map((h, i) => {
                    const level = h.type === 'h1' ? 0 : h.type === 'h2' ? 1 : 2;
                    const cleanText = h.content.replace(/<[^>]*>/g, '').trim() || 'Untitled Section';
                    
                    return (
                        <button
                            key={h.id}
                            onClick={() => onNavigate(h.originalIndex)}
                            className={`w-full text-left group flex items-start gap-2 py-2 px-4 rounded-xl transition-all hover:bg-white/5 ${level === 2 ? 'ml-6 border-l border-slate-800' : level === 1 ? 'ml-3 border-l border-slate-800' : ''}`}
                        >
                            <ChevronRight size={10} className="mt-1 opacity-0 group-hover:opacity-100 transition-opacity text-indigo-500" />
                            <span className={`text-xs font-bold truncate transition-colors ${level === 0 ? 'text-slate-200 text-sm' : 'text-slate-500 group-hover:text-slate-300'}`}>
                                {cleanText}
                            </span>
                        </button>
                    );
                })}
            </div>

            <div className="mt-20 p-6 bg-indigo-500/5 rounded-3xl border border-indigo-500/10">
                <div className="text-indigo-400 font-black text-[9px] uppercase tracking-widest mb-2">Pro Tip</div>
                <p className="text-[10px] text-slate-500 leading-relaxed font-bold italic">
                    Use <span className="text-slate-300"># Heading</span> to quickly structure your academic papers.
                </p>
            </div>
        </div>
    );
};

export default TableOfContents;
