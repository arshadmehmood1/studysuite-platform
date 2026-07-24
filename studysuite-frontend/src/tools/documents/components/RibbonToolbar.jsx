import React, { useState } from 'react';
import { 
    Bold, Italic, Underline, Strikethrough, AlignLeft, AlignCenter, 
    AlignRight, AlignJustify, List, ListOrdered, Type, 
    Palette, Highlighter, Eraser, ChevronDown, 
    Undo2, Redo2, Clock, Image as ImageIcon, Table as TableIcon, 
    Sigma, Beaker, Mic, Settings, Layout, Maximize2, Columns, 
    FileText, Download, Trash2, Pin, Terminal, Eye, BookOpen, Search, Sparkles, Languages, Edit3, Smile, Plus
} from 'lucide-react';
import AcademicPhraseHelper from './AcademicPhraseHelper';

const RibbonToolbar = ({ 
    activeBlocks, 
    onAction, 
    metrics, 
    pageSettings, 
    setPageSettings, 
    sheetMode, 
    setSheetMode,
    showHistory,
    setShowHistory,
    showShortcuts,
    setShowShortcuts,
    showFind,
    setShowFind
}) => {
    const [activeTab, setActiveTab] = useState('Home');

    const tabs = ['Home', 'Insert', 'Page Layout', 'References', 'Review'];

    const Section = ({ label, children }) => (
        <div className="flex flex-col border-r border-white/5 px-4 h-full shrink-0">
            <div className="flex-1 flex items-center gap-1">
                {children}
            </div>
            <div className="text-[8px] font-black uppercase text-slate-500 tracking-widest text-center mt-1 pb-1">{label}</div>
        </div>
    );

    const IconButton = ({ icon: Icon, label, active, onClick, color }) => (
        <button 
            onClick={onClick}
            className={`p-2 rounded-xl transition-all flex flex-col items-center gap-1 group ${active ? 'bg-indigo-500 text-white' : 'text-slate-400 hover:bg-white/5 hover:text-white'}`}
            title={label}
        >
            <Icon size={16} className={color} />
        </button>
    );

    return (
        <div className="w-full bg-[#1E293B]/80 backdrop-blur-3xl border-b border-white/10 select-none animate-in slide-in-from-top-4 duration-500 sticky top-0 z-[100]">
            {/* Tabs Row */}
            <div className="flex items-center gap-1 px-4 pt-2">
                {tabs.map(tab => (
                    <button 
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`px-4 py-1.5 rounded-t-xl text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === tab ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-500 hover:text-slate-300 status-tab-active'}`}
                    >
                        {tab}
                    </button>
                ))}
            </div>

            {/* Ribbon Body */}
            <div className="h-24 bg-slate-900/40 border-t border-white/5 flex items-center px-2 py-3 overflow-x-auto no-scrollbar">
                
                {activeTab === 'Home' && (
                    <>
                        <Section label="Undo">
                            <IconButton icon={Undo2} label="Undo" onClick={() => onAction('undo')} />
                            <IconButton icon={Redo2} label="Redo" onClick={() => onAction('redo')} />
                            <IconButton icon={Clock} label="History" active={showHistory} onClick={() => setShowHistory(!showHistory)} />
                        </Section>

                        <Section label="Font">
                            <div className="flex flex-col gap-1">
                                <div className="flex items-center gap-1">
                                    <div className="bg-slate-800 border border-slate-700 px-2 py-1 rounded text-[10px] text-slate-300 flex items-center gap-2 cursor-pointer hover:border-indigo-500">
                                        Scholar Sans <ChevronDown size={10} />
                                    </div>
                                    <select 
                                        className="bg-slate-800 border border-slate-700 px-2 py-1 rounded text-[10px] text-slate-300 outline-none"
                                        onChange={(e) => onAction('style', { fontSize: e.target.value })}
                                    >
                                        {[12, 14, 16, 18, 20, 24, 32].map(s => <option key={s} value={`${s}px`}>{s}</option>)}
                                    </select>
                                </div>
                                <div className="flex items-center gap-0.5">
                                    <IconButton icon={Bold} label="Bold" onClick={() => onAction('bold')} />
                                    <IconButton icon={Italic} label="Italic" onClick={() => onAction('italic')} />
                                    <IconButton icon={Underline} label="Underline" onClick={() => onAction('underline')} />
                                    <IconButton icon={Strikethrough} label="Strikethrough" onClick={() => onAction('strikethrough')} />
                                    <div className="w-px h-4 bg-white/10 mx-1" />
                                    <IconButton icon={Type} label="Superscript" onClick={() => onAction('superscript')} />
                                    <IconButton icon={Type} label="Subscript" onClick={() => onAction('subscript')} />
                                    <IconButton icon={Palette} label="Text Color" onClick={() => onAction('style', { color: '#6366f1' })} color="text-indigo-400" />
                                    <IconButton icon={Highlighter} label="Highlight" onClick={() => onAction('style', { highlight: '#4f46e5' })} color="text-indigo-400" />
                                </div>
                            </div>
                        </Section>

                        <Section label="Paragraph">
                            <div className="flex flex-col gap-1">
                                <div className="flex items-center gap-0.5">
                                    <IconButton icon={AlignLeft} label="Align Left" onClick={() => onAction('align', 'left')} />
                                    <IconButton icon={AlignCenter} label="Align Center" onClick={() => onAction('align', 'center')} />
                                    <IconButton icon={AlignRight} label="Align Right" onClick={() => onAction('align', 'right')} />
                                    <IconButton icon={AlignJustify} label="Justify" onClick={() => onAction('align', 'justify')} />
                                </div>
                                <div className="flex items-center gap-0.5">
                                    <IconButton icon={List} label="Bullets" onClick={() => onAction('bullet')} />
                                    <IconButton icon={ListOrdered} label="Numbers" onClick={() => onAction('number')} />
                                    <div className="w-px h-4 bg-white/10 mx-1" />
                                    <IconButton icon={Maximize2} label="Indent" onClick={() => onAction('indent', 20)} />
                                </div>
                            </div>
                        </Section>

                        <Section label="Styles">
                            <div className="grid grid-cols-2 gap-1 w-48">
                                {['Normal', 'Heading 1', 'Heading 2', 'Heading 3'].map(s => (
                                    <button 
                                        key={s} 
                                        onClick={() => onAction(s === 'Normal' ? 'p' : `h${s.slice(-1)}`)}
                                        className="px-2 py-1 bg-slate-800 rounded text-[9px] font-bold text-slate-300 hover:bg-indigo-500 hover:text-white transition-all text-left truncate"
                                    >
                                        {s}
                                    </button>
                                ))}
                            </div>
                        </Section>

                        <Section label="Writing">
                            <AcademicPhraseHelper onSelect={(phrase) => onAction('insert-text', phrase)} />
                        </Section>

                        <Section label="Document">
                            <IconButton icon={Smile} label="Icon" onClick={() => onAction('change-icon')} />
                            <IconButton icon={Edit3} label="Rename" onClick={() => onAction('change-title')} />
                        </Section>

                        <Section label="Command">
                            <IconButton icon={Search} label="Find/Replace" active={showFind} onClick={() => setShowFind(!showFind)} />
                            <IconButton icon={Terminal} label="Shortcuts" active={showShortcuts} onClick={() => setShowShortcuts(!showShortcuts)} />
                        </Section>
                    </>
                )}

                {activeTab === 'Insert' && (
                    <>
                        <Section label="Media">
                            <IconButton icon={ImageIcon} label="Image" active={activeBlocks[0]?.type === 'image'} onClick={() => onAction('image')} />
                            <IconButton icon={TableIcon} label="Table" active={activeBlocks[0]?.type === 'table'} onClick={() => onAction('table')} />
                        </Section>
                        <Section label="Academic">
                            <IconButton icon={Sigma} label="Equation" active={activeBlocks[0]?.type === 'math'} onClick={() => onAction('math')} />
                            <IconButton icon={Beaker} label="Chemical" active={activeBlocks[0]?.type === 'chem'} onClick={() => onAction('chem')} color="text-emerald-400" />
                        </Section>
                        <Section label="Timeline">
                            <IconButton icon={Clock} label="Timeline" active={activeBlocks[0]?.type === 'timeline'} onClick={() => onAction('timeline')} color="text-amber-400" />
                        </Section>
                        <Section label="Audio">
                             <IconButton icon={Mic} label="Audio Note" active={activeBlocks[0]?.type === 'audio'} onClick={() => onAction('audio')} color="text-red-400" />
                        </Section>
                    </>
                )}

                {activeTab === 'Page Layout' && (
                    <>
                        <Section label="Sheet">
                            <IconButton icon={FileText} label="Sheet Mode" active={sheetMode} onClick={() => setSheetMode(!sheetMode)} />
                        </Section>
                        <Section label="Page Setup">
                            <div className="flex flex-col gap-1">
                                <div className="flex gap-2">
                                    <select className="bg-slate-800 border border-slate-700 px-2 py-1 rounded text-[9px] text-slate-300 outline-none" value={pageSettings.size} onChange={e => setPageSettings(p => ({ ...p, size: e.target.value }))}>
                                        <option value="A4">A4</option>
                                        <option value="Letter">Letter</option>
                                    </select>
                                    <select className="bg-slate-800 border border-slate-700 px-2 py-1 rounded text-[9px] text-slate-300 outline-none" value={pageSettings.orientation} onChange={e => setPageSettings(p => ({ ...p, orientation: e.target.value }))}>
                                        <option value="portrait">Portrait</option>
                                        <option value="landscape">Landscape</option>
                                    </select>
                                </div>
                                <div className="flex gap-1">
                                    {[1, 2].map(c => <button key={c} onClick={() => setPageSettings(p => ({ ...p, columns: c }))} className={`px-2 py-1 rounded text-[9px] font-bold ${pageSettings.columns === c ? 'bg-indigo-500 text-white' : 'bg-slate-800 text-slate-400'}`}>{c} Col</button>)}
                                    <IconButton icon={Palette} label="Page Color" />
                                </div>
                            </div>
                        </Section>
                        <Section label="Watermark">
                            <input 
                                type="text" 
                                value={pageSettings.watermark} 
                                onChange={e => setPageSettings(p => ({ ...p, watermark: e.target.value }))}
                                placeholder="CONFIDENTIAL"
                                className="bg-slate-800 border border-slate-700 px-2 py-1 rounded text-[10px] text-slate-300 outline-none w-24"
                            />
                        </Section>
                    </>
                )}

                {activeTab === 'References' && (
                    <>
                        <Section label="Structure">
                            <IconButton icon={List} label="Toggle TOC" onClick={() => onAction('toggle-toc')} />
                            <IconButton icon={BookOpen} label="Insert Bibliography" onClick={() => onAction('bib')} />
                        </Section>
                        <Section label="Citations">
                            <IconButton icon={Plus} label="Add Citation" onClick={() => onAction('insert-text', '(Source, 2024)')} />
                            <IconButton icon={Sparkles} label="Smart Cite" onClick={() => onAction('sort-bib')} />
                        </Section>
                        <Section label="Language">
                             <IconButton icon={Languages} label="Translate" />
                        </Section>
                    </>
                )}

                {activeTab === 'Review' && (
                    <>
                        <Section label="Analytics">
                            <div className="flex gap-4">
                                <div className="flex flex-col items-center">
                                    <span className="text-[12px] font-black text-white">{metrics.words}</span>
                                    <span className="text-[7px] font-black uppercase text-slate-500">Words</span>
                                </div>
                                <div className="flex flex-col items-center">
                                    <span className="text-[12px] font-black text-white">{metrics.readTime}m</span>
                                    <span className="text-[7px] font-black uppercase text-slate-500">Read</span>
                                </div>
                                <div className="flex flex-col items-center">
                                    <span className="text-[12px] font-black text-white">{Math.min(100, Math.floor(metrics.words / 20))}</span>
                                    <span className="text-[7px] font-black uppercase text-slate-500">Score</span>
                                </div>
                            </div>
                        </Section>
                        <Section label="Actions">
                            <IconButton icon={Download} label="Export PDF" onClick={() => onAction('export')} />
                            <IconButton icon={Pin} label="Pin Doc" onClick={() => onAction('pin')} />
                            <IconButton icon={Trash2} label="Delete" onClick={() => onAction('delete')} color="text-rose-500" />
                        </Section>
                    </>
                )}

            </div>
        </div>
    );
};

export default RibbonToolbar;
