import React, { useState } from 'react';
import ToolLayout from '../../components/layout/ToolLayout';
import { FileSearch, Layers, Box, Pin, Trash2, Filter } from 'lucide-react';
import { useStudyEngine } from '../../context/StudyEngineContext';

/**
 * PastPaperOrganizer Component
 * Replaces the basic version with a robust student resource archive.
 */
export default function PastPaperOrganizer() {
    const { addXP } = useStudyEngine();
    const [papers, setPapers] = useState(() => {
        const stored = localStorage.getItem('ss_papers');
        return stored ? JSON.parse(stored) : [];
    });
    
    const [newPaper, setNewPaper] = useState({ title: '', subject: '', year: '', type: 'Exam' });

    const handleSave = () => {
        if (!newPaper.title || !newPaper.subject) return;
        const updated = [...papers, { ...newPaper, id: Date.now() }];
        setPapers(updated);
        localStorage.setItem('ss_papers', JSON.stringify(updated));
        setNewPaper({ title: '', subject: '', year: '', type: 'Exam' });
        addXP(25, 'Archived a study resource');
    };

    const handleDelete = (id) => {
        const updated = papers.filter(p => p.id !== id);
        setPapers(updated);
        localStorage.setItem('ss_papers', JSON.stringify(updated));
    };

    return (
        <ToolLayout
            title="Academic Archive"
            subtitle="Centralize previous papers, resources, and exam materials offline."
        >
            <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-10 pb-20">
                
                {/* Form Sidebar */}
                <div className="w-full lg:w-96 flex-shrink-0">
                    <div className="glass-card rounded-[2rem] p-8 border border-white/10 sticky top-24">
                        <h3 className="text-lg font-black text-slate-800 mb-6 flex items-center gap-2">
                            <Layers size={20} className="text-indigo-500" /> Catalog Resource
                        </h3>
                        
                        <div className="space-y-4">
                            <div>
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2">Resource Title</label>
                                <input 
                                    className="w-full bg-slate-100/50 dark:bg-slate-800/50 border-0 rounded-xl px-4 py-3 text-sm font-bold outline-none focus:ring-2 focus:ring-indigo-500/50"
                                    placeholder="e.g. Final Midterms 2024"
                                    value={newPaper.title}
                                    onChange={e=>setNewPaper({...newPaper, title: e.target.value})}
                                />
                            </div>
                            <div>
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2">Subject</label>
                                <input 
                                    className="w-full bg-slate-100/50 dark:bg-slate-800/50 border-0 rounded-xl px-4 py-3 text-sm font-bold outline-none focus:ring-2 focus:ring-indigo-500/50"
                                    placeholder="e.g. Calculus II"
                                    value={newPaper.subject}
                                    onChange={e=>setNewPaper({...newPaper, subject: e.target.value})}
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2">Year</label>
                                    <input 
                                        className="w-full bg-slate-100/50 dark:bg-slate-800/50 border-0 rounded-xl px-4 py-3 text-sm font-bold outline-none focus:ring-2 focus:ring-indigo-500/50"
                                        placeholder="2024"
                                        value={newPaper.year}
                                        onChange={e=>setNewPaper({...newPaper, year: e.target.value})}
                                    />
                                </div>
                                <div>
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2">Type</label>
                                    <select 
                                        className="w-full bg-slate-100/50 dark:bg-slate-800/50 border-0 rounded-xl px-4 py-3 text-sm font-bold outline-none focus:ring-2 focus:ring-indigo-500/50 appearance-none"
                                        value={newPaper.type}
                                        onChange={e=>setNewPaper({...newPaper, type: e.target.value})}
                                    >
                                        <option>Exam</option>
                                        <option>Quiz</option>
                                        <option>Slides</option>
                                        <option>Assignment</option>
                                    </select>
                                </div>
                            </div>
                            
                            <button 
                                onClick={handleSave}
                                className="w-full py-4 bg-indigo-600 text-white rounded-2xl text-sm font-black uppercase tracking-widest hover:scale-105 transition-all shadow-lg shadow-indigo-500/20"
                            >
                                Archive Resource
                            </button>
                        </div>
                    </div>
                </div>

                {/* Display Grid */}
                <div className="flex-1">
                    <div className="mb-8 flex items-center justify-between">
                        <h3 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">The Library Vault</h3>
                        <div className="flex items-center gap-2 text-slate-400 font-bold text-xs">
                            <Filter size={14} /> <span>ALL RECORDS</span>
                        </div>
                    </div>

                    {papers.length === 0 ? (
                        <div className="py-32 glass-card rounded-[3rem] border-4 border-dashed border-slate-200 dark:border-slate-800 flex flex-col items-center justify-center text-center px-10">
                            <Box size={48} className="text-slate-200 mb-6" />
                            <h4 className="text-xl font-bold text-slate-400">Vault Empty</h4>
                            <p className="text-sm text-slate-300 max-w-xs mt-2">Start cataloging your previous papers and study materials for quick offline recall.</p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {papers.map(p => (
                                <div key={p.id} className="glass-card rounded-3xl p-6 border border-white/10 hover:border-indigo-500 transition-colors group">
                                    <div className="flex justify-between items-start mb-4">
                                        <div className={`px-2 py-1 rounded text-[9px] font-black uppercase tracking-widest ${p.type === 'Exam' ? 'bg-indigo-500/10 text-indigo-400' : 'bg-slate-500/10 text-slate-400'}`}>
                                            {p.type}
                                        </div>
                                        <button onClick={() => handleDelete(p.id)} className="text-slate-200 hover:text-rose-500 transition-colors">
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
                                    <h4 className="text-lg font-black text-slate-900 dark:text-white leading-tight mb-1">{p.title}</h4>
                                    <p className="text-xs font-bold text-slate-400 mb-4 uppercase tracking-tighter">{p.subject} &bull; {p.year}</p>
                                    
                                    <button className="w-full py-2 bg-slate-50 text-slate-400 rounded-xl text-[10px] font-bold uppercase tracking-widest opacity-50 cursor-not-allowed">
                                        Open Local PDF (Stub)
                                    </button>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

            </div>
        </ToolLayout>
    );
}
