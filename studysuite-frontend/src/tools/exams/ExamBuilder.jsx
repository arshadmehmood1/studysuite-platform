import React, { useState } from 'react';
import { 
    Clock, 
    FileText, 
    Plus, 
    Save,
    Play,
    CheckCircle,
    ChevronLeft,
    AlertCircle,
    Trash2,
    BarChart,
    Search,
    Filter,
    Layers,
    History,
    RefreshCw,
    Download,
    Upload,
    BookOpen,
    Target,
    Zap,
    Copy,
    GraduationCap,
    PieChart
} from 'lucide-react';
import ToolLayout from '../../components/layout/ToolLayout';
import { useStudyEngine } from '../../context/StudyEngineContext';
import ExamTaker from './components/ExamTaker';

const ExamBuilder = () => {
    const { 
        quizzes, setQuizzes, addXP, 
        questionBank, addQuestionToBank, updateQuestionInBank, deleteQuestionFromBank,
        examHistory 
    } = useStudyEngine();

    const [activeTab, setActiveTab] = useState('library');
    const [takingExam, setTakingExam] = useState(null);
    const [viewingResult, setViewingResult] = useState(null);

    // Search/Filter State
    const [qSearch, setQSearch] = useState('');
    const [qFilterDifficulty, setQFilterDifficulty] = useState('All');
    
    // Builder State
    const [newQuizTitle, setNewQuizTitle] = useState('');
    const [newQuizDuration, setNewQuizDuration] = useState('30');
    const [negativeMarking, setNegativeMarking] = useState(0); // 0, 0.25, 0.33, 0.5
    const [selectedQIds, setSelectedQIds] = useState(new Set());

    // Q-Creation State
    const [showQCreator, setShowQCreator] = useState(false);
    const [editingQId, setEditingQId] = useState(null);
    const [qForm, setQForm] = useState({
        text: '',
        type: 'MCQ',
        options: ['', '', '', ''],
        correctIndex: 0,
        correctAnswer: '',
        explanation: '',
        difficulty: 'Medium',
        marks: 1,
        tags: ''
    });

    // --- QUESTION BANK LOGIC ---
    const handleSaveQuestion = () => {
        if (!qForm.text) return alert("Question text is required.");
        if (editingQId) {
            updateQuestionInBank(editingQId, qForm);
            setEditingQId(null);
        } else {
            addQuestionToBank(qForm);
            addXP(20, 'Added question to Global Bank');
        }
        setQForm({ text: '', type: 'MCQ', options: ['', '', '', ''], correctIndex: 0, correctAnswer: '', explanation: '', difficulty: 'Medium', marks: 1, tags: '' });
        setShowQCreator(false);
    };

    const handleBulkImport = () => {
        const dummy = [
            { text: "What is the primary focus of 1st law of Thermodynamics?", type: "MCQ", options: ["Energy Conservation", "Entropy", "Temperature", "Pressure"], correctIndex: 0, difficulty: "Medium", marks: 2, tags: "Physics" },
            { text: "Define Epistemology.", type: "ShortAnswer", correctAnswer: "Theory of knowledge", difficulty: "Hard", marks: 5, tags: "Philosophy" }
        ];
        dummy.forEach(q => addQuestionToBank(q));
        addXP(50, 'Imported Knowledge Matrix');
    };

    const filteredBank = questionBank.filter(q => 
        (q.text.toLowerCase().includes(qSearch.toLowerCase()) || q.tags.toLowerCase().includes(qSearch.toLowerCase())) &&
        (qFilterDifficulty === 'All' || q.difficulty === qFilterDifficulty)
    );

    // --- EXAM GENERATION LOGIC ---
    const handlePublishExam = () => {
        if (!newQuizTitle || selectedQIds.size === 0) return alert("Title and at least 1 question required.");
        const selectedQuestions = questionBank.filter(q => selectedQIds.has(q.id));
        const totalMarks = selectedQuestions.reduce((acc, q) => acc + (parseInt(q.marks) || 1), 0);
        
        const newQuiz = {
            id: Date.now(),
            title: newQuizTitle,
            type: 'Professional Exam',
            questions: selectedQuestions.length,
            totalMarks,
            duration: newQuizDuration + 'm',
            durationValue: parseInt(newQuizDuration),
            negativeMarking,
            status: 'Ready',
            avgScore: '-',
            data: selectedQuestions
        };
        
        setQuizzes([...quizzes, newQuiz]);
        setActiveTab('library');
        addXP(100, `Constructed Exam: ${newQuizTitle}`);
        setNewQuizTitle('');
        setSelectedQIds(new Set());
        setNegativeMarking(0);
    };

    const startPracticeMistakes = () => {
        // Collect all failed questions from history
        const failedIds = new Set();
        examHistory.forEach(h => {
            h.results.forEach(r => {
                if (!r.isCorrect) failedIds.add(r.id);
            });
        });

        const mistakes = questionBank.filter(q => failedIds.has(q.id));
        if (mistakes.length === 0) return alert("No mistakes found in history yet! Start practicing.");
        
        setTakingExam({
            title: "Re-entry Practice: Mistake Correction",
            durationValue: 20,
            data: mistakes,
            id: 'mistake-practice'
        });
    };

    const autoGenerateExam = () => {
        if (questionBank.length < 5) return alert("Add at least 5 questions to the bank first.");
        const shuffled = [...questionBank].sort(() => 0.5 - Math.random());
        const selected = shuffled.slice(0, 5); // Take 5 random
        const ids = new Set(selected.map(q => q.id));
        setSelectedQIds(ids);
        setNewQuizTitle(`Auto-Gen: ${selected[0].tags || 'Mixed'} Challenge`);
        alert("Generated a random 5-question exam from your library!");
    };

    // --- ANALYTICS CALCULATIONS ---
    const calculateAnalytics = () => {
        if (examHistory.length === 0) return null;
        
        const avgScore = Math.round(examHistory.reduce((acc, h) => acc + h.score, 0) / examHistory.length);
        const totalExams = examHistory.length;
        
        const topicStats = {};
        examHistory.forEach(attempt => {
            attempt.results?.forEach(res => {
                const tag = res.tags || 'General';
                if (!topicStats[tag]) topicStats[tag] = { correct: 0, total: 0 };
                topicStats[tag].total++;
                if (res.isCorrect) topicStats[tag].correct++;
            });
        });

        return { avgScore, totalExams, topicStats };
    };

    const stats = calculateAnalytics();

    // --- VIEWS ---

    if (takingExam) {
        return <ExamTaker exam={takingExam} onCancel={() => setTakingExam(null)} onFinish={(res) => { setTakingExam(null); setViewingResult(res); }} />;
    }

    if (viewingResult) {
        return (
            <ToolLayout title="Exam Intelligence Autopsy">
                <div className="max-w-5xl mx-auto pb-20">
                    <div className="bg-white dark:bg-slate-800 rounded-[3rem] p-12 border border-slate-200 dark:border-slate-700 shadow-xl text-center mb-10">
                        <div className="h-24 w-24 bg-indigo-50 dark:bg-indigo-900/30 rounded-full flex items-center justify-center mx-auto mb-6">
                            <GraduationCap size={48} className="text-indigo-600" />
                        </div>
                        <h2 className="text-4xl font-black text-slate-800 dark:text-white mb-2">Efficiency Rating: {viewingResult.score}%</h2>
                        <p className="text-slate-400 font-bold uppercase tracking-widest text-xs mb-8">
                            Marks: {viewingResult.earnedMarks} / {viewingResult.totalMarks} &bull; Time: {Math.floor(viewingResult.timeSpent / 60)}m {viewingResult.timeSpent % 60}s
                        </p>
                        <button onClick={() => setViewingResult(null)} className="px-10 py-4 bg-slate-900 text-white dark:bg-white dark:text-slate-900 rounded-2xl font-black text-xs uppercase tracking-widest hover:scale-105 transition-all shadow-xl shadow-slate-900/20">
                            Dismiss Assessment
                        </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {viewingResult.results.map((r, i) => (
                            <div key={i} className={`p-8 rounded-[2.5rem] border-2 ${r.isCorrect ? 'bg-emerald-50/50 border-emerald-100 dark:bg-emerald-900/10 dark:border-emerald-900/30' : 'bg-rose-50/50 border-rose-100 dark:bg-rose-900/10 dark:border-rose-900/30'}`}>
                                <div className="flex justify-between items-start mb-4">
                                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Question {i+1}</span>
                                    {r.isCorrect ? <CheckCircle className="text-emerald-500" size={20} /> : <AlertCircle className="text-rose-500" size={20} />}
                                </div>
                                <h4 className="text-lg font-bold text-slate-800 dark:text-white leading-tight mb-4">{r.text}</h4>
                                <div className="space-y-2">
                                    <p className="text-xs font-bold text-slate-500">Your Answer: <span className={r.isCorrect ? 'text-emerald-600' : 'text-rose-600'}>{r.userAnswer !== undefined ? (typeof r.userAnswer === 'number' ? r.options[r.userAnswer] : r.userAnswer) : 'Skipped'}</span></p>
                                    {!r.isCorrect && <p className="text-xs font-bold text-emerald-600">Correct: {typeof r.correctIndex === 'number' ? r.options[r.correctIndex] : r.correctAnswer}</p>}
                                </div>
                                {r.explanation && (
                                    <div className="mt-6 p-4 bg-white/50 dark:bg-slate-900/50 rounded-2xl border border-slate-100 dark:border-slate-800">
                                        <span className="text-[9px] font-black text-slate-400 uppercase block mb-1">Scholar Guidance</span>
                                        <p className="text-xs font-medium text-slate-600 dark:text-slate-400 italic">"{r.explanation}"</p>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </ToolLayout>
        );
    }

    return (
        <ToolLayout
            title="Professional Exam Suite"
            subtitle="Build dynamicMCQs, practice real-exam simulations, and analyze your weak spots."
        >
            <div className="max-w-7xl mx-auto space-y-8 pb-32">
                
                {/* Header Actions */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-100 dark:border-slate-800 pb-8">
                    <div className="flex gap-2 p-1 bg-slate-100 dark:bg-slate-800 rounded-2xl">
                        {['library', 'bank', 'builder', 'analytics'].map(tab => (
                            <button 
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={`px-6 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === tab ? 'bg-white dark:bg-slate-700 text-indigo-600 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
                            >
                                {tab}
                            </button>
                        ))}
                    </div>
                    
                    {activeTab === 'bank' && (
                        <div className="flex gap-2 w-full md:w-auto">
                            <button onClick={handleBulkImport} className="flex-1 md:flex-none px-6 py-3 border-2 border-slate-100 dark:border-slate-700 rounded-xl text-[10px] font-black uppercase tracking-widest text-slate-400 hover:bg-slate-50 transition-all flex items-center justify-center gap-2">
                                <Upload size={14} /> Bulk Load
                            </button>
                            <button onClick={() => { setEditingQId(null); setShowQCreator(true); }} className="flex-1 md:flex-none px-6 py-3 bg-indigo-600 text-white rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg shadow-indigo-500/20 hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2">
                                <Plus size={14} /> New Knowledge Node
                            </button>
                        </div>
                    )}

                    {activeTab === 'builder' && (
                        <div className="flex gap-2 w-full md:w-auto">
                            <button onClick={autoGenerateExam} className="flex-1 md:flex-none px-6 py-3 border-2 border-indigo-100 dark:border-indigo-900 rounded-xl text-[10px] font-black uppercase tracking-widest text-indigo-500 hover:bg-indigo-50 transition-all flex items-center justify-center gap-2">
                                <Zap size={14} /> Auto-Generate
                            </button>
                            <button onClick={handlePublishExam} className="flex-1 md:flex-none px-6 py-3 bg-slate-900 dark:bg-white dark:text-slate-900 text-white rounded-xl text-[10px] font-black uppercase tracking-widest shadow-xl shadow-slate-900/20 hover:scale-105 transition-all flex items-center justify-center gap-2">
                                <Save size={14} /> Compile Exam
                            </button>
                        </div>
                    )}
                </div>

                {/* VIEW: LIBRARY */}
                {activeTab === 'library' && (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {quizzes.length === 0 ? (
                            <div className="col-span-full py-32 bg-white dark:bg-slate-800 rounded-[3rem] border-4 border-dashed border-slate-100 dark:border-slate-700 flex flex-col items-center">
                                <BookOpen size={48} className="text-slate-100 mb-4" />
                                <h3 className="text-xl font-bold text-slate-300 uppercase tracking-widest">Library Empty</h3>
                                <p className="text-xs font-bold text-slate-400 mt-2">Construct or auto-generate your first exam.</p>
                            </div>
                        ) : quizzes.map(exam => (
                            <div key={exam.id} className="bg-white dark:bg-slate-800 rounded-[2.5rem] p-8 border border-slate-200 dark:border-slate-700 shadow-sm group hover:border-indigo-500 transition-all">
                                <div className="flex justify-between items-start mb-6">
                                    <div className="px-3 py-1 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 rounded-lg text-[9px] font-black uppercase tracking-widest">
                                        Level: High
                                    </div>
                                    <div className="flex gap-2">
                                        <button className="text-slate-200 hover:text-slate-900 transition-colors"><Copy size={16}/></button>
                                        <button className="text-slate-200 hover:text-rose-500 transition-colors"><Trash2 size={16}/></button>
                                    </div>
                                </div>
                                <h4 className="text-xl font-black text-slate-800 dark:text-white leading-tight mb-2 truncate" title={exam.title}>{exam.title}</h4>
                                <div className="flex items-center gap-3 text-[10px] font-black text-slate-400 uppercase tracking-tighter mb-8">
                                    <span>{exam.questions} Qs</span> &bull; 
                                    <span>{exam.duration}</span> &bull; 
                                    <span>{exam.status}</span>
                                </div>
                                <div className="flex items-center justify-between gap-4">
                                    <div className="flex -space-x-2">
                                        {[1,2,3].map(i => <div key={i} className="h-6 w-6 rounded-full border-2 border-white dark:border-slate-800 bg-slate-100" />)}
                                    </div>
                                    <button onClick={() => handleStartExam(exam)} className="flex-1 py-4 bg-slate-900 dark:bg-white dark:text-slate-900 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest hover:scale-105 transition-all">
                                        Commence Attempt
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* VIEW: BANK */}
                {activeTab === 'bank' && (
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                        {/* Sidebar Filters */}
                        <div className="lg:col-span-3 space-y-6">
                            <div className="relative">
                                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={16} />
                                <input value={qSearch} onChange={e=>setQSearch(e.target.value)} placeholder="Search bank..." className="w-full bg-white dark:bg-slate-800 border-0 rounded-2xl py-4 pl-12 pr-4 text-xs font-bold ring-1 ring-slate-100 dark:ring-slate-700 focus:ring-4 focus:ring-indigo-500/10 transition-all" />
                            </div>
                            <div className="space-y-2">
                                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Difficulty Filter</span>
                                {['All', 'Easy', 'Medium', 'Hard'].map(diff => (
                                    <button key={diff} onClick={() => setQFilterDifficulty(diff)} className={`w-full text-left px-4 py-3 rounded-xl text-xs font-bold transition-all ${qFilterDifficulty === diff ? 'bg-indigo-50 text-indigo-600 border border-indigo-100' : 'hover:bg-slate-100 text-slate-500'}`}>
                                        {diff} Evaluation
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Question List */}
                        <div className="lg:col-span-9 space-y-4">
                            {filteredBank.map(q => (
                                <div key={q.id} className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-100 dark:border-slate-700 flex justify-between items-center group">
                                    <div className="flex-1">
                                        <div className="flex items-center gap-3 mb-2">
                                            <span className={`px-2 py-0.5 rounded text-[9px] font-black uppercase tracking-widest ${q.difficulty === 'Hard' ? 'bg-rose-50 text-rose-500' : 'bg-emerald-50 text-emerald-500'}`}>{q.difficulty}</span>
                                            <span className="text-[9px] font-black text-slate-300 uppercase tracking-widest">#{q.tags || 'General'}</span>
                                        </div>
                                        <p className="text-sm font-bold text-slate-700 dark:text-slate-300 leading-relaxed">{q.text}</p>
                                    </div>
                                    <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <button onClick={() => { setEditingQId(q.id); setQForm(q); setShowQCreator(true); }} className="p-2 bg-slate-50 dark:bg-slate-700 rounded-xl text-slate-400 hover:text-indigo-500"><History size={16}/></button>
                                        <button onClick={() => deleteQuestionFromBank(q.id)} className="p-2 bg-slate-50 dark:bg-slate-700 rounded-xl text-slate-400 hover:text-rose-500"><Trash2 size={16}/></button>
                                    </div>
                                </div>
                            ))}
                            {filteredBank.length === 0 && <div className="py-20 text-center text-slate-300 font-bold uppercase text-[10px] tracking-widest">Nothing found in bank database.</div>}
                        </div>
                    </div>
                )}

                {/* VIEW: BUILDER */}
                {activeTab === 'builder' && (
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                        <div className="lg:col-span-4 space-y-6">
                            <div className="bg-white dark:bg-slate-800 rounded-[2.5rem] p-8 border border-slate-200 dark:border-slate-700 shadow-sm">
                                <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-6">Exam Configuration</h3>
                                <div className="space-y-4">
                                    <div>
                                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2">Exam Title</label>
                                        <input value={newQuizTitle} onChange={e=>setNewQuizTitle(e.target.value)} placeholder="e.g. Finals Revision" className="w-full bg-slate-50 dark:bg-slate-900 border-0 rounded-xl px-4 py-3 text-sm font-bold outline-none ring-1 ring-slate-100 dark:ring-slate-700 focus:ring-2 focus:ring-indigo-500/20" />
                                    </div>
                                    <div>
                                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2">Negative Marking (%)</label>
                                        <select value={negativeMarking} onChange={e=>setNegativeMarking(parseFloat(e.target.value))} className="w-full bg-slate-50 dark:bg-slate-900 border-0 rounded-xl px-4 py-3 text-sm font-bold outline-none ring-1 ring-slate-100 dark:ring-slate-700">
                                            <option value={0}>None</option>
                                            <option value={0.25}>0.25 (1/4)</option>
                                            <option value={0.33}>0.33 (1/3)</option>
                                            <option value={0.5}>0.5 (1/2)</option>
                                        </select>
                                    </div>
                                </div>
                            </div>
                            
                            <div className="bg-indigo-600 rounded-[2.5rem] p-8 text-white shadow-xl shadow-indigo-500/20">
                                <Target size={32} className="mb-4 text-indigo-300" />
                                <h4 className="text-xl font-black mb-2">Selection Status</h4>
                                <p className="text-5xl font-black mb-2">{selectedQIds.size}</p>
                                <p className="text-xs font-medium text-indigo-200 uppercase tracking-widest">Knowledge Nodes Linked</p>
                            </div>
                        </div>

                        <div className="lg:col-span-8 bg-white dark:bg-slate-800 rounded-[3rem] border border-slate-100 dark:border-slate-700 p-10 shadow-sm relative overflow-hidden">
                            <div className="flex justify-between items-center mb-10">
                                <h3 className="text-2xl font-black text-slate-800 dark:text-white tracking-tight">Select from Question Bank</h3>
                                <div className="flex items-center gap-4 text-[10px] font-black">
                                    <button onClick={() => setSelectedQIds(new Set(questionBank.map(q => q.id)))} className="text-indigo-500 uppercase tracking-widest">Select All</button>
                                    <button onClick={() => setSelectedQIds(new Set())} className="text-slate-400 uppercase tracking-widest">Reset</button>
                                </div>
                            </div>

                            <div className="space-y-3 max-h-[600px] overflow-y-auto custom-scrollbar pr-4">
                                {questionBank.map(q => (
                                    <div 
                                        key={q.id} 
                                        onClick={() => {
                                            const next = new Set(selectedQIds);
                                            if (next.has(q.id)) next.delete(q.id);
                                            else next.add(q.id);
                                            setSelectedQIds(next);
                                        }}
                                        className={`p-6 rounded-3xl border-2 cursor-pointer transition-all ${selectedQIds.has(q.id) ? 'bg-indigo-50/50 border-indigo-500 dark:bg-indigo-900/20' : 'bg-white dark:bg-slate-800 border-slate-50 dark:border-slate-700 hover:border-slate-200'}`}
                                    >
                                        <div className="flex items-center justify-between gap-4">
                                            <div className="flex-1">
                                                <div className="flex items-center gap-2 mb-1">
                                                    <span className={`text-[8px] font-black uppercase px-2 py-0.5 rounded ${q.difficulty === 'Hard' ? 'bg-rose-500 text-white' : 'bg-emerald-500 text-white'}`}>{q.difficulty}</span>
                                                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">{q.tags}</span>
                                                </div>
                                                <p className="text-sm font-bold text-slate-700 dark:text-slate-300">{q.text}</p>
                                            </div>
                                            <div className={`h-6 w-6 rounded-full border-2 flex items-center justify-center transition-all ${selectedQIds.has(q.id) ? 'bg-indigo-500 border-indigo-500' : 'border-slate-200'}`}>
                                                {selectedQIds.has(q.id) && <CheckCircle size={14} className="text-white" />}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}

                {/* VIEW: ANALYTICS */}
                {activeTab === 'analytics' && (
                    <div className="space-y-8">
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                            <div className="bg-white dark:bg-slate-800 rounded-[2.5rem] p-8 border border-slate-200 dark:border-slate-700 shadow-sm">
                                <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Competency Avg</h4>
                                <div className="text-5xl font-black text-slate-900 dark:text-white mb-2">{stats?.avgScore || 0}%</div>
                                <div className="h-1.5 w-full bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                                    <div className="h-full bg-indigo-500 transition-all duration-1000" style={{ width: `${stats?.avgScore || 0}%` }} />
                                </div>
                            </div>
                            <div className="bg-white dark:bg-slate-800 rounded-[2.5rem] p-8 border border-slate-200 dark:border-slate-700 shadow-sm">
                                <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Battle History</h4>
                                <div className="text-5xl font-black text-indigo-600 mb-1">{stats?.totalExams || 0}</div>
                                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Exams Attempted</p>
                            </div>
                            <div className="bg-white dark:bg-slate-800 rounded-[2.5rem] p-8 border border-slate-200 dark:border-slate-700 shadow-sm">
                                <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Subject Mastery</h4>
                                <div className="text-5xl font-black text-emerald-500 mb-1">{Object.keys(stats?.topicStats || {}).length}</div>
                                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Fields Covered</p>
                            </div>
                            <div className="bg-slate-900 rounded-[2.5rem] p-8 text-white shadow-xl shadow-slate-900/40">
                                <PieChart size={32} className="mb-4 text-emerald-400" />
                                <h4 className="text-lg font-black mb-1">Strongest Point</h4>
                                <p className="text-3xl font-black text-emerald-400">Physics</p>
                            </div>
                        </div>
                        
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                             <div className="bg-white dark:bg-slate-800 rounded-[3rem] p-10 border border-slate-100 dark:border-slate-700 shadow-sm">
                                <h3 className="text-xl font-black text-slate-800 dark:text-white mb-8 border-b border-slate-50 dark:border-slate-700 pb-4">Topic-Wise Matrix</h3>
                                <div className="space-y-6">
                                    {stats && Object.entries(stats.topicStats).map(([tag, data]) => (
                                        <div key={tag}>
                                            <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest mb-2">
                                                <span className="text-slate-500">{tag}</span>
                                                <span className="text-indigo-600">{Math.round((data.correct/data.total)*100)}% Accuracy</span>
                                            </div>
                                            <div className="h-4 w-full bg-slate-50 dark:bg-slate-700 rounded-lg overflow-hidden">
                                                <div className={`h-full rounded-lg transition-all duration-1000 ${data.correct/data.total < 0.6 ? 'bg-rose-500' : 'bg-indigo-500'}`} style={{ width: `${(data.correct/data.total)*100}%` }} />
                                            </div>
                                        </div>
                                    ))}
                                    {!stats && <div className="py-20 text-center text-slate-300 font-bold uppercase tracking-widest text-xs">No attempt data available.</div>}
                                </div>
                             </div>

                             <div className="bg-slate-50 dark:bg-slate-900/50 rounded-[3rem] p-10 border border-slate-100 dark:border-slate-800">
                                <h3 className="text-xl font-black text-slate-800 dark:text-white mb-8">Mistake Patterns</h3>
                                <div className="space-y-4">
                                    {examHistory.slice(-5).reverse().map(attempt => (
                                        <div key={attempt.id} className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-100 dark:border-slate-700 flex justify-between items-center shadow-sm">
                                            <div>
                                                <h4 className="text-sm font-black text-slate-800 dark:text-white">{attempt.examTitle}</h4>
                                                <p className="text-[10px] font-bold text-slate-400 mt-1">{new Date(attempt.timestamp).toLocaleDateString()} &bull; {attempt.earnedMarks}/{attempt.totalMarks} Marks</p>
                                            </div>
                                            <div className={`text-xl font-black ${attempt.score > 70 ? 'text-emerald-500' : 'text-rose-500'}`}>
                                                {attempt.score}%
                                            </div>
                                        </div>
                                    ))}
                                </div>
                             </div>
                        </div>
                    </div>
                )}
            </div>

            {/* MODAL: QUESTION CREATOR */}
            {showQCreator && (
                <div className="fixed inset-0 z-[2000] bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-6">
                    <div className="bg-white dark:bg-slate-800 w-full max-w-2xl rounded-[3rem] p-10 shadow-2xl animate-in zoom-in-95">
                        <div className="flex justify-between items-center mb-8">
                            <h3 className="text-2xl font-black text-slate-800 dark:text-white">Knowledge Node Editor</h3>
                            <button onClick={() => setShowQCreator(false)} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-xl text-slate-400"><X size={24}/></button>
                        </div>
                        
                        <div className="space-y-6 max-h-[70vh] overflow-y-auto custom-scrollbar pr-4">
                            <div>
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2">Question Context</label>
                                <textarea value={qForm.text} onChange={e=>setQForm({...qForm, text: e.target.value})} className="w-full bg-slate-50 dark:bg-slate-900 border-0 rounded-2xl p-6 text-sm font-bold outline-none ring-1 ring-slate-100 dark:ring-slate-700 focus:ring-4 focus:ring-indigo-500/10" placeholder="Type the question content..." rows={3}></textarea>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2">Question Type</label>
                                    <select value={qForm.type} onChange={e=>setQForm({...qForm, type: e.target.value})} className="w-full bg-slate-50 dark:bg-slate-900 border-0 rounded-xl px-4 py-3 text-sm font-bold outline-none ring-1 ring-slate-100 dark:ring-slate-700">
                                        <option value="MCQ">Multiple Choice</option>
                                        <option value="ShortAnswer">Short Answer</option>
                                        <option value="FillBlanks">Fill in Blanks</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-1">Difficulty</label>
                                    <div className="flex gap-2">
                                        {['Easy', 'Medium', 'Hard'].map(d => (
                                            <button key={d} onClick={() => setQForm({...qForm, difficulty: d})} className={`flex-1 py-3 rounded-xl border-2 text-[10px] font-black uppercase transition-all ${qForm.difficulty === d ? 'border-indigo-600 bg-indigo-50 text-indigo-600' : 'border-slate-100 text-slate-400'}`}>{d}</button>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {qForm.type === 'MCQ' && (
                                <div className="space-y-3">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2">Options & Correct</label>
                                    {qForm.options.map((opt, i) => (
                                        <div key={i} className="flex gap-2">
                                            <button onClick={() => setQForm({...qForm, correctIndex: i})} className={`w-12 h-12 rounded-xl flex items-center justify-center font-black ${qForm.correctIndex === i ? 'bg-emerald-500 text-white shadow-lg' : 'bg-slate-100 text-slate-400'}`}>
                                                {String.fromCharCode(65+i)}
                                            </button>
                                            <input value={opt} onChange={e=> {
                                                const opts = [...qForm.options];
                                                opts[i] = e.target.value;
                                                setQForm({...qForm, options: opts});
                                            }} className="flex-1 bg-slate-50 dark:bg-slate-900 border-0 rounded-xl px-4 py-3 text-sm font-bold outline-none ring-1 ring-slate-100 dark:ring-slate-700 focus:ring-2 focus:ring-indigo-500/20" placeholder={`Option ${i+1}`} />
                                        </div>
                                    ))}
                                </div>
                            )}

                            {(qForm.type === 'ShortAnswer' || qForm.type === 'FillBlanks') && (
                                <div>
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2">Acceptable Keywords (comma separated)</label>
                                    <input value={qForm.correctAnswer} onChange={e=>setQForm({...qForm, correctAnswer: e.target.value})} className="w-full bg-slate-50 dark:bg-slate-900 border-0 rounded-xl px-4 py-3 text-sm font-bold outline-none ring-1 ring-slate-100 dark:ring-slate-700" placeholder="e.g. Energy, Kinetic, Potential" />
                                </div>
                            )}

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2">Topic Tag</label>
                                    <input value={qForm.tags} onChange={e=>setQForm({...qForm, tags: e.target.value})} className="w-full bg-slate-50 dark:bg-slate-900 border-0 rounded-xl px-4 py-3 text-sm font-bold outline-none ring-1 ring-slate-100 dark:ring-slate-700" placeholder="e.g. Thermodynamics" />
                                </div>
                                <div>
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2">Weightage (Marks)</label>
                                    <input type="number" value={qForm.marks} onChange={e=>setQForm({...qForm, marks: e.target.value})} className="w-full bg-slate-50 dark:bg-slate-900 border-0 rounded-xl px-4 py-3 text-sm font-bold outline-none ring-1 ring-slate-100 dark:ring-slate-700" />
                                </div>
                            </div>
                            
                            <div>
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2">Post-Exam Guidance Explanation</label>
                                <textarea value={qForm.explanation} onChange={e=>setQForm({...qForm, explanation: e.target.value})} className="w-full bg-slate-50 dark:bg-slate-900 border-0 rounded-2xl p-4 text-xs font-medium outline-none ring-1 ring-slate-100 dark:ring-slate-700" rows={2} placeholder="Clarify the logical reasoning behind the correct answer..."></textarea>
                            </div>
                        </div>

                        <button onClick={handleSaveQuestion} className="w-full py-5 bg-indigo-600 text-white rounded-[1.5rem] mt-8 text-sm font-black uppercase tracking-widest hover:bg-indigo-700 shadow-xl shadow-indigo-500/20 transition-all">
                            Commit Change to Question Bank
                        </button>
                    </div>
                </div>
            )}

        </ToolLayout>
    );
};

export default ExamBuilder;
