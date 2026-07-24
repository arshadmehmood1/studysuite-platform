import React, { useState } from 'react';
import ToolLayout from '../../components/layout/ToolLayout';
import { useStudyEngine } from '../../context/StudyEngineContext';
import { Target, TrendingUp, Award, HelpCircle } from 'lucide-react';

const MarksPredictor = () => {
    const { addXP } = useStudyEngine();
    const [currentMarks, setCurrentMarks] = useState('');
    const [totalPossibleSoFar, setTotalPossibleSoFar] = useState('');
    const [targetGrade, setTargetGrade] = useState('80');
    const [finalWeight, setFinalWeight] = useState('40');

    // Calculation logic
    const calculateRequired = () => {
        const current = parseFloat(currentMarks) || 0;
        const totalSoFar = parseFloat(totalPossibleSoFar) || 0;
        const target = parseFloat(targetGrade) || 80;
        const weight = parseFloat(finalWeight) || 40;

        if (totalSoFar === 0) return null;

        // Current weight = 100 - finalWeight
        const currentWeight = 100 - weight;
        const currentContribution = (current / totalSoFar) * currentWeight;
        
        // Required from Final = (Target - CurrentContribution) / Weight * 100
        const requiredFromFinal = ((target - currentContribution) / weight) * 100;

        return requiredFromFinal.toFixed(1);
    };

    const required = calculateRequired();

    return (
        <ToolLayout
            title="Syllabus Marks Predictor"
            subtitle="Calculate exactly what you need to score in your finals to hit your target grade."
            badge="Exam Prep"
        >
            <div className="flex flex-col lg:flex-row gap-8 pb-20">
                <div className="flex-1 glass-card rounded-[3rem] p-8 sm:p-12">
                    <div className="grid md:grid-cols-2 gap-8">
                        <div className="space-y-6">
                            <div>
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2">Marks Obtained</label>
                                <input 
                                    type="number"
                                    placeholder="e.g. 45"
                                    className="w-full bg-slate-50 border-0 rounded-2xl py-4 px-6 text-xl font-bold ring-1 ring-slate-200 focus:ring-2 focus:ring-indigo-500"
                                    value={currentMarks}
                                    onChange={(e) => setCurrentMarks(e.target.value)}
                                />
                            </div>
                            <div>
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2">Total Marks Possible So Far</label>
                                <input 
                                    type="number"
                                    placeholder="e.g. 60"
                                    className="w-full bg-slate-50 border-0 rounded-2xl py-4 px-6 text-xl font-bold ring-1 ring-slate-200 focus:ring-2 focus:ring-indigo-500"
                                    value={totalPossibleSoFar}
                                    onChange={(e) => setTotalPossibleSoFar(e.target.value)}
                                />
                            </div>
                        </div>

                        <div className="space-y-6">
                            <div>
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2">Target Grade (%)</label>
                                <input 
                                    type="number"
                                    placeholder="e.g. 85"
                                    className="w-full bg-slate-50 border-0 rounded-2xl py-4 px-6 text-xl font-bold ring-1 ring-slate-200 focus:ring-2 focus:ring-indigo-500"
                                    value={targetGrade}
                                    onChange={(e) => setTargetGrade(e.target.value)}
                                />
                            </div>
                            <div>
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2">Final Exam Weight (%)</label>
                                <input 
                                    type="number"
                                    placeholder="e.g. 40"
                                    className="w-full bg-slate-50 border-0 rounded-2xl py-4 px-6 text-xl font-bold ring-1 ring-slate-200 focus:ring-2 focus:ring-indigo-500"
                                    value={finalWeight}
                                    onChange={(e) => setFinalWeight(e.target.value)}
                                />
                            </div>
                        </div>
                    </div>

                    <div className="mt-12 p-6 bg-indigo-50 rounded-3xl border border-indigo-100 flex items-start gap-4">
                        <HelpCircle className="text-indigo-400 mt-1" size={20} />
                        <div>
                            <h4 className="font-bold text-indigo-900 mb-1">How it works</h4>
                            <p className="text-sm text-indigo-700/70 leading-relaxed font-medium">We subtract your current weighted contribution from your target percentage and divide by the final exam's weight to tell you your target raw score.</p>
                        </div>
                    </div>
                </div>

                <div className="w-full lg:w-96 text-center">
                    <div className="bg-slate-900 rounded-[3rem] p-10 text-white shadow-2xl relative overflow-hidden group">
                        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-primary-600/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                        
                        <div className="relative z-10">
                            <Target className="mx-auto mb-6 text-indigo-400" size={48} />
                            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-[0.2em] mb-4">Required Score</h3>
                            
                            {required ? (
                                <>
                                    <div className="text-7xl font-black mb-4 tracking-tighter">
                                        {required}<span className="text-2xl text-indigo-400">%</span>
                                    </div>
                                    <p className="text-sm font-medium text-slate-400 mb-10 px-4">
                                        You need a {required}% in your final exam to reach a total of {targetGrade}%.
                                    </p>
                                    
                                    <div className={`py-3 px-6 rounded-2xl font-black text-xs uppercase tracking-widest ${parseFloat(required) > 100 ? 'bg-rose-500/20 text-rose-400' : 'bg-emerald-500/20 text-emerald-400'}`}>
                                        {parseFloat(required) > 100 ? 'Statistically Impossible' : parseFloat(required) > 90 ? 'Critical Focus Required' : 'Achievable Goal'}
                                    </div>
                                </>
                            ) : (
                                <div className="py-20 text-slate-500 italic font-bold">Awaiting Data...</div>
                            )}
                        </div>
                    </div>

                    <div className="mt-6 bg-white rounded-[2rem] p-6 border border-slate-100 shadow-sm flex items-center gap-4">
                        <TrendingUp className="text-emerald-500" />
                        <div className="text-left">
                            <p className="text-xs font-bold text-slate-400 uppercase">Projection</p>
                            <p className="font-bold text-slate-800">Dynamic Score Estimation</p>
                        </div>
                    </div>
                </div>
            </div>
        </ToolLayout>
    );
};

export default MarksPredictor;
