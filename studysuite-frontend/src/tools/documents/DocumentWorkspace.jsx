import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { useDocuments } from '../../context/DocumentContext';
import { useStudyEngine } from '../../context/StudyEngineContext';
import BlockEditor from './components/BlockEditor';
import { FileText, Plus, ChevronRight, ChevronDown, MoreHorizontal, FilePlus, Zap, X, Clock, CloudOff, Upload, Pin } from 'lucide-react';

const DocumentSidebarItem = ({ doc, level }) => {
    const { documents, activeDocId, setActiveDocId, toggleExpand, createDocument } = useDocuments();
    const { addXP } = useStudyEngine();
    
    if (doc.archived) return null; // Respect archive flag
    
    const children = documents.filter(d => d.parentId === doc.id && !d.archived);
    const isActive = activeDocId === doc.id;

    const handleCreateSubDoc = (e) => {
        e.stopPropagation();
        createDocument(doc.id);
        addXP(10, "Structured a new sub-page");
    };

    return (
        <div className="select-none">
            <div 
                className={`flex items-center group py-1.5 px-2 rounded-lg cursor-pointer text-sm font-medium transition-colors ${isActive ? 'bg-slate-800 text-white' : 'text-slate-400 hover:bg-slate-800/50'}`}
                style={{ paddingLeft: `${level * 16 + 8}px` }}
                onClick={() => setActiveDocId(doc.id)}
            >
                <button 
                    className="p-1 -ml-1 text-slate-500 hover:bg-slate-700 rounded mr-1 opacity-100 focus:outline-none"
                    onClick={(e) => { e.stopPropagation(); toggleExpand(doc.id); }}
                >
                    {children.length > 0 ? (
                        doc.isExpanded ? <ChevronDown size={14} /> : <ChevronRight size={14} />
                    ) : (
                        <div className="w-[14px]"></div> // Placeholder for alignment
                    )}
                </button>
                <FileText size={16} className={`mr-2 flex-shrink-0 ${isActive ? 'text-indigo-500' : 'text-slate-400'}`} />
                <span className="flex-1 truncate">{doc.title || 'Untitled'}</span>
                
                <div className="opacity-0 group-hover:opacity-100 flex items-center pr-1 transition-opacity">
                    <button 
                        className="p-1 hover:bg-slate-300 dark:hover:bg-slate-700 rounded text-slate-500 transition"
                        title="Add sub-page"
                        onClick={handleCreateSubDoc}
                    >
                        <Plus size={14} />
                    </button>
                </div>
            </div>

            {/* Recursively render children if expanded */}
            {doc.isExpanded && children.map(child => (
                <DocumentSidebarItem key={child.id} doc={child} level={level + 1} />
            ))}
        </div>
    );
};

