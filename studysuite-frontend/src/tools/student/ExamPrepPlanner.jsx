import React, { useState, useEffect } from 'react';
import { Calendar as CalendarIcon, Clock, Book, CheckCircle, Circle, Trash2, Plus, Zap, Target, Sparkles, ChevronRight, Activity } from 'lucide-react';
import ToolLayout from '../../components/layout/ToolLayout';

const ExamPrepPlanner = () => {
    const [exams, setExams] = useState(() => {
        const saved = localStorage.getItem('studysuite_exams');
        if (saved) return JSON.parse(saved);
        return [
            {
                id: 1,
                subject: 'Calculus II',
                date: '2024-05-15',
                topics: [
                    { id: 101, name: 'Integration Techniques', completed: true },
                    { id: 102, name: 'Series and Sequences', completed: false }
                ]
            }
        ];
    });

    const [newSubject, setNewSubject] = useState('');
    const [newDate, setNewDate] = useState('');
    const [newTopicNames, setNewTopicNames] = useState({});

    useEffect(() => {
        localStorage.setItem('studysuite_exams', JSON.stringify(exams));
    }, [exams]);

    const addExam = (e) => {
        e.preventDefault();
        if (!newSubject.trim() || !newDate) return;
        setExams([...exams, { id: Date.now(), subject: newSubject, date: newDate, topics: [] }]);
        setNewSubject('');
        setNewDate('');
    };

    const deleteExam = (id) => {
        setExams(exams.filter(e => e.id !== id));
    };

    const addTopic = (examId, e) => {
        e.preventDefault();
        const topicName = newTopicNames[examId];
        if (!topicName?.trim()) return;

        setExams(exams.map(exam => {
            if (exam.id === examId) {
                return {
                    ...exam,
                    topics: [...exam.topics, { id: Date.now(), name: topicName, completed: false }]
                };
            }
            return exam;
        }));
        setNewTopicNames({ ...newTopicNames, [examId]: '' });
    };

    const toggleTopic = (examId, topicId) => {
        setExams(exams.map(exam => {
            if (exam.id === examId) {
                return {
                    ...exam,
                    topics: exam.topics.map(t => t.id === topicId ? { ...t, completed: !t.completed } : t)
                };
            }
            return exam;
        }));
    };

    const deleteTopic = (examId, topicId) => {
        setExams(exams.map(exam => {
            if (exam.id === examId) {
                return {
                    ...exam,
                    topics: exam.topics.filter(t => t.id !== topicId)
                };
            }
            return exam;
        }));
    };

    const sortedExams = [...exams].sort((a, b) => new Date(a.date) - new Date(b.date));

    const calculateDaysLeft = (dateString) => {
        const examDate = new Date(dateString);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const diffTime = examDate - today;
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        return diffDays;
    };

    return (
        <ToolLayout
            title="Strategic Exam Planner"
            subtitle="Coordinate your revision timeline with surgical precision. Visualize topic mastery and countdown to peak performance."
            badge="Academic Suite"
        >
            <div className="max-w-6xl mx-auto">

                {/* Unified Control Center */}
                <div className="glass-card rounded-[2.5rem] p-8 lg:p-12 mb-12 border-indigo-500/10 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-8 opacity-5">
                        <CalendarIcon className="h-32 w-32 text-indigo-500" />
                    </div>

                    <div className="relative z-10 max-w-2xl">
                        <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-4">Initialize Objective</h3>
                        <form onSubmit={addExam} className="flex flex-col sm:flex-row gap-4">
                            <input
                                type="text"
                                placeholder="Academic Domain (e.g. Organic Chemistry)"
                                className="flex-1 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border-0 py-4 px-6 text-sm font-bold text-slate-900 dark:text-white uppercase tracking-widest focus:ring-2 focus:ring-indigo-500/50"
                                value={newSubject}
                                onChange={(e) => setNewSubject(e.target.value)}
                                required
                            />
                            <div className="relative group/date sm:w-56">
                                <input
                                    type="date"
                                    className="w-full bg-slate-50 dark:bg-slate-800/50 rounded-2xl border-0 py-4 px-6 text-xs font-black text-slate-900 dark:text-white focus:ring-2 focus:ring-indigo-500/50 appearance-none"
                                    value={newDate}
                                    onChange={(e) => setNewDate(e.target.value)}
                                    required
                                />
                                <CalendarIcon className="absolute right-6 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 pointer-events-none group-focus-within/date:text-indigo-500" />
                            </div>
                            <button
                                type="submit"
                                className="px-10 py-4 rounded-2xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-[10px] font-black uppercase tracking-[0.2em] hover:scale-105 active:scale-95 transition-all shadow-xl"
                            >
                                Schedule
                            </button>
                        </form>
                    </div>
                </div>

                {/* Exams Matrix */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {sortedExams.length === 0 ? (
                        <div className="lg:col-span-2 glass-card rounded-[3rem] p-24 text-center opacity-40">
                            <Clock className="h-20 w-20 mx-auto mb-8 text-slate-300" />
                            <h3 className="text-xl font-black text-slate-900 dark:text-white uppercase tracking-tighter">Quiet Horizon</h3>
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mt-2">No upcoming assessments detected.</p>
                        </div>
                    ) : (
                        sortedExams.map((exam) => {
                            const progress = exam.topics.length === 0 ? 0 : Math.round((exam.topics.filter(t => t.completed).length / exam.topics.length) * 100);
                            const daysLeft = calculateDaysLeft(exam.date);
                            const isUrgent = daysLeft <= 7;

                            return (
                                <div key={exam.id} className="group glass-card rounded-[2.5rem] overflow-hidden flex flex-col border-indigo-500/5 hover:border-indigo-500/20 transition-all duration-700">
                                    {/* Subject Metadata */}
                                    <div className={`p-8 lg:p-10 border-b flex justify-between items-start bg-slate-50/50 dark:bg-slate-900/50 ${isUrgent ? 'border-amber-500/20' : 'border-slate-100 dark:border-slate-800'}`}>
                                        <div className="space-y-4">
                                            <h3 className="text-2xl font-black text-slate-900 dark:text-white tracking-tighter uppercase font-heading">{exam.subject}</h3>
                                            <div className="flex flex-wrap gap-4">
                                                <div className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700">
                                                    <CalendarIcon className="h-4 w-4 text-indigo-500" />
                                                    <span className="text-[10px] font-black text-slate-600 dark:text-slate-400 uppercase tracking-widest">
                                                        {new Date(exam.date).toLocaleDateString('en-US', { day: 'numeric', month: 'short' })}
                                                    </span>
                                                </div>
                                                <div className={`flex items-center gap-2 px-4 py-2 rounded-xl shadow-sm border ${isUrgent ? 'bg-amber-50 dark:bg-amber-900/20 border-amber-200 text-amber-600' : 'bg-indigo-50 dark:bg-indigo-900/20 border-indigo-100 text-indigo-500'
                                                    }`}>
                                                    <Zap className="h-4 w-4" />
                                                    <span className="text-[10px] font-black uppercase tracking-widest">
                                                        {daysLeft < 0 ? 'Passed' : daysLeft === 0 ? 'T-Zero' : `${daysLeft} Days`}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                        <button
                                            onClick={() => deleteExam(exam.id)}
                                            className="h-12 w-12 flex items-center justify-center text-slate-300 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/20 rounded-2xl transition-all"
                                        >
                                            <Trash2 className="h-5 w-5" />
                                        </button>
                                    </div>

                                    {/* Prep Progress Matrix */}
                                    <div className="p-8 lg:p-10 flex-1 flex flex-col">
                                        <div className="mb-10">
                                            <div className="flex justify-between text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-3 px-1">
                                                <span>Mastery Index</span>
                                                <span className={progress === 100 ? 'text-emerald-500' : ''}>{progress}%</span>
                                            </div>
                                            <div className="h-2 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden p-0.5">
                                                <div
                                                    className={`h-full rounded-full transition-all duration-1000 shadow-[0_0_10px_rgba(99,102,241,0.3)] ${progress === 100 ? 'bg-emerald-500' : 'bg-indigo-500'}`}
                                                    style={{ width: `${progress}%` }}
                                                ></div>
                                            </div>
                                        </div>

                                        <div className="flex-1 space-y-3 mb-10 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
                                            {exam.topics.length === 0 ? (
                                                <div className="text-center py-12 bg-slate-50/50 dark:bg-slate-800/20 rounded-3xl border border-dashed border-slate-200 dark:border-slate-800 opacity-50">
                                                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Awaiting topic deconstruction...</p>
                                                </div>
                                            ) : (
                                                exam.topics.map(topic => (
                                                    <div
                                                        key={topic.id}
                                                        className={`flex items-center gap-4 p-4 rounded-2xl border transition-all group/topic ${topic.completed
                                                            ? 'bg-emerald-50/50 dark:bg-emerald-950/10 border-emerald-100 dark:border-emerald-900/30 opacity-70'
                                                            : 'bg-white dark:bg-slate-800 border-white/20 dark:border-slate-700 shadow-sm'
                                                            }`}
                                                    >
                                                        <button onClick={() => toggleTopic(exam.id, topic.id)} className="flex-shrink-0 transition-transform active:scale-95">
                                                            {topic.completed
                                                                ? <CheckCircle className="h-6 w-6 text-emerald-500" />
                                                                : <Circle className="h-6 w-6 text-slate-300 group-hover/topic:text-indigo-500 transition-colors" />
                                                            }
                                                        </button>
                                                        <span className={`flex-1 text-sm font-bold tracking-tight ${topic.completed ? 'line-through text-slate-500' : 'text-slate-900 dark:text-white'}`}>
                                                            {topic.name}
                                                        </span>
                                                        <button
                                                            onClick={() => deleteTopic(exam.id, topic.id)}
                                                            className="opacity-0 group-hover/topic:opacity-100 h-8 w-8 flex items-center justify-center text-slate-300 hover:text-rose-500 transition-all"
                                                        >
                                                            <Trash2 className="h-4 w-4" />
                                                        </button>
                                                    </div>
                                                ))
                                            )}
                                        </div>

                                        {/* Topic Injector */}
                                        <form onSubmit={(e) => addTopic(exam.id, e)} className="relative group/input">
                                            <div className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400">
                                                <Book className="h-4 w-4" />
                                            </div>
                                            <input
                                                type="text"
                                                placeholder="Deconstruct Topic..."
                                                className="w-full bg-slate-50/50 dark:bg-slate-800/50 rounded-2xl border-0 py-4 pl-14 pr-14 text-xs font-black text-slate-900 dark:text-white uppercase tracking-widest focus:ring-2 focus:ring-indigo-500/50"
                                                value={newTopicNames[exam.id] || ''}
                                                onChange={(e) => setNewTopicNames({ ...newTopicNames, [exam.id]: e.target.value })}
                                            />
                                            <button
                                                type="submit"
                                                className="absolute right-3 top-1/2 -translate-y-1/2 h-10 w-10 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-xl flex items-center justify-center hover:scale-110 active:scale-95 transition-all shadow-lg"
                                            >
                                                <Plus className="h-4 w-4" />
                                            </button>
                                        </form>

                                    </div>
                                </div>
                            );
                        })
                    )}
                </div>

                {/* Analytical Footprint */}
                <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-8">
                    <div className="glass-card rounded-[2rem] p-8 flex items-center gap-6">
                        <div className="h-14 w-14 bg-indigo-100 dark:bg-indigo-900/40 rounded-2xl flex items-center justify-center">
                            <Target className="h-6 w-6 text-indigo-500" />
                        </div>
                        <div>
                            <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Objectives</h4>
                            <p className="text-xl font-black text-slate-900 dark:text-white">{exams.length}</p>
                        </div>
                    </div>
                    <div className="glass-card rounded-[2rem] p-8 flex items-center gap-6 sm:col-span-2 bg-slate-900 dark:bg-white text-white dark:text-slate-900 border-0">
                        <div className="h-14 w-14 bg-white/10 dark:bg-slate-900/10 rounded-2xl flex items-center justify-center">
                            <Sparkles className="h-6 w-6 text-indigo-500" />
                        </div>
                        <div className="flex-1">
                            <h4 className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-1">Neural Readiness</h4>
                            <div className="h-1.5 w-full bg-white/10 dark:bg-slate-900/10 rounded-full mt-2">
                                <div className="h-full bg-indigo-500 rounded-full animate-pulse" style={{ width: '65%' }}></div>
                            </div>
                        </div>
                        <Activity className="h-6 w-6 opacity-20 hidden md:block" />
                    </div>
                </div>

            </div>
        </ToolLayout>
    );
};

export default ExamPrepPlanner;
