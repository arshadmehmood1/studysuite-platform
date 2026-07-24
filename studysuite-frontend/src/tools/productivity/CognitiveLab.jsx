import React, { useState, useEffect } from 'react';
import { 
    Zap, 
    Wind, 
    Moon, 
    Sun, 
    Volume2, 
    VolumeX, 
    PenTool, 
    Activity, 
    BarChart3, 
    Sparkles,
    ChevronRight,
    Headphones,
    Brain,
    Flame,
    MousePointer2,
    Eye,
    MonitorOff
} from 'lucide-react';
import ToolLayout from '../../components/layout/ToolLayout';

const CognitiveLab = () => {
    const [isMuted, setIsMuted] = useState(false);
    const [volume, setVolume] = useState(50);
    const [soundscape, setSoundscape] = useState('Deep Neural Focus');
    const [focusIntensity, setFocusIntensity] = useState(88);
    const [note, setNote] = useState('');

    const soundscapes = [
        { name: 'Deep Neural Focus', icon: <Brain size={16} /> },
        { name: 'Celestial White Noise', icon: <Volume2 size={16} /> },
        { name: 'Forest Biome Sync', icon: <Wind size={16} /> },
        { name: 'Midnight Lab Ambient', icon: <Moon size={16} /> },
    ];

    return (
        <ToolLayout
            title="Cognitive Lab & Focus"
            subtitle="Fine-tune your neural environment. Ambient soundscapes and distraction resistance analytics for deep work mastery."
            badge="Master Tier Cognitive"
        >
            <div className="max-w-6xl mx-auto space-y-10">
                
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    
                    {/* Ambient Soundscape Mixer (ID 24/99) */}
                    <div className="glass-card rounded-[2.5rem] p-10 border-white/5 bg-gradient-to-br from-indigo-950/20 to-transparent relative overflow-hidden group">
                        <div className="flex items-center gap-4 mb-10">
                            <div className="h-12 w-12 bg-indigo-500/10 rounded-2xl flex items-center justify-center text-indigo-500">
                                <Headphones size={24} />
                            </div>
                            <h3 className="text-xl font-black text-white uppercase tracking-tight">Interactive Soundscape Mixer</h3>
                        </div>

                        <div className="space-y-4 mb-10">
                            {soundscapes.map(s => (
                                <div 
                                    key={s.name} 
                                    onClick={() => setSoundscape(s.name)}
                                    className={`p-6 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${soundscape === s.name ? 'bg-indigo-500 text-white border-indigo-400 shadow-xl shadow-indigo-500/20' : 'bg-[#0A0D16]/60 border-white/5 text-slate-400 hover:border-indigo-500/30'}`}
                                >
                                    <div className="flex items-center gap-4">
                                        {s.icon}
                                        <span className="text-xs font-black uppercase tracking-widest">{s.name}</span>
                                    </div>
                                    {soundscape === s.name && <Sparkles size={14} className="animate-spin duration-[4000ms]" />}
                                </div>
                            ))}
                        </div>

                        <div className="space-y-4">
                            <div className="flex items-center justify-between text-[10px] font-black uppercase tracking-widest text-slate-500">
                                <span>Amplitude Index</span>
                                <span>{volume}%</span>
                            </div>
                            <input 
                                type="range" 
                                min="0" 
                                max="100" 
                                value={volume} 
                                onChange={(e) => setVolume(e.target.value)}
                                className="w-full h-1.5 bg-slate-900 rounded-full appearance-none cursor-pointer accent-indigo-500"
                            />
                        </div>
                    </div>

                    {/* Distraction Resistance Index (ID 23/30) */}
                    <div className="glass-card rounded-[2.5rem] p-10 border-white/5 bg-[#0A0D16]/40 flex flex-col justify-between">
                        <div>
                            <div className="flex items-center justify-between mb-10">
                                <div className="flex items-center gap-4">
                                    <div className="h-12 w-12 bg-amber-500/10 rounded-2xl flex items-center justify-center text-amber-500">
                                        <Target size={24} />
                                    </div>
                                    <h3 className="text-xl font-black text-white uppercase tracking-tight">Distraction Index (ID 23)</h3>
                                </div>
                                <div className="text-3xl font-black text-amber-500 italic">92.4</div>
                            </div>

                            <p className="text-slate-400 text-sm leading-relaxed mb-10">
                                Measuring current resistance to sensory divergence. Your neural pattern shows a 12% increase in focus stability during Forest Biome sessions.
                            </p>

                            <div className="relative h-48 w-full bg-slate-900/50 rounded-3xl overflow-hidden border border-white/5 p-6 flex items-end gap-2">
                                {[45, 60, 30, 80, 50, 90, 70, 85, 40, 95].map((h, i) => (
                                    <div 
                                        key={i} 
                                        className={`flex-1 rounded-full transition-all duration-1000 ${i === 9 ? 'bg-amber-500 shadow-[0_0_15px_rgba(245,158,11,0.4)]' : 'bg-slate-800'}`}
                                        style={{ height: `${h}%` }}
                                    ></div>
                                ))}
                            </div>
                        </div>

                        <div className="mt-8 flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/5">
                            <div className="flex items-center gap-3">
                                <MonitorOff className="h-4 w-4 text-emerald-400" />
                                <span className="text-[9px] font-black text-white uppercase tracking-widest">Focus Mode: Sovereign</span>
                            </div>
                            <span className="text-[9px] font-black text-emerald-400 uppercase tracking-widest">Locked</span>
                        </div>
                    </div>

                </div>

                {/* Quick-Capture Note Pad (ID 36) */}
                <div className="glass-card rounded-[2.5rem] p-10 border-white/5 bg-[#10141F]/40">
                    <div className="flex flex-col lg:flex-row gap-12">
                        <div className="flex-1 w-full">
                            <div className="flex items-center gap-4 mb-6">
                                <div className="h-12 w-12 bg-emerald-500/10 rounded-2xl flex items-center justify-center text-emerald-500">
                                    <PenTool size={24} />
                                </div>
                                <h3 className="text-xl font-black text-white uppercase tracking-tight">Quick-Capture Neural Pad (ID 36)</h3>
                            </div>
                            <textarea 
                                placeholder="Capture a neural signal or strategic insight..."
                                rows="6"
                                className="w-full bg-[#0A0D16]/80 border border-white/5 rounded-3xl p-8 text-sm font-bold text-white placeholder:text-slate-700 focus:ring-2 focus:ring-emerald-500/30 transition-all resize-none"
                                value={note}
                                onChange={(e) => setNote(e.target.value)}
                            ></textarea>
                            <div className="mt-6 flex justify-between items-center text-[9px] font-black uppercase tracking-widest text-slate-500">
                                <span>Autosave to Neural Vault: Enabled</span>
                                <span>{note.length} Bytes Captured</span>
                            </div>
                        </div>
                        <div className="lg:w-80 flex flex-col justify-between">
                            <div className="p-8 rounded-3xl bg-emerald-950/20 border border-emerald-500/20 text-center">
                                <Flame className="h-10 w-10 text-emerald-500 mb-4 mx-auto animate-pulse" />
                                <h4 className="text-sm font-black text-emerald-400 uppercase tracking-widest mb-2">Deep Work Streak</h4>
                                <div className="text-4xl font-black text-white tracking-tighter italic">04:22:15</div>
                            </div>
                            <button className="w-full py-5 rounded-2xl bg-white text-slate-900 text-[10px] font-black uppercase tracking-[0.2em] shadow-2xl hover:scale-105 transition-all">
                                Commit to Vault
                            </button>
                        </div>
                    </div>
                </div>

            </div>
        </ToolLayout>
    );
};

export default CognitiveLab;
