import React, { useState, useEffect } from 'react';
import { Calculator, AlertTriangle, CheckCircle2, ArrowRight, Save, Trash2 } from 'lucide-react';
import ToolLayout from '../../components/layout/ToolLayout';
import { useStudyEngine } from '../../context/StudyEngineContext';

const AttendanceCalculator = () => {
    const { attendance, setAttendance, academicProfile, addXP } = useStudyEngine();
    
    const [selectedSubject, setSelectedSubject] = useState('');
    const [totalClasses, setTotalClasses] = useState('');
    const [attendedClasses, setAttendedClasses] = useState('');
    const [targetPercentage, setTargetPercentage] = useState('75');

    const [currentPercentage, setCurrentPercentage] = useState(0);
    const [classesToAttend, setClassesToAttend] = useState(0);
    const [classesCanMiss, setClassesCanMiss] = useState(0);

    useEffect(() => {
        const total = parseInt(totalClasses) || 0;
        const attended = parseInt(attendedClasses) || 0;
        const target = parseInt(targetPercentage) || 75;

        if (total > 0) {
            const percentage = (attended / total) * 100;
            setCurrentPercentage(percentage.toFixed(1));

            if (percentage < target) {
                const needed = Math.ceil(((target * total) - (100 * attended)) / (100 - target));
                setClassesToAttend(needed > 0 ? needed : 0);
                setClassesCanMiss(0);
            } else {
                const missable = Math.floor(((100 * attended) - (target * target)) / target); // Fix: this was target*total in original but missing logic for safety
                const actualMissable = Math.floor((attended - (target * total / 100)));
                setClassesCanMiss(actualMissable > 0 ? actualMissable : 0);
                setClassesToAttend(0);
            }
        } else {
            setCurrentPercentage(0);
            setClassesToAttend(0);
            setClassesCanMiss(0);
        }
    }, [totalClasses, attendedClasses, targetPercentage]);

    const handleSaveRecord = () => {
        if (!selectedSubject || !totalClasses || !attendedClasses) return alert("Select a subject and enter class counts.");
        
        const newRecord = {
            subject: selectedSubject,
            attended: parseInt(attendedClasses),
            total: parseInt(totalClasses),
            target: parseInt(targetPercentage)
        };

        const existingIndex = attendance.findIndex(a => a.subject === selectedSubject);
        if (existingIndex > -1) {
            const updated = [...attendance];
            updated[existingIndex] = newRecord;
            setAttendance(updated);
        } else {
            setAttendance([...attendance, newRecord]);
        }
        
        addXP(10, `Updated Attendance for ${selectedSubject}`);
        alert("Attendance record saved to your offline profile!");
    };

    const handleDeleteRecord = (subject) => {
        setAttendance(attendance.filter(a => a.subject !== subject));
    };

    return (
        <ToolLayout
            title="Attendance Regulator"
            subtitle="Find out exactly how many classes you need to attend (or can safely miss) to maintain your target attendance."
            badge="Academic Integrity"
        >
            <div className="flex flex-col lg:flex-row gap-8 pb-20">
                {/* Calculator Form */}
                <div className="flex-1 space-y-6">
                    <div className="glass-card rounded-[2rem] p-6 sm:p-10">
                        <div className="space-y-6">
                            <div>
                                <label className="text-xs font-bold text-slate-400 uppercase mb-3 block tracking-widest">
                                    Course / Subject
                                </label>
                                <select 
                                    className="w-full rounded-xl border-0 py-4 px-6 text-slate-900 shadow-sm ring-1 ring-inset ring-slate-200 focus:ring-2 focus:ring-inset focus:ring-indigo-600 dark:bg-slate-800/50 dark:text-white dark:ring-slate-700/50 sm:text-lg font-bold transition-all appearance-none"
                                    value={selectedSubject}
                                    onChange={(e) => setSelectedSubject(e.target.value)}
                                >
                                    <option value="">Select a Subject...</option>
                                    {academicProfile.courses.map(c => (
                                        <option key={c.id} value={c.name}>{c.name}</option>
                                    ))}
                                    <option value="General">Custom/General</option>
                                </select>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="text-xs font-bold text-slate-400 uppercase mb-3 block tracking-widest">
                                        Total Held
                                    </label>
                                    <input
                                        type="number"
                                        placeholder="40"
                                        className="w-full rounded-xl border-0 py-4 px-6 text-slate-900 shadow-sm ring-1 ring-inset ring-slate-200 focus:ring-2 focus:ring-inset focus:ring-indigo-600 dark:bg-slate-800/50 dark:text-white dark:ring-slate-700/50 sm:text-lg font-bold transition-all"
                                        value={totalClasses}
                                        onChange={(e) => setTotalClasses(e.target.value)}
                                    />
                                </div>
                                <div>
                                    <label className="text-xs font-bold text-slate-400 uppercase mb-3 block tracking-widest">
                                        Attended
                                    </label>
                                    <input
                                        type="number"
                                        placeholder="28"
                                        className="w-full rounded-xl border-0 py-4 px-6 text-slate-900 shadow-sm ring-1 ring-inset ring-slate-200 focus:ring-2 focus:ring-inset focus:ring-indigo-600 dark:bg-slate-800/50 dark:text-white dark:ring-slate-700/50 sm:text-lg font-bold transition-all"
                                        value={attendedClasses}
                                        onChange={(e) => setAttendedClasses(e.target.value)}
                                    />
                                </div>
                            </div>

                            <div className="pt-4">
                                <label className="text-xs font-bold text-slate-400 uppercase mb-6 flex justify-between tracking-widest">
                                    <span>Target Attendance %</span>
                                    <span className="text-indigo-600 dark:text-indigo-400 font-black text-lg">{targetPercentage}%</span>
                                </label>
                                <input
                                    type="range"
                                    min="50"
                                    max="100"
                                    className="w-full h-3 bg-slate-200 dark:bg-slate-800 rounded-full appearance-none cursor-pointer accent-indigo-500"
                                    value={targetPercentage}
                                    onChange={(e) => setTargetPercentage(e.target.value)}
                                />
                            </div>
                        </div>

                        <button 
                            onClick={handleSaveRecord}
                            className="mt-10 w-full flex items-center justify-center gap-2 rounded-xl bg-slate-900 dark:bg-white px-6 py-4 text-sm font-bold text-white dark:text-slate-900 hover:scale-[1.02] active:scale-95 transition-all shadow-xl"
                        >
                            <Save size={18} /> Save Record to Dashboard
                        </button>
                    </div>

                    {/* Saved Records List */}
                    {attendance.length > 0 && (
                        <div className="bg-white rounded-[2rem] p-6 border border-slate-100 shadow-sm">
                            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Subject Library</h3>
                            <div className="space-y-3">
                                {attendance.map((rec) => (
                                    <div key={rec.subject} className="flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-100">
                                        <div>
                                            <p className="font-bold text-slate-800">{rec.subject}</p>
                                            <p className="text-xs font-medium text-slate-500">{rec.attended} / {rec.total} ({(rec.attended/rec.total*100).toFixed(1)}%)</p>
                                        </div>
                                        <div className="flex items-center gap-4">
                                            <span className={`text-xs font-bold px-2 py-1 rounded ${rec.attended/rec.total*100 < rec.target ? 'bg-rose-100 text-rose-600' : 'bg-emerald-100 text-emerald-600'}`}>
                                                {rec.attended/rec.total*100 < rec.target ? 'SHORTFALL' : 'SAFE'}
                                            </span>
                                            <button onClick={() => handleDeleteRecord(rec.subject)} className="text-slate-300 hover:text-rose-500 transition-colors">
                                                <Trash2 size={16} />
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                {/* Results Sidebar */}
                <div className="w-full lg:w-80">
                    <div className="glass-card rounded-[2rem] p-8 text-center sticky top-24 border-indigo-500/20 overflow-hidden group">
                        <div className="absolute -top-10 -right-10 w-32 h-32 bg-indigo-500/20 blur-3xl rounded-full group-hover:bg-indigo-500/30 transition-all duration-700"></div>

                        <div className="relative z-10 text-center">
                            <h2 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Instant Analysis</h2>
                            <div className="flex items-baseline justify-center gap-1 mb-8">
                                <span className="text-7xl font-black tracking-tighter text-slate-900 dark:text-white">{currentPercentage}</span>
                                <span className="text-2xl text-indigo-500 font-bold">%</span>
                            </div>

                            <div className="mt-8">
                                {totalClasses && attendedClasses ? (
                                    classesToAttend > 0 ? (
                                        <div className="bg-amber-50 rounded-[2rem] p-6 border border-amber-100">
                                            <div className="flex items-center justify-center gap-2 text-amber-600 mb-4 font-black uppercase text-[10px] tracking-widest">
                                                <AlertTriangle className="h-4 w-4" />
                                                <span>Shortfall Alert</span>
                                            </div>
                                            <p className="text-sm font-bold text-slate-700 leading-relaxed">
                                                You need to attend <span className="text-amber-600 text-3xl font-black block my-2">{classesToAttend}</span> more classes to maintain {targetPercentage}%.
                                            </p>
                                        </div>
                                    ) : (
                                        <div className="bg-emerald-50 rounded-[2rem] p-6 border border-emerald-100">
                                            <div className="flex items-center justify-center gap-2 text-emerald-600 mb-4 font-black uppercase text-[10px] tracking-widest">
                                                <CheckCircle2 className="h-4 w-4" />
                                                <span>Status: Safe</span>
                                            </div>
                                            <p className="text-sm font-bold text-slate-700 leading-relaxed">
                                                You can safely miss <span className="text-emerald-600 text-3xl font-black block my-2">{classesCanMiss}</span> more classes while staying above {targetPercentage}%.
                                            </p>
                                        </div>
                                    )
                                ) : (
                                    <div className="h-32 flex items-center justify-center bg-slate-50 rounded-[2rem] border border-dashed border-slate-200">
                                        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Awaiting Input...</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </ToolLayout>
    );
};

export default AttendanceCalculator;
