import React, { useState, useEffect } from 'react';
import { DollarSign, Plus, Trash2, PieChart, TrendingDown, TrendingUp, Wallet, ArrowUpRight, ArrowDownRight, Activity, Sparkles, Receipt, Calendar } from 'lucide-react';
import ToolLayout from '../../components/layout/ToolLayout';

const SimpleBudgetTracker = () => {
    const [transactions, setTransactions] = useState(() => {
        const saved = localStorage.getItem('studysuite_budget');
        if (saved) return JSON.parse(saved);
        return [];
    });

    const [description, setDescription] = useState('');
    const [amount, setAmount] = useState('');
    const [type, setType] = useState('expense');

    useEffect(() => {
        localStorage.setItem('studysuite_budget', JSON.stringify(transactions));
    }, [transactions]);

    const addTransaction = (e) => {
        e.preventDefault();
        if (!description.trim() || !amount) return;
        const newTx = {
            id: Date.now(),
            description,
            amount: parseFloat(amount),
            type,
            date: new Date().toLocaleDateString('en-US', { day: 'numeric', month: 'short' })
        };
        setTransactions([newTx, ...transactions]);
        setDescription('');
        setAmount('');
    };

    const deleteTransaction = (id) => {
        setTransactions(transactions.filter(t => t.id !== id));
    };

    const totals = transactions.reduce(
        (acc, tx) => {
            if (tx.type === 'income') acc.income += tx.amount;
            else acc.expense += tx.amount;
            return acc;
        },
        { income: 0, expense: 0 }
    );

    const balance = totals.income - totals.expense;

    return (
        <ToolLayout
            title="Sovereign Ledger"
            subtitle="Manage your academic capital with institutional-grade local accounting. Strictly browser-side, ensuring your financial privacy."
            badge="Academic Suite"
        >
            <div className="max-w-6xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">

                    {/* Financial Summary Matrix */}
                    <div className="lg:col-span-3 space-y-8">

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                            <div className="glass-card rounded-[2.5rem] p-8 relative overflow-hidden group border-indigo-500/10">
                                <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                                    <Wallet className="h-20 w-20 text-indigo-500" />
                                </div>
                                <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-4">Liquid Capital</h3>
                                <div className="text-4xl font-black text-slate-900 dark:text-white tracking-tighter">
                                    Rs. {balance.toLocaleString()}
                                </div>
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-2">Available Balance</p>
                            </div>

                            <div className="glass-card rounded-[2.5rem] p-8 border-emerald-500/10">
                                <div className="flex items-center justify-between mb-4">
                                    <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Inflow</h3>
                                    <ArrowUpRight className="h-5 w-5 text-emerald-500" />
                                </div>
                                <div className="text-2xl font-black text-emerald-600 dark:text-emerald-400 tracking-tighter">
                                    Rs. {totals.income.toLocaleString()}
                                </div>
                                <div className="h-1.5 w-full bg-slate-100 dark:bg-slate-800 rounded-full mt-4 p-0.5">
                                    <div className="h-full bg-emerald-500 rounded-full" style={{ width: '100%' }}></div>
                                </div>
                            </div>

                            <div className="glass-card rounded-[2.5rem] p-8 border-rose-500/10">
                                <div className="flex items-center justify-between mb-4">
                                    <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Drain</h3>
                                    <ArrowDownRight className="h-5 w-5 text-rose-500" />
                                </div>
                                <div className="text-2xl font-black text-rose-600 dark:text-rose-400 tracking-tighter">
                                    Rs. {totals.expense.toLocaleString()}
                                </div>
                                <div className="h-1.5 w-full bg-slate-100 dark:bg-slate-800 rounded-full mt-4 p-0.5">
                                    <div className="h-full bg-rose-500 rounded-full" style={{ width: `${Math.min((totals.expense / (totals.income || 1)) * 100, 100)}%` }}></div>
                                </div>
                            </div>
                        </div>

                        {/* Transaction Ledger */}
                        <div className="glass-card rounded-[3rem] overflow-hidden border-indigo-500/5">
                            <div className="p-8 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-slate-50/30 dark:bg-slate-900/40">
                                <h3 className="text-xl font-black text-slate-900 dark:text-white uppercase tracking-tighter flex items-center gap-3">
                                    <Receipt className="h-6 w-6 text-indigo-500" /> Transaction Ledger
                                </h3>
                                <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{transactions.length} Entries</div>
                            </div>

                            <div className="divide-y divide-slate-100 dark:divide-slate-800">
                                {transactions.length === 0 ? (
                                    <div className="p-24 text-center">
                                        <div className="h-20 w-20 bg-slate-50 dark:bg-slate-800 rounded-2xl flex items-center justify-center mx-auto mb-6 opacity-40">
                                            <Activity className="h-10 w-10 text-slate-300" />
                                        </div>
                                        <p className="text-xs font-black text-slate-400 uppercase tracking-widest">No spectral data detected in ledger.</p>
                                    </div>
                                ) : (
                                    transactions.map(tx => (
                                        <div key={tx.id} className="p-6 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-all group">
                                            <div className="flex items-center gap-6">
                                                <div className={`h-14 w-14 rounded-2xl flex items-center justify-center shadow-inner ${tx.type === 'income' ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-900/30' : 'bg-rose-50 text-rose-600 dark:bg-rose-950/30'
                                                    }`}>
                                                    {tx.type === 'income' ? <ArrowUpRight className="h-6 w-6" /> : <ArrowDownRight className="h-6 w-6" />}
                                                </div>
                                                <div>
                                                    <h4 className="text-sm font-black text-slate-900 dark:text-white uppercase tracking-tight">{tx.description}</h4>
                                                    <div className="flex items-center gap-3 mt-1 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                                                        <Calendar className="h-3 w-3" /> {tx.date}
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="flex items-center gap-8">
                                                <span className={`text-lg font-black tracking-tighter ${tx.type === 'income' ? 'text-emerald-500' : 'text-slate-900 dark:text-white'
                                                    }`}>
                                                    {tx.type === 'income' ? '+' : '-'} {tx.amount.toLocaleString()}
                                                </span>
                                                <button
                                                    onClick={() => deleteTransaction(tx.id)}
                                                    className="opacity-0 group-hover:opacity-100 h-10 w-10 flex items-center justify-center text-slate-300 hover:text-rose-500 hover:bg-rose-50 rounded-xl transition-all"
                                                >
                                                    <Trash2 className="h-5 w-5" />
                                                </button>
                                            </div>
                                        </div>
                                    ))
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Transaction Injector */}
                    <div className="lg:col-span-1">
                        <div className="glass-card rounded-[2.5rem] p-8 sticky top-24 border-indigo-500/10">
                            <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-8 text-center">Entry Controller</h3>

                            <form onSubmit={addTransaction} className="space-y-6">
                                <div className="flex p-1.5 bg-slate-100 dark:bg-slate-800 rounded-2xl gap-1">
                                    <button
                                        type="button"
                                        onClick={() => setType('expense')}
                                        className={`flex-1 py-3 text-[10px] font-black uppercase tracking-widest rounded-xl transition-all ${type === 'expense' ? 'bg-white dark:bg-slate-900 text-rose-500 shadow-xl' : 'text-slate-500'
                                            }`}
                                    >
                                        Expense
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setType('income')}
                                        className={`flex-1 py-3 text-[10px] font-black uppercase tracking-widest rounded-xl transition-all ${type === 'income' ? 'bg-white dark:bg-slate-900 text-emerald-500 shadow-xl' : 'text-slate-500'
                                            }`}
                                    >
                                        Income
                                    </button>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest px-2">Narrative</label>
                                    <input
                                        type="text"
                                        placeholder="e.g. Server hosting"
                                        className="w-full bg-slate-50 dark:bg-slate-800/50 rounded-xl border-0 py-4 px-6 text-xs font-black text-slate-900 dark:text-white uppercase tracking-widest focus:ring-2 focus:ring-indigo-500/50"
                                        value={description}
                                        onChange={(e) => setDescription(e.target.value)}
                                        required
                                    />
                                </div>

                                <div className="space-y-2">
                                    <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest px-2">Quantum (Rs.)</label>
                                    <input
                                        type="number"
                                        placeholder="0.00"
                                        className="w-full bg-slate-50 dark:bg-slate-800/50 rounded-xl border-0 py-4 px-6 text-xl font-black text-slate-900 dark:text-white tracking-widest focus:ring-2 focus:ring-indigo-500/50"
                                        value={amount}
                                        onChange={(e) => setAmount(e.target.value)}
                                        required
                                    />
                                </div>

                                <button
                                    type="submit"
                                    className={`w-full py-5 rounded-2xl text-xs font-black uppercase tracking-[0.2em] shadow-xl hover:scale-105 active:scale-95 transition-all text-white ${type === 'expense' ? 'bg-slate-900 dark:bg-white dark:text-slate-900' : 'bg-emerald-500'
                                        }`}
                                >
                                    Inject Transfer
                                </button>

                                <div className="pt-6 border-t border-slate-100 dark:border-slate-800 text-center">
                                    <p className="text-[9px] font-black text-slate-400 uppercase tracking-[0.3em] flex items-center justify-center gap-2">
                                        <Sparkles className="h-3 w-3 text-indigo-500" /> Automated Analytics <Activity className="h-3 w-3" />
                                    </p>
                                </div>
                            </form>
                        </div>
                    </div>

                </div>
            </div>
        </ToolLayout>
    );
};

export default SimpleBudgetTracker;
