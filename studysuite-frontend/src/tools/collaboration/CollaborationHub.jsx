import React from 'react';
import PremiumLayout from '../../components/layout/PremiumLayout';

const CollaborationHub = () => {
    return (
        <PremiumLayout>
            <div className="p-8 h-[calc(100vh-6rem)] flex flex-col">
                <h1 className="text-3xl font-black mb-6 text-slate-800 dark:text-white tracking-tight uppercase font-heading">Peer Collaboration Hub</h1>
                <div className="flex-1 glass-card rounded-[3rem] border border-white/10 flex items-center justify-center p-12 text-center relative overflow-hidden group">
                    <div className="absolute -top-24 -right-24 w-64 h-64 bg-indigo-500/10 blur-[100px] rounded-full group-hover:bg-indigo-500/20 transition-all duration-700"></div>
                    <div className="relative z-10">
                        <div className="h-20 w-20 bg-indigo-100 dark:bg-indigo-900/30 rounded-3xl flex items-center justify-center mx-auto mb-8">
                            <Users size={40} className="text-indigo-600 dark:text-indigo-400" />
                        </div>
                        <h2 className="text-2xl font-black text-slate-900 dark:text-white uppercase tracking-tighter">No Active Study Groups</h2>
                        <p className="text-slate-500 dark:text-slate-400 mt-4 font-bold text-sm uppercase tracking-widest">Connect to the local network to find peers.</p>
                        <button className="mt-10 px-10 py-4 bg-indigo-600 text-white rounded-2xl font-black uppercase tracking-widest hover:scale-105 active:scale-95 transition-all shadow-lg shadow-indigo-500/20">Broadcast Signal</button>
                    </div>
                </div>
            </div>
        </PremiumLayout>
    );
};

export default CollaborationHub;
