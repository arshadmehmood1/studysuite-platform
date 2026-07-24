import React, { useState, useEffect } from 'react';
import { useStudyEngine } from '../context/StudyEngineContext';
import { useDocuments } from '../context/DocumentContext';
import { 
    Clock, 
    Book, 
    Star, 
    CheckCircle2, 
    Flame, 
    Play, 
    Pause,
    Trophy, 
    Calendar,
    Zap, Target, 
    LayoutDashboard, TrendingUp,
    Shield, Award, GraduationCap, ArrowRight,
    Search, Sparkles
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import SmartSyllabusAI from '../components/dashboard/SmartSyllabusAI';

const PremiumDashboard = () => {
    const { 
        xp, totalStudySeconds, tasks, attendance, 
        academicProfile, getRecommendations, addXP, courses, xpHistory, 
        quizzes, semesterConfig, completeTask, streak 
    } = useStudyEngine();
    const { documents } = useDocuments();

    // Re-use logic for consistency
    const calculateProductivityScore = () => {
        const completedTasks = tasks.filter(t => t.completed).length;
        const totalPossibleTasks = tasks.length || 1;
        const taskRatio = completedTasks / totalPossibleTasks;
        const focusScore = Math.min(1, (totalStudySeconds / 3600) / 10);
        const attendanceScore = attendance && attendance.length > 0 
            ? attendance.reduce((acc, curr) => acc + (curr.attended / curr.total), 0) / attendance.length 
            : 0.8;
        return Math.round((taskRatio * 0.4 + focusScore * 0.4 + attendanceScore * 0.2) * 100);
    };

    const prodScore = calculateProductivityScore();
    const navigate = useNavigate();

    // XP Level Logic
    const level = Math.floor(xp / 1000) + 1;
    const getTier = (score) => {
        if (score > 90) return { name: 'Genius', color: 'text-emerald-500', icon: <GraduationCap size={16} /> };
        if (score > 70) return { name: 'Scholar', color: 'text-blue-500', icon: <Award size={16} /> };
        return { name: 'Student', color: 'text-slate-400', icon: <Zap size={16} /> };
    };

    const tier = getTier(prodScore);

    // Mock leaderboards
    const leaderboard = [
        { rank: 1, name: 'Sara', points: '3200 pts', avatar: 'https://i.pravatar.cc/150?img=5' },
        { rank: 2, name: 'Ahmed', points: '2850 pts', avatar: 'https://i.pravatar.cc/150?img=12' },
        { rank: 3, name: 'Zainab', points: '2600 pts', avatar: 'https://i.pravatar.cc/150?img=9' },
    ];

    // Chart Data
    const maxDayXP = Math.max(100, ...xpHistory.map(h => h.xp));
    const weeklyData = xpHistory.map(h => Math.max(5, (h.xp / maxDayXP) * 100));

    // Aggregates
    const coursesInProgress = courses.filter(c => c.progress < 100).length;
    const totalCourses = courses.length;

    // Time Formatting
    const totalMinutes = Math.floor(totalStudySeconds / 60);
    const studyHours = Math.floor(totalMinutes / 60);
    const studyMins = totalMinutes % 60;
    const timeDisplay = studyHours > 0 ? `${studyHours}h ${studyMins}m` : `${studyMins}m ${totalStudySeconds % 60}s`;

    // Monthly Goal progress
    const goalHours = 30;
    const currentGoalHours = (totalStudySeconds / 3600).toFixed(1);
    const goalProgressPct = Math.min(100, (currentGoalHours / goalHours) * 100);

    // Semester Progress
    const calculateSemesterProgress = () => {
        const start = new Date(semesterConfig.startDate).getTime();
        const end = new Date(semesterConfig.endDate).getTime();
        const now = Date.now();
        if (now >= end) return 100;
        if (now <= start) return 0;
        return ((now - start) / (end - start)) * 100;
    };
    const semesterProgress = calculateSemesterProgress().toFixed(1);

    // Latest dynamic items
    const lastCourse = courses.length > 0 ? courses[courses.length - 1] : null;
    const latestDoc = documents?.length > 0 ? documents[documents.length - 1] : null;

    // Focus Hub Logic
    const [isPlaying, setIsPlaying] = useState(false);
    const [audioProgress, setAudioProgress] = useState(0);

    useEffect(() => {
        let interval;
        if (isPlaying) {
            interval = setInterval(() => {
                setAudioProgress(p => p >= 100 ? 0 : p + 0.5);
            }, 500);
        }
        return () => clearInterval(interval);
    }, [isPlaying]);

    return (
        <>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pb-20">
                
                <div className="lg:col-span-7 space-y-4">
                    <h3 className="text-lg font-bold text-white">Study Overview</h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl p-5 text-white shadow-md shadow-blue-500/20">
                            <div className="flex justify-between items-start mb-2">
                                <h4 className="text-2xl lg:text-3xl font-bold tracking-tight">{timeDisplay}</h4>
                                <Clock className="text-white/80 opacity-50" size={20} />
                            </div>
                            <p className="text-[10px] sm:text-xs font-medium text-blue-100">Study Time</p>
                        </div>
                        <div className={`bg-orange-500/10 rounded-2xl p-5 text-orange-300 shadow-sm border border-orange-500/20 ${(coursesInProgress > 0) ? 'animate-pulse-gentle' : ''}`}>
                            <div className="flex justify-between items-start mb-2">
                                <h4 className="text-2xl lg:text-3xl font-bold tracking-tight">{coursesInProgress || 0}/{totalCourses || 0}</h4>
                            </div>
                            <p className="text-[10px] sm:text-xs font-medium text-orange-400/70">Active</p>
                        </div>
                        <div className="bg-indigo-500/10 rounded-2xl p-5 text-indigo-300 shadow-sm border border-indigo-500/20">
                            <div className="flex justify-between items-start mb-2">
                                <h4 className="text-2xl lg:text-3xl font-bold tracking-tight">{xp.toLocaleString()}</h4>
                            </div>
                            <p className="text-[10px] sm:text-xs font-medium text-indigo-400/70">Points</p>
                        </div>
                        <div onClick={() => navigate('/tools/calculators/gpa')} className="bg-indigo-500/10 rounded-2xl p-5 text-indigo-300 shadow-sm border border-indigo-500/20 cursor-pointer hover:border-indigo-400 transition-colors">
                            <div className="flex justify-between items-start mb-2">
                                <h4 className="text-2xl lg:text-3xl font-bold tracking-tight">{academicProfile?.gpa || '0.00'}</h4>
                            </div>
                            <p className="text-[10px] sm:text-xs font-medium text-indigo-400/70">Current GPA</p>
                        </div>
                    </div>
                </div>

                <div className="lg:col-span-5 space-y-4">
                    <h3 className="text-lg font-bold text-white">Today's Tasks</h3>
                    <div className="bg-[#1E293B] rounded-2xl p-6 shadow-sm border border-slate-700 h-[140px] overflow-y-auto custom-scrollbar">
                        <div className="space-y-4">
                            {tasks.length === 0 ? (
                                <p className="text-sm text-slate-400">No tasks today. Add some from the Todo app!</p>
                            ) : (
                                tasks.map((task) => (
                                    <div key={task.id} className="flex items-center justify-between group cursor-pointer" onClick={() => completeTask(task.id)}>
                                        <div className="flex items-center gap-3">
                                            <div className={`h-5 w-5 rounded-full flex items-center justify-center transition-colors ${task.completed ? 'bg-indigo-500/20 text-indigo-400' : 'border-2 border-slate-600 group-hover:border-indigo-400'}`}>
                                                {task.completed && <CheckCircle2 size={16} className="fill-indigo-500 text-white" />}
                                            </div>
                                            <span className={`text-sm font-medium transition-all ${task.completed ? 'text-slate-500 line-through' : 'text-slate-200'}`}>{task.title}</span>
                                        </div>
                                        {!task.completed && <CheckCircle2 size={18} className="text-slate-300 opacity-0 group-hover:opacity-100 transition-opacity" />}
                                    </div>
                                ))
                            )}
                        </div>
                    </div>
                </div>

                <div className="lg:col-span-4 space-y-4">
                    <div className="flex justify-between items-center">
                        <h3 className="text-lg font-bold text-white">Weekly Progress (XP)</h3>
                    </div>
                    <div className="bg-[#1E293B] rounded-2xl p-6 shadow-sm border border-slate-700 h-[220px] flex flex-col justify-end">
                        <div className="flex items-end justify-between h-32 mb-4 gap-2">
                            {weeklyData.map((val, i) => (
                                <div key={i} className="w-full bg-slate-700 rounded-md relative group flex flex-col justify-end">
                                    <div 
                                        className="w-full bg-indigo-400 hover:bg-indigo-500 rounded-md transition-all cursor-pointer relative" 
                                        style={{ height: `${val}%` }}
                                    >
                                        <div className="opacity-0 group-hover:opacity-100 absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-[10px] font-bold py-1 px-2 rounded tracking-wide pointer-events-none transition-opacity z-10">
                                            {xpHistory[i]?.xp} XP
                                        </div>
                                    </div>
                                    <div className="text-[10px] font-bold text-slate-400 text-center mt-2">
                                        {xpHistory[i]?.date || ['M', 'T', 'W', 'T', 'F', 'S', 'S'][i]}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="lg:col-span-4 flex flex-col gap-6">
                    <div className="bg-[#0F172A] rounded-2xl p-6 text-white shadow-lg relative overflow-hidden flex-1">
                        <h3 className="text-lg font-bold mb-4 z-10">Goals & Streak</h3>
                        <div className="bg-white/10 rounded-xl p-4 mb-4 flex items-center justify-between z-10">
                            <div className="flex items-center gap-2">
                                <span className="text-sm font-medium">Current Streak: <span className="font-bold">{streak} Days</span></span>
                            </div>
                        </div>
                        <div className="z-10">
                            <div className="text-xs font-medium text-slate-300 mb-2 flex justify-between">
                                <span>Monthly Goal: <span className="font-bold text-white">{currentGoalHours} / {goalHours} Hours</span></span>
                            </div>
                            <div className="h-2 w-full bg-slate-700/50 rounded-full overflow-hidden mb-4">
                                <div className="h-full bg-emerald-400 rounded-full transition-all duration-1000" style={{ width: `${goalProgressPct}%` }}></div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="lg:col-span-4 space-y-4">
                    <h3 className="text-lg font-bold text-white">Mastery</h3>
                    <div className="space-y-4">
                        <div className="flex items-center justify-between p-4 bg-[#1E293B] rounded-2xl border border-slate-700">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-indigo-500/10 text-indigo-400 rounded-lg">
                                    <TrendingUp size={18} />
                                </div>
                                <div>
                                    <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Efficiency</div>
                                    <div className="text-sm font-bold text-slate-200">Productivity Score</div>
                                </div>
                            </div>
                            <div className="text-xl font-black text-indigo-600">{prodScore}%</div>
                        </div>

                        <div className="flex items-center justify-between p-4 bg-[#1E293B] rounded-2xl border border-slate-700">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-amber-500/10 text-amber-400 rounded-lg">
                                    <Book size={18} />
                                </div>
                                <div>
                                    <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Database</div>
                                    <div className="text-sm font-bold text-slate-200">Total Offline Notes</div>
                                </div>
                            </div>
                            <div className="text-xl font-black text-amber-600">{documents.length}</div>
                        </div>
                        
                        <Link 
                            to="/tools/gamification/analytics"
                            className="w-full py-4 mt-2 bg-slate-900 text-white rounded-2xl text-xs font-black uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-black transition-all"
                        >
                            View Deep Intelligence <ArrowRight size={14} />
                        </Link>
                    </div>
                </div>

                <div className="lg:col-span-12 mt-4"><hr className="border-slate-700" /></div>

                <div className="lg:col-span-4 space-y-4">
                    <h3 className="text-lg font-bold text-white">Global Leaderboard</h3>
                    <div className="bg-[#1E293B] rounded-2xl p-6 shadow-sm border border-slate-700 flex flex-col gap-4">
                        {leaderboard.map((user, i) => (
                            <div key={user.rank} className="flex items-center justify-between border-b border-slate-50 last:border-0 pb-3 last:pb-0">
                                <div className="flex items-center gap-3">
                                    <span className="text-xs font-bold text-slate-400 w-3">{user.rank}</span>
                                    <img src={user.avatar} alt="Avatar" className="w-8 h-8 rounded-full shadow-sm" />
                                    <span className="text-sm font-bold text-slate-200">{user.name} <span className="text-slate-400 font-medium ml-1">- {user.points}</span></span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="lg:col-span-4 flex flex-col">
                    <SmartSyllabusAI />
                </div>

                <div className="lg:col-span-4 space-y-4">
                    <h3 className="text-lg font-bold text-white">Focus Hub</h3>
                    <div className="bg-[#1DB954]/10 rounded-2xl p-6 shadow-sm border border-[#1DB954]/20 flex flex-col items-center text-center">
                        <div 
                            onClick={() => setIsPlaying(!isPlaying)}
                            className={`h-16 w-16 bg-[#1DB954] rounded-full flex items-center justify-center shadow-lg shadow-[#1DB954]/30 mb-3 cursor-pointer hover:scale-105 transition-transform ${isPlaying ? 'animate-spin-slow' : ''}`}
                        >
                            {isPlaying ? 
                                <div className="w-8 h-8 text-white flex items-center justify-center font-black">||</div> : 
                                <div className="ml-1 w-8 h-8 text-white flex items-center justify-center">▶</div>
                            }
                        </div>
                        <h4 className="text-sm font-bold text-white">Lo-Fi Study Beats</h4>
                        <div className="flex items-center gap-2 w-full mt-4">
                            <span className="text-[10px] font-bold text-slate-400">0:00</span>
                            <div className="h-1.5 flex-1 bg-slate-700 rounded-full overflow-hidden">
                                <div className="h-full bg-[#1DB954] transition-all duration-500 ease-linear" style={{ width: `${audioProgress}%`}}></div>
                            </div>
                            <span className="text-[10px] font-bold text-slate-400">2:45:00</span>
                        </div>
                    </div>
                </div>

            </div>
        </>
    );
};

export default PremiumDashboard;
