import React, { useState } from 'react';
import { useDocuments } from '../../context/DocumentContext';
import { StickyNote, X, Plus, Trash2, Maximize2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function StickyNotes() {
    const { stickyNotes, addStickyNote, deleteStickyNote } = useDocuments();
    const [isOpen, setIsOpen] = useState(false);
    const [inputValue, setInputValue] = useState('');
    const navigate = useNavigate();

    const handleAdd = () => {
        if (!inputValue.trim()) return;
        addStickyNote(inputValue);
        setInputValue('');
    };

    return (
        <div className="fixed bottom-8 right-8 z-[100]">
            {isOpen && (
                <div className="absolute bottom-20 right-0 w-80 max-h-[500px] bg-[#0F172A] rounded-3xl border border-slate-700 shadow-2xl overflow-hidden flex flex-col p-5 animate-in slide-in-from-bottom-5">
                    <div className="flex justify-between items-center mb-5">
                        <h3 className="text-sm font-black text-white uppercase tracking-widest">Quick Notes</h3>
                        <div className="flex items-center gap-1">
                            <button 
                                onClick={() => { navigate('/tools/productivity/sticky-notes'); setIsOpen(false); }}
                                className="p-2 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-white transition-colors"
                                title="Open Full Workspace"
                            >
                                <Maximize2 size={14} />
                            </button>
                            <button onClick={() => setIsOpen(false)} className="p-2 hover:bg-slate-800 rounded-lg text-slate-500 hover:text-white transition-colors">
                                <X size={14} />
                            </button>
                        </div>
                    </div>

                    <div className="flex-1 overflow-y-auto space-y-2.5 mb-4 pr-1">
                        {stickyNotes.length === 0 && (
                            <div className="py-10 text-center text-slate-600 font-bold text-xs uppercase tracking-widest">No notes pinned.</div>
                        )}
                        {stickyNotes.slice().reverse().slice(0, 8).map(note => (
                            <div key={note.id} className="bg-slate-800/50 border border-slate-700 p-3.5 rounded-xl group relative hover:border-slate-600 transition-colors">
                                <p className="text-sm font-medium text-slate-300 leading-relaxed line-clamp-3">{note.content || <span className="italic text-slate-600">Empty note</span>}</p>
                                <button 
                                    onClick={() => deleteStickyNote(note.id)}
                                    className="absolute -top-1.5 -right-1.5 bg-rose-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 shadow-lg transition-opacity"
                                >
                                    <Trash2 size={10} />
                                </button>
                            </div>
                        ))}
                    </div>

                    <div className="flex gap-2">
                        <input 
                            value={inputValue}
                            onChange={e => setInputValue(e.target.value)}
                            onKeyDown={e => e.key === 'Enter' && handleAdd()}
                            placeholder="Quick thought..." 
                            className="flex-1 bg-slate-800 border border-slate-700 rounded-xl px-4 py-2.5 text-sm font-bold outline-none focus:border-amber-500 text-white placeholder:text-slate-600"
                        />
                        <button 
                            onClick={handleAdd}
                            className="bg-amber-500 text-white p-2.5 rounded-xl shadow-lg hover:bg-amber-600 transition-colors"
                        >
                            <Plus size={18} />
                        </button>
                    </div>
                </div>
            )}

            <button 
                onClick={() => setIsOpen(!isOpen)}
                className={`h-14 w-14 rounded-full flex items-center justify-center shadow-2xl transition-all hover:scale-110 active:scale-95 ${isOpen ? 'bg-amber-500 text-white rotate-45' : 'bg-[#1E293B] text-amber-400 border border-slate-700'}`}
            >
                {isOpen ? <Plus size={28} /> : <StickyNote size={24} />}
            </button>
        </div>
    );
}
