import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { FileText, Calculator, CheckSquare, BrainCircuit, Sparkles, ArrowRight, ChevronRight, LayoutGrid } from 'lucide-react';
import ToolLayout from '../components/layout/ToolLayout';

const categoryData = {
    pdf: {
        title: "PDF Suite",
        description: "Institutional-grade document manipulation handled entirely by your browser's processing engine. 100% private, 100% free.",
        icon: <FileText className="h-10 w-10 text-rose-500" />,
        color: "rose",
        tools: [
            { name: "Merge PDF", path: "/tools/pdf/merge", description: "Combine multiple documents into a single professional PDF." },
            { name: "Split PDF", path: "/tools/pdf/split", description: "Deconstruct PDF pages into individual files or ranges." },
            { name: "Compress PDF", path: "/tools/pdf/compress", description: "Optimize file size without sacrificing visual fidelity." },
            { name: "PDF to Word", path: "/tools/pdf/word", description: "Convert fixed documents into editable Microsoft Word assets." }
        ]
    },
    calculators: {
        title: "Smart Calculators",
        description: "Precision-engineered academic metrics and velocity tracking for the modern student.",
        icon: <Calculator className="h-10 w-10 text-blue-500" />,
        color: "blue",
        tools: [
            { name: "GPA Calculator", path: "/tools/calculators/gpa", description: "Calculate semester performance with tailored grade weighting." },
            { name: "CGPA Calculator", path: "/tools/calculators/cgpa", description: "Track your cumulative academic standing across multiple semesters." },
            { name: "HEC Aggregate", path: "/tools/calculators/aggregate", description: "Project your university admission probability using standardized metrics." },
            { name: "Attendance Tracker", path: "/tools/calculators/attendance", description: "Maintain institutional equilibrium by monitoring your attendance data." }
        ]
    },
    productivity: {
        title: "Productivity Hub",
        description: "Cognitive optimization tools designed to enhance focus, retention, and workflow.",
        icon: <CheckSquare className="h-10 w-10 text-emerald-500" />,
        color: "emerald",
        tools: [
            { name: "Pomodoro Timer", path: "/tools/productivity/pomodoro", description: "High-intensity focus sessions with automated rest intervals." },
            { name: "To-Do List", path: "/tools/productivity/todo", description: "Manage academic milestones with a clean, task-oriented ledger." },
            { name: "Word Counter", path: "/tools/productivity/word-counter", description: "Analyze manuscript length and linguistic metrics in real-time." },
            { name: "3D Flashcards", path: "/tools/productivity/flashcards", description: "Active recall engine with neural mapping and cognitive feedback." }
        ]
    },
    documents: {
        title: "Document Creation",
        description: "Professional asset generation and cross-platform format conversion handled locally.",
        icon: <BrainCircuit className="h-10 w-10 text-purple-500" />,
        color: "purple",
        tools: [
            { name: "Resume Builder", path: "/tools/documents/resume", description: "Craft ATS-optimized professional career documents." },
            { name: "Image to PDF", path: "/tools/documents/image-to-pdf", description: "Batch-process visual assets into high-performance PDF portfolios." },
            { name: "Cover Letter Gen", path: "/tools/documents/cover-letter", description: "Generate strategic narratives for job applications and internships." },
            { name: "File Converter", path: "/tools/documents/converter", description: "Cross-platform logic conversion for images and document formats." }
        ]
    },
    student: {
        title: "Student Utilities",
        description: "Essential sovereign tools for managing academic life and financial capital.",
        icon: <Sparkles className="h-10 w-10 text-amber-500" />,
        color: "amber",
        tools: [
            { name: "Syllabus Tracker", path: "/tools/student/syllabus", description: "Visualize curriculum saturation and academic velocity." },
            { name: "Past Paper Organizer", path: "/tools/student/past-papers", description: "Structure academic history with surgical precision and ZIP packaging." },
            { name: "Budget Ledger", path: "/tools/student/budget", description: "Manage academic capital with institutional-grade local accounting." },
            { name: "Exam Strategic Planner", path: "/tools/student/exam-prep", description: "Coordinate revision timelines and countdown to peak performance." }
        ]
    }
};

const CategoryPage = () => {
    const { categoryId } = useParams();
    const data = categoryData[categoryId];

    if (!data) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-[#0B0F19]">
                <div className="text-center">
                    <h2 className="text-3xl font-black text-slate-900 dark:text-white uppercase tracking-tighter mb-4">Domain Not Found</h2>
                    <Link to="/" className="text-primary-500 font-bold hover:underline">Return to Hub</Link>
                </div>
            </div>
        );
    }

    return (
        <ToolLayout
            title={data.title}
            subtitle={data.description}
            badge="Category Overview"
        >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
                {data.tools.map((tool, index) => (
                    <Link
                        key={tool.path}
                        to={tool.path}
                        className="group relative glass-card rounded-[2.5rem] p-8 lg:p-10 hover:-translate-y-2 transition-all duration-500 overflow-hidden"
                    >
                        {/* Subtle background icon */}
                        <div className="absolute -right-8 -bottom-8 opacity-[0.03] group-hover:opacity-[0.07] transition-opacity duration-700">
                            {data.icon && React.cloneElement(data.icon, { className: "h-48 w-48" })}
                        </div>

                        <div className="relative z-10">
                            <div className="flex justify-between items-start mb-6">
                                <div className={`p-4 rounded-2xl bg-${data.color}-50 dark:bg-${data.color}-950/30 border border-${data.color}-100 dark:border-${data.color}-900/30 group-hover:scale-110 transition-transform duration-500`}>
                                    {data.icon && React.cloneElement(data.icon, { className: "h-6 w-6" })}
                                </div>
                                <div className="h-10 w-10 flex items-center justify-center rounded-full bg-slate-50 dark:bg-slate-800 opacity-0 group-hover:opacity-100 group-hover:translate-x-0 -translate-x-4 transition-all duration-500">
                                    <ArrowRight className="h-5 w-5 text-slate-900 dark:text-white" />
                                </div>
                            </div>

                            <h3 className="text-2xl font-black text-slate-900 dark:text-white tracking-tighter uppercase mb-4">{tool.name}</h3>
                            <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-8">
                                {tool.description}
                            </p>

                            <div className="flex items-center gap-2 text-[10px] font-black text-primary-600 dark:text-primary-400 uppercase tracking-widest group-hover:gap-4 transition-all">
                                Launch Tool <ChevronRight className="h-3 w-3" />
                            </div>
                        </div>
                    </Link>
                ))}
            </div>

            {/* Premium CTA Shortcut */}
            <div className="mt-20 max-w-6xl mx-auto">
                <div className="glass-card rounded-[3rem] p-10 flex flex-col md:flex-row items-center justify-between gap-8 border-primary-500/20 bg-gradient-to-br from-slate-900 to-[#0B0F19]">
                    <div className="flex items-center gap-6">
                        <div className="h-16 w-16 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10">
                            <LayoutGrid className="h-8 w-8 text-primary-400" />
                        </div>
                        <div>
                            <h4 className="text-xl font-black text-white uppercase tracking-tight">Need more domains?</h4>
                            <p className="text-slate-400 text-sm font-medium">Unlock 100+ premium tools and cloud analytics.</p>
                        </div>
                    </div>
                    <button className="px-8 py-4 rounded-2xl bg-white text-slate-900 text-xs font-black uppercase tracking-widest hover:scale-105 transition-all shadow-xl whitespace-nowrap">
                        Upgrade StudySuite
                    </button>
                </div>
            </div>
        </ToolLayout>
    );
};

export default CategoryPage;
