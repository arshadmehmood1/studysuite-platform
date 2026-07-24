import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
    FileText, Calculator, CheckSquare, BrainCircuit, Sparkles, 
    Search, LayoutGrid, ArrowRight, ChevronRight 
} from 'lucide-react';
import ToolLayout from '../components/layout/ToolLayout';

const allTools = [
    // PDF Suite
    { category: "pdf", categoryTitle: "PDF Suite", name: "Merge PDF", path: "/tools/pdf/merge", description: "Combine multiple documents into a single professional PDF.", icon: <FileText /> },
    { category: "pdf", categoryTitle: "PDF Suite", name: "Split PDF", path: "/tools/pdf/split", description: "Deconstruct PDF pages into individual files or ranges.", icon: <FileText /> },
    { category: "pdf", categoryTitle: "PDF Suite", name: "Compress PDF", path: "/tools/pdf/compress", description: "Optimize file size without sacrificing visual fidelity.", icon: <FileText /> },
    { category: "pdf", categoryTitle: "PDF Suite", name: "PDF to Word", path: "/tools/pdf/word", description: "Convert fixed documents into editable Microsoft Word assets.", icon: <FileText /> },
    
    // Calculators
    { category: "calculators", categoryTitle: "Smart Calculators", name: "GPA Calculator", path: "/tools/calculators/gpa", description: "Calculate semester performance with tailored grade weighting.", icon: <Calculator /> },
    { category: "calculators", categoryTitle: "Smart Calculators", name: "CGPA Calculator", path: "/tools/calculators/cgpa", description: "Track your cumulative academic standing across multiple semesters.", icon: <Calculator /> },
    { category: "calculators", categoryTitle: "Smart Calculators", name: "HEC Aggregate", path: "/tools/calculators/aggregate", description: "Project your university admission probability using standardized metrics.", icon: <Calculator /> },
    { category: "calculators", categoryTitle: "Smart Calculators", name: "Attendance Tracker", path: "/tools/calculators/attendance", description: "Maintain institutional equilibrium by monitoring your attendance data.", icon: <Calculator /> },
    
    // Productivity
    { category: "productivity", categoryTitle: "Productivity Hub", name: "Pomodoro Timer", path: "/tools/productivity/pomodoro", description: "High-intensity focus sessions with automated rest intervals.", icon: <CheckSquare /> },
    { category: "productivity", categoryTitle: "Productivity Hub", name: "To-Do List", path: "/tools/productivity/todo", description: "Manage academic milestones with a clean, task-oriented ledger.", icon: <CheckSquare /> },
    { category: "productivity", categoryTitle: "Productivity Hub", name: "Word Counter", path: "/tools/productivity/word-counter", description: "Analyze manuscript length and linguistic metrics in real-time.", icon: <CheckSquare /> },
    { category: "productivity", categoryTitle: "Productivity Hub", name: "3D Flashcards", path: "/tools/productivity/flashcards", description: "Active recall engine with neural mapping and cognitive feedback.", icon: <CheckSquare /> },
    
    // Documents
    { category: "documents", categoryTitle: "Document Creation", name: "Resume Builder", path: "/tools/documents/resume", description: "Craft ATS-optimized professional career documents.", icon: <BrainCircuit /> },
    { category: "documents", categoryTitle: "Document Creation", name: "Image to PDF", path: "/tools/documents/image-to-pdf", description: "Batch-process visual assets into high-performance PDF portfolios.", icon: <BrainCircuit /> },
    { category: "documents", categoryTitle: "Document Creation", name: "Cover Letter Gen", path: "/tools/documents/cover-letter", description: "Generate strategic narratives for job applications and internships.", icon: <BrainCircuit /> },
    { category: "documents", categoryTitle: "Document Creation", name: "File Converter", path: "/tools/documents/converter", description: "Cross-platform logic conversion for images and document formats.", icon: <BrainCircuit /> },
    
    // Student
    { category: "student", categoryTitle: "Student Utilities", name: "Syllabus Tracker", path: "/tools/student/syllabus", description: "Visualize curriculum saturation and academic velocity.", icon: <Sparkles /> },
    { category: "student", categoryTitle: "Student Utilities", name: "Past Paper Organizer", path: "/tools/student/past-papers", description: "Structure academic history with surgical precision and ZIP packaging.", icon: <Sparkles /> },
    { category: "student", categoryTitle: "Student Utilities", name: "Budget Ledger", path: "/tools/student/budget", description: "Manage academic capital with institutional-grade local accounting.", icon: <Sparkles /> },
    { category: "student", categoryTitle: "Student Utilities", name: "Exam Strategic Planner", path: "/tools/student/exam-prep", description: "Coordinate revision timelines and countdown to peak performance.", icon: <Sparkles /> }
];

const categoryColors = {
    pdf: "rose",
    calculators: "blue",
    productivity: "emerald",
    documents: "purple",
    student: "amber"
};

