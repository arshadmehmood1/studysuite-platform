import React, { useState, useEffect } from 'react';
import { Plus, Trash2, Calculator, RotateCcw, ArrowRight } from 'lucide-react';
import ToolLayout from '../../components/layout/ToolLayout';

const CgpaCalculator = () => {
    const [semesters, setSemesters] = useState([
        { id: 1, name: 'Semester 1', gpa: '3.5', credits: '15' },
        { id: 2, name: 'Semester 2', gpa: '3.6', credits: '18' },
    ]);
    const [cgpa, setCgpa] = useState('0.00');

    useEffect(() => {
        let totalPoints = 0;
        let totalCredits = 0;

        semesters.forEach(semester => {
            const gpa = parseFloat(semester.gpa) || 0;
            const credits = parseFloat(semester.credits) || 0;
            if (credits > 0) {
                totalPoints += (gpa * credits);
                totalCredits += credits;
            }
        });

        if (totalCredits === 0) setCgpa('0.00');
        else setCgpa((totalPoints / totalCredits).toFixed(2));
    }, [semesters]);

    const addSemester = () => {
        setSemesters([...semesters, { id: Date.now(), name: `Semester ${semesters.length + 1}`, gpa: '', credits: '' }]);
    };

    const removeSemester = (id) => {
        if (semesters.length > 1) {
            setSemesters(semesters.filter((sem) => sem.id !== id));
        }
    };

    const updateSemester = (id, field, value) => {
        setSemesters(
            semesters.map((sem) =>
                sem.id === id ? { ...sem, [field]: value } : sem
            )
        );
    };

    const clearAll = () => {
        setSemesters([
            { id: Date.now(), name: 'Semester 1', gpa: '', credits: '' },
        ]);
    };

    return (
        <ToolLayout
            title="Degree CGPA Calculator"
            subtitle="Combine multiple semesters to find your overall degree CGPA. Instant calculations with total data privacy."
            badge="Graduation Planning"
        >
            <div className="flex flex-col lg:flex-row gap-8">
                {/* Calculator Form */}
                <div className="flex-1 glass-card rounded-[2rem] p-6 sm:p-10">
                    {/* Headers */}
                    <div className="hidden sm:grid grid-cols-12 gap-4 mb-6 text-xs font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
                        <div className="col-span-1 text-center">#</div>
                        <div className="col-span-5">Semester Name</div>
                        <div className="col-span-3 text-center">Semester GPA</div>
                        <div className="col-span-2 text-center">Credits</div>
                        <div className="col-span-1"></div>
                    </div>

                    {/* Semester Rows */}
                    <div className="space-y-4">
                        {semesters.map((semester, index) => (
                            <div key={semester.id} className="grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-4 items-center group">
                                <div className="hidden sm:flex col-span-1 justify-center text-slate-400 font-bold group-hover:text-indigo-500 transition-colors">
                                    {index + 1}
                                </div>

                                <div className="col-span-1 sm:col-span-5 relative">
                                    <label className="sm:hidden text-xs font-bold text-slate-400 uppercase mb-2 block">Semester Name</label>
                                    <input
                                        type="text"
                                        className="w-full rounded-xl border-0 py-3 px-4 text-slate-900 shadow-sm ring-1 ring-inset ring-slate-200 focus:ring-2 focus:ring-inset focus:ring-indigo-600 dark:bg-slate-800/50 dark:text-white dark:ring-slate-700/50 sm:text-sm transition-all"
                                        value={semester.name}
                                        onChange={(e) => updateSemester(semester.id, 'name', e.target.value)}
                                    />
                                </div>

                                <div className="col-span-1 sm:col-span-3">
                                    <label className="sm:hidden text-xs font-bold text-slate-400 uppercase mb-2 block">Semester GPA</label>
                                    <input
                                        type="number"
                                        step="0.01"
                                        min="0"
                                        max="4"
                                        placeholder="e.g. 3.50"
                                        className="w-full text-center rounded-xl border-0 py-3 px-4 text-slate-900 shadow-sm ring-1 ring-inset ring-slate-200 focus:ring-2 focus:ring-inset focus:ring-indigo-600 dark:bg-slate-800/50 dark:text-white dark:ring-slate-700/50 sm:text-sm transition-all"
                                        value={semester.gpa}
                                        onChange={(e) => updateSemester(semester.id, 'gpa', e.target.value)}
                                    />
                                </div>

                                <div className="col-span-1 sm:col-span-2">
                                    <label className="sm:hidden text-xs font-bold text-slate-400 uppercase mb-2 block">Credits</label>
                                    <input
                                        type="number"
                                        min="0"
                                        className="w-full text-center rounded-xl border-0 py-3 px-4 text-slate-900 shadow-sm ring-1 ring-inset ring-slate-200 focus:ring-2 focus:ring-inset focus:ring-indigo-600 dark:bg-slate-800/50 dark:text-white dark:ring-slate-700/50 sm:text-sm transition-all"
                                        value={semester.credits}
                                        onChange={(e) => updateSemester(semester.id, 'credits', e.target.value)}
                                    />
                                </div>

                                <div className="col-span-1 flex justify-end sm:justify-center mt-2 sm:mt-0">
                                    <button
                                        onClick={() => removeSemester(semester.id)}
                                        disabled={semesters.length === 1}
                                        className="p-3 text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl disabled:opacity-0 transition-all"
                                        title="Remove Semester"
                                    >
                                        <Trash2 className="h-5 w-5" />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Actions */}
                    <div className="mt-10 flex flex-col sm:flex-row justify-between items-center gap-4 pt-8 border-t border-slate-100 dark:border-slate-800/50">
                        <button
                            onClick={addSemester}
                            className="w-full sm:w-auto flex items-center justify-center gap-2 rounded-xl bg-slate-100 dark:bg-slate-800 px-6 py-3 text-sm font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 transition-all group"
                        >
                            <Plus className="h-5 w-5 group-hover:rotate-90 transition-transform" /> Add Semester
                        </button>
                        <button
                            onClick={clearAll}
                            className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 text-sm font-bold text-slate-400 hover:text-red-500 transition-colors"
                        >
                            <RotateCcw className="h-5 w-5" /> Clear All
                        </button>
                    </div>
                </div>

                {/* Results Sidebar */}
                <div className="w-full lg:w-80">
                    <div className="glass-card rounded-[2rem] p-8 text-center sticky top-24 border-indigo-500/20 overflow-hidden group">
                        {/* Accent Glow */}
                        <div className="absolute -top-10 -right-10 w-32 h-32 bg-indigo-500/20 blur-3xl rounded-full group-hover:bg-indigo-500/30 transition-all duration-700"></div>

                        <div className="relative z-10">
                            <div className="flex items-center justify-center h-20 w-20 bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-3xl shadow-lg shadow-indigo-500/30 mb-8 mx-auto rotate-3 group-hover:rotate-0 transition-transform duration-500">
                                <Calculator className="h-10 w-10 text-white" />
                            </div>
                            <h2 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-2">Overall CGPA</h2>
                            <div className="text-7xl font-black tracking-tighter text-slate-900 dark:text-white mb-8">
                                {cgpa}
                            </div>

                            <div className="space-y-4 text-left">
                                <div className="bg-slate-100/50 dark:bg-slate-800/50 rounded-2xl p-4 border border-white/20">
                                    <div className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">Total Credits</div>
                                    <div className="text-2xl font-bold text-slate-900 dark:text-white mt-1">
                                        {semesters.reduce((sum, sem) => sum + (parseFloat(sem.credits) || 0), 0)}
                                    </div>
                                </div>
                                <div className="bg-slate-100/50 dark:bg-slate-800/50 rounded-2xl p-4 border border-white/20">
                                    <div className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">Grading Standard</div>
                                    <div className="text-xl font-bold text-slate-900 dark:text-white mt-1">Weighted Average</div>
                                </div>
                            </div>

                            <button className="mt-10 w-full flex items-center justify-center gap-2 rounded-xl bg-slate-900 dark:bg-white px-6 py-4 text-sm font-bold text-white dark:text-slate-900 hover:scale-105 transition-all shadow-xl">
                                Export Degree Map <ArrowRight className="h-4 w-4" />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </ToolLayout>
    );
};

export default CgpaCalculator;
