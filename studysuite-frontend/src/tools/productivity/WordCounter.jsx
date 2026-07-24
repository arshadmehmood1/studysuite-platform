import React, { useState } from 'react';
import { FileText, Type, Hash, AlignLeft, Copy, CheckCircle2, Sparkles, Wand2, ArrowRight } from 'lucide-react';
import ToolLayout from '../../components/layout/ToolLayout';

const WordCounter = () => {
    const [text, setText] = useState('');
    const [copied, setCopied] = useState(false);

    // Calculations
    const wordCount = text.trim() === '' ? 0 : text.trim().split(/\s+/).length;
    const charCount = text.length;
    const charCountNoSpace = text.replace(/\s+/g, '').length;
    const sentenceCount = text.split(/[.?!]+/).filter(sentence => sentence.trim().length > 0).length;
    const paragraphCount = text.split(/\n+/).filter(p => p.trim().length > 0).length;

    const handleCopy = () => {
        navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const clearText = () => {
        setText('');
    };

    return (
        <ToolLayout
            title="Lexical Insight Counter"
            subtitle="Analyze your manuscript with surgical precision. Instant metrics for words, characters, and syntax."
            badge="Academic Suite"
        >
            <div className="max-w-6xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">

                    {/* Editor Area */}
                    <div className="lg:col-span-3 flex flex-col">
                        <div className="glass-card rounded-[2.5rem] overflow-hidden flex flex-col border-indigo-500/10">
                            <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-slate-50/50 dark:bg-slate-900/50">
                                <div className="flex gap-4">
                                    <button
                                        onClick={clearText}
                                        className="text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-rose-500 transition-colors px-4 py-2"
                                    >
                                        Clear Canvas
                                    </button>
                                </div>
                                <div className="flex gap-2">
                                    <button
                                        onClick={handleCopy}
                                        className={`flex items-center gap-2 px-6 py-2 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${copied
                                                ? 'bg-emerald-500 text-white'
                                                : 'bg-indigo-600 text-white hover:scale-105 active:scale-95 shadow-lg shadow-indigo-500/20'
                                            }`}
                                    >
                                        {copied ? <CheckCircle2 className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                                        {copied ? 'Copied' : 'Copy Text'}
                                    </button>
                                </div>
                            </div>

                            <textarea
                                className="w-full min-h-[500px] p-10 text-slate-900 dark:text-white bg-transparent border-0 focus:ring-0 text-xl font-medium leading-relaxed placeholder:text-slate-300 dark:placeholder:text-slate-700 resize-none selection:bg-indigo-500/30"
                                placeholder="Paste your essay or start drafting here..."
                                value={text}
                                onChange={(e) => setText(e.target.value)}
                                autoFocus
                            />
                        </div>
                    </div>

                    {/* Stats Sidebar */}
                    <div className="lg:col-span-1 space-y-6">

                        {/* Primary Stat */}
                        <div className="glass-card rounded-[2.5rem] p-8 bg-indigo-600 text-white shadow-2xl shadow-indigo-500/20 group relative overflow-hidden">
                            <div className="absolute top-0 right-0 p-4 opacity-20 transform translate-x-2 -translate-y-2 group-hover:translate-x-0 group-hover:translate-y-0 transition-transform duration-700">
                                <Wand2 className="h-16 w-16" />
                            </div>
                            <div className="relative z-10">
                                <h3 className="text-[10px] font-black uppercase tracking-[0.2em] mb-4 text-indigo-100">Word Count</h3>
                                <div className="text-6xl font-black tracking-tighter mb-2">
                                    {wordCount.toLocaleString()}
                                </div>
                                <div className="h-1 w-12 bg-white/30 rounded-full mb-4"></div>
                                <p className="text-[10px] font-bold text-indigo-100 uppercase tracking-widest leading-relaxed">
                                    Perfect for HEC thesis standards
                                </p>
                            </div>
                        </div>

                        {/* Secondary Stats */}
                        <div className="glass-card rounded-[2.5rem] p-8 space-y-8">
                            <div>
                                <div className="flex items-center gap-3 mb-4 text-slate-400">
                                    <Hash className="h-4 w-4" />
                                    <span className="text-[10px] font-black uppercase tracking-widest">Characters</span>
                                </div>
                                <div className="text-3xl font-black text-slate-900 dark:text-white tracking-tighter">
                                    {charCount.toLocaleString()}
                                </div>
                                <div className="text-[11px] font-bold text-slate-400 mt-1">
                                    {charCountNoSpace.toLocaleString()} net characters
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <div className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Sentences</div>
                                    <div className="text-2xl font-black text-indigo-500 tracking-tighter">{sentenceCount}</div>
                                </div>
                                <div>
                                    <div className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Paragraphs</div>
                                    <div className="text-2xl font-black text-indigo-500 tracking-tighter">{paragraphCount}</div>
                                </div>
                            </div>
                        </div>

                        {/* Reading Analysis */}
                        <div className="glass-card rounded-[2.5rem] p-8 text-center bg-slate-50 dark:bg-slate-900 border-dashed">
                            <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-4">Estimated Read Time</h4>
                            <div className="flex items-center justify-center gap-2 mb-2">
                                <span className="text-4xl font-black text-slate-900 dark:text-white">{Math.ceil(wordCount / 225)}</span>
                                <span className="text-sm font-bold text-slate-500">Minutes</span>
                            </div>
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                                Based on {Math.ceil(wordCount / 225) > 5 ? 'Academic' : 'Standard'} tempo
                            </p>
                        </div>

                        <button className="w-full flex items-center justify-center gap-2 rounded-2xl bg-slate-900 dark:bg-white px-6 py-4 text-sm font-black uppercase tracking-widest text-white dark:text-slate-900 hover:scale-[1.02] transition-all shadow-xl">
                            Export Analysis <ArrowRight className="h-4 w-4" />
                        </button>
                    </div>

                </div>
            </div>
        </ToolLayout>
    );
};

export default WordCounter;