const AllToolsPage = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [activeFilter, setActiveFilter] = useState('all');

    const filteredTools = allTools.filter(tool => {
        const matchesSearch = tool.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                             tool.description.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesFilter = activeFilter === 'all' || tool.category === activeFilter;
        return matchesSearch && matchesFilter;
    });

    const categories = [
        { id: 'all', name: 'All Tools', icon: <LayoutGrid className="h-4 w-4" /> },
        { id: 'pdf', name: 'PDF', icon: <FileText className="h-4 w-4" /> },
        { id: 'calculators', name: 'Calculators', icon: <Calculator className="h-4 w-4" /> },
        { id: 'productivity', name: 'Productivity', icon: <CheckSquare className="h-4 w-4" /> },
        { id: 'documents', name: 'Documents', icon: <BrainCircuit className="h-4 w-4" /> },
        { id: 'student', name: 'Utilities', icon: <Sparkles className="h-4 w-4" /> }
    ];

    return (
        <ToolLayout
            title="Discovery Engine"
            subtitle="Explore our comprehensive suite of academic tools. Every tool runs 100% locally in your browser for ultimate privacy."
            badge="Universal Access"
            maxWidth="max-w-7xl"
        >
            <div className="max-w-6xl mx-auto space-y-12">
                {/* Search and Filters */}
                <div className="flex flex-col md:flex-row items-center justify-between gap-8 pb-12 border-b border-slate-200 dark:border-slate-800">
                    <div className="relative w-full md:w-96 group">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
                        <input
                            type="text"
                            placeholder="Find a tool..."
                            className="w-full bg-white dark:bg-slate-900 rounded-2xl border-0 py-4 pl-12 pr-6 text-slate-900 dark:text-white font-bold shadow-sm focus:ring-2 focus:ring-indigo-500/50 transition-all"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>

                    <div className="flex flex-wrap items-center justify-center gap-3">
                        {categories.map(cat => (
                            <button
                                key={cat.id}
                                onClick={() => setActiveFilter(cat.id)}
                                className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                                    activeFilter === cat.id
                                        ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 shadow-lg'
                                        : 'bg-white dark:bg-slate-800 text-slate-500 hover:text-slate-900 dark:hover:text-white border border-slate-100 dark:border-slate-700'
                                }`}
                            >
                                {cat.icon}
                                {cat.name}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Tools Grid */}
                {filteredTools.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 animate-fade-in-up">
                        {filteredTools.map((tool) => {
                            const color = categoryColors[tool.category];
                            return (
                                <Link
                                    key={tool.path}
                                    to={tool.path}
                                    className="group relative glass-card rounded-[2.5rem] p-8 hover:-translate-y-2 transition-all duration-500 overflow-hidden flex flex-col h-full"
                                >
                                    <div className="relative z-10 flex-1">
                                        <div className="flex justify-between items-start mb-6">
                                            <div className={`p-4 rounded-2xl bg-${color}-50 dark:bg-${color}-950/30 border border-${color}-100 dark:border-${color}-900/30 group-hover:scale-110 transition-transform duration-500`}>
                                                {React.cloneElement(tool.icon, { className: `h-6 w-6 text-${color}-500` })}
                                            </div>
                                            <div className="text-[9px] font-black text-slate-300 dark:text-slate-600 uppercase tracking-[0.2em]">
                                                {tool.categoryTitle}
                                            </div>
                                        </div>

                                        <h3 className="text-xl font-black text-slate-900 dark:text-white tracking-tighter uppercase mb-4 leading-tight">{tool.name}</h3>
                                        <p className="text-slate-600 dark:text-slate-400 text-xs leading-relaxed mb-8">
                                            {tool.description}
                                        </p>
                                    </div>

                                    <div className="relative z-10 flex items-center justify-between mt-auto pt-6 border-t border-slate-50 dark:border-slate-800/50">
                                        <div className="flex items-center gap-2 text-[9px] font-black text-primary-600 dark:text-primary-400 uppercase tracking-widest group-hover:gap-4 transition-all">
                                            Launch Tool <ChevronRight className="h-3 w-3" />
                                        </div>
                                        <ArrowRight className="h-4 w-4 text-slate-300 opacity-0 group-hover:opacity-100 transition-all -translate-x-4 group-hover:translate-x-0" />
                                    </div>
                                </Link>
                            );
                        })}
                    </div>
                ) : (
                    <div className="py-24 text-center">
                        <div className="h-20 w-20 bg-slate-100 dark:bg-slate-800 rounded-3xl flex items-center justify-center mx-auto mb-6">
                            <Search className="h-8 w-8 text-slate-300" />
                        </div>
                        <h3 className="text-xl font-black text-slate-900 dark:text-white uppercase tracking-tighter">No tools matched your search</h3>
                        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-2">Try a different keyword or category.</p>
                    </div>
                )}
            </div>
        </ToolLayout>
    );
};

export default AllToolsPage;
