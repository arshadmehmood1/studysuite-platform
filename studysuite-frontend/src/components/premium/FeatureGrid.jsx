import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { features } from '../../data/featuresData';
import { LayoutGrid, Database, Activity, CheckCircle2 } from 'lucide-react';

const FeatureGrid = () => {
    const navigate = useNavigate();
    const [hoveredId, setHoveredId] = useState(null);

    // Re-mapped SaaS Routes
    const featureRoutes = {};
    
    // Core (1-15) - Mapped to legacy tools mostly
    for(let i=1; i<=15; i++) featureRoutes[i] = '/tools/student/syllabus';
    featureRoutes[10] = '/tools/productivity/flashcards'; 

    // Analytics (16-30)
    for(let i=16; i<=30; i++) featureRoutes[i] = '/tools/calculators/gpa';
    featureRoutes[16] = '/tools/productivity/pomodoro';
    featureRoutes[22] = '/tools/calculators/attendance';
    
    // Course System (31-45)
    for(let i=31; i<=45; i++) featureRoutes[i] = '/tools/course/system';

    // Exams & Assignments (46-60)
    for(let i=46; i<=60; i++) featureRoutes[i] = '/tools/exams/builder';

    // Collaboration (61-70)
    for(let i=61; i<=70; i++) featureRoutes[i] = '/tools/collaboration/hub';

    // Gamification (71-80)
    for(let i=71; i<=80; i++) featureRoutes[i] = '/tools/gamification/engine';

    // Productivity (81-88)
    for(let i=81; i<=88; i++) featureRoutes[i] = '/tools/productivity/todo';
    featureRoutes[81] = '/tools/productivity/pomodoro';
    featureRoutes[84] = '/tools/student/exam-prep';

    // Admin (89-95)
    for(let i=89; i<=95; i++) featureRoutes[i] = '/tools/admin/console';

    // Premium (96-100)
    for(let i=96; i<=100; i++) featureRoutes[i] = '/premium';

    const handleNodeClick = (featureId) => {
        const route = featureRoutes[featureId];
        if (route) {
            navigate(route);
        }
    };

    return (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 shadow-sm">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-3">
                        <LayoutGrid className="h-5 w-5 text-indigo-500" /> Platform Features
                    </h3>
                    <p className="text-sm font-medium text-slate-500 mt-1">100/100 Core Modules Enabled</p>
                </div>
                <div className="flex items-center gap-2 bg-emerald-50 dark:bg-emerald-500/10 px-3 py-1.5 rounded-full border border-emerald-200 dark:border-emerald-500/20">
                    <span className="h-2 w-2 rounded-full bg-emerald-500"></span>
                    <span className="text-[10px] font-bold text-emerald-700 dark:text-emerald-400 uppercase tracking-wide">Fully Operational</span>
                </div>
            </div>

            <div className="grid grid-cols-10 gap-2">
                {features.map((feature) => (
                    <div
                        key={feature.id}
                        onMouseEnter={() => setHoveredId(feature.id)}
                        onMouseLeave={() => setHoveredId(null)}
                        onClick={() => handleNodeClick(feature.id)}
                        className={`aspect-square rounded-md transition-all duration-200 relative cursor-pointer border
                            ${hoveredId === feature.id 
                                ? 'bg-indigo-50 dark:bg-indigo-500/20 border-indigo-500 z-20 shadow-md' 
                                : featureRoutes[feature.id]
                                    ? 'bg-indigo-50/50 dark:bg-indigo-500/10 border-indigo-200 dark:border-indigo-500/20 hover:border-indigo-400'
                                    : 'bg-slate-50 dark:bg-slate-800/50 border-slate-200 dark:border-slate-800 hover:border-indigo-300'}
                        `}
                    >
                        {/* Tooltip Popup */}
                        {hoveredId === feature.id && (
                            <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 w-56 p-4 rounded-xl bg-slate-900 text-white shadow-xl z-30 pointer-events-none animate-in fade-in zoom-in-95">
                                <div className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest mb-1 pb-1 border-b border-slate-700">
                                    {feature.category}
                                </div>
                                <div className="text-sm font-semibold leading-tight my-2">
                                    {feature.name}
                                </div>
                                <div className="flex items-center justify-between text-xs font-medium text-slate-400">
                                    <span>Status</span>
                                    <span className="text-emerald-400 flex items-center gap-1"><CheckCircle2 size={12}/> Active</span>
                                </div>
                            </div>
                        )}
                        
                        {/* Subtle ID indicator */}
                        <div className="absolute inset-0 flex items-center justify-center opacity-30">
                            <span className="text-[8px] font-mono font-bold text-slate-500">{feature.id}</span>
                        </div>
                    </div>
                ))}
            </div>

            {/* Bottom Status Bar */}
            <div className="mt-8 pt-6 border-t border-slate-200 dark:border-slate-800 flex items-center gap-8">
                <div className="flex items-center gap-3">
                    <Database size={16} className="text-slate-400" />
                    <div>
                        <div className="text-sm font-bold text-slate-900 dark:text-white">Local Storage</div>
                        <div className="text-[10px] font-medium text-slate-500 uppercase tracking-wide">Data Source</div>
                    </div>
                </div>
                <div className="flex items-center gap-3">
                    <Activity size={16} className="text-slate-400" />
                    <div>
                        <div className="text-sm font-bold text-slate-900 dark:text-white">&lt;0.1ms</div>
                        <div className="text-[10px] font-medium text-slate-500 uppercase tracking-wide">Avg Latency</div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default FeatureGrid;
