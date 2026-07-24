import React, { useState, useEffect } from 'react';
import { 
    Wallet, 
    TrendingUp, 
    AlertTriangle, 
    PieChart, 
    ArrowRightLeft, 
    CreditCard, 
    ShieldCheck, 
    Zap, 
    Sparkles,
    ChevronRight,
    Search,
    DollarSign,
    Target
} from 'lucide-react';
import ToolLayout from '../../components/layout/ToolLayout';

const FinancialHub = () => {
    const [subscriptions, setSubscriptions] = useState([
        { id: 1, name: 'Cloud Storage', cost: 9.99, status: 'Active' },
        { id: 2, name: 'Dev Ops Tools', cost: 24.50, status: 'Active' },
        { id: 3, name: 'Library Resource Proxy', cost: 5.00, status: 'Idle' },
    ]);

    const [earnings, setEarnings] = useState([
        { id: 1, source: 'Teaching Assistant', amount: 450, date: '2026-04-01' },
        { id: 2, source: 'Freelance Neural Sync', amount: 200, date: '2026-03-25' },
    ]);

    const totalLeaked = subscriptions.filter(s => s.status === 'Idle').reduce((sum, s) => sum + s.cost, 0);

    return (
        <ToolLayout
            title="Financial Sovereignty Hub"
            subtitle="Secure your fiscal foundation with advanced neural analytics. Track earnings, detect leaks, and optimize for long-term equity."
            badge="Master Tier Finance"
        >
            <div className="max-w-6xl mx-auto space-y-10">
                
                {/* Subscription Leak Detector (ID 42) */}
                <div className="glass-card rounded-[2.5rem] p-10 border-white/5 bg-gradient-to-br from-rose-950/20 to-transparent relative overflow-hidden group">
                    <div className="flex flex-col lg:flex-row gap-12 items-center">
                        <div className="flex-1">
                            <div className="flex items-center gap-4 mb-6">
                                <div className="h-12 w-12 bg-rose-500/10 rounded-2xl flex items-center justify-center">
                                    <AlertTriangle className="h-6 w-6 text-rose-500 animate-pulse" />
                                </div>
                                <h3 className="text-xl font-black text-white uppercase tracking-tight">Subscription Leak Detector (ID 42)</h3>
                            </div>
                            <p className="text-slate-400 text-sm leading-relaxed mb-8">
                                Identify underutilized subscriptions and recurring costs. Our neural engine detects "zombie" services that are draining your liquidity.
                            </p>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
                                    <div className="text-[9px] font-black text-slate-500 uppercase tracking-widest mb-1">Monthly Loss</div>
                                    <div className="text-2xl font-black text-rose-500">${totalLeaked.toFixed(2)}</div>
                                </div>
                                <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
                                    <div className="text-[9px] font-black text-slate-500 uppercase tracking-widest mb-1">Integrity Score</div>
                                    <div className="text-2xl font-black text-emerald-500">88%</div>
                                </div>
                            </div>
                        </div>

                        <div className="flex-1 w-full space-y-4">
                            {subscriptions.map(sub => (
                                <div key={sub.id} className="p-6 rounded-2xl bg-[#0A0D16]/60 border border-white/5 flex items-center justify-between group-hover:scale-[1.02] transition-all">
                                    <div className="flex items-center gap-4">
                                        <div className={`h-10 w-10 rounded-xl flex items-center justify-center ${sub.status === 'Idle' ? 'bg-rose-500/10 text-rose-500' : 'bg-emerald-500/10 text-emerald-500'}`}>
                                            <ShieldCheck size={20} />
                                        </div>
                                        <div>
                                            <div className="text-xs font-black text-white uppercase tracking-widest">{sub.name}</div>
                                            <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{sub.status}</div>
                                        </div>
                                    </div>
                                    <div className="text-sm font-black text-white">${sub.cost.toFixed(2)}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    
                    {/* Earnings Ledger (ID 45) */}
                    <div className="glass-card rounded-[2.5rem] p-10 border-white/5 bg-[#0A0D16]/40">
                        <div className="flex justify-between items-start mb-8">
                            <div className="flex items-center gap-4">
                                <div className="h-12 w-12 bg-emerald-500/10 rounded-2xl flex items-center justify-center text-emerald-500">
                                    <TrendingUp size={24} />
                                </div>
                                <h3 className="text-xl font-black text-white uppercase tracking-tight">Earnings Ledger (ID 45)</h3>
                            </div>
                            <button className="p-3 bg-white/5 border border-white/10 rounded-xl text-white hover:bg-white/10 transition-all">
                                <Zap size={16} />
                            </button>
                        </div>
                        
                        <div className="space-y-6">
                            {earnings.map(earn => (
                                <div key={earn.id} className="flex items-center justify-between pb-4 border-b border-white/5">
                                    <div>
                                        <div className="text-xs font-black text-white uppercase tracking-widest">{earn.source}</div>
                                        <div className="text-[9px] font-bold text-slate-600 uppercase tracking-widest">{earn.date}</div>
                                    </div>
                                    <div className="text-lg font-black text-emerald-400">+${earn.amount}</div>
                                </div>
                            ))}
                        </div>
                        
                        <button className="w-full mt-10 py-4 rounded-xl bg-emerald-500 text-white text-[10px] font-black uppercase tracking-widest hover:bg-emerald-400 transition-all shadow-xl shadow-emerald-500/20">
                            Log New Intake
                        </button>
                    </div>

                    {/* Currency Utility & Debt Tracker (ID 52/54) */}
                    <div className="glass-card rounded-[2.5rem] p-10 border-white/5 bg-gradient-to-tr from-indigo-950/20 to-transparent flex flex-col justify-between">
                        <div>
                            <div className="flex items-center gap-4 mb-8">
                                <div className="h-12 w-12 bg-indigo-500/10 rounded-2xl flex items-center justify-center text-indigo-400">
                                    <ArrowRightLeft size={24} />
                                </div>
                                <h3 className="text-xl font-black text-white uppercase tracking-tight">Debt Payoff Engine</h3>
                            </div>

                            <div className="space-y-6 mb-10">
                                <div>
                                    <div className="flex justify-between text-[10px] font-black uppercase tracking-widest mb-2">
                                        <span className="text-slate-400">Target Progress</span>
                                        <span className="text-indigo-400">42% Resolved</span>
                                    </div>
                                    <div className="h-2 w-full bg-slate-900 rounded-full overflow-hidden">
                                        <div className="h-full w-[42%] bg-indigo-600 rounded-full shadow-[0_0_20px_rgba(99,102,241,0.3)]"></div>
                                    </div>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
                                        <div className="text-[9px] font-black text-slate-500 uppercase tracking-widest mb-1">Resolved</div>
                                        <div className="text-xl font-black text-white">$4,200</div>
                                    </div>
                                    <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
                                        <div className="text-[9px] font-black text-slate-500 uppercase tracking-widest mb-1">Balance</div>
                                        <div className="text-xl font-black text-indigo-400">$5,800</div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="p-6 rounded-2xl bg-[#0A0D16]/60 border border-white/5 flex items-center gap-4">
                            <Sparkles className="h-5 w-5 text-amber-500" />
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tight leading-relaxed">
                                <span className="text-white">Neural Suggestion:</span> Reallocate your library resource proxy leak to accelerate debt resolution by 12% next month.
                            </p>
                        </div>
                    </div>

                </div>

            </div>
        </ToolLayout>
    );
};

export default FinancialHub;
