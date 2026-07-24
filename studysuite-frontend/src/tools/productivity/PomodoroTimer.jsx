import React, { useState, useEffect, useCallback } from 'react';
import { Play, Pause, RotateCcw, Settings, CheckCircle2, Sparkles, Coffee, Brain } from 'lucide-react';
import ToolLayout from '../../components/layout/ToolLayout';

const PomodoroTimer = () => {
    const [timeLeft, setTimeLeft] = useState(25 * 60);
    const [isActive, setIsActive] = useState(false);
    const [mode, setMode] = useState('pomodoro'); // pomodoro, shortBreak, longBreak
    const [sessionsCompleted, setSessionsCompleted] = useState(0);

    const switchMode = useCallback((newMode) => {
        setMode(newMode);
        setIsActive(false);
        if (newMode === 'pomodoro') setTimeLeft(25 * 60);
        else if (newMode === 'shortBreak') setTimeLeft(5 * 60);
        else if (newMode === 'longBreak') setTimeLeft(15 * 60);
    }, []);

    useEffect(() => {
        let interval = null;
        if (isActive && timeLeft > 0) {
            interval = setInterval(() => {
                setTimeLeft((time) => time - 1);
            }, 1000);
        } else if (timeLeft === 0 && isActive) {
            setIsActive(false);
            if (mode === 'pomodoro') {
                setSessionsCompleted(s => s + 1);
                if ((sessionsCompleted + 1) % 4 === 0) {
                    switchMode('longBreak');
                } else {
                    switchMode('shortBreak');
                }
            } else {
                switchMode('pomodoro');
            }
        }
        return () => clearInterval(interval);
    }, [isActive, timeLeft, mode, sessionsCompleted, switchMode]);

    const toggleTimer = () => {
        setIsActive(!isActive);
    };

    const resetTimer = () => {
        setIsActive(false);
        switchMode(mode);
    };

    const formatTime = (seconds) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    };

    return (
        <ToolLayout
            title="Focus Flow Pomodoro"
            subtitle="Harness the science of deep work. Eliminate distractions and optimize your focus-to-rest ratio."
            badge="Cognitive Performance"
        >
            <div className="max-w-2xl mx-auto">
                <div className={`relative glass-card rounded-[3rem] p-10 sm:p-16 transition-all duration-700 overflow-hidden group ${isActive ? 'scale-[1.02]' : 'scale-100'
                    }`}>
                    {/* Mode Specific Accents */}
                    <div className={`absolute top-0 right-0 w-64 h-64 blur-3xl rounded-full opacity-20 -mr-20 -mt-20 transition-colors duration-1000 ${mode === 'pomodoro' ? 'bg-rose-500' : mode === 'shortBreak' ? 'bg-emerald-500' : 'bg-indigo-500'
                        }`}></div>

                    <div className="relative z-10">
                        {/* Mode Selector */}
                        <div className="flex justify-center gap-2 mb-16 bg-slate-100 dark:bg-slate-800/80 p-2 rounded-2xl backdrop-blur-md max-w-sm mx-auto">
                            <button
                                onClick={() => switchMode('pomodoro')}
                                className={`flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${mode === 'pomodoro'
                                        ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-xl'
                                        : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-200'
                                    }`}
                            >
                                <Brain className="h-4 w-4" /> Focus
                            </button>
                            <button
                                onClick={() => switchMode('shortBreak')}
                                className={`flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${mode === 'shortBreak'
                                        ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-xl'
                                        : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-200'
                                    }`}
                            >
                                <Coffee className="h-4 w-4" /> Reset
                            </button>
                            <button
                                onClick={() => switchMode('longBreak')}
                                className={`flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${mode === 'longBreak'
                                        ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-xl'
                                        : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-200'
                                    }`}
                            >
                                <Sparkles className="h-4 w-4" /> Long
                            </button>
                        </div>

                        {/* Timer Display */}
                        <div className="text-center mb-16">
                            <div className={`text-[8rem] sm:text-[10rem] font-black tracking-tighter transition-all duration-700 tabular-nums ${isActive
                                    ? 'text-indigo-600 drop-shadow-[0_0_50px_rgba(99,102,241,0.3)]'
                                    : 'text-slate-900 dark:text-white'
                                }`}>
                                {formatTime(timeLeft)}
                            </div>
                            <div className="flex items-center justify-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mt-4">
                                <span className={`h-1.5 w-1.5 rounded-full ${isActive ? 'bg-indigo-600 animate-pulse' : 'bg-slate-300'}`}></span>
                                {isActive ? 'Deep Work Session in Progress' : 'System Ready for Focus'}
                            </div>
                        </div>

                        {/* Controls */}
                        <div className="flex justify-center items-center gap-8">
                            <button
                                onClick={resetTimer}
                                className="p-5 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-indigo-600 hover:bg-slate-200 dark:hover:bg-slate-700 transition-all border border-transparent hover:border-indigo-500/20"
                                title="Reset Session"
                            >
                                <RotateCcw className="h-6 w-6" />
                            </button>

                            <button
                                onClick={toggleTimer}
                                className={`h-24 w-24 flex items-center justify-center rounded-[2rem] shadow-2xl transition-all duration-500 hover:scale-110 active:scale-95 ${isActive
                                        ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900'
                                        : 'bg-indigo-600 text-white shadow-indigo-500/40'
                                    }`}
                            >
                                {isActive ? (
                                    <Pause className="h-10 w-10 fill-current" />
                                ) : (
                                    <Play className="h-10 w-10 fill-current ml-1" />
                                )}
                            </button>

                            <button
                                className="p-5 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-indigo-500 hover:bg-slate-200 dark:hover:bg-slate-700 transition-all border border-transparent hover:border-indigo-500/20"
                                title="Timer Settings"
                            >
                                <Settings className="h-6 w-6" />
                            </button>
                        </div>
                    </div>
                </div>

                {/* Stats & Progress */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
                    <div className="glass-card rounded-[2rem] p-6 flex items-center gap-4">
                        <div className="h-12 w-12 bg-emerald-100 dark:bg-emerald-900/30 rounded-2xl flex items-center justify-center">
                            <CheckCircle2 className="h-6 w-6 text-emerald-600 dark:text-emerald-400" />
                        </div>
                        <div>
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Today's Goal</p>
                            <p className="text-xl font-black text-slate-900 dark:text-white">{sessionsCompleted} / 8 Sessions</p>
                        </div>
                    </div>

                    <div className="glass-card rounded-[2rem] p-6 flex items-center gap-4">
                        <div className="h-12 w-12 bg-indigo-100 dark:bg-indigo-900/30 rounded-2xl flex items-center justify-center">
                            <Brain className="h-6 w-6 text-indigo-600 dark:text-indigo-400" />
                        </div>
                        <div>
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Focus Level</p>
                            <p className="text-xl font-black text-slate-900 dark:text-white">Optimal</p>
                        </div>
                    </div>
                </div>
            </div>
        </ToolLayout>
    );
};

export default PomodoroTimer;
