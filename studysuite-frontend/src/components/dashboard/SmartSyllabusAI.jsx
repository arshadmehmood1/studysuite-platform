import React, { useState } from 'react';
import { useStudyEngine } from '../../context/StudyEngineContext';
import { Lightbulb, CheckCircle2, AlertCircle, RefreshCw, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function SmartSyllabusAI() {
    const { getRecommendations, addXP } = useStudyEngine();
    const recommendations = getRecommendations();
    const navigate = useNavigate();

    const [isRefreshing, setIsRefreshing] = useState(false);

    const handleRefresh = () => {
        setIsRefreshing(true);
        setTimeout(() => {
            setIsRefreshing(false);
            addXP(2, 'Refreshed recommendations');
        }, 800);
    };

    const getIcon = (type) => {
        switch(type) {
            case 'Flashcards': return <RefreshCw size={18} className="text-orange-500" />;
            case 'Attendance': return <AlertCircle size={18} className="text-rose-500" />;
            case 'Course': return <Lightbulb size={18} className="text-emerald-500" />;
            default: return <CheckCircle2 size={18} className="text-indigo-500" />;
        }
    };

    const getRoute = (type) => {
        switch(type) {
            case 'Flashcards': return '/tools/productivity/flashcards';
            case 'Attendance': return '/tools/calculators/attendance';
            case 'Course': return '/tools/course/system';
            default: return '/premium';
        }
    };

    return (
        <div className="bg-[#1E293B] rounded-[2rem] p-6 border border-slate-700 flex flex-col h-full">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h3 className="text-sm font-black text-white uppercase tracking-widest flex items-center gap-2">
                        <Lightbulb size={16} className="text-amber-500" /> Smart Syllabus Suggest
                    </h3>
                    <p className="text-[10px] font-bold text-slate-400 mt-0.5">ALGORITHMIC STUDY SUGGESTIONS</p>
                </div>
                <button 
                    onClick={handleRefresh}
                    className={`p-2 hover:bg-slate-700 rounded-lg transition-all ${isRefreshing ? 'animate-spin' : ''}`}
                >
                    <RefreshCw size={16} className="text-slate-400" />
                </button>
            </div>

            <div className="flex-1 space-y-3">
                {recommendations.length > 0 ? (
                    recommendations.map((rec, i) => (
                        <div 
                            key={i} 
                            onClick={() => navigate(getRoute(rec.type))}
                            className="group flex items-center justify-between p-4 bg-slate-800/50 rounded-2xl border border-slate-700 hover:border-indigo-500/30 hover:bg-indigo-500/10 transition-all cursor-pointer"
                        >
                            <div className="flex items-center gap-4">
                                <div className="h-10 w-10 bg-slate-800 rounded-xl border border-slate-700 flex items-center justify-center p-2 group-hover:scale-110 transition-transform">
                                    {getIcon(rec.type)}
                                </div>
                                <div>
                                    <span className="text-[10px] font-black uppercase text-slate-400 tracking-tighter">{rec.type} &bull; {rec.priority}</span>
                                    <p className="text-sm font-bold text-slate-200 leading-tight">{rec.text}</p>
                                </div>
                            </div>
                            <ChevronRight size={16} className="text-slate-300 group-hover:text-indigo-400 transition-colors" />
                        </div>
                    ))
                ) : (
                    <div className="flex-1 flex flex-col items-center justify-center text-center py-8">
                        <CheckCircle2 size={40} className="text-emerald-400 mb-3 opacity-20" />
                        <p className="text-sm font-bold text-slate-400">All optimized. You're following your syllabus perfectly.</p>
                    </div>
                )}
            </div>

            <button 
                onClick={() => navigate('/tools/productivity/planner')}
                className="mt-6 w-full py-3 bg-slate-900 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-black transition-colors"
            >
                Review Full Planner
            </button>
        </div>
    );
}
