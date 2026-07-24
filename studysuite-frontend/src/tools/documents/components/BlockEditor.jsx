import React, { useState, useEffect, useMemo, useRef } from 'react';
import BlockItem from './BlockItem';
import SlashMenu from './SlashMenu';
import FloatingToolbar from './FloatingToolbar';
import TableOfContents from './TableOfContents';
import AcademicPhraseHelper from './AcademicPhraseHelper';
import RibbonToolbar from './RibbonToolbar';
import { useDocuments } from '../../../context/DocumentContext';
import { 
    Pin, Tag, Volume2, Download, Trash2, X, Plus, 
    Lock, Unlock, Clock, BarChart3, CheckCircle2, CloudOff,
    ChevronRight, Home, Image as ImageIcon, Smile, Type, 
    Terminal, BookOpen, Sparkles, MoreVertical, FileText,
    Settings, Layout, Maximize2, Columns, Zap, Eye
} from 'lucide-react';

const BlockEditor = ({ docId }) => {
    const { documents, updateBlocks, updateDocumentContent, togglePinned, updateTags, deleteDocument, toggleLock, setActiveDocId } = useDocuments();
    const doc = documents.find(d => d.id === docId);

    if (!doc) {
        return (
            <div className="flex flex-col items-center justify-center h-[80vh] text-slate-500 gap-4 animate-in fade-in">
                <FileText size={48} className="opacity-20" />
                <p className="font-bold">This document no longer exists.</p>
                <button onClick={() => setActiveDocId(null)} className="px-4 py-2 bg-indigo-500/10 text-indigo-400 rounded-xl text-xs font-black uppercase tracking-widest">Return to Dashboard</button>
            </div>
        );
    }

    const [focusedIndex, setFocusedIndex] = useState(-1);
    const [slashPosition, setSlashPosition] = useState(null);
    const [slashTargetIndex, setSlashTargetIndex] = useState(-1);
    
    // UI Local States
    const [isSpeaking, setIsSpeaking] = useState(false);
    const [newTag, setNewTag] = useState('');
    const [isUnlocked, setIsUnlocked] = useState(false);
    const [passInput, setPassInput] = useState('');
    const [lastSaved, setLastSaved] = useState('Just now');
    const [showFontMenu, setShowFontMenu] = useState(false);
    const [sheetMode, setSheetMode] = useState(false);
    const [pageSettings, setPageSettings] = useState({
        size: 'A4',
        orientation: 'portrait',
        margins: '2cm',
        columns: 1,
        background: 'transparent',
        watermark: ''
    });
    const [showPageSetup, setShowPageSetup] = useState(false);
    const [showFind, setShowFind] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [replaceQuery, setReplaceQuery] = useState('');
    const [showTOC, setShowTOC] = useState(false);
    const [showResearch, setShowResearch] = useState(false);
    const [showFlashcards, setShowFlashcards] = useState(false);
    const [capturedCards, setCapturedCards] = useState([]);
    const [focusMode, setFocusMode] = useState(false);
    const [scrollProgress, setScrollProgress] = useState(0);
    const [history, setHistory] = useState([]);
    const [showHistory, setShowHistory] = useState(false);
    const [showShortcuts, setShowShortcuts] = useState(false);

    // Blocks list
    const blocks = useMemo(() => doc?.blocks || [], [doc]);

    // Metrics Calculation
    const metrics = useMemo(() => {
        const text = blocks.map(b => (b.content || '').replace(/<[^>]*>/g, '')).join(' ');
        const words = text.trim() ? text.trim().split(/\s+/).length : 0;
        const readTime = Math.max(1, Math.ceil(words / 200));
        return { words, readTime };
    }, [blocks]);

    // Heading Numbering Logic
    const headingNumbers = useMemo(() => {
        const numbers = {};
        let h1Count = 0;
        let h2Count = 0;
        let h3Count = 0;

        blocks.forEach(b => {
            if (b.type === 'h1') {
                h1Count++; h2Count = 0; h3Count = 0;
                numbers[b.id] = `${h1Count}.`;
            } else if (b.type === 'h2') {
                h2Count++; h3Count = 0;
                numbers[b.id] = `${h1Count}.${h2Count}`;
            } else if (b.type === 'h3') {
                h3Count++;
                numbers[b.id] = `${h1Count}.${h2Count}.${h3Count}`;
            }
        });
        return numbers;
    }, [blocks]);

    // Visibility Logic (Collapsing)
    const visibleBlocks = useMemo(() => {
        const visible = [];
        let hiddenUntilLevel = 100; // Large number means nothing is hidden

        blocks.forEach(b => {
            const level = b.type === 'h1' ? 1 : b.type === 'h2' ? 2 : b.type === 'h3' ? 3 : 100;
            
            if (level <= hiddenUntilLevel) {
                hiddenUntilLevel = 100; // Stop hiding when we hit a heading of same or higher level
            }

            if (hiddenUntilLevel === 100) {
                visible.push(b);
            }

            if (b.collapsed && level < 100) {
                hiddenUntilLevel = level;
            }
        });
        return visible;
    }, [blocks]);

    // History Snapshot System
    useEffect(() => {
        const timer = setInterval(() => {
            if (doc?.blocks) {
                setHistory(prev => {
                    const last = prev[0];
                    if (JSON.stringify(last?.blocks) === JSON.stringify(doc.blocks)) return prev;
                    return [{ blocks: JSON.allCopy ? JSON.allCopy(doc.blocks) : JSON.parse(JSON.stringify(doc.blocks)), timestamp: new Date().toLocaleTimeString() }, ...prev].slice(0, 10);
                });
            }
        }, 15000); // Snapshot every 15s
        return () => clearInterval(timer);
    }, [doc]);

    // Writing/Reading Progress Script
    useEffect(() => {
        const handleScroll = () => {
            const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
            const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const scrolled = (winScroll / height) * 100;
            setScrollProgress(scrolled);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Auto-update "saved" status
    useEffect(() => {
        setLastSaved('Saving...');
        const timer = setTimeout(() => setLastSaved('Saved'), 800);
        return () => clearTimeout(timer);
    }, [doc]);

    // Breadcrumbs Logic
    const breadcrumbs = useMemo(() => {
        if (!doc) return [];
        const path = [];
        let current = doc;
        while (current) {
            path.unshift(current);
            current = documents.find(d => d.id === current.parentId);
        }
        return path;
    }, [doc, documents]);

    if (!doc) return <div className="p-10 text-slate-400">Loading Document...</div>;

    const fontClasses = {
        sans: 'font-outfit',
        serif: 'font-serif leading-relaxed',
        mono: 'font-mono text-sm'
    };

    const handleToggleFont = (font) => {
        updateDocumentContent(docId, { font });
        setShowFontMenu(false);
    };

    const handleChangeCover = () => {
        const url = prompt('Enter Unsplash Image URL (or leave blank for random):');
        const finalUrl = url || `https://images.unsplash.com/photo-${Math.floor(Math.random()*10000000)}?q=80&w=2564&auto=format&fit=crop`;
        updateDocumentContent(docId, { cover: finalUrl });
    };

    const handleChangeIcon = () => {
        const icon = prompt('Enter an Emoji:');
        if (icon) updateDocumentContent(docId, { icon });
    };

    const handleBlockAction = (action, value) => {
        if (focusedIndex === -1 && !['undo', 'redo', 'export', 'pin', 'delete'].includes(action)) return;
        
        // System Actions
        if (action === 'undo') {
            if (historyIndex > 0) {
                const prev = history[historyIndex - 1];
                setHistoryIndex(historyIndex - 1);
                updateBlocks(docId, prev.blocks);
            }
            return;
        }
        if (action === 'redo') {
            if (historyIndex < history.length - 1) {
                const next = history[historyIndex + 1];
                setHistoryIndex(historyIndex + 1);
                updateBlocks(docId, next.blocks);
            }
            return;
        }
        if (action === 'export') return handleExportPdf();
        if (action === 'pin') return togglePinned(docId);
        if (action === 'delete') {
            if (confirm('Delete this research document?')) {
                deleteDocument(docId);
                setActiveDocId(null);
            }
            return;
        }

        let newBlocks = [...blocks];
        const block = newBlocks[focusedIndex];
        
        // Formatting Commands
        if (['bold', 'italic', 'underline', 'strikethrough', 'subscript', 'superscript'].includes(action)) {
            document.execCommand(action, false, null);
            return;
        }

        // Structural Commands
        if (['p', 'h1', 'h2', 'h3', 'bullet', 'number', 'quote', 'code', 'math', 'chem', 'timeline', 'audio', 'image', 'table', 'bib'].includes(action)) {
            if (action === 'image') {
                const url = prompt('Enter image URL:');
                if (url) newBlocks[focusedIndex] = { ...block, type: 'image', url };
            } else if (action === 'table') {
                newBlocks[focusedIndex] = { ...block, type: 'table', content: '{"headers":["",""],"rows":[["",""]]}' };
            } else {
                newBlocks[focusedIndex] = { ...block, type: action };
            }
        } else if (action === 'align') {
            newBlocks[focusedIndex] = { ...block, align: value };
        } else if (action === 'style') {
            newBlocks[focusedIndex] = { ...block, style: { ...block.style, ...value } };
        } else if (action === 'indent') {
            const currentIndent = block.indent || 0;
            const newIndent = Math.max(0, Math.min(8, currentIndent + (value > 0 ? 1 : -1)));
            newBlocks[focusedIndex] = { ...block, indent: newIndent };
        } else if (action === 'sort-bib') {
            const bibBlocks = newBlocks.filter(b => b.type === 'bib').sort((a, b) => (a.content || '').localeCompare(b.content || ''));
            const otherBlocks = newBlocks.filter(b => b.type !== 'bib');
            updateBlocks(docId, [...otherBlocks, ...bibBlocks]);
            return;
        } else if (action === 'insert-text') {
            newBlocks[focusedIndex] = { ...block, content: (block.content || '') + ' ' + value };
        } else if (action === 'change-icon') {
            handleChangeIcon();
        } else if (action === 'change-title') {
            const title = prompt('Enter new document title:', doc.title);
            if (title) updateDocumentContent(docId, { title });
        } else if (action === 'toggle-toc') {
            setShowTOC(!showTOC);
        } else if (action === 'duplicate') {
            const blockToDup = { ...block, id: 'b-' + Date.now() };
            newBlocks.splice(focusedIndex + 1, 0, blockToDup);
        }
        
        updateBlocks(docId, newBlocks);
    };

    const handleFindReplace = () => {
        if (!searchQuery) return;
        const newBlocks = blocks.map(b => ({
            ...b,
            content: b.content.split(searchQuery).join(replaceQuery)
        }));
        updateBlocks(docId, newBlocks);
        setShowFind(false);
    };

    const handleSpeak = () => {
        if (isSpeaking) {
            window.speechSynthesis.cancel();
            setIsSpeaking(false);
            return;
        }
        const allContent = blocks.map(b => b.content.replace(/<[^>]*>/g, '')).join('. ');
        const utterance = new SpeechSynthesisUtterance(allContent);
        utterance.onend = () => setIsSpeaking(false);
        window.speechSynthesis.speak(utterance);
        setIsSpeaking(true);
    };

    const handleExportPdf = () => window.print();

    const handleToggleLock = () => {
        if (doc.locked) {
            toggleLock(docId);
            setIsUnlocked(false);
        } else {
            const pass = prompt("Set a privacy password:");
            if (pass) toggleLock(docId, pass);
        }
    };

    if (doc.locked && !isUnlocked) {
        return (
            <div className="flex flex-col items-center justify-center h-[80vh] text-center space-y-6">
                <div className="h-20 w-20 bg-slate-900 rounded-[2rem] flex items-center justify-center text-white shadow-xl shadow-slate-900/20">
                    <Lock size={32} />
                </div>
                <h2 className="text-3xl font-black text-white">This page is Locked.</h2>
                <input 
                    type="password"
                    value={passInput}
                    onChange={e => setPassInput(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && (passInput === doc.password ? setIsUnlocked(true) : alert("Incorrect.")) }
                    placeholder="••••••"
                    className="bg-slate-800 border-slate-700 rounded-xl px-4 py-3 text-center text-xl font-black focus:border-indigo-500 outline-none w-40 text-white"
                />
            </div>
        );
    }

    return (
        <div className={`w-full min-h-screen pb-40 relative animate-in fade-in duration-700 ${fontClasses[doc.font || 'sans']} ${sheetMode ? 'bg-slate-200 dark:bg-[#020617] pt-20' : ''}`}>
            {/* Reading Progress Bar */}
            <div className="fixed top-0 left-0 w-full h-[6px] z-[500] bg-slate-900/50 backdrop-blur-md">
                <div className="h-full bg-gradient-to-r from-indigo-500 via-purple-500 to-indigo-500 animate-gradient-x shadow-[0_0_20px_rgba(99,102,241,0.5)] transition-all duration-300" style={{ width: `${scrollProgress}%` }}></div>
            </div>

            {/* Sidebars Overflow */}
            <div className={`fixed right-0 top-0 h-full bg-[#0B0F19]/80 backdrop-blur-3xl border-l border-slate-800 transition-all duration-500 z-[400] overflow-hidden ${showResearch || showFlashcards ? 'w-96 opacity-100' : 'w-0 opacity-0'}`}>
                <div className="w-96 h-full p-8 relative flex flex-col gap-8">
                    <button onClick={() => { setShowResearch(false); setShowFlashcards(false); }} className="absolute top-6 right-6 text-slate-600 hover:text-white p-2 hover:bg-white/5 rounded-lg"><X size={16} /></button>
                    
                    {showResearch && (
                        <div className="animate-in fade-in slide-in-from-right-4">
                            <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-indigo-500 mb-6 px-1">Research Summary</h3>
                            <div className="space-y-4 max-h-[70vh] overflow-y-auto pr-2 no-scrollbar">
                                {blocks.filter(b => b.argumentType).map(b => (
                                    <div key={b.id} className={`p-4 rounded-2xl border ${b.argumentType === 'argument' ? 'border-indigo-500/20 bg-indigo-500/5' : 'border-emerald-500/20 bg-emerald-500/5'}`}>
                                        <div className="flex items-center gap-2 mb-2">
                                            <div className={`w-1.5 h-1.5 rounded-full ${b.argumentType === 'argument' ? 'bg-indigo-500' : 'bg-emerald-500'}`} />
                                            <span className="text-[8px] font-black uppercase tracking-widest text-slate-500">{b.argumentType}</span>
                                        </div>
                                        <p className="text-[10px] text-slate-300 leading-relaxed italic" dangerouslySetInnerHTML={{ __html: b.content.slice(0, 150) + (b.content.length > 150 ? '...' : '') }} />
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {showFlashcards && (
                        <div className="animate-in fade-in slide-in-from-right-4">
                            <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-amber-500 mb-6 px-1">Recent Flashcards</h3>
                            <div className="space-y-3">
                                {capturedCards.length === 0 ? (
                                    <div className="p-4 rounded-2xl bg-amber-500/5 border border-amber-500/20 flex flex-col gap-2">
                                        <div className="text-[8px] font-black uppercase text-amber-500">Capture Ready</div>
                                        <div className="text-xs text-slate-400 italic">Select text and click 'Flashcard' in toolbar to capture more.</div>
                                    </div>
                                ) : (
                                    capturedCards.map(card => (
                                        <div key={card.id} className="p-4 rounded-2xl bg-amber-500/5 border border-amber-500/20 flex flex-col gap-2 group/card">
                                            <div className="flex items-center justify-between">
                                                <div className="text-[8px] font-black uppercase text-amber-500">{card.date}</div>
                                                <button onClick={() => setCapturedCards(prev => prev.filter(c => c.id !== card.id))} className="opacity-0 group-hover/card:opacity-100 text-slate-600 hover:text-rose-500 transition-opacity"><Trash2 size={12} /></button>
                                            </div>
                                            <div className="text-xs text-slate-200 line-clamp-3">"{card.text}"</div>
                                        </div>
                                    ))
                                )}
                            </div>
                        </div>
                    )}

                    {showHistory && (
                        <div className="animate-in fade-in slide-in-from-right-4 overflow-y-auto no-scrollbar pb-20">
                            <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-indigo-500 mb-6 px-1">Undo History (Time-Travel)</h3>
                            <div className="space-y-4">
                                {history.length === 0 ? (
                                    <div className="text-xs text-slate-500 italic px-1">No snapshots yet. Editing will trigger auto-backups.</div>
                                ) : (
                                    history.map((snap, i) => (
                                        <button key={i} onClick={() => { if (confirm('Revert to this version?')) updateBlocks(docId, snap.blocks); }} className="w-full text-left p-4 rounded-2xl bg-slate-800/30 border border-slate-700/50 hover:bg-indigo-500/10 hover:border-indigo-500/30 transition-all group">
                                            <div className="flex items-center justify-between mb-2">
                                                <span className="text-[10px] font-black text-indigo-400">{snap.timestamp}</span>
                                                <div className="w-2 h-2 rounded-full bg-slate-700 group-hover:bg-indigo-500 transition-colors" />
                                            </div>
                                            <div className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">{snap.blocks.length} Blocks • {snap.blocks.reduce((acc, b) => acc + (b.content.length), 0)} chars</div>
                                        </button>
                                    ))
                                )}
                            </div>
                        </div>
                    )}

                    {showShortcuts && (
                        <div className="animate-in fade-in slide-in-from-right-4">
                            <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-emerald-500 mb-6 px-1">Command Hub</h3>
                            <div className="grid grid-cols-1 gap-2">
                                {[
                                    { k: 'Ctrl + B', d: 'Bold Text' },
                                    { k: 'Ctrl + I', d: 'Italic Text' },
                                    { k: '/', d: 'Slash Commands' },
                                    { k: 'Enter', d: 'New Paragraph' },
                                    { k: 'Shift + Enter', d: 'Line Break' },
                                    { k: 'Tab', d: 'Indent Block' }
                                ].map(s => (
                                    <div key={s.k} className="p-3 bg-slate-800/50 border border-slate-700 rounded-xl flex items-center justify-between">
                                        <span className="text-xs text-slate-300 font-medium">{s.d}</span>
                                        <code className="text-[10px] bg-slate-700 px-2 py-1 rounded text-emerald-400 font-bold">{s.k}</code>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Command & Toolbar Overlays */}
            <SlashMenu position={slashPosition} onSelect={(type) => {
                if (!type) return;
                
                if (type.startsWith('temp-')) {
                    const templateName = type.split('-')[1];
                    let templateBlocks = [];
                    if (templateName === 'lecture') {
                        templateBlocks = [
                            { id: 't1', type: 'h1', content: 'Lecture Title', align: 'left', indent: 0 },
                            { id: 't2', type: 'callout', content: '<b>Date:</b> ' + new Date().toLocaleDateString(), align: 'left', indent: 0 },
                            { id: 't3', type: 'h2', content: 'Key Concepts', align: 'left', indent: 0 },
                            { id: 't4', type: 'bullet', content: 'Point 1', align: 'left', indent: 0 },
                            { id: 't5', type: 'h2', content: 'Summary', align: 'left', indent: 0 },
                            { id: 't6', type: 'p', content: 'Reflect on today\'s learning...', align: 'left', indent: 0 }
                        ];
                    } else if (templateName === 'exam') {
                        templateBlocks = [
                            { id: 'e1', type: 'h1', content: 'Exam Revision: [Subject]', align: 'left', indent: 0 },
                            { id: 'e2', type: 'todo', content: 'Review chapter 1', checked: false, align: 'left', indent: 0 },
                            { id: 'e3', type: 'h2', content: 'Complex Formulas', align: 'left', indent: 0 },
                            { id: 'e4', type: 'math', content: 'E = mc^2', align: 'left', indent: 0 },
                            { id: 'e5', type: 'h2', content: 'Summary Notes', align: 'left', indent: 0 }
                        ];
                    }
                    updateBlocks(docId, templateBlocks);
                } else {
                    if (slashTargetIndex === -1 || !blocks[slashTargetIndex]) return;
                    const newBlocks = [...blocks];
                    let cleanContent = newBlocks[slashTargetIndex].content.replace(/\/$/, "");
                    newBlocks[slashTargetIndex] = { ...newBlocks[slashTargetIndex], type, content: cleanContent };
                    updateBlocks(docId, newBlocks);
                }
            }} onClose={() => { setSlashPosition(null); setSlashTargetIndex(-1); }} />
            
            <FloatingToolbar 
                onBlockAction={handleBlockAction} 
                onFlashcard={(text) => {
                    setCapturedCards(prev => [...prev, { id: Date.now(), text, date: new Date().toLocaleTimeString() }]);
                    setShowFlashcards(true);
                    setShowResearch(false);
                }} 
            />

            {showFind && (
                <div className="fixed top-24 left-1/2 -translate-x-1/2 z-[200] bg-slate-900 border border-slate-700 p-4 rounded-2xl shadow-2xl flex items-center gap-4 animate-in slide-in-from-top-4">
                    <input value={searchQuery} onChange={e => setSearchQuery(e.target.value)} placeholder="Find..." className="bg-slate-800 border-0 rounded-lg px-3 py-2 text-xs text-white outline-none w-32" />
                    <input value={replaceQuery} onChange={e => setReplaceQuery(e.target.value)} placeholder="Replace..." className="bg-slate-800 border-0 rounded-lg px-3 py-2 text-xs text-white outline-none w-32" />
                    <button onClick={handleFindReplace} className="bg-indigo-600 px-4 py-2 rounded-lg text-xs font-bold text-white hover:bg-indigo-700">Replace All</button>
                    <button onClick={() => setShowFind(false)} className="text-slate-500 hover:text-white"><X size={16} /></button>
                </div>
            )}

            {/* Layout Wrapper */}
            <div className="flex w-full min-h-screen">
                
                {/* TOC Sidebar */}
                <div className={`fixed left-0 top-0 h-full bg-[#0B0F19] border-r border-slate-800 transition-all duration-500 z-50 overflow-hidden ${showTOC ? 'w-80 opacity-100' : 'w-0 opacity-0'}`}>
                    <div className="w-80 h-full relative">
                        <TableOfContents 
                            blocks={blocks} 
                            onNavigate={(idx) => {
                                setFocusedIndex(idx);
                                const el = document.getElementById(`block-${blocks[idx].id}`);
                                if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
                            }} 
                        />
                        <button onClick={() => setShowTOC(false)} className="absolute top-6 right-6 text-slate-600 hover:text-white p-2 hover:bg-white/5 rounded-lg"><X size={16} /></button>
                    </div>
                </div>

                {/* Main Content Area */}
                <div className={`flex-1 transition-all duration-500 ${showTOC ? 'ml-80' : 'ml-0'}`}>

                    {/* Scholar Ribbon - Word-Grade Tabbed Toolbar */}
                    <div className={`sticky top-0 z-50 transition-all duration-500 ${focusMode ? 'h-0 opacity-0 pointer-events-none overflow-hidden' : ''}`}>
                        <RibbonToolbar 
                            activeBlocks={blocks.filter((_, i) => i === focusedIndex)}
                            onAction={handleBlockAction}
                            metrics={metrics}
                            pageSettings={pageSettings}
                            setPageSettings={setPageSettings}
                            sheetMode={sheetMode}
                            setSheetMode={setSheetMode}
                            showHistory={showHistory}
                            setShowHistory={setShowHistory}
                            showShortcuts={showShortcuts}
                            setShowShortcuts={setShowShortcuts}
                            showFind={false}
                            setShowFind={() => {}}
                        />
                    </div>

                    <div 
                        className={`mx-auto transition-all duration-500 ${sheetMode ? 'bg-white dark:bg-[#1E293B] shadow-[0_0_50px_rgba(0,0,0,0.1)] dark:shadow-[0_0_50px_rgba(0,0,0,0.5)] my-12 border border-slate-200 dark:border-slate-800' : 'max-w-5xl px-8 lg:px-20 relative z-10'}`}
                        style={sheetMode ? {
                            width: pageSettings.orientation === 'portrait' ? (pageSettings.size === 'A4' ? '210mm' : '8.5in') : (pageSettings.size === 'A4' ? '297mm' : '11in'),
                            minHeight: pageSettings.orientation === 'portrait' ? (pageSettings.size === 'A4' ? '297mm' : '11in') : (pageSettings.size === 'A4' ? '210mm' : '8.5in'),
                            padding: pageSettings.margins,
                            columnCount: pageSettings.columns,
                            backgroundColor: pageSettings.background !== 'transparent' ? pageSettings.background : undefined
                        } : {}}
                    >
                        
                        {pageSettings.watermark && (
                            <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.03] rotate-[-45deg] select-none z-0">
                                <span className="text-[12rem] font-black uppercase text-slate-900 dark:text-white whitespace-nowrap">{pageSettings.watermark}</span>
                            </div>
                        )}
                        
                        {/* Page Header */}
                        <div className={`${sheetMode ? 'text-5xl mb-4 pt-12' : 'text-7xl mb-6 pt-20'} drop-shadow-2xl animate-in slide-in-from-bottom-4 duration-500`}>{doc.icon || '📝'}</div>

                        {!sheetMode && (
                            <div className="flex items-center gap-2 mb-8 text-slate-500 overflow-x-auto no-scrollbar">
                                <Home size={14} className="shrink-0" />
                                {breadcrumbs.map((b, i) => (
                                    <React.Fragment key={b.id}>
                                        <ChevronRight size={12} className="shrink-0 opacity-30" />
                                        <span className={`text-xs font-bold whitespace-nowrap ${i === breadcrumbs.length - 1 ? 'text-slate-300' : 'hover:text-slate-300 cursor-pointer'}`}>{b.title || 'Untitled'}</span>
                                    </React.Fragment>
                                ))}
                            </div>
                        )}

                        {/* Page Branding */}
                        <div className="flex flex-col gap-6 mb-12">
                            <div className="flex items-center justify-between">
                                <div className={`px-4 py-2 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-[10px] font-black uppercase tracking-[0.3em] inline-flex animate-in fade-in slide-in-from-left-4`}>
                                    Research Unit • {docId.split('-')[1]}
                                </div>
                                <div className="flex items-center gap-2">
                                    {(doc.tags || []).map(tag => ( <span key={tag} className="px-3 py-1 bg-slate-800 text-slate-400 rounded-full text-[9px] font-bold border border-white/5 uppercase tracking-wider">#{tag}</span> ))}
                                </div>
                            </div>
                        </div>

                        {/* Document Content */}
                        <input 
                            type="text" 
                            value={doc.title}
                            onChange={(e) => updateDocumentContent(docId, { title: e.target.value })}
                            className={`w-full font-black text-white outline-none bg-transparent placeholder-slate-900 transition-all focus:ring-0 border-0 p-0 tracking-tight ${sheetMode ? 'text-4xl mb-8' : 'text-7xl mb-16'}`}
                            placeholder="Page Title"
                        />
                        
                        <div className={`space-y-1 ${sheetMode ? 'pb-20' : 'pb-40'}`}>
                            {visibleBlocks.map((block, index) => (
                                    <div key={block.id} id={`block-${block.id}`} onClick={() => setFocusedIndex(index)}>
                                        <BlockItem 
                                            block={block} 
                                            index={index}
                                            numbering={headingNumbers[block.id]}
                                            onChange={(idx, updated) => {
                                                const newBlocks = [...blocks];
                                                const realIdx = blocks.findIndex(b => b.id === updated.id);
                                                newBlocks[realIdx] = updated;
                                                updateBlocks(docId, newBlocks);
                                            }}
                                            onKeyDown={(e, idx) => {
                                                setFocusedIndex(idx);
                                                if (e.key === 'Enter' && !e.shiftKey) {
                                                    e.preventDefault();
                                                    const newBlocks = [...blocks];
                                                    const realIdx = blocks.findIndex(b => b.id === visibleBlocks[idx].id);
                                                    newBlocks.splice(realIdx + 1, 0, { id: 'b-' + Date.now(), type: 'p', content: '', align: 'left', indent: 0 });
                                                    updateBlocks(docId, newBlocks);
                                                    setFocusedIndex(idx + 1);
                                                }
                                                if (e.key === 'Backspace' && visibleBlocks[idx].content === '' && visibleBlocks.length > 1) {
                                                    e.preventDefault();
                                                    const newBlocks = [...blocks];
                                                    const realIdx = blocks.findIndex(b => b.id === visibleBlocks[idx].id);
                                                    newBlocks.splice(realIdx, 1);
                                                    updateBlocks(docId, newBlocks);
                                                    setFocusedIndex(idx - 1);
                                                }
                                            }}
                                        onSlashCommand={(rect, idx) => {
                                            if (!visibleBlocks[idx]) return;
                                            setSlashPosition(rect);
                                            setSlashTargetIndex(blocks.findIndex(b => b.id === visibleBlocks[idx].id));
                                        }}
                                        autoFocus={focusedIndex === index}
                                    />
                                </div>
                            ))}
                        </div>

                        {sheetMode && (
                            <button onClick={() => setSheetMode(false)} className="fixed bottom-8 left-1/2 -translate-x-1/2 px-6 py-3 bg-indigo-600 text-white rounded-full font-bold shadow-2xl hover:bg-indigo-700 transition-all animate-in slide-in-from-bottom-8">Exit Sheet Mode</button>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BlockEditor;
