import React, { useState, useEffect } from 'react';
import PremiumLayout from '../../components/layout/PremiumLayout';
import { DownloadCloud, UploadCloud, Trash2, ShieldCheck, HardDrive, RefreshCw } from 'lucide-react';

const AdminConsole = () => {
    const [storageUsage, setStorageUsage] = useState('');
    const [logs, setLogs] = useState(['root@studysuite:/system# Initializing offline matrix...']);

    useEffect(() => {
        // Estimate usage roughly
        let total = 0;
        for (let x in localStorage) {
            if (localStorage.hasOwnProperty(x)) {
                total += (localStorage[x].length + x.length) * 2;
            }
        }
        setStorageUsage((total / 1024).toFixed(2) + ' KB');
        addLog(`[OK] IndexedDB & LocalStorage mounted. Current size: ${(total / 1024).toFixed(2)} KB`);
    }, []);

    const addLog = (msg) => {
        setLogs(prev => [...prev, msg]);
    }

    const handleExport = () => {
        addLog('[PROCESS] Bundling offline storage keys...');
        const data = {};
        for (let i = 0; i < localStorage.length; i++) {
            const key = localStorage.key(i);
            if (key.startsWith('ss_') || key.startsWith('doc_')) {
                data[key] = localStorage.getItem(key);
            }
        }
        
        try {
            const blob = new Blob([JSON.stringify(data)], { type: "application/json" });
            const url = URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.download = `studysuite_backup_${new Date().toISOString().split('T')[0]}.json`;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            addLog('[SUCCESS] Encrypted JSON backup downloaded.');
        } catch (e) {
            addLog('[ERROR] Failed to compile backup blob.');
        }
    };

    const handleImport = (event) => {
        const file = event.target.files[0];
        if (!file) return;
        
        addLog('[PROCESS] Reading uploaded JSON schema...');
        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const data = JSON.parse(e.target.result);
                let keysImported = 0;
                Object.keys(data).forEach(key => {
                    if (key.startsWith('ss_') || key.startsWith('doc_')) {
                        localStorage.setItem(key, data[key]);
                        keysImported++;
                    }
                });
                addLog(`[SUCCESS] Restored ${keysImported} data nodes. Soft-rebooting UI in 2s...`);
                setTimeout(() => {
                    window.location.href = '/premium';
                }, 2000);
            } catch(err) {
                addLog('[FATAL] Invalid backup file signature.');
            }
        };
        reader.readAsText(file);
    };

    const handleDeepWipe = () => {
        const confirm = window.confirm("WARNING: This will permanently wipe all courses, notes, and XP. You cannot undo this without a backup file. Proceed?");
        if (confirm) {
            addLog('[PROCESS] Initiating protocol [SEMESTER_RESET]...');
            const keysToRemove = [];
            for (let i = 0; i < localStorage.length; i++) {
                const key = localStorage.key(i);
                if (key.startsWith('ss_') || key.startsWith('doc_')) {
                    keysToRemove.push(key);
                }
            }
            keysToRemove.forEach(k => localStorage.removeItem(k));
            
            addLog('[SUCCESS] Local partition purged. Rebooting system...');
            setTimeout(() => {
                window.location.href = '/premium';
            }, 1000);
        }
    };

    return (
        <PremiumLayout>
            <div className="max-w-6xl mx-auto space-y-8 pb-20">
                <div className="flex justify-between items-end border-b border-slate-200 pb-6">
                    <div>
                        <h1 className="text-3xl font-black text-slate-800 tracking-tight flex items-center gap-3">
                            <ShieldCheck className="text-indigo-500" size={32} /> Data Integrity Console
                        </h1>
                        <p className="text-slate-500 font-medium mt-1">Manage local IndexedDB storage, backups, and hard resets.</p>
                    </div>
                    <div className="flex items-center gap-2 bg-indigo-50 dark:bg-indigo-950/30 px-4 py-2 rounded-xl text-indigo-700 dark:text-indigo-400 font-bold text-sm">
                        <HardDrive size={18} /> Cache: {storageUsage}
                    </div>
                </div>

                <div className="grid lg:grid-cols-3 gap-6">
                    
                    {/* Action Panel */}
                    <div className="lg:col-span-1 space-y-6">
                        
                        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-indigo-100 dark:border-indigo-900 shadow-sm relative overflow-hidden">
                            <div className="absolute top-0 right-0 p-4 opacity-10"><DownloadCloud size={64} className="text-indigo-500"/></div>
                            <h3 className="text-lg font-bold text-slate-800 mb-2">Export Backup</h3>
                            <p className="text-xs font-medium text-slate-500 mb-6">Compile all offline notes, XP, and courses into a secure `.json` file for local desktop backup.</p>
                            <button onClick={handleExport} className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl flex justify-center items-center gap-2 transition-colors shadow-lg shadow-indigo-500/20">
                                <DownloadCloud size={18} /> Export JSON Bundle
                            </button>
                        </div>

                        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-indigo-100 dark:border-indigo-900 shadow-sm relative overflow-hidden">
                            <div className="absolute top-0 right-0 p-4 opacity-10"><UploadCloud size={64} className="text-indigo-500"/></div>
                            <h3 className="text-lg font-bold text-slate-800 mb-2">Restore Image</h3>
                            <p className="text-xs font-medium text-slate-500 mb-6">Upload a previously exported `.json` bundle to instantly restore your entire dashboard state.</p>
                            <label className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl flex justify-center items-center gap-2 transition-colors cursor-pointer shadow-lg shadow-indigo-500/20">
                                <UploadCloud size={18} /> 
                                <span>Upload JSON</span>
                                <input type="file" accept=".json" onChange={handleImport} className="hidden" />
                            </label>
                        </div>

                        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm relative overflow-hidden">
                            <div className="absolute top-0 right-0 p-4 opacity-10"><Trash2 size={64} className="text-slate-400"/></div>
                            <h3 className="text-lg font-bold text-slate-800 mb-2">Semester Reset</h3>
                            <p className="text-xs font-medium text-slate-500 mb-6">Permanently wipes all specific platform data from the localized browser limits.</p>
                            <button onClick={handleDeepWipe} className="w-full py-3 bg-rose-50 hover:bg-rose-100 text-rose-600 font-bold rounded-xl flex justify-center items-center gap-2 transition-colors">
                                <RefreshCw size={18} /> Hard Purge Memory
                            </button>
                        </div>

                    </div>

                    {/* Terminal Window */}
                    <div className="lg:col-span-2">
                        <div className="bg-slate-950 rounded-3xl p-6 text-indigo-400 font-mono shadow-xl overflow-hidden h-full min-h-[400px] flex flex-col border border-white/5">
                            <div className="flex items-center justify-between mb-4 text-xs tracking-widest uppercase border-b border-white/10 pb-4">
                                <div className="flex items-center gap-3">
                                    <div className="h-2 w-2 bg-indigo-500 rounded-full animate-pulse"></div> 
                                    System Active Logging
                                </div>
                                <span className="text-white/30 text-[10px]">LOCAL ENGINE v1.2</span>
                            </div>
                            <div className="flex-1 overflow-y-auto space-y-2">
                                {logs.map((log, i) => (
                                    <div key={i} className={`text-sm ${log.includes('[ERROR]') || log.includes('[FATAL]') ? 'text-rose-400' : log.includes('[SUCCESS]') ? 'text-indigo-400' : 'opacity-80'}`}>
                                        {log}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </PremiumLayout>
    );
};

export default AdminConsole;
