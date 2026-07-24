import React, { useState, useEffect } from 'react';
import { Calculator, ArrowRight } from 'lucide-react';
import ToolLayout from '../../components/layout/ToolLayout';

const AggregateCalculator = () => {
    const [matric, setMatric] = useState({ obtained: '', total: '1100', weightage: '10' });
    const [inter, setInter] = useState({ obtained: '', total: '1100', weightage: '40' });
    const [entryTest, setEntryTest] = useState({ obtained: '', total: '400', weightage: '50' });
    const [aggregate, setAggregate] = useState('0.00');

    useEffect(() => {
        let matricAgg = 0;
        let interAgg = 0;
        let testAgg = 0;

        if (matric.obtained && matric.total) {
            matricAgg = (parseFloat(matric.obtained) / parseFloat(matric.total)) * parseFloat(matric.weightage);
        }
        if (inter.obtained && inter.total) {
            interAgg = (parseFloat(inter.obtained) / parseFloat(inter.total)) * parseFloat(inter.weightage);
        }
        if (entryTest.obtained && entryTest.total) {
            testAgg = (parseFloat(entryTest.obtained) / parseFloat(entryTest.total)) * parseFloat(entryTest.weightage);
        }

        const total = matricAgg + interAgg + testAgg;
        setAggregate(total.toFixed(2));
    }, [matric, inter, entryTest]);

    return (
        <ToolLayout
            title="HEC Aggregate Calculator"
            subtitle="Calculate your admission aggregate for Pakistani Universities. Customize the weightage based on your target university requirements."
            badge="Admission Tools"
        >
            <div className="flex flex-col lg:flex-row gap-8">
                {/* Calculator Form */}
                <div className="flex-1 glass-card rounded-[2rem] p-6 sm:p-10">

                    {/* Matric / O-Levels */}
                    <div className="mb-10 group">
                        <h3 className="text-xs font-bold uppercase tracking-widest text-indigo-500 mb-6 flex items-center gap-2">
                            <div className="h-1 w-8 bg-indigo-500 rounded-full"></div>
                            1. Matric / O-Levels
                        </h3>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                            <div>
                                <label className="text-xs font-bold text-slate-400 uppercase mb-2 block">Obtained Marks</label>
                                <input
                                    type="number"
                                    className="w-full rounded-xl border-0 py-3 px-4 text-slate-900 shadow-sm ring-1 ring-inset ring-slate-200 focus:ring-2 focus:ring-inset focus:ring-indigo-600 dark:bg-slate-800/50 dark:text-white dark:ring-slate-700/50 sm:text-sm transition-all"
                                    value={matric.obtained}
                                    onChange={(e) => setMatric({ ...matric, obtained: e.target.value })}
                                />
                            </div>
                            <div>
                                <label className="text-xs font-bold text-slate-400 uppercase mb-2 block">Total Marks</label>
                                <input
                                    type="number"
                                    className="w-full rounded-xl border-0 py-3 px-4 text-slate-900 shadow-sm ring-1 ring-inset ring-slate-200 focus:ring-2 focus:ring-inset focus:ring-indigo-600 dark:bg-slate-800/50 dark:text-white dark:ring-slate-700/50 sm:text-sm transition-all"
                                    value={matric.total}
                                    onChange={(e) => setMatric({ ...matric, total: e.target.value })}
                                />
                            </div>
                            <div>
                                <label className="text-xs font-bold text-slate-400 uppercase mb-2 block">Weightage (%)</label>
                                <input
                                    type="number"
                                    className="w-full rounded-xl border-0 py-3 px-4 text-slate-900 shadow-sm ring-1 ring-inset ring-slate-200 focus:ring-2 focus:ring-inset focus:ring-indigo-600 dark:bg-slate-800/50 dark:text-white dark:ring-slate-700/50 sm:text-sm transition-all"
                                    value={matric.weightage}
                                    onChange={(e) => setMatric({ ...matric, weightage: e.target.value })}
                                />
                            </div>
                        </div>
                    </div>

                    {/* Inter / A-Levels */}
                    <div className="mb-10 group">
                        <h3 className="text-xs font-bold uppercase tracking-widest text-indigo-500 mb-6 flex items-center gap-2">
                            <div className="h-1 w-8 bg-indigo-500 rounded-full"></div>
                            2. Intermediate / A-Levels
                        </h3>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                            <div>
                                <label className="text-xs font-bold text-slate-400 uppercase mb-2 block">Obtained Marks</label>
                                <input
                                    type="number"
                                    className="w-full rounded-xl border-0 py-3 px-4 text-slate-900 shadow-sm ring-1 ring-inset ring-slate-200 focus:ring-2 focus:ring-inset focus:ring-indigo-600 dark:bg-slate-800/50 dark:text-white dark:ring-slate-700/50 sm:text-sm transition-all"
                                    value={inter.obtained}
                                    onChange={(e) => setInter({ ...inter, obtained: e.target.value })}
                                />
                            </div>
                            <div>
                                <label className="text-xs font-bold text-slate-400 uppercase mb-2 block">Total Marks</label>
                                <input
                                    type="number"
                                    className="w-full rounded-xl border-0 py-3 px-4 text-slate-900 shadow-sm ring-1 ring-inset ring-slate-200 focus:ring-2 focus:ring-inset focus:ring-indigo-600 dark:bg-slate-800/50 dark:text-white dark:ring-slate-700/50 sm:text-sm transition-all"
                                    value={inter.total}
                                    onChange={(e) => setInter({ ...inter, total: e.target.value })}
                                />
                            </div>
                            <div>
                                <label className="text-xs font-bold text-slate-400 uppercase mb-2 block">Weightage (%)</label>
                                <input
                                    type="number"
                                    className="w-full rounded-xl border-0 py-3 px-4 text-slate-900 shadow-sm ring-1 ring-inset ring-slate-200 focus:ring-2 focus:ring-inset focus:ring-indigo-600 dark:bg-slate-800/50 dark:text-white dark:ring-slate-700/50 sm:text-sm transition-all"
                                    value={inter.weightage}
                                    onChange={(e) => setInter({ ...inter, weightage: e.target.value })}
                                />
                            </div>
                        </div>
                    </div>

                    {/* Entry Test */}
                    <div className="mb-6 group">
                        <h3 className="text-xs font-bold uppercase tracking-widest text-indigo-500 mb-6 flex items-center gap-2">
                            <div className="h-1 w-8 bg-indigo-500 rounded-full"></div>
                            3. Entry Test (MDCAT/ECAT)
                        </h3>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                            <div>
                                <label className="text-xs font-bold text-slate-400 uppercase mb-2 block">Obtained Marks</label>
                                <input
                                    type="number"
                                    className="w-full rounded-xl border-0 py-3 px-4 text-slate-900 shadow-sm ring-1 ring-inset ring-slate-200 focus:ring-2 focus:ring-inset focus:ring-indigo-600 dark:bg-slate-800/50 dark:text-white dark:ring-slate-700/50 sm:text-sm transition-all"
                                    value={entryTest.obtained}
                                    onChange={(e) => setEntryTest({ ...entryTest, obtained: e.target.value })}
                                />
                            </div>
                            <div>
                                <label className="text-xs font-bold text-slate-400 uppercase mb-2 block">Total Marks</label>
                                <input
                                    type="number"
                                    className="w-full rounded-xl border-0 py-3 px-4 text-slate-900 shadow-sm ring-1 ring-inset ring-slate-200 focus:ring-2 focus:ring-inset focus:ring-indigo-600 dark:bg-slate-800/50 dark:text-white dark:ring-slate-700/50 sm:text-sm transition-all"
                                    value={entryTest.total}
                                    onChange={(e) => setEntryTest({ ...entryTest, total: e.target.value })}
                                />
                            </div>
                            <div>
                                <label className="text-xs font-bold text-slate-400 uppercase mb-2 block">Weightage (%)</label>
                                <input
                                    type="number"
                                    className="w-full rounded-xl border-0 py-3 px-4 text-slate-900 shadow-sm ring-1 ring-inset ring-slate-200 focus:ring-2 focus:ring-inset focus:ring-indigo-600 dark:bg-slate-800/50 dark:text-white dark:ring-slate-700/50 sm:text-sm transition-all"
                                    value={entryTest.weightage}
                                    onChange={(e) => setEntryTest({ ...entryTest, weightage: e.target.value })}
                                />
                            </div>
                        </div>
                    </div>

                    {/* Weightage Warning */}
                    {(parseFloat(matric.weightage || 0) + parseFloat(inter.weightage || 0) + parseFloat(entryTest.weightage || 0)) !== 100 && (
                        <div className="mt-8 p-4 text-sm text-rose-600 bg-rose-50 dark:bg-rose-950/30 dark:text-rose-400 rounded-2xl border border-rose-100 dark:border-rose-900/50 animate-pulse">
                            Total weightage must equal 100%. Currently: <span className="font-bold">{(parseFloat(matric.weightage || 0) + parseFloat(inter.weightage || 0) + parseFloat(entryTest.weightage || 0))}%</span>
                        </div>
                    )}
                </div>

                {/* Results Sidebar */}
                <div className="w-full lg:w-80">
                    <div className="glass-card rounded-[2rem] p-8 text-center sticky top-24 border-indigo-500/20 overflow-hidden group">
                        <div className="absolute -top-10 -right-10 w-32 h-32 bg-indigo-500/20 blur-3xl rounded-full group-hover:bg-indigo-500/30 transition-all duration-700"></div>

                        <div className="relative z-10">
                            <div className="flex items-center justify-center h-20 w-20 bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-3xl shadow-lg shadow-indigo-500/30 mb-8 mx-auto rotate-3 group-hover:rotate-0 transition-transform duration-500">
                                <Calculator className="h-10 w-10 text-white" />
                            </div>
                            <h2 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-2">Final Aggregate</h2>
                            <div className="flex items-baseline justify-center gap-1 mb-8">
                                <span className="text-7xl font-black tracking-tighter text-slate-900 dark:text-white">{aggregate}</span>
                                <span className="text-2xl text-indigo-500 font-bold">%</span>
                            </div>

                            <div className="text-left space-y-4">
                                <div className="bg-slate-100/50 dark:bg-slate-800/50 rounded-2xl p-4 border border-white/20">
                                    <div className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">Eligibility</div>
                                    <div className="text-base font-bold text-slate-900 dark:text-white mt-1">
                                        Check Univ. Cutoffs
                                    </div>
                                </div>
                            </div>

                            <button className="mt-10 w-full flex items-center justify-center gap-2 rounded-xl bg-slate-900 dark:bg-white px-6 py-4 text-sm font-bold text-white dark:text-slate-900 hover:scale-105 transition-all shadow-xl group">
                                Save PDF Record <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </ToolLayout>
    );
};

export default AggregateCalculator;
