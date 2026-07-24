import React, { useEffect, useState, useRef } from 'react';
import { 
    Bold, Italic, Link, Highlighter, Type, ChevronDown, 
    AlignLeft, AlignCenter, AlignRight, AlignJustify,
    Indent, Outdent, Palette, Trash2, List, ListOrdered, Sparkles, Plus,
    Subscript, Superscript, TextSelect, MoveVertical
} from 'lucide-react';

const FloatingToolbar = ({ onBlockAction, onFlashcard }) => {
    const [position, setPosition] = useState(null);
    const [showColors, setShowColors] = useState(false);
    const [showAlign, setShowAlign] = useState(false);
    const [showTypography, setShowTypography] = useState(false);
    const toolbarRef = useRef(null);

    const colors = [
        { name: 'Red', color: '#ef4444' },
        { name: 'Amber', color: '#f59e0b' },
        { name: 'Emerald', color: '#10b981' },
        { name: 'Indigo', color: '#6366f1' },
        { name: 'Purple', color: '#8b5cf6' },
        { name: 'Rose', color: '#f43f5e' },
        { name: 'Slate', color: '#64748b' }
    ];

    useEffect(() => {
        const handleSelectionChange = () => {
            const sel = window.getSelection();
            if (!sel.rangeCount || sel.isCollapsed) {
                setPosition(null);
                setShowColors(false);
                setShowAlign(false);
                return;
            }

            const range = sel.getRangeAt(0);
            const rect = range.getBoundingClientRect();

            if (rect.width > 0) {
                setPosition({
                    top: rect.top + window.scrollY - 60,
                    left: rect.left + window.scrollX + rect.width / 2
                });
            } else {
                setPosition(null);
            }
        };

        document.addEventListener('selectionchange', handleSelectionChange);
        return () => document.removeEventListener('selectionchange', handleSelectionChange);
    }, []);

    const format = (cmd, val = null) => {
        document.execCommand(cmd, false, val);
    };

    if (!position) return null;

    return (
        <div 
            ref={toolbarRef}
            className="fixed z-[400] flex flex-col items-center gap-1 bg-[#1E293B]/95 backdrop-blur-3xl border border-white/10 p-1.5 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] animate-in fade-in zoom-in-95 duration-200"
            style={{ 
                top: position.top + 'px', 
                left: position.left + 'px',
                transform: 'translateX(-50%)'
            }}
        >
            <div className="flex items-center gap-1">
                {/* Basic Formatting Group */}
                <div className="flex items-center gap-0.5 px-1 border-r border-white/5">
                    <button onClick={() => format('bold')} className="p-2 hover:bg-white/10 rounded-xl text-slate-300 transition-colors" title="Bold (Ctrl+B)"><Bold size={16} /></button>
                    <button onClick={() => format('italic')} className="p-2 hover:bg-white/10 rounded-xl text-slate-300 transition-colors" title="Italic (Ctrl+I)"><Italic size={16} /></button>
                    <button onClick={() => format('underline')} className="p-2 hover:bg-white/10 rounded-xl text-slate-300 transition-colors" title="Underline"><Type size={16} className="underline" /></button>
                    <button onClick={() => format('subscript')} className="p-2 hover:bg-white/10 rounded-xl text-slate-300 transition-colors" title="Subscript"><Subscript size={14} /></button>
                    <button onClick={() => format('superscript')} className="p-2 hover:bg-white/10 rounded-xl text-slate-300 transition-colors" title="Superscript"><Superscript size={14} /></button>
                </div>

                {/* Typography Group (Font Size & Spacing) */}
                <div className="relative flex items-center gap-0.5 px-1 border-r border-white/5">
                    <button onClick={() => setShowTypography(!showTypography)} className="p-2 hover:bg-white/10 rounded-xl text-indigo-400 transition-colors flex items-center gap-1" title="Typography Settings">
                        <TextSelect size={16} /> <ChevronDown size={10} className="opacity-50" />
                    </button>
                    {showTypography && (
                        <div className="absolute top-12 left-0 bg-slate-900 border border-slate-700 rounded-2xl p-4 w-48 shadow-2xl animate-in fade-in slide-in-from-top-2 z-[500]">
                            <div className="space-y-4">
                                <div>
                                    <span className="text-[9px] font-black uppercase tracking-widest text-slate-500 mb-2 block">Font Size</span>
                                    <div className="flex flex-wrap gap-1">
                                        {['12px', '14px', '16px', '18px', '24px'].map(size => (
                                            <button key={size} onClick={() => { onBlockAction('style', { fontSize: size }); setShowTypography(false); }} className="px-2 py-1 bg-slate-800 hover:bg-indigo-600 rounded text-[10px] text-white transition-colors">{size}</button>
                                        ))}
                                    </div>
                                </div>
                                <div>
                                    <span className="text-[9px] font-black uppercase tracking-widest text-slate-500 mb-2 block">Line Spacing</span>
                                    <div className="flex gap-1">
                                        {['1.0', '1.4', '1.6', '2.0'].map(spacing => (
                                            <button key={spacing} onClick={() => { onBlockAction('style', { lineHeight: spacing }); setShowTypography(false); }} className="flex-1 py-1 bg-slate-800 hover:bg-indigo-600 rounded text-[10px] text-white transition-colors">{spacing}</button>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                {/* Indent Group */}
                <div className="flex items-center gap-0.5 px-1 border-r border-white/5">
                    <button onClick={() => onBlockAction('indent', -1)} className="p-2 hover:bg-white/10 rounded-xl text-slate-300 transition-colors"><Outdent size={16} /></button>
                    <button onClick={() => onBlockAction('indent', 1)} className="p-2 hover:bg-white/10 rounded-xl text-slate-300 transition-colors"><Indent size={16} /></button>
                </div>

                {/* Power Tools Group */}
                <div className="flex items-center gap-0.5 px-1 border-r border-white/5">
                    <button onClick={() => onBlockAction('duplicate')} className="p-2 hover:bg-indigo-500/20 rounded-xl text-indigo-400 transition-all flex items-center gap-1.5" title="Duplicate Block">
                        <Plus size={14} className="rotate-45" /> <span className="text-[10px] font-black uppercase tracking-widest">Dup</span>
                    </button>
                </div>

                {/* Color Group */}
                <div className="relative flex items-center gap-0.5 px-1">
                    <button onClick={() => setShowColors(!showColors)} className="p-2 hover:bg-white/10 rounded-xl text-indigo-400 transition-colors flex items-center gap-1">
                        <Palette size={16} /> <ChevronDown size={10} className="opacity-50" />
                    </button>
                    {showColors && (
                        <div className="absolute top-12 left-0 bg-slate-900 border border-slate-700 rounded-2xl p-3 grid grid-cols-4 gap-2 shadow-2xl animate-in fade-in slide-in-from-top-2">
                           {colors.map(c => (
                               <button 
                                   key={c.name} 
                                   onClick={() => { format('foreColor', c.color); setShowColors(false); }}
                                   className="w-6 h-6 rounded-full border border-white/10"
                                   style={{ backgroundColor: c.color }}
                                   title={c.name}
                               />
                           ))}
                           <button onClick={() => { format('hiliteColor', '#facc15'); setShowColors(false); }} className="w-6 h-6 rounded-full bg-yellow-400 border border-white/20 ring-2 ring-yellow-400/20" title="Highlight Yellow" />
                        </div>
                    )}
                </div>

                {/* Links & Extra */}
                <div className="flex items-center gap-2 pr-2 ml-2 border-l border-white/5 pl-2">
                    <button 
                        onClick={() => {
                            const url = prompt('Enter URL:');
                            if (url) format('createLink', url);
                        }}
                        className="p-2 hover:bg-white/10 rounded-xl text-slate-300 transition-colors"
                    ><Link size={16} /></button>
                    <button 
                        onClick={() => {
                            const sel = window.getSelection();
                            if (sel.toString()) onFlashcard(sel.toString());
                        }}
                        className="p-2 hover:bg-amber-500/10 rounded-xl text-amber-500 transition-colors"
                        title="Add to Flashcards"
                    ><Sparkles size={16} /></button>
                    <button 
                        onClick={() => format('removeFormat')}
                        className="p-2 hover:bg-white/10 rounded-xl text-rose-400 transition-colors"
                        title="Clear Formatting"
                    ><Trash2 size={16} /></button>
                </div>
            </div>
        </div>
    );
};

export default FloatingToolbar;
