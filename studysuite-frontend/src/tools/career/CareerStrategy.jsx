import React, { useState, useEffect } from 'react';
import { 
    Briefcase, 
    Target, 
    Users, 
    Search, 
    Cpu, 
    Layers, 
    BarChart, 
    Zap, 
    Sparkles,
    ChevronRight,
    Award,
    Network,
    Building2,
    FileSearch,
    CheckCircle2
} from 'lucide-react';
import ToolLayout from '../../components/layout/ToolLayout';

const CareerStrategy = () => {
    const [atsScore, setAtsScore] = useState(72);
    const [skills, setSkills] = useState([
        { name: 'Neural Logic', type: 'Hard', level: 90 },
        { name: 'Strategic Narrative', type: 'Soft', level: 85 },
        { name: 'Sovereign Architecture', type: 'Hard', level: 75 },
        { name: 'Cognitive Agility', type: 'Soft', level: 95 },
    ]);

    const contacts = [
        { name: 'Dr. Arshad', role: 'Chief Architect', company: 'StudySuite Global', status: 'Sync Required' },
        { name: 'Sarah Chen', role: 'Recruitment Principal', company: 'Cognitive Labs', status: 'Active' },
    ];

    return (
        <ToolLayout
            title="Career Intelligence & Strategy"
            subtitle="Architect your professional evolution. Navigate the internship pipeline with ATS optimization and skills matrix mapping."
            badge="Master Tier Career"
        >
            <div className="max-w-6xl mx-auto space-y-10">
                
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    
                    {/* ATS Compatibility & Skill Matrix (ID 57/60) */}
                    <div className="glass-card rounded-[2.5rem] p-10 border-white/5 bg-gradient-to-br from-indigo-950/20 to-transparent">
                        <div className="flex justify-between items-center mb-10">
                            <div className="flex items-center gap-4">
                                <div className="h-12 w-12 bg-indigo-500/10 rounded-2xl flex items-center justify-center text-indigo-400">
                                    <FileSearch size={24} />
                                </div>
                                <div>
                                    <h3 className="text-xl font-black text-white uppercase tracking-tight">ATS Neural Score (ID 57)</h3>
                                    <p className="text-[10px] font-bold text-indigo-500 uppercase tracking-widest">Global Standard Optimization</p>
                                </div>
                            </div>
                            <div className="text-4xl font-black text-white tracking-tighter">{atsScore}%</div>
                        </div>

                        <div className="space-y-8 mb-10">
                            {skills.map(skill => (
                                <div key={skill.name} className="space-y-2">
                                    <div className="flex justify-between text-[10px] font-black uppercase tracking-widest">
                                        <span className={skill.type === 'Hard' ? 'text-indigo-400' : 'text-amber-400'}>{skill.name} ({skill.type})</span>
                                        <span className="text-white">{skill.level}%</span>
                                    </div>
                                    <div className="h-1.5 w-full bg-slate-900 rounded-full overflow-hidden">
                                        <div 
                                            className={`h-full rounded-full transition-all duration-1000 ${skill.type === 'Hard' ? 'bg-indigo-500 shadow-[0_0_15px_rgba(99,102,241,0.3)]' : 'bg-amber-500 shadow-[0_0_15px_rgba(245,158,11,0.3)]'}`}
                                            style={{ width: `${skill.level}%` }}
                                        ></div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <button className="w-full py-4 rounded-xl bg-white text-slate-900 text-[10px] font-black uppercase tracking-widest hover:scale-[1.02] transition-all shadow-xl">
                            Run Deep Compatibility Audit
                        </button>
                    </div>

                    {/* Networking Contact CRM (ID 65) */}
                    <div className="glass-card rounded-[2.5rem] p-10 border-white/5 bg-[#0A0D16]/40">
                        <div className="flex items-center gap-4 mb-8">
                            <div className="h-12 w-12 bg-emerald-500/10 rounded-2xl flex items-center justify-center text-emerald-500">
                                <Network size={24} />
                            </div>
                            <h3 className="text-xl font-black text-white uppercase tracking-tight">Networking CRM (ID 65)</h3>
                        </div>

                        <div className="space-y-4 mb-8">
                            {contacts.map(contact => (
                                <div key={contact.name} className="p-4 rounded-2xl bg-white/5 border border-white/5 flex items-center justify-between group hover:bg-white/10 transition-all">
                                    <div className="flex items-center gap-4">
                                        <div className="h-10 w-10 rounded-full bg-slate-800 flex items-center justify-center text-xs font-black text-white">
                                            {contact.name.split(' ').map(n => n[0]).join('')}
                                        </div>
                                        <div>
                                            <div className="text-xs font-black text-white uppercase tracking-widest">{contact.name}</div>
                                            <div className="text-[9px] font-bold text-slate-500 uppercase tracking-tight">{contact.role} @ {contact.company}</div>
                                        </div>
                                    </div>
                                    <div className={`px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-widest ${contact.status === 'Active' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-amber-500/10 text-amber-500'}`}>
                                        {contact.status}
                                    </div>
                                </div>
                            ))}
                        </div>

                        <button className="w-full py-4 rounded-xl bg-slate-800 text-white text-[10px] font-black uppercase tracking-widest border border-white/10 hover:bg-slate-700 transition-all">
                            Initialize New Signal Sync
                        </button>
                    </div>

                </div>

                {/* Internship Application Pipeline (ID 59) */}
                <div className="glass-card rounded-[2.5rem] p-10 border-white/5 bg-[#0A0D16]/40 relative overflow-hidden group">
                    <div className="flex items-center gap-4 mb-10">
                        <div className="h-12 w-12 bg-indigo-500/10 rounded-2xl flex items-center justify-center text-indigo-500">
                            <Layers size={24} />
                        </div>
                        <h3 className="text-xl font-black text-white uppercase tracking-tight">Internship Pipeline (ID 59)</h3>
                    </div>

                    <div className="flex flex-col md:flex-row gap-4">
                        {['Applied', 'Technical Sync', 'Final Decision'].map((step, i) => (
                            <div key={step} className="flex-1 p-6 rounded-3xl bg-white/5 border border-white/5 relative group-hover:border-indigo-500/30 transition-all">
                                <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-4">Stage 0{i+1}</div>
                                <div className="text-sm font-black text-white uppercase tracking-tight mb-2">{step}</div>
                                <div className="h-1 w-full bg-slate-900 rounded-full mt-4 overflow-hidden">
                                    <div className={`h-full bg-indigo-500 ${i === 0 ? 'w-full' : i === 1 ? 'w-1/2' : 'w-0'}`}></div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Company Research Ledger (ID 61) */}
                <div className="glass-card rounded-[2.5rem] p-10 border-white/5 bg-gradient-to-tr from-rose-950/20 to-transparent">
                    <div className="flex flex-col lg:flex-row gap-12 items-center">
                        <div className="flex-1">
                            <div className="flex items-center gap-4 mb-6">
                                <div className="h-12 w-12 bg-rose-500/10 rounded-2xl flex items-center justify-center">
                                    <Building2 size={24} className="text-rose-500" />
                                </div>
                                <h3 className="text-xl font-black text-white uppercase tracking-tight">Company Research Ledger (ID 61)</h3>
                            </div>
                            <p className="text-slate-400 text-sm leading-relaxed mb-8 max-w-lg">
                                Deep-dive intelligence into potential employers. Track funding rounds, engineering culture, and neural strategic alignment before you apply.
                            </p>
                            <div className="relative">
                                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 h-4 w-4" />
                                <input 
                                    type="text" 
                                    placeholder="Company Intelligence Search..."
                                    className="w-full bg-slate-900/50 border-0 rounded-xl py-4 pl-12 pr-6 text-xs font-bold text-white placeholder:text-slate-700 focus:ring-2 focus:ring-rose-500/50 transition-all"
                                />
                            </div>
                        </div>
                        <div className="p-8 rounded-3xl bg-[#0A0D16]/60 border border-white/10 flex flex-col items-center justify-center text-center">
                            <Sparkles className="h-8 w-8 text-amber-500 mb-4 animate-bounce" />
                            <h4 className="text-sm font-black text-white uppercase tracking-widest mb-2">Neural Insight</h4>
                            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-tight leading-relaxed max-w-[200px]">
                                StudySuite Architects recommend focusing on "Cognitive Labs" for 2026 Q3 alignment.
                            </p>
                        </div>
                    </div>
                </div>

            </div>
        </ToolLayout>
    );
};

export default CareerStrategy;
