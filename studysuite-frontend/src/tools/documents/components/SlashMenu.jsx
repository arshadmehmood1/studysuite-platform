import React, { useEffect, useRef, useState } from 'react';
import { 
    Type, Heading1, Heading2, Heading3, Quote, Minus, CheckSquare, 
    Code, Info, List, ListOrdered, Image, Table, Zap, Sparkles, BookOpen, Sigma, Plus, MessageSquare, BarChart3, Book,
    Beaker, Clock, Columns, Volume2, HelpCircle
} from 'lucide-react';

const SlashMenu = ({ position, onSelect, onClose }) => {
    const menuRef = useRef(null);
    const [selectedIndex, setSelectedIndex] = useState(0);

    const categories = [
        {
            label: 'Basic',
            items: [
                { icon: <Type size={16} />, label: 'Text', description: 'Plain text for writing.', type: 'p' },
                { icon: <Heading1 size={16} />, label: 'Heading 1', description: 'Large section heading.', type: 'h1' },
                { icon: <Heading2 size={16} />, label: 'Heading 2', description: 'Medium section heading.', type: 'h2' },
                { icon: <Heading3 size={16} />, label: 'Heading 3', description: 'Small section heading.', type: 'h3' },
            ]
        },
        {
            label: 'Formatting',
            items: [
                { icon: <List size={16} />, label: 'Bulleted List', description: 'Create a simple bulleted list.', type: 'bullet' },
                { icon: <ListOrdered size={16} />, label: 'Numbered List', description: 'Create a list with numbering.', type: 'number' },
                { icon: <CheckSquare size={16} />, label: 'To-do List', description: 'Track tasks with checkboxes.', type: 'todo' },
                { icon: <Quote size={16} />, label: 'Quote', description: 'Capture a block quote.', type: 'quote' },
                { icon: <Minus size={16} />, label: 'Divider', description: 'Visually divide your content.', type: 'divider' },
            ]
        },
        {
            label: 'Advanced',
            items: [
                { icon: <Code size={16} />, label: 'Code Block', description: 'Write code snippets.', type: 'code' },
                { icon: <Info size={16} />, label: 'Callout', description: 'Make writing stand out.', type: 'callout' },
                { icon: <Table size={16} />, label: 'Simple Table', description: 'Add a 2x2 placeholder table.', type: 'table' },
                { icon: <Image size={16} />, label: 'Image', description: 'Upload or embed an image.', type: 'image' },
            ]
        },
        {
            label: 'Academic',
            items: [
                { icon: <Sigma size={16} />, label: 'Math Equation', description: 'LaTeX-style formula block.', type: 'math' },
                { icon: <Beaker size={16} />, label: 'Chemical Formula', description: 'Auto-formatting for molecules.', type: 'chem' },
                { icon: <Clock size={16} />, label: 'Timeline Item', description: 'Historical event with date.', type: 'timeline' },
                { icon: <Sparkles size={16} />, label: 'Thesis Statement', description: 'Highlight your core argument.', type: 'thesis' },
                { icon: <Plus size={16} />, label: 'Argument / Evidence', description: 'Tag your logical structure.', type: 'tags' },
            ]
        },
        {
            label: 'Layout',
            items: [
                { icon: <Minus size={16} />, label: 'Page Break', description: 'Force content to next page.', type: 'page-break' },
                { icon: <Minus size={16} />, label: 'Section Break', description: 'Divide document into sections.', type: 'section-break' },
                { icon: <Columns size={16} />, label: 'Two Columns', description: 'Split layout into columns.', type: 'columns' },
            ]
        },
        {
            label: 'Learning',
            items: [
                { icon: <MessageSquare size={16} />, label: 'Quiz (MCQ)', description: 'Insert an interactive question.', type: 'quiz' },
                { icon: <Plus size={16} />, label: 'Toggle Answer', description: 'Hide/Reveal study content.', type: 'toggle' },
                { icon: <Volume2 size={16} />, label: 'Audio Note', description: 'Record or embed audio clip.', type: 'audio' },
                { icon: <Book size={16} />, label: 'Reading Progress', description: 'Add a progress marker.', type: 'progress' },
                { icon: <BarChart3 size={16} />, label: 'Section Goal', description: 'Set word limit for section.', type: 'goal' },
            ]
        }
    ];

    const allItems = categories.flatMap(c => c.items);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (menuRef.current && !menuRef.current.contains(event.target)) {
                onClose();
            }
        };
        setTimeout(() => document.addEventListener('click', handleClickOutside), 10);
        return () => document.removeEventListener('click', handleClickOutside);
    }, [onClose]);

    // Handle keyboard navigation inside the menu
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === 'ArrowDown') {
                e.preventDefault();
                setSelectedIndex(prev => (prev + 1) % allItems.length);
            } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                setSelectedIndex(prev => (prev - 1 + allItems.length) % allItems.length);
            } else if (e.key === 'Enter') {
                e.preventDefault();
                onSelect(allItems[selectedIndex].type);
                onClose();
            } else if (e.key === 'Escape') {
                onClose();
            }
        };
        document.addEventListener('keydown', handleKeyDown);
        return () => document.removeEventListener('keydown', handleKeyDown);
    }, [selectedIndex, allItems, onSelect, onClose]);

    if (!position) return null;

    let currentGlobalIndex = 0;

    return (
        <div 
            ref={menuRef}
            className="fixed z-[300] w-72 bg-[#1E293B] rounded-2xl shadow-2xl border border-slate-700 py-3 text-sm overflow-hidden animate-in fade-in zoom-in-95 duration-200"
            style={{ 
                top: Math.min(position.y + 25, window.innerHeight - 400) + 'px', 
                left: Math.min(position.x, window.innerWidth - 300) + 'px' 
            }}
        >
            <div className="px-4 pb-2 mb-2 border-b border-slate-800 flex items-center justify-between">
                <span className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">Commands</span>
                <Zap size={12} className="text-amber-500 fill-amber-500/20" />
            </div>

            <div className="max-h-[350px] overflow-y-auto custom-scrollbar">
                {categories.map((cat, catIdx) => (
                    <div key={catIdx}>
                        <div className="px-4 py-1.5 text-[9px] font-black text-indigo-400 uppercase tracking-widest bg-slate-800/30">
                            {cat.label}
                        </div>
                        {cat.items.map((item, itemIdx) => {
                            const isSelected = currentGlobalIndex === selectedIndex;
                            const globalIdx = currentGlobalIndex++;
                            return (
                                <button
                                    key={itemIdx}
                                    onMouseEnter={() => setSelectedIndex(globalIdx)}
                                    onClick={() => { onSelect(item.type); onClose(); }}
                                    className={`w-full flex items-center gap-3 px-4 py-2 text-left transition-all ${isSelected ? 'bg-indigo-600/20 text-white' : 'text-slate-400 hover:bg-slate-800/50'}`}
                                >
                                    <div className={`p-2 rounded-xl border transition-colors ${isSelected ? 'bg-indigo-500 border-indigo-400 text-white' : 'bg-slate-800 border-slate-700 text-slate-500'}`}>
                                        {item.icon}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className={`font-bold text-xs ${isSelected ? 'text-white' : 'text-slate-200'}`}>{item.label}</div>
                                        <div className="text-[10px] text-slate-500 truncate">{item.description}</div>
                                    </div>
                                    {isSelected && <div className="text-[10px] font-black text-indigo-400 pr-1">↵</div>}
                                </button>
                            );
                        })}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default SlashMenu;
