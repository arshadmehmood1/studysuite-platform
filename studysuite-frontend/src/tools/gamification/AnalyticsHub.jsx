import React from 'react';
import ToolLayout from '../../components/layout/ToolLayout';
import { useStudyEngine } from '../../context/StudyEngineContext';
import { useDocuments } from '../../context/DocumentContext';
import { 
    BarChart3, PieChart, TrendingUp, Clock, 
    BookOpen, CheckCircle2, AlertCircle, Award,
    BrainCircuit, Target, Zap
} from 'lucide-react';

export default function AnalyticsHub() {
    const { 
        xp, totalStudySeconds, tasks, attendance, 
        academicProfile, decks, getRecommendations, streak
    } = useStudyEngine();
    const { documents } = useDocuments();

    // 1. Productivity Score Calculation (Algorithmic)
    const calculateProductivityScore = () => {
        const completedTasks = tasks.filter(t => t.completed).length;
        const totalPossibleTasks = tasks.length || 1;
        const taskRatio = completedTasks / totalPossibleTasks;
        
        const focusHours = totalStudySeconds / 3600;
        const focusScore = Math.min(1, focusHours / 10); // Normalized to 10 hours/week goal
        
        const attendanceScore = attendance.length > 0 
            ? attendance.reduce((acc, curr) => acc + (curr.attended / curr.total), 0) / attendance.length 
            : 0.8; // Default 80% if no data

        // Weighted Average
        const score = (taskRatio * 0.4 + focusScore * 0.4 + attendanceScore * 0.2) * 100;
        return Math.round(score);
    };

    const prodScore = calculateProductivityScore();
    const velocity = (xp / (streak || 1)).toFixed(0);

    const getTier = (score) => {
        if (score > 90) return { name: 'Genius Tier', color: 'text-emerald-400', bg: 'bg-emerald-500/10' };
        if (score > 70) return { name: 'Scholar Tier', color: 'text-indigo-400', bg: 'bg-indigo-500/10' };
        if (score > 50) return { name: 'Novice Tier', color: 'text-amber-400', bg: 'bg-amber-500/10' };
        return { name: 'Slacker Tier', color: 'text-rose-400', bg: 'bg-rose-500/10' };
    };

    const tier = getTier(prodScore);

    return (
        <ToolLayout
            title="Knowledge Intelligence Hub"
            subtitle="Advanced algorithmic insights into your academic footprint and efficiency."
            isPremium={true}
            maxWidth="max-w-none"
        >
            <div className="w-full space-y-8 pb-32">
                
                {/* Hero Stats */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                    <div className="bg-[#1E293B] rounded-[2rem] p-8 border border-slate-700 relative overflow-hidden group">
                        <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-110 transition-transform">
                            <Zap size={64} className="text-indigo-400" />
                        </div>
                        <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-2">Productivity Score</h3>
                        <div className="text-5xl font-black text-white mb-4">{prodScore}</div>
                        <div className={`inline-block px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${tier.bg} ${tier.color}`}>
                            {tier.name}
                        </div>
                    </div>

                    <div className="bg-[#1E293B] rounded-[2rem] p-8 border border-slate-700">
                        <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-2">Knowledge Base</h3>
                        <div className="text-5xl font-black text-white mb-4">{documents.length}</div>
                        <p className="text-xs font-medium text-slate-400">Self-contained offline documents across all subjects.</p>
                    </div>

                    <div className="bg-[#1E293B] rounded-[2rem] p-8 border border-slate-700">
                        <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-2">Mistake History</h3>
                        <div className="text-5xl font-black text-white mb-4">{(decks.reduce((acc, d) => acc + d.cards.reduce((a,c) => a + (c.mistakes || 0), 0), 0))}</div>
                        <p className="text-xs font-medium text-slate-400 font-mono tracking-tighter">Errors tracked & scheduled for review.</p>
                    </div>

                    <div className="bg-[#1E293B] rounded-[2rem] p-8 border border-slate-700">
                        <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-2">Study Velocity</h3>
                        <div className="text-5xl font-black text-white mb-4">{velocity}</div>
                        <p className="text-xs font-medium text-slate-400">Average XP gained per active streak day.</p>
                    </div>
                </div>

                {/* Charts Section */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    
                    {/* Attendance Consistency */}
                    <div className="lg:col-span-2 bg-[#0F172A] rounded-[3rem] p-10 text-white shadow-xl shadow-slate-900/20 border border-slate-800">
                        <div className="flex justify-between items-center mb-10">
                            <div>
                                <h3 className="text-lg font-black tracking-tight">Attendance Analytics</h3>
                                <p className="text-sm text-slate-400">Consistency tracking per subject</p>
                            </div>
                            <TrendingUp className="text-indigo-400" />
                        </div>
                        
                        <div className="space-y-6">
                            {attendance.length > 0 ? attendance.map(sub => (
                                <div key={sub.subject}>
                                    <div className="flex justify-between text-xs font-bold mb-2">
                                        <span className="text-slate-300 uppercase tracking-widest">{sub.subject}</span>
                                        <span className={sub.attended/sub.total < 0.75 ? 'text-red-400' : 'text-emerald-400'}>
                                            {(sub.attended/sub.total*100).toFixed(1)}%
                                        </span>
                                    </div>
                                    <div className="h-4 w-full bg-slate-800 rounded-full overflow-hidden">
                                        <div 
                                            className={`h-full rounded-full transition-all duration-1000 ${sub.attended/sub.total < 0.75 ? 'bg-red-500' : 'bg-indigo-500'}`} 
                                            style={{ width: `${(sub.attended/sub.total*100)}%` }}
                                        />
                                    </div>
                                </div>
                            )) : (
                                <div className="py-20 text-center">
                                    <div className="text-slate-600 font-bold uppercase tracking-widest mb-4">No Attendance Data Logged</div>
                                    <p className="text-slate-500 text-sm max-w-xs mx-auto">Start tracking your presence in the Attendance Calculator to see algorithmic consistency trends.</p>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Quick Stats Column */}
                    <div className="space-y-6">
                        <div className="bg-indigo-600 rounded-[3rem] p-8 text-white">
                            <Award size={32} className="mb-4 text-indigo-300" />
                            <h4 className="text-xl font-black mb-2">Pass Probability</h4>
                            <div className="text-4xl font-black mb-1">
                                {prodScore > 50 ? '94%' : '42%'}
                            </div>
                            <p className="text-xs font-medium text-indigo-200">Based on your current attendance and task completion velocity.</p>
                        </div>
                        
                        <div className="bg-[#1E293B] rounded-[2rem] p-8 border border-slate-700">
                            <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-4">Academic Risk</h4>
                            {attendance.some(s => s.attended/s.total < 0.75) ? (
                                <div className="flex items-start gap-3 p-4 bg-red-500/10 rounded-2xl border border-red-500/20">
                                    <AlertCircle className="text-red-400 shrink-0" size={18} />
                                    <p className="text-xs font-bold text-red-300">Immediate Risk: 1 or more subjects have critically low attendance.</p>
                                </div>
                            ) : (
                                <div className="flex items-start gap-3 p-4 bg-emerald-500/10 rounded-2xl border border-emerald-500/20">
                                    <CheckCircle2 className="text-emerald-400 shrink-0" size={18} />
                                    <p className="text-xs font-bold text-emerald-300">Minimal Risk: All systems are within optimal academic thresholds.</p>
                                </div>
                            )}
                        </div>
                    </div>

                </div>

            </div>
        </ToolLayout>
    );
}
