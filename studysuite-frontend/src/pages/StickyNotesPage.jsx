import React, { useState, useRef, useCallback, useEffect } from 'react';
import { useDocuments } from '../context/DocumentContext';
import { 
    StickyNote, Plus, Trash2, Search, Pin, PinOff, X
} from 'lucide-react';

// Paper-like color palette with warm, realistic sticky note colors
const NOTE_COLORS = [
    { name: 'Yellow',  bg: '#FEF9C3', border: '#FACC15', text: '#713F12', shadow: 'rgba(250,204,21,0.3)' },
    { name: 'Pink',    bg: '#FCE7F3', border: '#F472B6', text: '#831843', shadow: 'rgba(244,114,182,0.3)' },
    { name: 'Blue',    bg: '#DBEAFE', border: '#60A5FA', text: '#1E3A5F', shadow: 'rgba(96,165,250,0.3)' },
    { name: 'Green',   bg: '#DCFCE7', border: '#4ADE80', text: '#14532D', shadow: 'rgba(74,222,128,0.3)' },
    { name: 'Orange',  bg: '#FFF7ED', border: '#FB923C', text: '#7C2D12', shadow: 'rgba(251,146,60,0.3)' },
    { name: 'Purple',  bg: '#F3E8FF', border: '#C084FC', text: '#581C87', shadow: 'rgba(192,132,252,0.3)' },
];

const getColorByName = (name) => NOTE_COLORS.find(c => c.name === name) || NOTE_COLORS[0];

// Generate a deterministic slight rotation for visual variety
const getRotation = (id) => {
    const seed = id % 7;
    const rotations = [-3, 1.5, -1, 2.5, -2, 0.5, -1.5];
    return rotations[seed];
};

