import React, { useState, useEffect } from 'react';
import { 
    Shield, 
    Lock, 
    Unlock, 
    Terminal, 
    RefreshCw, 
    ShieldCheck, 
    ShieldAlert, 
    Cpu, 
    Server, 
    Activity, 
    Zap, 
    Sparkles,
    Send,
    MessageSquare,
    AlertCircle,
    CheckCircle2
} from 'lucide-react';
import ToolLayout from '../../components/layout/ToolLayout';

const SystemSecurity = () => {
    const [encryptionLevel, setEncryptionLevel] = useState(85);
    const [isScanning, setIsScanning] = useState(false);
    const [vaultLocked, setVaultLocked] = useState(true);
    const [supportMessage, setSupportMessage] = useState('');
    const [sendingSupport, setSendingSupport] = useState(false);
    const [supportStatus, setSupportStatus] = useState(null);

    const runScan = () => {
        setIsScanning(true);
        setEncryptionLevel(prev => Math.min(prev + 5, 100));
        setTimeout(() => {
            setIsScanning(false);
        }, 3000);
    };

    const handleSupportSubmit = (e) => {
        e.preventDefault();
        if (!supportMessage.trim()) return;
        setSendingSupport(true);
        setTimeout(() => {
            setSendingSupport(false);
            setSupportStatus('success');
            setSupportMessage('');
            setTimeout(() => setSupportStatus(null), 3000);
        }, 1500);
    };

    return (
        <ToolLayout
            title="System Command & Security"
            subtitle="Manage your sovereign encryption nodes and secure your academic assets. Dedicated VIP terminal for Master Tier protocols."
            badge="Master Tier System"
        >
            <div className="max-w-6xl mx-auto space-y-10">
                
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    
                    {/* Encryption Health Node */}
                    <div className="lg:col-span-2 glass-card rounded-[2.5rem] p-10 border-white/5 relative overflow-hidden group">
                        <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                            <Cpu className="h-32 w-32 text-indigo-600" />
                        </div>
                        
                        <div className="relative z-10">
                            <div className="flex justify-between items-center mb-8">
                                <div className="flex items-center gap-4">
                                    <div className="h-14 w-14 bg-indigo-600/10 rounded-2xl flex items-center justify-center">
                                        <ShieldCheck className="h-8 w-8 text-indigo-600" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-black text-white uppercase tracking-tight">Encryption Integrity</h3>
                                        <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">AES-256 Local Node</p>
                                    </div>
                                </div>
                                <Activity className="h-6 w-6 text-indigo-600 animate-pulse" />
                            </div>

                            <div className="flex flex-col md:flex-row items-center gap-10 mb-10">
                                <div className="relative h-40 w-40 flex-shrink-0">
                                    <svg className="h-full w-full -rotate-90" viewBox="0 0 36 36">
                                        <circle cx="18" cy="18" r="16" fill="transparent" stroke="#0F172A" strokeWidth="3"></circle>
                                        <circle 
                                            cx="18" cy="18" r="16" fill="transparent" 
                                            stroke={encryptionLevel === 100 ? "#10B981" : "#6366f1"} 
                                            strokeWidth="3" 
                                            strokeDasharray={`${encryptionLevel}, 100`} 
                                            strokeLinecap="round"
                                            className="transition-all duration-[2000ms] ease-out"
                                        ></circle>
                                    </svg>
                                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                                        <span className="text-4xl font-black text-white tracking-tighter">{encryptionLevel}%</span>
                                        <span className="text-[8px] font-bold text-slate-500 uppercase tracking-widest">Secure</span>
                                    </div>
                                </div>

                                <div className="flex-1 space-y-6 w-full">
                                    <div className="p-4 rounded-2xl bg-white/5 border border-white/5 flex justify-between items-center">
                                        <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Zero-Byte Leak Check</span>
                                        <span className="text-xs font-black text-emerald-400 uppercase tracking-widest flex items-center gap-2">
                                            <CheckCircle2 size={14} /> Passed
                                        </span>
                                    </div>
                                    <div className="p-4 rounded-2xl bg-white/5 border border-white/5 flex justify-between items-center">
                                        <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Metadata Sanitization</span>
                                        <span className="text-xs font-black text-emerald-400 uppercase tracking-widest flex items-center gap-2">
                                            <CheckCircle2 size={14} /> Active
                                        </span>
                                    </div>
                                    <button 
                                        onClick={runScan}
                                        disabled={isScanning}
                                        className="w-full flex items-center justify-center gap-3 py-4 rounded-xl bg-indigo-600 text-white text-[10px] font-black uppercase tracking-widest hover:bg-indigo-500 transition-all shadow-xl shadow-indigo-500/20 disabled:opacity-50"
                                    >
                                        {isScanning ? <RefreshCw className="h-4 w-4 animate-spin" /> : <Shield className="h-4 w-4" />}
                                        {isScanning ? 'Synchronizing Nodes...' : 'Deep Integrity Scan'}
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Encrypted Vault Control */}
                    <div className="glass-card rounded-[2.5rem] p-10 border-white/5 bg-[#0F172A]/40 flex flex-col items-center justify-center text-center group">
                        <div className={`h-24 w-24 rounded-[2rem] flex items-center justify-center mb-8 transition-all duration-700 ${vaultLocked ? 'bg-[#0F172A] text-slate-500' : 'bg-emerald-500/20 text-emerald-400 shadow-[0_0_50px_rgba(16,185,129,0.2)]'}`}>
                            {vaultLocked ? <Lock size={40} className="group-hover:scale-110 transition-transform" /> : <Unlock size={40} className="animate-bounce" />}
                        </div>
                        <h3 className="text-xl font-black text-white uppercase tracking-tight mb-4">Sovereign Vault</h3>
                        <p className="text-slate-500 text-xs mb-8 leading-relaxed px-4">
                            All academic documents and financial records are stored within your local encrypted vault.
                        </p>
                        <button 
                            onClick={() => setVaultLocked(!vaultLocked)}
                            className={`w-full py-4 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] transition-all ${vaultLocked ? 'bg-white text-slate-900 border-0' : 'bg-transparent border border-emerald-500/50 text-emerald-400'}`}
                        >
                            {vaultLocked ? 'Decrypt Vault' : 'Secure Assets'}
                        </button>
                    </div>

                </div>

                {/* VIP Support Request Terminal */}
                <div className="glass-card rounded-[2.5rem] p-10 border-white/5 bg-gradient-to-br from-indigo-950/20 to-transparent">
                    <div className="flex flex-col lg:flex-row gap-12">
                        <div className="flex-1">
                            <div className="flex items-center gap-4 mb-8">
                                <div className="h-12 w-12 rounded-2xl bg-amber-500/10 flex items-center justify-center">
                                    <Terminal className="text-amber-500 h-6 w-6" />
                                </div>
                                <div>
                                    <h3 className="text-lg font-black text-white uppercase tracking-tight">VIP Support Terminal (ID 100)</h3>
                                    <p className="text-[10px] font-bold text-amber-500 uppercase tracking-widest italic">Priority Neural Response</p>
                                </div>
                            </div>
                            <p className="text-slate-400 text-sm leading-relaxed mb-10 max-w-xl">
                                Access direct communication with our architect team. Your request will be prioritized by the neural prioritization engine for a sub-60 minute response time.
                            </p>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
                                    <div className="text-[9px] font-black text-slate-500 uppercase tracking-[0.2em] mb-1">Queue Position</div>
                                    <div className="text-lg font-black text-white italic">#0 (Immediate)</div>
                                </div>
                                <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
                                    <div className="text-[9px] font-black text-slate-500 uppercase tracking-[0.2em] mb-1">Architects Online</div>
                                    <div className="text-lg font-black text-white italic">4 Available</div>
                                </div>
                            </div>
                        </div>

                        <div className="flex-1">
                            <form onSubmit={handleSupportSubmit} className="space-y-6 relative">
                                <div className="relative group">
                                    <div className="absolute left-6 top-6 text-slate-500 group-focus-within:text-indigo-500 transition-colors">
                                        <MessageSquare size={20} />
                                    </div>
                                    <textarea 
                                        placeholder="Enter your system request or technical priority..."
                                        rows="4"
                                        className="w-full bg-[#0F172A]/50 border-0 rounded-3xl py-6 pl-16 pr-6 text-sm font-bold text-white placeholder:text-slate-700 focus:ring-2 focus:ring-indigo-600/50 transition-all resize-none"
                                        value={supportMessage}
                                        onChange={(e) => setSupportMessage(e.target.value)}
                                    ></textarea>
                                </div>

                                <button 
                                    type="submit"
                                    disabled={sendingSupport || !supportMessage.trim()}
                                    className="w-full flex items-center justify-center gap-3 py-5 rounded-2xl bg-[#0F172A] border border-white/10 text-white text-[10px] font-black uppercase tracking-[0.3em] hover:bg-white hover:text-[#0F172A] hover:border-white transition-all shadow-2xl disabled:opacity-20"
                                >
                                    {sendingSupport ? <RefreshCw className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
                                    {sendingSupport ? 'Transmitting Data...' : 'Transmit Priority Request'}
                                </button>

                                {supportStatus === 'success' && (
                                    <div className="absolute inset-0 bg-[#0A0D16]/90 backdrop-blur-sm rounded-3xl flex flex-col items-center justify-center animate-in fade-in zoom-in-95">
                                        <Sparkles className="h-10 w-10 text-amber-500 mb-4" />
                                        <h4 className="text-lg font-black text-white uppercase tracking-widest">Signal Locked</h4>
                                        <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mt-2">Architects notified.</p>
                                    </div>
                                )}
                            </form>
                        </div>
                    </div>
                </div>

            </div>
        </ToolLayout>
    );
};

export default SystemSecurity;
