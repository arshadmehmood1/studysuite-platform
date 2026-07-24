import React, { useState, useEffect } from 'react';
import { 
    Maximize,
    AlertTriangle,
    Award,
    Trophy,
    Target,
    BookOpen,
    Home,
    CheckSquare,
    FileText,
    Users,
    Settings,
    Bell,
    ChevronDown,
    X,
    Type,
    Eye,
    Menu,
    StickyNote
} from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useStudyEngine } from '../../context/StudyEngineContext';

const PremiumLayout = ({ children }) => {
    const { academicProfile } = useStudyEngine();
    const location = useLocation();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    
    // System Utilities & Accessibility States
    const [isDyslexia, setIsDyslexia] = useState(false);
    const [isColorblind, setIsColorblind] = useState(false);
    const [isZenMode, setIsZenMode] = useState(false);
    const [showSettingsMenu, setShowSettingsMenu] = useState(false);
    const [storageWarning] = useState(Math.random() > 0.8); // 20% chance to show fake warning

    // Panic Button Logic (Double Escape)
    useEffect(() => {
        let lastEscapeTime = 0;
        const handleKeyDown = (e) => {
            if (e.key === 'Escape') {
                const now = Date.now();
                if (now - lastEscapeTime < 500) {
                    window.location.href = 'https://google.com';
                }
                lastEscapeTime = now;
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, []);

    const navItems = [
        { group: 'Main', items: [
            { icon: <Home size={20} />, label: 'Dashboard', path: '/premium' },
            { icon: <BookOpen size={20} />, label: 'Library Hub', path: '/tools' },
            { icon: <BookOpen size={20} />, label: 'Course System', path: '/tools/course/system' },
            { icon: <CheckSquare size={20} />, label: 'Exam Builder', path: '/tools/exams/builder' },
        ]},
        { group: 'Growth', items: [
            { icon: <Target size={20} />, label: 'Todo & Goals', path: '/tools/productivity/todo' },
            { icon: <FileText size={20} />, label: 'Syllabus Tracker', path: '/tools/student/syllabus' },
            { icon: <BookOpen size={20} />, label: 'Flashcard Engine', path: '/tools/productivity/flashcards' },
            { icon: <FileText size={20} />, label: 'Document Editor', path: '/tools/documents/workspace' },
            { icon: <StickyNote size={20} />, label: 'Sticky Notes', path: '/tools/productivity/sticky-notes' },
            { icon: <Trophy size={20} />, label: 'Study Analytics', path: '/tools/gamification/analytics' },
        ]},
        { group: 'Logistics', items: [
            { icon: <Settings size={20} />, label: 'Study Planner', path: '/tools/productivity/planner' },
            { icon: <Award size={20} />, label: 'Exam Prep', path: '/tools/student/exam-prep' },
            { icon: <FileText size={20} />, label: 'Past Papers', path: '/tools/student/past-papers' },
            { icon: <Target size={20} />, label: 'Budgeting', path: '/tools/student/budget' },
        ]},
        { group: 'System', items: [
            { icon: <Users size={20} />, label: 'Collaboration', path: '/tools/collaboration/hub' },
            { icon: <Settings size={20} />, label: 'Admin Console', path: '/tools/admin/console' },
        ]}
    ];

    return (
        <div className={`flex h-screen bg-[#0B0F19] font-sans text-slate-200 ${isDyslexia ? 'font-dyslexia' : ''} ${isColorblind ? 'colorblind-safe' : ''}`}>
            
            {/* Sidebar Desktop */}
            {!isZenMode && (
                <aside className="hidden lg:flex flex-col w-64 bg-[#0F172A] text-slate-300 transition-all duration-300 relative">
                    <div className="h-20 flex items-center px-6 mb-4">
                        <div className="flex items-center gap-3">
                            <div className="h-10 w-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg">
                                <BookOpen className="text-white h-5 w-5" />
                            </div>
                            <span className="text-xl font-bold tracking-tight text-white">StudySuite</span>
                        </div>
                    </div>

                    {storageWarning && (
                        <div className="mx-4 mb-4 px-3 py-2 bg-orange-500/20 border border-orange-500/50 rounded-lg flex items-start gap-2">
                            <AlertTriangle size={16} className="text-orange-400 mt-0.5 flex-shrink-0" />
                            <div>
                                <h4 className="text-xs font-bold text-orange-400 uppercase">Storage Quota Warning</h4>
                                <p className="text-[10px] text-orange-200/70 leading-tight mt-0.5">Local storage is 85% full. Please clear some cached files.</p>
                            </div>
                        </div>
                    )}

                    <nav className="flex-1 px-4 py-4 space-y-8 overflow-y-auto custom-scrollbar">
                        {navItems.map((group) => (
                            <div key={group.group} className="space-y-2">
                                <h4 className="px-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2">{group.group}</h4>
                                <div className="space-y-1">
                                    {group.items.map((item) => (
                                        <Link
                                            key={item.path}
                                            to={item.path}
                                            className={`flex items-center gap-3 px-4 py-2.5 rounded-xl transition-all font-bold text-sm group relative ${
                                                location.pathname === item.path
                                                    ? 'bg-indigo-500/10 text-white border-l-4 border-indigo-500'
                                                    : 'text-slate-400 hover:bg-white/5 hover:text-white border-l-4 border-transparent'
                                            }`}
                                        >
                                            <span className={`${location.pathname === item.path ? 'text-indigo-400' : 'text-slate-500 group-hover:text-slate-300'} transition-colors`}>{item.icon}</span>
                                            {item.label}
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </nav>

                    <div className="p-4 mt-auto border-t border-white/5 text-[10px] text-center text-slate-500">
                        Hit ESC twice quickly for Panic Button
                    </div>
                </aside>
            )}

            {/* Main Content Area */}
            <main className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
                
                {/* Header Navbar */}
                {!isZenMode && (
                    <header className="h-24 bg-[#0F172A] flex items-center justify-between px-8 flex-shrink-0 border-b border-slate-800 z-10">
                        <div className="flex items-center gap-4">
                            <button className="lg:hidden text-slate-500" onClick={() => setIsMobileMenuOpen(true)}>
                                <Menu size={24} />
                            </button>
                            <div>
                                <h1 className="text-2xl font-bold text-white">Welcome back, {academicProfile?.name || 'Ali'}!</h1>
                                <p className="text-sm font-medium text-slate-400 mt-1">Let's achieve your goals today!</p>
                            </div>
                        </div>

                        <div className="flex items-center gap-4 relative">
                            {/* System Settings Dropdown */}
                            <div className="relative">
                                <button onClick={() => setShowSettingsMenu(!showSettingsMenu)} className="p-2.5 bg-slate-800 hover:bg-slate-700 rounded-full text-slate-300 transition-colors">
                                    <Settings size={20} />
                                </button>
                                
                                {showSettingsMenu && (
                                    <div className="absolute top-full right-0 mt-2 w-64 bg-[#1E293B] border border-slate-700 shadow-xl rounded-2xl p-4 z-50 animate-in fade-in zoom-in-95">
                                        <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">System Utilities</h4>
                                        <div className="space-y-3">
                                            <button onClick={() => setIsDyslexia(!isDyslexia)} className="w-full flex items-center justify-between group">
                                                <div className="flex items-center gap-2 text-sm font-semibold text-slate-200 group-hover:text-indigo-400"><Type size={16} /> OpenDyslexic Font</div>
                                                <div className={`w-8 h-4 rounded-full transition-colors ${isDyslexia ? 'bg-indigo-600' : 'bg-slate-200'}`}><div className={`w-4 h-4 bg-white rounded-full shadow-sm transform transition-transform ${isDyslexia ? 'translate-x-4' : ''}`}></div></div>
                                            </button>
                                            <button onClick={() => setIsColorblind(!isColorblind)} className="w-full flex items-center justify-between group">
                                                <div className="flex items-center gap-2 text-sm font-semibold text-slate-200 group-hover:text-indigo-400"><Eye size={16} /> Colorblind Guard</div>
                                                <div className={`w-8 h-4 rounded-full transition-colors ${isColorblind ? 'bg-indigo-600' : 'bg-slate-200'}`}><div className={`w-4 h-4 bg-white rounded-full shadow-sm transform transition-transform ${isColorblind ? 'translate-x-4' : ''}`}></div></div>
                                            </button>
                                            <button onClick={() => { setIsZenMode(true); setShowSettingsMenu(false); }} className="w-full flex items-center justify-between group pt-2 border-t border-slate-700">
                                                <div className="flex items-center gap-2 text-sm font-semibold text-slate-200 group-hover:text-indigo-400"><Maximize size={16} /> Enter Zen Mode</div>
                                            </button>
                                        </div>
                                    </div>
                                )}
                            </div>

                            <button className="relative p-2.5 bg-slate-800 hover:bg-slate-700 rounded-full text-slate-300 transition-colors">
                                <Bell size={20} />
                                <span className="absolute top-2 right-2 h-2.5 w-2.5 bg-orange-500 rounded-full border-2 border-slate-800"></span>
                            </button>
                            <button className="p-2.5 bg-slate-800 hover:bg-slate-700 rounded-full text-slate-300 transition-colors">
                                <Trophy size={20} />
                            </button>
                            <div className="flex items-center gap-3 ml-4 pl-4 border-l border-slate-700 cursor-pointer hover:bg-slate-800 p-2 rounded-xl transition-colors">
                                <div className="h-10 w-10 rounded-full overflow-hidden border-2 border-white shadow-sm">
                                    <img src="https://i.pravatar.cc/150?img=11" alt="Profile" className="h-full w-full object-cover" />
                                </div>
                                <span className="text-sm font-bold text-slate-200 hidden sm:block">Ali</span>
                                <ChevronDown size={16} className="text-slate-400 hidden sm:block" />
                            </div>
                        </div>
                    </header>
                )}

                {/* Zen Mode Exit Overlay */}
                {isZenMode && (
                    <button 
                        onClick={() => setIsZenMode(false)}
                        className="absolute top-4 right-4 z-50 px-4 py-2 bg-slate-800 text-white rounded-xl text-sm font-bold opacity-20 hover:opacity-100 transition-opacity flex items-center gap-2"
                    >
                        <X size={16} /> Exit Zen Mode
                    </button>
                )}

                {/* Dashboard Scrollable Body */}
                <div className="flex-1 overflow-y-auto p-6 md:p-8 lg:p-12 bg-[#0B0F19]">
                    <div className="max-w-[1600px] mx-auto">
                        {children}
                    </div>
                </div>
            </main>

            {/* Mobile Sidebar Overlay */}
            {isMobileMenuOpen && !isZenMode && (
                <div className="fixed inset-0 z-[100] lg:hidden">
                    <div className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm" onClick={() => setIsMobileMenuOpen(false)}></div>
                    <aside className="absolute top-0 left-0 bottom-0 w-72 bg-[#1E293B] flex flex-col text-slate-300">
                        <div className="h-20 flex items-center justify-between px-6 mb-4">
                            <div className="flex items-center gap-3">
                                <div className="h-10 w-10 bg-blue-500 rounded-xl flex items-center justify-center">
                                    <BookOpen className="text-white h-5 w-5" />
                                </div>
                                <span className="text-xl font-bold tracking-tight text-white">StudySuite</span>
                            </div>
                            <button onClick={() => setIsMobileMenuOpen(false)} className="text-slate-400 p-2">
                                <X size={24} />
                            </button>
                        </div>
                        <nav className="flex-1 px-4 py-4 space-y-6 overflow-y-auto">
                            {navItems.map((group) => (
                                <div key={group.group} className="space-y-2">
                                    <h4 className="px-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">{group.group}</h4>
                                    <div className="space-y-1">
                                        {group.items.map((item) => (
                                            <Link
                                                key={item.path}
                                                to={item.path}
                                                onClick={() => setIsMobileMenuOpen(false)}
                                                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium ${
                                                    location.pathname === item.path
                                                        ? 'bg-blue-500/10 text-blue-400 border-l-4 border-blue-500'
                                                        : 'hover:bg-white/5 hover:text-white border-l-4 border-transparent'
                                                }`}
                                            >
                                                {item.icon}
                                                {item.label}
                                            </Link>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </nav>
                    </aside>
                </div>
            )}
        </div>
    );
};

export default PremiumLayout;