const StickyNotesPage = () => {
    const { stickyNotes, addStickyNote, updateStickyNote, deleteStickyNote } = useDocuments();
    const canvasRef = useRef(null);
    const [dragging, setDragging] = useState(null); // { id, offsetX, offsetY }
    const [zOrder, setZOrder] = useState([]); // track z-index ordering
    const [searchQuery, setSearchQuery] = useState('');

    // Initialize z-order from notes
    useEffect(() => {
        const noteIds = stickyNotes.map(n => n.id);
        setZOrder(prev => {
            const existing = prev.filter(id => noteIds.includes(id));
            const newIds = noteIds.filter(id => !existing.includes(id));
            return [...existing, ...newIds];
        });
    }, [stickyNotes]);

    const bringToFront = (noteId) => {
        setZOrder(prev => [...prev.filter(id => id !== noteId), noteId]);
    };

    const handleMouseDown = useCallback((e, noteId) => {
        if (e.target.tagName === 'TEXTAREA' || e.target.tagName === 'BUTTON') return;
        
        const noteEl = e.currentTarget;
        const rect = noteEl.getBoundingClientRect();
        const canvasRect = canvasRef.current.getBoundingClientRect();
        
        setDragging({
            id: noteId,
            offsetX: e.clientX - rect.left,
            offsetY: e.clientY - rect.top,
            canvasLeft: canvasRect.left,
            canvasTop: canvasRect.top
        });
        bringToFront(noteId);
        e.preventDefault();
    }, []);

    const handleMouseMove = useCallback((e) => {
        if (!dragging || !canvasRef.current) return;
        
        const canvasRect = canvasRef.current.getBoundingClientRect();
        const x = e.clientX - canvasRect.left - dragging.offsetX;
        const y = e.clientY - canvasRect.top - dragging.offsetY;
        
        // Clamp to canvas bounds
        const clampedX = Math.max(0, Math.min(x, canvasRect.width - 240));
        const clampedY = Math.max(0, Math.min(y, canvasRect.height - 200));
        
        updateStickyNote(dragging.id, { x: clampedX, y: clampedY });
    }, [dragging, updateStickyNote]);

    const handleMouseUp = useCallback(() => {
        setDragging(null);
    }, []);

    const handleAddNote = () => {
        // Place new notes in a slightly random position
        const baseX = 40 + (stickyNotes.length % 5) * 60;
        const baseY = 40 + (stickyNotes.length % 4) * 50;
        const colorName = NOTE_COLORS[stickyNotes.length % NOTE_COLORS.length].name;
        
        addStickyNote('');
        // Update the newest note with position + color
        setTimeout(() => {
            const newest = stickyNotes[stickyNotes.length]; // will be set by then from context
        }, 50);
        
        // We set position via a post-add update
        const tempId = Date.now();
        setTimeout(() => {
            // Find the note that was just added (newest by id)
            const latest = [...stickyNotes].sort((a, b) => b.id - a.id)[0];
            if (latest) {
                updateStickyNote(latest.id, { x: baseX, y: baseY, colorName });
            }
        }, 100);
    };

    const cycleColor = (noteId) => {
        const note = stickyNotes.find(n => n.id === noteId);
        if (!note) return;
        const currentIdx = NOTE_COLORS.findIndex(c => c.name === (note.colorName || 'Yellow'));
        const nextIdx = (currentIdx + 1) % NOTE_COLORS.length;
        updateStickyNote(noteId, { colorName: NOTE_COLORS[nextIdx].name });
    };

    const togglePin = (noteId) => {
        const note = stickyNotes.find(n => n.id === noteId);
        if (note) updateStickyNote(noteId, { pinned: !note.pinned });
    };

    const filteredNotes = searchQuery 
        ? stickyNotes.filter(n => n.content.toLowerCase().includes(searchQuery.toLowerCase()))
        : stickyNotes;

    return (
        <div className="w-full h-full flex flex-col" style={{ minHeight: 'calc(100vh - 200px)' }}>
            {/* Toolbar */}
            <div className="flex items-center justify-between mb-4 flex-shrink-0">
                <div className="flex items-center gap-3">
                    <div className="p-2.5 bg-gradient-to-br from-amber-400 to-orange-500 rounded-xl text-white shadow-lg shadow-amber-500/20">
                        <StickyNote size={20} />
                    </div>
                    <div>
                        <h1 className="text-xl font-black text-white">Sticky Notes</h1>
                        <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{stickyNotes.length} notes · Drag to rearrange</p>
                    </div>
                </div>

                <div className="flex items-center gap-2">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={14} />
                        <input 
                            type="text"
                            placeholder="Search..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="bg-[#1E293B] border border-slate-700 rounded-xl pl-9 pr-3 py-2 text-xs font-bold focus:border-amber-400 outline-none text-white placeholder:text-slate-600 w-40"
                        />
                    </div>
                    <button 
                        onClick={handleAddNote}
                        className="bg-gradient-to-r from-amber-400 to-orange-500 text-white px-4 py-2 rounded-xl font-black text-xs flex items-center gap-1.5 hover:shadow-lg hover:shadow-amber-500/20 transition-all active:scale-95"
                    >
                        <Plus size={16} /> Add Note
                    </button>
                </div>
            </div>

            {/* Canvas */}
            <div 
                ref={canvasRef}
                className="flex-1 relative rounded-2xl border-2 border-dashed border-slate-700/50 overflow-hidden"
                style={{ 
                    background: 'radial-gradient(circle at 10px 10px, rgba(51,65,85,0.3) 1px, transparent 0)',
                    backgroundSize: '30px 30px',
                    backgroundColor: '#111827',
                    minHeight: '600px',
                    cursor: dragging ? 'grabbing' : 'default'
                }}
                onMouseMove={handleMouseMove}
                onMouseUp={handleMouseUp}
                onMouseLeave={handleMouseUp}
            >
                {/* Empty State */}
                {filteredNotes.length === 0 && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <div className="h-16 w-16 bg-amber-500/10 rounded-full flex items-center justify-center mb-4">
                            <StickyNote size={28} className="text-amber-500/40" />
                        </div>
                        <p className="text-slate-600 font-bold text-sm">
                            {searchQuery ? 'No matching notes' : 'Click "Add Note" to get started'}
                        </p>
                    </div>
                )}

                {/* Sticky Notes */}
                {filteredNotes.map((note) => {
                    const color = getColorByName(note.colorName || 'Yellow');
                    const rotation = getRotation(note.id);
                    const zIndex = zOrder.indexOf(note.id) + 1;
                    const isDraggingThis = dragging?.id === note.id;
                    const posX = note.x || 40 + (Math.random() * 200);
                    const posY = note.y || 40 + (Math.random() * 200);

                    return (
                        <div
                            key={note.id}
                            className="absolute group"
                            style={{
                                left: posX,
                                top: posY,
                                zIndex: isDraggingThis ? 9999 : zIndex,
                                width: 240,
                                transform: `rotate(${isDraggingThis ? 0 : rotation}deg) scale(${isDraggingThis ? 1.05 : 1})`,
                                transition: isDraggingThis ? 'transform 0.1s, box-shadow 0.1s' : 'transform 0.3s ease, box-shadow 0.3s ease',
                                cursor: isDraggingThis ? 'grabbing' : 'grab',
                                userSelect: 'none',
                            }}
                            onMouseDown={(e) => handleMouseDown(e, note.id)}
                        >
                            {/* Paper Note */}
                            <div
                                className="relative rounded-sm overflow-hidden"
                                style={{
                                    backgroundColor: color.bg,
                                    boxShadow: isDraggingThis 
                                        ? `8px 12px 30px rgba(0,0,0,0.4), 0 0 0 1px ${color.border}40`
                                        : `3px 4px 12px rgba(0,0,0,0.2), 0 0 0 1px ${color.border}30`,
                                    minHeight: 200,
                                }}
                            >
                                {/* Tape / Pin Effect at top */}
                                <div 
                                    className="h-7 flex items-center justify-between px-3"
                                    style={{ 
                                        background: `linear-gradient(180deg, ${color.border}30 0%, transparent 100%)`,
                                    }}
                                >
                                    <div className="flex items-center gap-1">
                                        {note.pinned && (
                                            <Pin size={10} style={{ color: color.text }} className="opacity-60" />
                                        )}
                                    </div>
                                    
                                    {/* Action buttons */}
                                    <div className="flex items-center gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <button 
                                            onClick={(e) => { e.stopPropagation(); togglePin(note.id); }}
                                            className="p-1 rounded hover:bg-black/10 transition-colors"
                                            style={{ color: color.text }}
                                        >
                                            {note.pinned ? <PinOff size={12} /> : <Pin size={12} />}
                                        </button>
                                        <button 
                                            onClick={(e) => { e.stopPropagation(); cycleColor(note.id); }}
                                            className="p-1 rounded hover:bg-black/10 transition-colors"
                                            title="Change color"
                                        >
                                            <div className="h-3 w-3 rounded-full" style={{ 
                                                background: `conic-gradient(${NOTE_COLORS.map((c,i) => `${c.bg} ${i*60}deg ${(i+1)*60}deg`).join(', ')})`,
                                                border: `1px solid ${color.text}30`
                                            }} />
                                        </button>
                                        <button 
                                            onClick={(e) => { e.stopPropagation(); deleteStickyNote(note.id); }}
                                            className="p-1 rounded hover:bg-red-100 transition-colors text-rose-400 hover:text-rose-600"
                                        >
                                            <X size={12} />
                                        </button>
                                    </div>
                                </div>

                                {/* Note Content */}
                                <div className="px-4 pb-4 pt-1">
                                    <textarea
                                        value={note.content}
                                        onChange={(e) => updateStickyNote(note.id, { content: e.target.value })}
                                        className="w-full bg-transparent border-0 resize-none outline-none leading-relaxed"
                                        style={{ 
                                            color: color.text,
                                            fontFamily: "'Caveat', 'Patrick Hand', cursive, sans-serif",
                                            fontSize: '16px',
                                            fontWeight: 600,
                                            minHeight: 140,
                                            cursor: 'text',
                                        }}
                                        placeholder="Write something..."
                                        onClick={(e) => e.stopPropagation()}
                                        onMouseDown={(e) => e.stopPropagation()}
                                    />
                                </div>

                                {/* Bottom fold effect */}
                                <div 
                                    className="absolute bottom-0 right-0 w-6 h-6"
                                    style={{
                                        background: `linear-gradient(135deg, ${color.bg} 50%, ${color.border}40 50%)`,
                                    }}
                                />
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default StickyNotesPage;