const DocumentWorkspace = () => {
    const { documents, createDocument, activeDocId, searchDocuments, setActiveDocId } = useDocuments();
    const { addXP } = useStudyEngine();
    const [zenMode, setZenMode] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const navigate = useNavigate();
    
    const rootDocuments = documents.filter(d => d.parentId === null && !d.archived);
    const pinnedDocuments = documents.filter(d => d.pinned && !d.archived);
    const archivedDocuments = documents.filter(d => d.archived);
    const searchResults = searchQuery ? searchDocuments(searchQuery) : [];

    const handleCreatePage = () => {
        createDocument(null);
        addXP(10, 'Created a fresh document');
    };

    const handleImportFile = (e) => {
        const file = e.target.files[0];
        if (!file) return;
        
        const reader = new FileReader();
        reader.onload = (event) => {
            const content = event.target.result;
            const lines = content.split(/\r?\n/).filter(l => l.trim().length > 0);
            const newBlocks = lines.map(line => ({
                id: 'b-' + Math.random().toString(36).substr(2, 9),
                type: line.startsWith('#') ? 'h1' : 'p',
                content: line.replace(/^#+\s*/, ''),
                align: 'left',
                indent: 0
            }));
            
            // Create doc with these blocks
            const newDocId = 'doc-' + Date.now();
            const skeletalDoc = { 
                id: newDocId,
                title: file.name.split('.')[0], 
                blocks: newBlocks,
                parentId: null,
                isExpanded: true,
                pinned: false,
                locked: false,
                password: '',
                tags: ['Imported'],
                icon: '📂',
                cover: 'https://images.unsplash.com/photo-1544652478-6653e09f18a2?q=80&w=2670&auto=format&fit=crop',
                font: 'sans',
                archived: false
            };
            
            createDocument(null, skeletalDoc);
            addXP(25, "Imported an external research paper");
        };
        reader.readAsText(file);
    };

    return (
            <div className="fixed inset-0 z-[150] flex overflow-hidden bg-[#0B0F19]">
                
                {/* Global Close Button */}
                <button 
                    onClick={() => navigate('/premium')}
                    className="absolute top-4 right-4 z-[200] p-2.5 bg-slate-800/80 hover:bg-rose-500/20 hover:text-rose-500 text-slate-400 rounded-full border border-slate-700 backdrop-blur-md transition-all group"
                    title="Close and return to Dashboard"
                >
                    <X size={20} className="group-hover:rotate-90 transition-transform duration-300" />
                </button>

                {/* Floating Zen Mode Toggle */}
                <button 
                    onClick={() => setZenMode(!zenMode)} 
                    className="absolute top-4 right-16 z-50 p-2 rounded-xl border border-slate-700 bg-[#1E293B] text-slate-400 hover:text-indigo-400 shadow-sm transition-all"
                    title={zenMode ? "Exit Zen Mode" : "Enter Zen Mode"}
                >
                    <Zap size={20} className={zenMode ? 'text-amber-400 fill-amber-400' : ''} />
                </button>

                {/* Narrow Notion-style Sidebar */}
                <div className={`flex-shrink-0 bg-[#0F172A] border-r border-slate-800 flex flex-col pt-4 transition-all duration-300 ${zenMode ? '-ml-64 w-64' : 'w-64'}`}>
                    {/* Sidebar Header Space */}
                    <div className="px-4 mb-6">
                        <div className="flex items-center justify-between group cursor-pointer p-2 rounded-xl hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors">
                            <div className="flex items-center gap-2">
                                <div className="h-6 w-6 bg-indigo-500 rounded flex items-center justify-center text-white font-black text-xs">S</div>
                                <span className="font-bold text-sm text-slate-200">Study Workspace</span>
                            </div>
                            <MoreHorizontal size={16} className="text-slate-400 opacity-0 group-hover:opacity-100" />
                        </div>
                    </div>

                    {/* Search Bar */}
                    <div className="px-4 mb-6">
                        <div className="relative group">
                            <X size={12} className={`absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 cursor-pointer hover:text-white transition-all ${searchQuery ? 'opacity-100' : 'opacity-0'}`} onClick={() => setSearchQuery('')} />
                            <input 
                                type="text" 
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="Search papers..." 
                                className="w-full bg-slate-900/50 border border-white/5 rounded-xl px-4 py-2 pl-4 pr-10 text-xs text-white placeholder-slate-600 outline-none focus:border-indigo-500/50 focus:bg-indigo-500/5 transition-all"
                            />
                        </div>
                    </div>

                    {/* Infinite Tree or Search Results */}
                    <div className="flex-1 overflow-y-auto custom-scrollbar px-2">
                        {searchQuery ? (
                            searchResults.map(doc => (
                                <div 
                                    key={doc.id} 
                                    onClick={() => { setActiveDocId(doc.id); setSearchQuery(''); }}
                                    className="p-2 hover:bg-slate-800 rounded-lg cursor-pointer group"
                                >
                                    <div className="flex items-center gap-2 mb-1">
                                        <FileText size={14} className="text-slate-400" />
                                        <span className="text-sm font-bold text-slate-300">{doc.title || 'Untitled'}</span>
                                    </div>
                                    <div className="flex gap-1 ml-6">
                                        {doc.tags.map(t => <span key={t} className="text-[9px] font-black uppercase text-indigo-500/50 bg-indigo-50 px-1 rounded">#{t}</span>)}
                                    </div>
                                </div>
                            ))
                        ) : (
                        <div className="space-y-8">
                            {/* Pinned / Favorites */}
                            {documents.some(d => d.pinned && !d.archived) && (
                                <div className="animate-in fade-in slide-in-from-left-4">
                                    <div className="px-4 mb-3 flex items-center justify-between">
                                        <span className="text-[10px] font-black text-amber-500 uppercase tracking-[0.2em]">Starred Research</span>
                                        <Pin size={10} className="text-amber-500" />
                                    </div>
                                    <div className="space-y-0.5">
                                        {documents.filter(d => d.pinned && !d.archived).map(doc => (
                                            <DocumentSidebarItem key={doc.id} doc={doc} level={0} />
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Active Documents */}
                            <div className="animate-in fade-in slide-in-from-left-4 duration-500">
                                <div className="px-4 mb-3 flex items-center justify-between">
                                    <span className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">Active Units</span>
                                    <FileText size={10} className="text-slate-600" />
                                </div>
                                <div className="space-y-0.5">
                                    {documents.filter(d => !d.pinned && !d.archived && !d.parentId).map(doc => (
                                        <DocumentSidebarItem key={doc.id} doc={doc} level={0} />
                                    ))}
                                </div>
                            </div>

                            {/* Archive Toggle/Section */}
                            {documents.some(d => d.archived) && (
                                <div className="animate-in fade-in slide-in-from-left-4 duration-700">
                                    <div className="px-4 mb-3 flex items-center justify-between">
                                        <span className="text-[10px] font-black text-slate-600 uppercase tracking-[0.2em]">Cold Storage</span>
                                        <CloudOff size={10} className="text-slate-700" />
                                    </div>
                                    <div className="space-y-0.5 opacity-60 grayscale hover:grayscale-0 hover:opacity-100 transition-all">
                                        {documents.filter(d => d.archived && !d.parentId).map(doc => (
                                            <DocumentSidebarItem key={doc.id} doc={doc} level={0} />
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                        )}

                        {/* Action Dock */}
                        <div className="mt-auto pt-8 border-t border-slate-800/50 space-y-2">
                            <button 
                                onClick={handleCreatePage}
                                className="w-full flex items-center gap-3 px-4 py-2.5 text-[11px] font-bold text-slate-400 hover:text-white hover:bg-indigo-600/20 rounded-xl transition-all border border-transparent hover:border-indigo-500/30 group"
                            >
                                <div className="p-1.5 rounded-lg bg-slate-800 group-hover:bg-indigo-500 transition-colors">
                                    <FilePlus size={14} />
                                </div>
                                New Research Paper
                            </button>

                            <div className="relative group overflow-hidden">
                                <input type="file" onChange={handleImportFile} accept=".txt,.md" className="absolute inset-0 opacity-0 cursor-pointer z-10" />
                                <button className="w-full flex items-center gap-3 px-4 py-2.5 text-[11px] font-bold text-slate-500 hover:text-emerald-400 hover:bg-emerald-500/10 rounded-xl transition-all border border-transparent hover:border-emerald-500/30">
                                    <div className="p-1.5 rounded-lg bg-slate-800 group-hover:bg-emerald-500 transition-colors">
                                        <Upload size={14} />
                                    </div>
                                    Import from Comp
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Environment Footer */}
                    <div className="p-6 border-t border-slate-800 bg-slate-900/30 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                            <span className="text-[9px] font-black uppercase tracking-widest text-slate-500">Secure Environment</span>
                        </div>
                        <Zap size={10} className="text-amber-500" />
                    </div>
                </div>

                {/* Main Canvas Scroll Area */}
                <div className="flex-1 overflow-y-auto bg-[#0B0F19] relative transition-all duration-300">
                    {activeDocId ? (
                        <BlockEditor docId={activeDocId} />
                    ) : (
                        <div className="max-w-6xl mx-auto py-20 px-12 animate-in fade-in duration-700">
                            <div className="flex items-center justify-between mb-12">
                                <div>
                                    <h1 className="text-4xl font-black text-white mb-2">Academic Dashboard</h1>
                                    <p className="text-slate-500 text-sm font-medium">Capture your research, manage your subjects.</p>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="px-4 py-2 bg-indigo-500/10 border border-indigo-500/20 rounded-xl text-indigo-400 text-[10px] font-black uppercase tracking-widest">{documents.length} Total Papers</div>
                                    
                                    <div className="relative overflow-hidden">
                                        <input type="file" onChange={handleImportFile} accept=".txt,.md" className="absolute inset-0 opacity-0 cursor-pointer" title="Open .txt or .md" />
                                        <button className="px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-white rounded-xl text-sm font-bold shadow-2xl flex items-center gap-2 border border-slate-700 transition-all font-outfit"><Upload size={18} /> Open from Comp</button>
                                    </div>

                                    <button onClick={handleCreatePage} className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-bold shadow-2xl flex items-center gap-2 font-outfit"><Plus size={18} /> New Research Unit</button>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {documents.slice(0, 6).filter(d => !d.archived).map(doc => (
                                    <div 
                                        key={doc.id} 
                                        onClick={() => setActiveDocId(doc.id)}
                                        className="group bg-[#1E293B]/40 border border-white/5 rounded-3xl p-6 hover:bg-[#1E293B]/60 hover:border-indigo-500/30 transition-all cursor-pointer shadow-2xl relative overflow-hidden"
                                    >
                                        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-indigo-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                                        <div className="text-3xl mb-4">{doc.icon || '📝'}</div>
                                        <h3 className="text-lg font-black text-white mb-2 group-hover:text-indigo-400 transition-colors font-outfit">{doc.title || 'Untitled Research'}</h3>
                                        <div className="flex items-center gap-3">
                                            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest flex items-center gap-1 font-outfit"><FileText size={12} /> {doc.blocks?.length || 0} Blocks</span>
                                            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest flex items-center gap-1 font-outfit"><Clock size={12} /> {Math.ceil((doc.blocks?.length || 0) * 0.5)} m Read</span>
                                        </div>
                                    </div>
                                ))}
                                
                                {archivedDocuments.length > 0 && (
                                    <div className="col-span-full mt-12">
                                        <h2 className="text-lg font-black text-white mb-6 flex items-center gap-2 px-2 font-outfit"><CloudOff size={18} className="text-slate-600" /> Archived Research</h2>
                                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 opacity-50 hover:opacity-100 transition-opacity">
                                            {archivedDocuments.map(doc => (
                                                <div onClick={() => setActiveDocId(doc.id)} key={doc.id} className="p-4 bg-slate-900 border border-slate-800 rounded-2xl cursor-pointer hover:border-indigo-500/30 transition-all flex items-center gap-3">
                                                    <div className="text-xl">{doc.icon || '📦'}</div>
                                                    <span className="text-xs font-bold text-slate-400 truncate">{doc.title}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}
                </div>
            </div>
    );
};

export default DocumentWorkspace;
