import React, { useState, useEffect } from 'react';
import { Lock, Unlock, Wind, AlertTriangle, ShieldAlert } from 'lucide-react';
import { useStudyEngine } from '../../context/StudyEngineContext';

/**
 * ZenLock Component
 * Renders completely independently of layout to take over entire `100vh 100vw`.
 */
export default function ZenLock() {
    const { addXP, tasks } = useStudyEngine();
    
    const [isLocked, setIsLocked] = useState(false);
    const [minutes, setMinutes] = useState(25);
    const [timeRemaining, setTimeRemaining] = useState(0);

    const pendingTasks = tasks.filter(t => !t.completed);
    const primaryTask = pendingTasks.length > 0 ? pendingTasks[0] : null;

    useEffect(() => {
        let interval;
        if (isLocked && timeRemaining > 0) {
            interval = setInterval(() => setTimeRemaining(prev => prev - 1), 1000);
        } else if (isLocked && timeRemaining === 0) {
            handleComplete();
        }
        return () => clearInterval(interval);
    }, [isLocked, timeRemaining]);

    const handleStartLock = () => {
        if (minutes < 1 || minutes > 180) return alert('Set between 1 and 180 minutes.');
        // Engage CSS full screen takeover
        if (document.documentElement.requestFullscreen) {
            document.documentElement.requestFullscreen().catch((e) => console.log('Fullscreen rejected by browser.'));
        }
        setTimeRemaining(minutes * 60);
        setIsLocked(true);
    };

    const handleComplete = () => {
        setIsLocked(false);
        addXP(minutes * 10, 'Completed Zen Lock Focus Session');
        if (document.exitFullscreen) {
            document.exitFullscreen().catch(e=>console.log(e));
        }
    };

    const handleAbort = () => {
        const confirm = window.confirm("ABORT PROTOCOL: Leaving early will penalize 50 XP. Are you sure you want to break focus?");
        if (confirm) {
            addXP(-50, 'Broken Zen Lock Penalty');
            setIsLocked(false);
            if (document.exitFullscreen) {
                document.exitFullscreen().catch(e=>console.log(e));
            }
        }
    };

    const formatTime = (secs) => {
        const m = Math.floor(secs / 60);
        const s = secs % 60;
        return `${m}:${s < 10 ? '0' : ''}${s}`;
    };

    if (isLocked) {
        return (
            <div className="fixed inset-0 z-[9999] bg-black flex flex-col items-center justify-center text-slate-300 font-mono tracking-widest overscroll-none select-none">
                <div className="absolute top-10 left-10 flex items-center gap-3 text-red-500/50">
                    <ShieldAlert size={20} /> INTERFACE MUTED
                </div>

                <Wind size={64} className="text-slate-600 mb-12 animate-pulse" />
                
                <h1 className="text-8xl md:text-[150px] font-black text-white mb-8 tracking-tighter">
                    {formatTime(timeRemaining)}
                </h1>

                {primaryTask && (
                    <div className="text-center p-6 border border-slate-800 bg-slate-900/50 rounded-2xl max-w-lg">
                        <p className="text-xs text-emerald-500 font-bold mb-2">PRIMARY OBJECTIVE</p>
                        <p className="text-lg font-bold text-white">{primaryTask.title}</p>
                    </div>
                )}

                <button 
                    onClick={handleAbort}
                    className="absolute bottom-10 px-8 py-3 bg-red-900/20 text-red-500 font-bold text-xs hover:bg-red-500 hover:text-white transition-colors border border-red-500/50 rounded"
                >
                    EMERGENCY ABORT 
                </button>
            </div>
        );
    }

    return (
        <div className="flex-1 bg-slate-50 min-h-screen py-20 px-4 flex flex-col items-center justify-center">
            
            <a href="/premium" className="absolute top-8 left-8 text-sm font-bold text-slate-500 hover:text-indigo-500 flex items-center gap-2">
                &larr; Back to Dashboard
            </a>

            <div className="text-center mb-12 max-w-2xl">
                <div className="mx-auto w-20 h-20 bg-slate-900 text-white rounded-[2rem] flex items-center justify-center shadow-xl shadow-slate-900/20 mb-6 rotate-3">
                    <Lock size={32} />
                </div>
                <h1 className="text-5xl font-black text-slate-800 tracking-tighter mb-4">Zen Lock Protocol</h1>
                <p className="text-lg font-medium text-slate-500">Aggressive distraction blocking. Engages full-screen mode, mutes the OS dashboard, and penalizes your XP if you exit early.</p>
            </div>

            <div className="bg-white p-10 rounded-[3rem] shadow-xl shadow-slate-200 border-2 border-slate-100 max-w-md w-full ring-4 ring-white relative overflow-hidden">
                <div className="absolute top-0 w-full h-2 bg-gradient-to-r from-red-500 via-yellow-500 to-indigo-500 left-0"></div>

                <div className="mb-8 relative">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-4 text-center">Lock Duration (Minutes)</label>
                    <input 
                        type="number"
                        min="1" max="180"
                        value={minutes}
                        onChange={(e) => setMinutes(parseInt(e.target.value) || 0)}
                        className="w-full text-center text-6xl font-black text-slate-800 outline-none border-b-4 border-slate-100 focus:border-slate-900 pb-2 transition-colors bg-transparent"
                    />
                </div>

                {primaryTask && (
                    <div className="mb-8 p-4 bg-slate-50 rounded-2xl border border-slate-200">
                        <p className="text-[10px] font-bold text-slate-400 mb-1">CURRENT PRIORITY TASK</p>
                        <p className="text-sm font-bold text-slate-700 truncate">{primaryTask.title}</p>
                    </div>
                )}

                <button 
                    onClick={handleStartLock}
                    className="w-full py-5 bg-slate-900 hover:bg-black text-white text-lg font-black tracking-widest uppercase rounded-2xl shadow-xl shadow-slate-900/30 transition-transform active:scale-95 flex items-center justify-center gap-3"
                >
                    <Lock size={20} /> Engage Lock
                </button>
            </div>
            
            <p className="mt-8 text-xs font-bold text-slate-400 flex items-center gap-2">
                <AlertTriangle size={14} className="text-amber-500" /> Quitting early incurs an immediate -50 XP penalty.
            </p>
        </div>
    );
}
