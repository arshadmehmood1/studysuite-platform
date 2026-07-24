import React from 'react';
import { ArrowRight, Calculator, FileText, CheckSquare, BrainCircuit, Sparkles, LayoutDashboard, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const LandingPage = () => {
    const categories = [
        {
            title: "PDF Suite",
            id: "pdf",
            items: [
                { name: "Merge PDF", path: "/tools/pdf/merge" },
                { name: "Split PDF", path: "/tools/pdf/split" },
                { name: "Compress PDF", path: "/tools/pdf/compress" },
                { name: "PDF to Word", path: "/tools/pdf/word" }
            ],
            icon: <FileText className="h-7 w-7 text-rose-500 group-hover:scale-110 transition-transform duration-300" />,
            link: "/tools/pdf",
            color: "from-rose-500/20 to-orange-500/20",
            border: "group-hover:border-rose-500/50"
        },
        {
            title: "Smart Calculators",
            id: "calculators",
            items: [
                { name: "GPA Calculator", path: "/tools/calculators/gpa" },
                { name: "CGPA Calculator", path: "/tools/calculators/cgpa" },
                { name: "HEC Aggregate", path: "/tools/calculators/aggregate" },
                { name: "Attendance Tracker", path: "/tools/calculators/attendance" }
            ],
            icon: <Calculator className="h-7 w-7 text-blue-500 group-hover:scale-110 transition-transform duration-300" />,
            link: "/tools/calculators",
            color: "from-blue-500/20 to-cyan-500/20",
            border: "group-hover:border-blue-500/50"
        },
        {
            title: "Productivity Engine",
            id: "productivity",
            items: [
                { name: "Pomodoro Timer", path: "/tools/productivity/pomodoro" },
                { name: "To-Do List", path: "/tools/productivity/todo" },
                { name: "Word Counter", path: "/tools/productivity/word-counter" },
                { name: "3D Flashcards", path: "/tools/productivity/flashcards" }
            ],
            icon: <CheckSquare className="h-7 w-7 text-emerald-500 group-hover:scale-110 transition-transform duration-300" />,
            link: "/tools/productivity",
            color: "from-emerald-500/20 to-teal-500/20",
            border: "group-hover:border-emerald-500/50"
        },
        {
            title: "Document Creation",
            id: "documents",
            items: [
                { name: "Resume Builder", path: "/tools/documents/resume" },
                { name: "Image to PDF", path: "/tools/documents/image-to-pdf" },
                { name: "Cover Letter Gen", path: "/tools/documents/cover-letter" },
                { name: "File Converter", path: "/tools/documents/converter" }
            ],
            icon: <BrainCircuit className="h-7 w-7 text-purple-500 group-hover:scale-110 transition-transform duration-300" />,
            link: "/tools/documents",
            color: "from-purple-500/20 to-fuchsia-500/20",
            border: "group-hover:border-purple-500/50"
        },
        {
            title: "Student Utilities",
            id: "student",
            items: [
                { name: "Syllabus Tracker", path: "/tools/student/syllabus" },
                { name: "Past Papers", path: "/tools/student/past-papers" },
                { name: "Budget Tracker", path: "/tools/student/budget" },
                { name: "Exam Planner", path: "/tools/student/exam-prep" }
            ],
            icon: <Sparkles className="h-7 w-7 text-amber-500 group-hover:scale-110 transition-transform duration-300" />,
            link: "/tools/student",
            color: "from-amber-500/20 to-yellow-500/20",
            border: "group-hover:border-amber-500/50"
        }
    ];

    return (
        <div className="relative min-h-screen overflow-hidden bg-slate-50 dark:bg-[#0B0F19]">

            {/* Animated Background Blobs */}
            <div className="absolute top-0 -left-4 w-96 h-96 bg-primary-400/30 dark:bg-indigo-600/20 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-[100px] opacity-70 animate-blob"></div>
            <div className="absolute top-0 -right-4 w-96 h-96 bg-purple-400/30 dark:bg-purple-600/20 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-[100px] opacity-70 animate-blob animate-delay-200"></div>
            <div className="absolute -bottom-8 left-1/2 w-96 h-96 bg-blue-400/30 dark:bg-indigo-600/20 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-[100px] opacity-70 animate-blob animate-delay-400"></div>

            {/* Hero Section */}
            <div className="relative z-10 px-6 pt-20 lg:px-8">
                <div className="mx-auto max-w-4xl py-24 sm:py-32 lg:py-40 text-center">

                    <div className="animate-fade-in-up mb-8 inline-flex items-center gap-2 px-4 py-2 rounded-full glass border-primary-500/30 text-primary-700 dark:text-primary-300 text-sm font-medium shadow-sm">
                        <Sparkles className="h-4 w-4" />
                        <span>Welcome to the ultimate student operating system.</span>
                    </div>

                    <h1 className="animate-fade-in-up animate-delay-100 text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-7xl lg:text-8xl">
                        Ace your semester with <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-indigo-600">StudySuite.</span>
                    </h1>

                    <p className="animate-fade-in-up animate-delay-200 mt-8 text-lg leading-8 text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
                        20+ beautifully engineered, lightning-fast tools running completely locally in your browser. Totally private and 100% free.
                    </p>

                    <div className="animate-fade-in-up animate-delay-300 mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
                        <Link to="/tools/calculators/gpa" className="w-full sm:w-auto rounded-xl bg-gradient-to-r from-indigo-600 to-primary-500 px-8 py-4 text-base font-bold text-white shadow-lg shadow-primary-500/30 hover:scale-105 hover:shadow-primary-500/50 transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 text-center">
                            Calculate GPA Now
                        </Link>
                        <Link to="/tools" className="w-full sm:w-auto rounded-xl glass px-8 py-4 text-base font-bold text-slate-900 dark:text-white hover:bg-slate-100/50 dark:hover:bg-slate-800/50 transition-all duration-300 flex items-center justify-center gap-2 group">
                            Explore All Tools <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                        </Link>
                    </div>
                </div>
            </div>

            {/* Categories Section */}
            <div className="relative z-10 py-24 sm:py-32">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="mx-auto max-w-2xl lg:text-center animate-fade-in-up">
                        <h2 className="text-base font-bold leading-7 text-indigo-600 dark:text-primary-400 uppercase tracking-wider">Zero-Cost Toolkit</h2>
                        <p className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
                            Everything you need, instantly.
                        </p>
                    </div>

                    <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
                        <div className="grid max-w-xl grid-cols-1 gap-6 lg:max-w-none lg:grid-cols-3">
                            {categories.map((category, index) => (
                                <div
                                    key={category.title}
                                    className={`group flex flex-col glass-card rounded-3xl p-8 relative overflow-hidden animate-fade-in-up ${category.border}`}
                                    style={{ animationDelay: `${(index % 3) * 100}ms` }}
                                >
                                    {/* Subtle Gradient Overlay */}
                                    <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${category.color} rounded-bl-full opacity-50 transition-opacity group-hover:opacity-100`}></div>

                                    <div className="relative z-10 flex-1">
                                        <Link to={category.link} className="flex items-center gap-4 mb-6 hover:opacity-80 transition-opacity">
                                            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white dark:bg-slate-800 shadow-sm border border-slate-100 dark:border-slate-700">
                                                {category.icon}
                                            </div>
                                            <h3 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                                                {category.title} <ChevronRight className="h-4 w-4 opacity-0 group-hover:opacity-100 transition-all" />
                                            </h3>
                                        </Link>
                                        <ul className="space-y-3 mt-4">
                                            {category.items.map((item) => (
                                                <li key={item.path} className="flex items-center">
                                                    <Link to={item.path} className="flex items-center w-full font-medium text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-primary-400 transition-colors">
                                                        <div className="h-2 w-2 rounded-full bg-slate-300 dark:bg-slate-600 mr-3 transition-colors shrink-0" />
                                                        {item.name}
                                                    </Link>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>

                                    <Link to={category.link} className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-primary-500 transition-colors">
                                        View Full Domain <ArrowRight className="h-3 w-3" />
                                    </Link>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Premium CTA */}
            <div className="relative z-10 mx-4 sm:mx-6 lg:mx-8 mb-24">
                <div className="glass-card rounded-[3rem] overflow-hidden border-primary-500/20">
                    <div className="px-6 py-24 sm:px-16 sm:py-32 lg:px-24 bg-gradient-to-br from-slate-900 to-[#0B0F19] text-center relative">
                        {/* Glow effect */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-primary-500/20 blur-[120px] rounded-full pointer-events-none"></div>

                        <div className="relative z-10 mx-auto max-w-2xl">
                            <LayoutDashboard className="h-16 w-16 text-primary-400 mx-auto mb-8 drop-shadow-[0_0_15px_rgba(45,212,191,0.5)]" />
                            <h2 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl mb-6">
                                Unlock StudySuite Premium
                            </h2>
                            <p className="mx-auto max-w-xl text-lg leading-8 text-slate-300 mb-10">
                                Experience advanced GPA analytics, a unified master semester planner, 10GB cloud storage, and an entirely ad-free environment.
                            </p>
                            <Link to="/premium" className="inline-block rounded-xl bg-white px-8 py-4 text-base font-bold text-slate-900 shadow-xl hover:bg-slate-100 hover:scale-105 transition-all duration-300 font-sans">
                                Get Started for Rs. 500/mo
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div >
    );
};

export default LandingPage;
