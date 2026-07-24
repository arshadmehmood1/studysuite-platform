import React, { useState, useEffect } from 'react';
import { Plus, Trash2, CheckCircle, Circle, BookOpen, ChevronRight, ChevronDown, Target, Brain, Sparkles, Layers, ListChecks } from 'lucide-react';
import ToolLayout from '../../components/layout/ToolLayout';

const SyllabusTracker = () => {
    const [courses, setCourses] = useState(() => {
        const saved = localStorage.getItem('studysuite_syllabus');
        if (saved) return JSON.parse(saved);
        return [
            {
                id: 1,
                name: 'Data Structures',
                expanded: true,
                topics: [
                    { id: 101, title: 'Arrays & Linked Lists', completed: true },
                    { id: 102, title: 'Trees and Graphs', completed: false },
                    { id: 103, title: 'Hash Tables', completed: false }
                ]
            }
        ];
    });

    const [newCourseName, setNewCourseName] = useState('');
    const [newTopicNames, setNewTopicNames] = useState({});

    useEffect(() => {
        localStorage.setItem('studysuite_syllabus', JSON.stringify(courses));
    }, [courses]);

    const addCourse = (e) => {
        e.preventDefault();
        if (!newCourseName.trim()) return;
        setCourses([...courses, { id: Date.now(), name: newCourseName, expanded: true, topics: [] }]);
        setNewCourseName('');
    };

    const deleteCourse = (id) => {
        setCourses(courses.filter(c => c.id !== id));
    };

    const toggleCourseExpanded = (id) => {
        setCourses(courses.map(c => c.id === id ? { ...c, expanded: !c.expanded } : c));
    };

    const addTopic = (courseId, e) => {
        e.preventDefault();
        const topicName = newTopicNames[courseId];
        if (!topicName?.trim()) return;

        setCourses(courses.map(course => {
            if (course.id === courseId) {
                return {
                    ...course,
                    topics: [...course.topics, { id: Date.now(), title: topicName, completed: false }]
                };
            }
            return course;
        }));

        setNewTopicNames({ ...newTopicNames, [courseId]: '' });
    };

    const toggleTopic = (courseId, topicId) => {
        setCourses(courses.map(course => {
            if (course.id === courseId) {
                return {
                    ...course,
                    topics: course.topics.map(t => t.id === topicId ? { ...t, completed: !t.completed } : t)
                };
            }
            return course;
        }));
    };

    const deleteTopic = (courseId, topicId) => {
        setCourses(courses.map(course => {
            if (course.id === courseId) {
                return {
                    ...course,
                    topics: course.topics.filter(t => t.id !== topicId)
                };
            }
            return course;
        }));
    };

    const calculateProgress = (topics) => {
        if (topics.length === 0) return 0;
        const comp = topics.filter(t => t.completed).length;
        return Math.round((comp / topics.length) * 100);
    };

    const overallProgress = () => {
        let totalTopics = 0;
        let totalCompleted = 0;
        courses.forEach(c => {
            totalTopics += c.topics.length;
            totalCompleted += c.topics.filter(t => t.completed).length;
        });
        if (totalTopics === 0) return 0;
        return Math.round((totalCompleted / totalTopics) * 100);
    };

    return (
        <ToolLayout
            title="Syllabus Mastery Tracker"
            subtitle="Deconstruct complex curricula into actionable milestones. Visualize your academic velocity with precision analytics."
            badge="Academic Suite"
        >
            <div className="max-w-5xl mx-auto">

                {/* Global Progress Matrix */}
                <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-12 gap-8 bg-white/40 dark:bg-slate-900/40 backdrop-blur-md p-8 rounded-[2.5rem] border border-white/20">
                    <div className="flex items-center gap-5">
                        <div className="h-16 w-16 bg-indigo-600 rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-500/20">
                            <Target className="h-8 w-8 text-white" />
                        </div>
                        <div>
                            <h3 className="text-[10px] font-black uppercase text-slate-400 tracking-[0.2em] mb-1">Semester Velocity</h3>
                            <div className="flex items-baseline gap-2">
                                <span className="text-4xl font-black text-slate-900 dark:text-white">{overallProgress()}%</span>
                                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Complete</span>
                            </div>
                        </div>
                    </div>

                    <div className="flex-1 w-full lg:max-w-sm space-y-3">
                        <div className="flex justify-between text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">
                            <span>Neural Map Progress</span>
                            <span>{overallProgress()}%</span>
                        </div>
                        <div className="h-3 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden p-0.5">
                            <div
                                className="h-full bg-indigo-500 rounded-full transition-all duration-1000 ease-out shadow-[0_0_15px_rgba(99,102,241,0.3)]"
                                style={{ width: `${overallProgress()}%` }}
                            ></div>
                        </div>
                    </div>
                </div>

                {/* Command Bar */}
                <div className="glass-card rounded-[2rem] p-4 mb-10 border-indigo-500/10">
                    <form onSubmit={addCourse} className="flex gap-4">
                        <div className="relative flex-1 group">
                            <div className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-500 transition-colors">
                                <BookOpen className="h-5 w-5" />
                            </div>
                            <input
                                type="text"
                                placeholder="Register a new academic domain (e.g. Physics 101)"
                                className="w-full bg-slate-50 dark:bg-slate-800/50 rounded-xl border-0 py-4 pl-14 pr-6 text-slate-900 dark:text-white font-bold placeholder:text-slate-300 focus:ring-2 focus:ring-indigo-500/50"
                                value={newCourseName}
                                onChange={(e) => setNewCourseName(e.target.value)}
                            />
                        </div>
                        <button
                            type="submit"
                            className="flex items-center gap-3 px-8 py-4 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-black uppercase tracking-widest hover:scale-105 active:scale-95 transition-all shadow-xl"
                        >
                            <Plus className="h-4 w-4" /> Add Domain
                        </button>
                    </form>
                </div>

                {/* Academic Domains */}
                <div className="space-y-6">
                    {courses.length === 0 ? (
                        <div className="glass-card rounded-[3rem] p-24 text-center animate-fade-in-up">
                            <div className="h-24 w-24 bg-slate-100 dark:bg-slate-800 rounded-[2.5rem] flex items-center justify-center mx-auto mb-8 opacity-50">
                                <Layers className="h-12 w-12 text-slate-400" />
                            </div>
                            <h3 className="text-2xl font-black text-slate-900 dark:text-white mb-4">Empty Curriculum</h3>
                            <p className="text-slate-500 max-w-sm mx-auto text-sm font-medium uppercase tracking-widest">Add your first domain to begin deconstruction.</p>
                        </div>
                    ) : (
                        courses.map(course => {
                            const progress = calculateProgress(course.topics);

                            return (
                                <div key={course.id} className="glass-card rounded-[2.5rem] overflow-hidden border-indigo-500/5 hover:border-indigo-500/20 transition-all duration-500">
                                    {/* Domain Header */}
                                    <div
                                        className="p-6 sm:p-8 flex items-center justify-between cursor-pointer hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors"
                                        onClick={() => toggleCourseExpanded(course.id)}
                                    >
                                        <div className="flex items-center gap-6 flex-1">
                                            <div className="h-14 w-14 bg-slate-50 dark:bg-slate-800 rounded-2xl flex items-center justify-center text-slate-400">
                                                {course.expanded ? <ChevronDown className="h-6 w-6" /> : <ChevronRight className="h-6 w-6" />}
                                            </div>
                                            <div className="flex-1">
                                                <h3 className="text-xl font-black text-slate-900 dark:text-white font-heading">{course.name}</h3>
                                                <div className="flex items-center gap-4 mt-3 max-w-sm">
                                                    <div className="flex-1 bg-slate-100 dark:bg-slate-800 rounded-full h-1.5 p-0.5">
                                                        <div
                                                            className={`h-full rounded-full transition-all duration-700 ${progress === 100 ? 'bg-emerald-500' : 'bg-indigo-500'}`}
                                                            style={{ width: `${progress}%` }}
                                                        ></div>
                                                    </div>
                                                    <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{progress}%</span>
                                                </div>
                                            </div>
                                        </div>

                                        <button
                                            onClick={(e) => { e.stopPropagation(); deleteCourse(course.id); }}
                                            className="h-12 w-12 flex items-center justify-center text-slate-300 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/20 rounded-xl transition-all"
                                        >
                                            <Trash2 className="h-5 w-5" />
                                        </button>
                                    </div>

                                    {/* Milestones List */}
                                    {course.expanded && (
                                        <div className="border-t border-slate-100 dark:border-slate-800 bg-slate-50/30 dark:bg-slate-900/40 p-6 sm:px-10 sm:pb-10">
                                            <div className="space-y-3 mb-8">
                                                {course.topics.length === 0 ? (
                                                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest text-center py-8">No milestones defined for this domain.</p>
                                                ) : (
                                                    course.topics.map(topic => (
                                                        <div
                                                            key={topic.id}
                                                            className={`flex items-center gap-4 p-5 rounded-2xl border transition-all duration-500 group ${topic.completed
                                                                ? 'bg-emerald-50/50 dark:bg-emerald-950/10 border-emerald-100 dark:border-emerald-900/30 opacity-70'
                                                                : 'bg-white dark:bg-slate-800 border-white/20 dark:border-slate-700 shadow-sm'
                                                                }`}
                                                        >
                                                            <button
                                                                onClick={() => toggleTopic(course.id, topic.id)}
                                                                className="flex-shrink-0 transition-transform active:scale-90"
                                                            >
                                                                {topic.completed
                                                                    ? <CheckCircle className="h-7 w-7 text-emerald-500" />
                                                                    : <Circle className="h-7 w-7 text-slate-300 dark:text-slate-600 group-hover:text-indigo-500 transition-colors" />
                                                                }
                                                            </button>

                                                            <span className={`flex-1 text-sm font-bold tracking-tight ${topic.completed ? 'text-slate-500 line-through' : 'text-slate-900 dark:text-white'}`}>
                                                                {topic.title}
                                                            </span>

                                                            <button
                                                                onClick={() => deleteTopic(course.id, topic.id)}
                                                                className="opacity-0 group-hover:opacity-100 h-10 w-10 flex items-center justify-center text-slate-300 hover:text-rose-500 hover:bg-rose-50 rounded-lg transition-all"
                                                            >
                                                                <Trash2 className="h-4 w-4" />
                                                            </button>
                                                        </div>
                                                    ))
                                                )}
                                            </div>

                                            {/* Advanced Topic Injector */}
                                            <form onSubmit={(e) => addTopic(course.id, e)} className="flex gap-3">
                                                <input
                                                    type="text"
                                                    placeholder="Inject new milestone..."
                                                    className="flex-1 bg-white/50 dark:bg-slate-800/50 rounded-xl border-slate-200 dark:border-slate-700 py-3.5 px-6 text-sm font-bold text-slate-900 dark:text-white placeholder:text-slate-300 focus:ring-2 focus:ring-indigo-500/50"
                                                    value={newTopicNames[course.id] || ''}
                                                    onChange={(e) => setNewTopicNames({ ...newTopicNames, [course.id]: e.target.value })}
                                                />
                                                <button
                                                    type="submit"
                                                    className="px-8 flex items-center gap-2 rounded-xl bg-indigo-600 text-white text-[10px] font-black uppercase tracking-widest hover:scale-105 transition-all shadow-lg shadow-indigo-500/20"
                                                >
                                                    <Sparkles className="h-4 w-4" /> Inject
                                                </button>
                                            </form>
                                        </div>
                                    )}
                                </div>
                            );
                        })
                    )}
                </div>

                {/* Academic Meta */}
                <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6">
                    <div className="glass p-6 rounded-3xl flex items-center gap-4">
                        <div className="h-10 w-10 bg-indigo-500/10 rounded-xl flex items-center justify-center">
                            <ListChecks className="h-5 w-5 text-indigo-500" />
                        </div>
                        <div>
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Domains</p>
                            <p className="text-sm font-black text-slate-900 dark:text-white">{courses.length}</p>
                        </div>
                    </div>
                    <div className="glass p-6 rounded-3xl flex items-center gap-4">
                        <div className="h-10 w-10 bg-emerald-500/10 rounded-xl flex items-center justify-center">
                            <Brain className="h-5 w-5 text-emerald-500" />
                        </div>
                        <div>
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Focus Level</p>
                            <p className="text-sm font-black text-slate-900 dark:text-white">Peak Performance</p>
                        </div>
                    </div>
                </div>

            </div>
        </ToolLayout>
    );
};

export default SyllabusTracker;
