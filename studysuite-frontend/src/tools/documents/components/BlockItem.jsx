import React, { useRef, useEffect, useState } from 'react';
import { 
    GripVertical, Plus, Check, Info, Code as CodeIcon, 
    Image as ImageIcon, Table as TableIcon, Trash2, Sigma,
    Quote, Beaker, MessageSquare, Book, Eye, EyeOff, HelpCircle,
    ChevronDown, ChevronRight, BarChart3, Clock, Mic, Volume2, Maximize2
} from 'lucide-react';

const BlockItem = ({ block, index, onChange, onKeyDown, onSlashCommand, autoFocus, numbering }) => {
    const contentEditableRef = useRef(null);

    useEffect(() => {
        if (autoFocus && contentEditableRef.current) {
            contentEditableRef.current.focus();
            try {
                const range = document.createRange();
                const sel = window.getSelection();
                range.selectNodeContents(contentEditableRef.current);
                range.collapse(false);
                sel.removeAllRanges();
                sel.addRange(range);
            } catch (e) {}
        }
    }, [autoFocus]);

    // PREVENT CURSOR JUMP: Only update innerHTML if it's actually different from the prop
    useEffect(() => {
        if (contentEditableRef.current) {
            const currentHTML = contentEditableRef.current.innerHTML;
            const newHTML = renderContent();
            if (currentHTML !== newHTML) {
                contentEditableRef.current.innerHTML = newHTML;
            }
        }
    }, [block.content, block.type]); // Also update on type change

    const handleInput = (e) => {
        const text = e.target.innerHTML;
        onChange(index, { ...block, content: text });

        // Slash command trigger
        const selection = window.getSelection();
        if (selection.rangeCount > 0) {
            const range = selection.getRangeAt(0);
            const textBeforeCaret = range.startContainer.textContent?.slice(0, range.startOffset) || "";
            if (textBeforeCaret.endsWith('/')) {
                const rect = getCaretCoordinates();
                if (rect) onSlashCommand(rect, index);
            } else {
                onSlashCommand(null, -1);
            }
        }
    };

    const handleKeyDown = (e) => {
        if (e.ctrlKey || e.metaKey) {
            if (e.key === 'b') { e.preventDefault(); document.execCommand('bold', false, null); }
            if (e.key === 'i') { e.preventDefault(); document.execCommand('italic', false, null); }
        }
        onKeyDown(e, index, block);
    };

    const getCaretCoordinates = () => {
        const selection = window.getSelection();
        if (selection.rangeCount !== 0) {
            const range = selection.getRangeAt(0).cloneRange();
            range.collapse(true);
            const rect = range.getClientRects()[0];
            if (rect) return { x: rect.left, y: rect.top };
        }
        return null;
    };

    const [isHovered, setIsHovered] = useState(false);
    const blockText = block.content.replace(/<[^>]*>/g, '');
    const wordCount = blockText.trim() ? blockText.trim().split(/\s+/).length : 0;
    const sentences = blockText.split(/[.!?]+/).filter(s => s.trim().length > 0);
    const hasLongSentence = sentences.some(s => s.trim().split(/\s+/).length > 25);
    const passivePatterns = /\b(am|is|are|was|were|be|been|being)\b\s+\w+(ed|en|t)\b/i;
    const hasPassiveVoice = passivePatterns.test(blockText);
    
    // Capitalization Guard
    const hasCapIssues = sentences.some(s => s.trim()[0] === s.trim()[0].toLowerCase() && isNaN(s.trim()[0]));

    // Repeated Word Detector
    const hasRepeatedWords = /\b(\w+)\s+\1\b/i.test(blockText);

    // Section Goal Logic (Simple)
    const goalValue = block.type === 'goal' ? parseInt(blockText.match(/\d+/) || [1000])[0] : 0;
    const goalPercent = goalValue > 0 ? Math.min(100, (wordCount / goalValue) * 100) : 0;

    // Duplicate Sentence Detector
    const duplicateSentences = sentences.filter((s, i) => sentences.indexOf(s) !== i);
    const hasDuplicateSentences = duplicateSentences.length > 0;

    const styleObj = block.style || { fontSize: '16px', lineHeight: '1.6', color: 'inherit', highlight: 'transparent' };
    
    let blockStyle = `outline-none cursor-text w-full break-words relative transition-all duration-300 ${autoFocus ? 'text-white' : 'text-slate-300'} tracking-tight`;
    let containerStyle = 'flex group min-h-[32px] items-start relative px-4 ml-[-1rem] transition-colors hover:bg-slate-800/30 rounded-xl';
    
    const alignMap = { left: 'text-left', center: 'text-center', right: 'text-right', justify: 'text-justify' };
    blockStyle += ` ${alignMap[block.align || 'left']}`;
    const indentationLevel = (block.indent || 0) * 24;

    if (block.type === 'h1') blockStyle += ' text-5xl font-black mt-10 mb-6 text-white tracking-tight leading-tight font-outfit';
    else if (block.type === 'h2') blockStyle += ' text-3xl font-bold mt-8 mb-4 text-white tracking-tight font-outfit';
    else if (block.type === 'h3') blockStyle += ' text-xl font-bold mt-6 mb-2 text-slate-100 font-outfit';
    else if (block.type === 'quote') blockStyle += ' pl-6 border-l-4 border-indigo-500 italic text-slate-400 my-6 bg-slate-800/40 py-4 rounded-r-2xl';
    else if (block.type === 'code') blockStyle += ' font-mono text-sm bg-[#0B0F19] p-5 rounded-2xl border border-slate-800 my-6 text-indigo-300 leading-relaxed';
    else if (block.type === 'math') blockStyle += ' font-mono text-lg bg-indigo-500/5 p-6 rounded-2xl border border-indigo-500/20 my-6 text-indigo-400 text-center italic';
    else if (block.type === 'thesis') blockStyle += ' p-8 bg-amber-500/5 border-2 border-amber-500/20 rounded-[2rem] my-10 relative ring-8 ring-amber-500/5';
    else if (block.type === 'callout') blockStyle += ' p-5 bg-indigo-500/10 border border-indigo-500/20 rounded-2xl my-6 text-slate-200 flex items-start gap-4';
    else if (block.type === 'bib') blockStyle += ' py-2 px-4 border-l-2 border-slate-700 text-sm italic text-slate-400 font-mono leading-relaxed';
    else if (block.type === 'footnote') blockStyle += ' text-[10px] text-slate-500 italic mt-[-10px] ml-1 align-super border-b border-dotted border-slate-700';
    else if (block.type === 'goal') blockStyle += ' p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl my-4 text-xs font-bold text-emerald-400 flex items-center gap-3';
    else if (block.type === 'quiz') blockStyle += ' p-6 bg-indigo-500/5 border border-indigo-500/20 rounded-3xl my-6';
    else if (block.type === 'toggle') blockStyle += ' p-4 bg-emerald-500/5 border border-emerald-500/20 rounded-2xl my-4 text-slate-200';
    else if (block.type === 'progress') blockStyle += ' w-full h-2 bg-slate-800 rounded-full my-8 relative overflow-hidden';
    else if (block.type === 'todo') blockStyle += ' py-1 ' + (block.checked ? 'text-slate-500 line-through' : '');
    else if (block.type === 'bullet') blockStyle += ' pl-2 py-1 flex items-start gap-3';
    else if (block.type === 'number') blockStyle += ' pl-2 py-1 flex items-start gap-3';
    else if (block.type === 'timeline') blockStyle += ' pl-12 py-6 border-l-2 border-slate-800 relative my-4 hover:border-amber-500/50 transition-colors';
    else if (block.type === 'chem') blockStyle += ' font-mono text-2xl tracking-[0.2em] text-emerald-400 bg-emerald-500/5 p-6 rounded-2xl border border-emerald-500/20 my-4 text-center';
    else if (block.type === 'page-break') blockStyle += ' my-10 border-t-2 border-dashed border-slate-800 relative flex items-center justify-center';
    else if (block.type === 'audio') blockStyle += ' p-6 bg-indigo-500/5 border border-indigo-500/20 rounded-3xl my-6 flex items-center gap-6';
    else blockStyle += ' text-lg text-slate-300 py-1';

    // Chemical Formula Auto-Subscripting
    const renderContent = () => {
        if (block.type === 'chem') {
            return block.content.replace(/(\d+)/g, '<sub>$1</sub>');
        }
        return block.content;
    };

    const inlineStyle = {
        marginLeft: `${indentationLevel}px`,
        fontSize: block.type === 'p' ? styleObj.fontSize : undefined,
        lineHeight: styleObj.lineHeight,
        color: styleObj.color !== 'inherit' ? styleObj.color : undefined,
        backgroundColor: styleObj.highlight !== 'transparent' ? styleObj.highlight : undefined
    };

    if (block.argumentType === 'argument') containerStyle += ' border-l-4 border-indigo-500 bg-indigo-500/5';
    if (block.argumentType === 'evidence') containerStyle += ' border-l-4 border-emerald-500 bg-emerald-500/5';

    if (block.type === 'divider') {
        return (
            <div className="group py-6" onKeyDown={handleKeyDown}>
                <div className="w-full h-[1px] bg-slate-800 rounded-full group-hover:bg-slate-700 transition-colors"></div>
            </div>
        );
    }

    return (
        <div className={containerStyle} style={{ paddingLeft: `${indentationLevel + 16}px` }} onMouseEnter={() => setIsHovered(true)} onMouseLeave={() => setIsHovered(false)}>
            <div className={`absolute -right-32 top-1/2 -translate-y-1/2 flex flex-col gap-2 transition-all duration-300 z-[100] ${isHovered ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4 pointer-events-none'}`}>
                <div className="px-3 py-1 bg-slate-900 border border-slate-700 rounded-lg shadow-2xl flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-indigo-500" /><span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{wordCount} WDS</span></div>
                {hasLongSentence && <div className="px-3 py-1 bg-amber-500/10 border border-amber-500/20 rounded-lg shadow-2xl flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-amber-500" /><span className="text-[10px] font-black text-amber-500 uppercase tracking-widest">Complex</span></div>}
                {hasPassiveVoice && <div className="px-3 py-1 bg-rose-500/10 border border-rose-500/20 rounded-lg shadow-2xl flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-rose-500" /><span className="text-[10px] font-black text-rose-500 uppercase tracking-widest">Passive</span></div>}
                {hasCapIssues && <div className="px-3 py-1 bg-blue-500/10 border border-blue-500/20 rounded-lg shadow-2xl flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-blue-500" /><span className="text-[10px] font-black text-blue-500 uppercase tracking-widest">Caps</span></div>}
                {hasRepeatedWords && <div className="px-3 py-1 bg-rose-500/10 border border-rose-500/20 rounded-lg shadow-2xl flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-rose-500" /><span className="text-[10px] font-black text-rose-500 uppercase tracking-widest">Repeats</span></div>}
                {hasDuplicateSentences && <div className="px-3 py-1 bg-amber-500/10 border border-amber-500/20 rounded-lg shadow-2xl flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-amber-500" /><span className="text-[10px] font-black text-amber-500 uppercase tracking-widest">Duplicate</span></div>}
            </div>

            <div className="absolute left-[-2rem] top-1 opacity-0 group-hover:opacity-100 transition-all flex items-center gap-1">
                <button className="p-1 hover:bg-slate-700 rounded text-slate-500 transition-colors cursor-grab"><GripVertical size={14} /></button>
                <button className="p-1 hover:bg-slate-700 rounded text-slate-500 transition-colors"><Plus size={14} /></button>
                {['p', 'quote', 'bib', 'h1', 'h2', 'h3'].includes(block.type) && (
                    <button onClick={() => onChange(index, { ...block, argumentType: block.argumentType === 'argument' ? 'evidence' : block.argumentType === 'evidence' ? null : 'argument' })} className={`p-1 rounded transition-all ${block.argumentType ? 'bg-indigo-500 text-white shadow-lg' : 'hover:bg-slate-700 text-slate-500'}`} title="Tag">
                        {block.argumentType === 'argument' ? <MessageSquare size={12} /> : block.argumentType === 'evidence' ? <Beaker size={12} /> : <Quote size={12} />}
                    </button>
                )}
            </div>

            {['h1', 'h2', 'h3'].includes(block.type) && (
                <button onClick={() => onChange(index, { ...block, collapsed: !block.collapsed })} className="absolute left-[-3.5rem] p-1 text-slate-600 hover:text-white transition-colors">
                    {block.collapsed ? <ChevronRight size={14} /> : <ChevronDown size={14} />}
                </button>
            )}

            {block.type === 'todo' && (
                <div className="mr-4 mt-2 h-5 w-5 rounded-md border-2 border-slate-700 flex items-center justify-center cursor-pointer transition-all hover:border-indigo-500" onClick={() => onChange(index, { ...block, checked: !block.checked })} style={{ backgroundColor: block.checked ? '#6366f1' : 'transparent', borderColor: block.checked ? '#6366f1' : '' }}>
                    {block.checked && <Check size={12} className="text-white" strokeWidth={4} />}
                </div>
            )}
            {block.type === 'bullet' && <div className="mt-3.5 w-1.5 h-1.5 rounded-full bg-indigo-500 mr-4 shrink-0 shadow-[0_0_8px_rgba(99,102,241,0.5)]" />}
            {block.type === 'number' && <div className="mt-1 text-sm font-black text-indigo-500 mr-3 shrink-0 tabular-nums">{index + 1}.</div>}
            {['h1', 'h2', 'h3'].includes(block.type) && numbering && <div className="absolute left-[-4.5rem] top-1.5 text-[10px] font-black text-slate-600 opacity-50 select-none group-hover:opacity-100 transition-opacity">{numbering}</div>}
            {block.type === 'math' && <Sigma size={24} className="text-indigo-500 shrink-0 mt-1 mr-4 opacity-50" />}
            {block.type === 'bib' && <Book size={18} className="text-slate-500 shrink-0 mt-1 mr-4" />}
            {block.type === 'footnote' && <span className="text-[10px] font-bold text-indigo-500 mr-2">[{index}]</span>}
            {block.type === 'goal' && (
                <div className="relative shrink-0 mr-4 group/goal">
                    <svg className="w-8 h-8 -rotate-90">
                        <circle cx="16" cy="16" r="14" fill="transparent" stroke="#1E293B" strokeWidth="3" />
                        <circle cx="16" cy="16" r="14" fill="transparent" stroke="#10b981" strokeWidth="3" strokeDasharray={88} strokeDashoffset={88 - (88 * goalPercent / 100)} className="transition-all duration-1000" />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center text-[8px] font-black text-emerald-500">{Math.round(goalPercent)}%</div>
                </div>
            )}
            {block.type === 'quiz' && <HelpCircle size={24} className="text-indigo-500 shrink-0 mt-1 mr-4" />}
            {block.type === 'toggle' && <button onClick={() => onChange(index, { ...block, revealed: !block.revealed })} className="mr-4 mt-1 text-emerald-500 shrink-0">{block.revealed ? <Eye size={20} /> : <EyeOff size={20} />}</button>}
            {block.type === 'thesis' && <div className="absolute -top-4 left-8 px-4 py-1 bg-amber-500 text-black text-[10px] font-black uppercase tracking-[0.2em] rounded-full shadow-lg z-[110]">Analytical Thesis Statement</div>}
            {block.type === 'callout' && <Info size={20} className="text-indigo-400 shrink-0 mt-0.5" />}

            {block.type === 'timeline' && <div className="absolute left-[-5px] top-8 w-2.5 h-2.5 rounded-full bg-amber-500 ring-4 ring-amber-500/10 shadow-[0_0_10px_rgba(245,158,11,0.5)]" />}
            {block.type === 'page-break' && <div className="absolute top-[-10px] px-4 py-1 bg-slate-900 border border-slate-700 rounded-full text-[8px] font-black text-slate-500 uppercase tracking-widest">Page Break</div>}

            {block.type === 'quiz' ? (
                <div className="w-full">
                    <div ref={contentEditableRef} contentEditable onInput={handleInput} onKeyDown={handleKeyDown} className="text-xl font-black text-white mb-4 outline-none" placeholder="Enter Quiz Question..." />
                    <div className="grid grid-cols-1 gap-2 mt-4">
                        {[1, 2, 3].map(i => <button key={i} className="w-full text-left p-3 rounded-xl border border-white/5 bg-white/5 hover:bg-indigo-500/20 hover:border-indigo-500/40 text-xs font-bold transition-all text-slate-400 hover:text-white">Option {i}...</button>)}
                    </div>
                </div>
            ) : block.type === 'toggle' ? (
                <div ref={contentEditableRef} className={`${blockStyle} ${!block.revealed ? 'blur-sm select-none pointer-events-none opacity-30 grayscale' : ''}`} contentEditable={true} onInput={handleInput} onKeyDown={handleKeyDown} placeholder="Hidden content..." />
            ) : block.type === 'goal' ? (
                <div className="flex-1 flex flex-col gap-1">
                    <div ref={contentEditableRef} contentEditable onInput={handleInput} onKeyDown={handleKeyDown} className="outline-none" placeholder="Target: 250 words" />
                    <div className="text-[8px] text-slate-500 uppercase font-black tracking-widest">Section Word Limit Goal</div>
                </div>
            ) : block.type === 'progress' ? (
                <div className="absolute inset-y-0 left-0 bg-indigo-500 shadow-[0_0_15px_rgba(99,102,241,0.5)]" style={{ width: '40%' }}></div>
            ) : block.type === 'timeline' ? (
                <div className="flex-1 flex flex-col gap-1">
                    <div className="text-[10px] font-black text-amber-500 uppercase tracking-widest mb-1">{new Date().getFullYear()} • AD</div>
                    <div ref={contentEditableRef} className={blockStyle} style={inlineStyle} contentEditable={true} onInput={handleInput} onKeyDown={handleKeyDown} placeholder="Significant historical event..." />
                </div>
            ) : block.type === 'audio' ? (
                <>
                    <div className="w-16 h-16 rounded-2xl bg-indigo-500 flex items-center justify-center shadow-lg shadow-indigo-500/20">
                        <Mic size={24} className="text-white" />
                    </div>
                    <div className="flex-1">
                        <div className="text-xs font-black text-white mb-2">Field Recording - Unit {index}</div>
                        <div className="w-full h-1 bg-slate-800 rounded-full overflow-hidden mb-4">
                            <div className="h-full bg-indigo-400 w-1/3 rounded-full" />
                        </div>
                        <div className="flex items-center gap-4">
                            <button className="px-3 py-1 bg-indigo-500 text-white rounded-lg text-[10px] font-bold">Play</button>
                            <button className="text-[10px] text-slate-500 font-bold hover:text-white transition-colors">Download Transcript</button>
                        </div>
                    </div>
                </>
            ) : block.type === 'page-break' ? (
                <div className="w-full" />
            ) : (
                <div ref={contentEditableRef} style={inlineStyle} className={blockStyle} contentEditable={true} suppressContentEditableWarning={true} onInput={handleInput} onKeyDown={handleKeyDown} placeholder={block.type.startsWith('h') ? "Heading..." : "Type '/' for commands"} />
            )}
        </div>
    );
};

export default BlockItem;
