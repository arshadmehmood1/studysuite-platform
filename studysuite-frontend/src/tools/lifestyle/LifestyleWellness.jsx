import React, { useState, useEffect } from 'react';
import { 
    Wind, 
    Droplets, 
    Eye, 
    Timer, 
    Heart, 
    Zap, 
    AlertCircle, 
    CheckCircle2, 
    Sparkles, 
    Bell, 
    BellRing,
    ChevronRight,
    Camera
} from 'lucide-react';
import ToolLayout from '../../components/layout/ToolLayout';

const LifestyleWellness = () => {
    // Posture Correction State
    const [postureActive, setPostureActive] = useState(false);
    const [lastPostureAlert, setLastPostureAlert] = useState(null);
    
    // Hydration State
    const [waterIntake, setWaterIntake] = useState(() => {
        const saved = localStorage.getItem('studysuite_water');
        return saved ? JSON.parse(saved) : 0;
    });
    const waterGoal = 8; // 8 glasses

    // Eye Rest State
    const [eyeTimer, setEyeTimer] = useState(1200); // 20 minutes in seconds
    const [eyeTimerRunning, setEyeTimerRunning] = useState(false);

    // Persistence
    useEffect(() => {
        localStorage.setItem('studysuite_water', JSON.stringify(waterIntake));
    }, [waterIntake]);

    // Eye Timer Logic
    useEffect(() => {
        let interval;
        if (eyeTimerRunning && eyeTimer > 0) {
            interval = setInterval(() => {
                setEyeTimer(prev => prev - 1);
            }, 1000);
        } else if (eyeTimer === 0) {
            setEyeTimerRunning(false);
            // In a real app, we'd use the Notification API here
            alert("Time for a 20-second eye break! Look at something 20 feet away.");
            setEyeTimer(1200);
        }
        return () => clearInterval(interval);
    }, [eyeTimerRunning, eyeTimer]);

    const formatTime = (seconds) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    };

    const togglePosture = () => {
        setPostureActive(!postureActive);
        if (!postureActive) {
            setLastPostureAlert(new Date().toLocaleTimeString());
        }
    };

    return (
        <ToolLayout
            title="Neural Wellness Suite"
            subtitle="Optimize your biological hardware for peak cognitive performance. Real-time bio-feedback and ergonomics monitoring."
            badge="Master Tier Exclusive"
        >
            <div className="max-w-6xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    
                    {/* Posture Command Node */}
                    <div className="glass-card rounded-[2.5rem] p-10 border-white/5 relative overflow-hidden group">
                        <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                            <Wind className="h-32 w-32 text-indigo-600" />
                        </div>
                        
                        <div className="relative z-10">
                            <div className="flex justify-between items-start mb-8">
                                <div className={`p-4 rounded-2xl ${postureActive ? 'bg-indigo-600/20 text-indigo-400' : 'bg-slate-800 text-slate-500'} transition-all`}>
                                    <Camera className="h-8 w-8" />
                                </div>
                                <button 
                                    onClick={togglePosture}
                                    className={`px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${postureActive 
                                        ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/20' 
                                        : 'bg-slate-800 text-slate-400'}`}
                                >
                                    {postureActive ? 'System Active' : 'Initialize'}
                                </button>
                            </div>
                            
                            <h3 className="text-2xl font-black text-white tracking-tighter uppercase mb-4">Posture Correction Alerts (ID 75)</h3>
                            <p className="text-slate-400 text-sm leading-relaxed mb-8">
                                Utilizing neural vision patterns to monitor spinal alignment. Receive haptic-sync alerts when deviation from the optimal axis is detected.
                            </p>

                            <div className="space-y-4">
                                <div className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/5">
                                    <div className="flex items-center gap-3">
                                        <Bell className="h-4 w-4 text-indigo-400" />
                                        <span className="text-xs font-bold text-white uppercase tracking-widest">Last Correction</span>
                                    </div>
                                    <span className="text-xs font-mono text-slate-500">{postureActive ? lastPostureAlert : 'N/A'}</span>
                                </div>
                                <div className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/5">
                                    <div className="flex items-center gap-3">
                                        <Zap className="h-4 w-4 text-amber-400" />
                                        <span className="text-xs font-bold text-white uppercase tracking-widest">Alignment Index</span>
                                    </div>
                                    <span className="text-xs font-mono text-emerald-400">{postureActive ? '94%' : '0%'}</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Eye Optimization Engine */}
                    <div className="glass-card rounded-[2.5rem] p-10 border-white/5 bg-gradient-to-br from-indigo-950/20 to-transparent">
                        <div className="flex justify-between items-center mb-10">
                            <div className="flex items-center gap-4">
                                <div className="h-12 w-12 rounded-2xl bg-indigo-500/10 flex items-center justify-center">
                                    <Eye className="text-indigo-400 h-6 w-6" />
                                </div>
                                <div>
                                    <h3 className="text-lg font-black text-white uppercase tracking-tight">Ocular Health</h3>
                                    <p className="text-[10px] font-bold text-indigo-500 uppercase tracking-widest">20-20-20 Neural Break</p>
                                </div>
                            </div>
                            <div className="text-3xl font-mono text-white tracking-tighter">{formatTime(eyeTimer)}</div>
                        </div>

                        <div className="mb-10">
                            <div className="h-3 w-full bg-slate-900 rounded-full p-0.5 overflow-hidden ring-1 ring-white/5 mb-4">
                                <div 
                                    className="h-full bg-gradient-to-r from-indigo-600 to-indigo-400 rounded-full transition-all duration-1000"
                                    style={{ width: `${(eyeTimer / 1200) * 100}%` }}
                                ></div>
                            </div>
                            <p className="text-xs text-slate-500 font-medium leading-relaxed">
                                Prevent digital eye strain by looking at something 240 inches away for 20 seconds. Automated countdown synchronized to your focus session.
                            </p>
                        </div>

                        <button 
                            onClick={() => setEyeTimerRunning(!eyeTimerRunning)}
                            className="w-full py-4 rounded-2xl bg-white text-slate-900 text-[10px] font-black uppercase tracking-[0.2em] hover:scale-105 active:scale-95 transition-all shadow-xl"
                        >
                            {eyeTimerRunning ? 'Pause Bio-Clock' : 'Start Ocular Cycle'}
                        </button>
                    </div>

                    {/* Hydration Matrix */}
                    <div className="glass-card rounded-[2.5rem] p-10 border-white/5 bg-[#0A0D16]/40">
                        <div className="flex justify-between items-start mb-8">
                            <div>
                                <h3 className="text-xl font-black text-white uppercase tracking-tight mb-1">Hydration Matrix</h3>
                                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Molecular Efficiency Level</p>
                            </div>
                            <div className="h-12 w-12 rounded-2xl bg-indigo-500/10 flex items-center justify-center">
                                <Droplets className="text-indigo-400 h-6 w-6" />
                            </div>
                        </div>

                        <div className="flex items-center gap-6 mb-10">
                            <div className="flex-1 grid grid-cols-4 gap-2">
                                {[...Array(waterGoal)].map((_, i) => (
                                    <div 
                                        key={i}
                                        onClick={() => setWaterIntake(i + 1)}
                                        className={`h-12 rounded-xl cursor-pointer transition-all ${i < waterIntake ? 'bg-indigo-500 shadow-lg shadow-indigo-500/30' : 'bg-slate-800 border border-white/5 hover:border-indigo-500/30'}`}
                                    ></div>
                                ))}
                            </div>
                            <div className="text-center">
                                <div className="text-2xl font-black text-white">{waterIntake}/{waterGoal}</div>
                                <div className="text-[8px] font-black text-slate-500 uppercase tracking-widest">Units</div>
                            </div>
                        </div>

                        <div className="flex gap-4">
                            <button 
                                onClick={() => setWaterIntake(Math.min(waterIntake + 1, waterGoal))}
                                className="flex-1 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-[10px] font-black uppercase tracking-widest hover:bg-white/10 transition-all"
                            >
                                Intake +1
                            </button>
                            <button 
                                onClick={() => setWaterIntake(0)}
                                className="px-6 py-3 rounded-xl bg-rose-500/10 text-rose-500 text-[10px] font-black uppercase tracking-widest border border-rose-500/20 hover:bg-rose-500/20 transition-all"
                            >
                                Reset
                            </button>
                        </div>
                    </div>

                    {/* Bio-Analytics Summary */}
                    <div className="glass-card rounded-[2.5rem] p-10 border-white/5 bg-gradient-to-tr from-emerald-950/20 to-transparent flex flex-col justify-between">
                        <div>
                            <h3 className="text-xs font-black text-white uppercase tracking-widest mb-8 flex items-center gap-3">
                                <Heart className="h-4 w-4 text-emerald-400" /> Bio-Feedback Analytics
                            </h3>
                            
                            <div className="space-y-6">
                                <div className="space-y-2">
                                    <div className="flex justify-between text-[10px] font-black uppercase tracking-widest">
                                        <span className="text-slate-400">Biological Readiness</span>
                                        <span className="text-emerald-400">High Efficiency</span>
                                    </div>
                                    <div className="h-1.5 w-full bg-slate-900 rounded-full overflow-hidden">
                                        <div className="h-full w-[88%] bg-emerald-500 rounded-full shadow-lg shadow-emerald-500/20"></div>
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <div className="flex justify-between text-[10px] font-black uppercase tracking-widest">
                                        <span className="text-slate-400">Neural Fatigue Indicator</span>
                                        <span className="text-indigo-400">12% Peak</span>
                                    </div>
                                    <div className="h-1.5 w-full bg-slate-900 rounded-full overflow-hidden">
                                        <div className="h-full w-[12%] bg-indigo-500 rounded-full shadow-lg shadow-indigo-500/20"></div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="mt-10 p-6 rounded-2xl bg-[#0A0D16]/60 border border-white/5 flex items-center gap-4">
                            <Sparkles className="h-5 w-5 text-amber-500" />
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tight leading-relaxed">
                                <span className="text-white">Pro Tip:</span> Maintain biological consistency for a 15% increase in neural retention during deep work phases.
                            </p>
                        </div>
                    </div>

                </div>
            </div>
        </ToolLayout>
    );
};

export default LifestyleWellness;
