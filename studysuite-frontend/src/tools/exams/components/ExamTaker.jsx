import React, { useState, useEffect } from 'react';
import { 
    Clock, 
    ChevronLeft, 
    ChevronRight, 
    Flag, 
    CheckCircle2, 
    AlertCircle,
    Maximize2,
    Minimize2,
    X
} from 'lucide-react';
import { useStudyEngine } from '../../../context/StudyEngineContext';

const ExamTaker = ({ exam, onFinish, onCancel }) => {
    const { recordExamAttempt, addXP } = useStudyEngine();
    const [isFullscreen, setIsFullscreen] = useState(false);
    const [questions, setQuestions] = useState([]);
    const [currentIdx, setCurrentIdx] = useState(0);
    const [userAnswers, setUserAnswers] = useState({});
    const [flagged, setFlagged] = useState(new Set());
    const [timeLeft, setTimeLeft] = useState(exam.durationValue * 60);
    const [isFinished, setIsFinished] = useState(false);

    // Initial Shuffle
    useEffect(() => {
        const shuffled = [...exam.data].sort(() => 0.5 - Math.random()).map(q => {
            if (q.type === 'MCQ') {
                const opts = [...q.options];
                // Keep track of the actual correct index after shuffle
                const correctOpt = opts[q.correctIndex];
                opts.sort(() => 0.5 - Math.random());
                const newCorrectIndex = opts.indexOf(correctOpt);
                return { ...q, options: opts, correctIndex: newCorrectIndex };
            }
            return q;
        });
        setQuestions(shuffled);
    }, [exam]);

    // Timer Logic
    useEffect(() => {
        if (isFinished) return;
        const timer = setInterval(() => {
            setTimeLeft(prev => {
                if (prev <= 1) {
                    clearInterval(timer);
                    handleSubmit();
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);
        return () => clearInterval(timer);
    }, [isFinished]);

    const formatTime = (s) => {
        const mins = Math.floor(s / 60);
        const secs = s % 60;
        return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
    };

    const toggleFlag = (idx) => {
        const next = new Set(flagged);
        if (next.has(idx)) next.delete(idx);
        else next.add(idx);
        setFlagged(next);
    };

    const handleSubmit = () => {
        if (isFinished) return;
        
        let correctCount = 0;
        let totalMarks = 0;
        let earnedMarks = 0;
        const results = questions.map((q, idx) => {
            const isCorrect = userAnswers[idx] === q.correctIndex || userAnswers[idx] === q.correctAnswer;
            const qMarks = (q.marks || 1);
            if (isCorrect) {
                correctCount++;
                earnedMarks += qMarks;
            } else if (userAnswers[idx] !== undefined && exam.negativeMarking > 0) {
                earnedMarks -= (qMarks * exam.negativeMarking);
            }
            totalMarks += qMarks;
            return { ...q, userAnswer: userAnswers[idx], isCorrect };
        });

        const score = Math.max(0, Math.round((earnedMarks / totalMarks) * 100));
        
        const attempt = {
            examId: exam.id,
            examTitle: exam.title,
            score,
            earnedMarks,
            totalMarks,
            correctCount,
            totalQuestions: exam.data.length,
            timeSpent: (exam.durationValue * 60) - timeLeft,
            results
        };

        recordExamAttempt(attempt);
        addXP(100 + (score * 2), `Mastered Exam: ${exam.title}`);
        setIsFinished(true);
        if (onFinish) onFinish(attempt);
    };

    if (questions.length === 0) return null;
    const q = questions[currentIdx];

    return (
        <div className={`fixed inset-0 z-[1000] bg-slate-50 dark:bg-slate-900 flex flex-col ${isFullscreen ? '' : 'p-4 md:p-8'}`}>
            
            {/* Header */}
            <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl p-4 mb-4 flex items-center justify-between shadow-sm">
                <div className="flex items-center gap-4">
                    <button onClick={onCancel} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-xl text-slate-400">
                        <X size={20} />
                    </button>
                    <div>
                        <h2 className="text-sm font-black text-slate-800 dark:text-white uppercase tracking-tight">{exam.title}</h2>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Section A: Core Evaluation</p>
                    </div>
                </div>

                <div className="flex items-center gap-6">
                    <div className={`flex items-center gap-2 px-4 py-2 rounded-xl font-black text-sm ${timeLeft < 300 ? 'bg-rose-50 text-rose-500 animate-pulse' : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-200'}`}>
                        <Clock size={16} /> {formatTime(timeLeft)}
                    </div>
                    <button 
                        onClick={() => setIsFullscreen(!isFullscreen)}
                        className="p-2 bg-slate-100 dark:bg-slate-700 rounded-xl text-slate-500"
                    >
                        {isFullscreen ? <Minimize2 size={18} /> : <Maximize2 size={18} />}
                    </button>
                    <button 
                        onClick={handleSubmit}
                        className="px-6 py-2 bg-indigo-600 text-white rounded-xl font-black text-xs uppercase tracking-widest hover:bg-indigo-700 shadow-lg shadow-indigo-500/20"
                    >
                        Finish Exam
                    </button>
                </div>
            </div>

            <div className="flex-1 flex gap-6 overflow-hidden">
                
                {/* Question Canvas */}
                <div className="flex-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-[2.5rem] p-8 md:p-12 overflow-y-auto custom-scrollbar flex flex-col shadow-sm">
                    <div className="flex items-center justify-between mb-8">
                        <div className="flex items-center gap-2">
                            <span className="px-3 py-1 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 rounded-full text-xs font-black uppercase tracking-widest">
                                Question {currentIdx + 1}
                            </span>
                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-2">
                                {q.difficulty} &bull; {q.marks} Marks
                            </span>
                        </div>
                        <button 
                            onClick={() => toggleFlag(currentIdx)}
                            className={`flex items-center gap-2 text-xs font-bold transition-colors ${flagged.has(currentIdx) ? 'text-amber-500' : 'text-slate-300 hover:text-slate-400'}`}
                        >
                            <Flag size={14} className={flagged.has(currentIdx) ? 'fill-amber-500' : ''} />
                            {flagged.has(currentIdx) ? 'MARKED FOR REVIEW' : 'MARK FOR REVIEW'}
                        </button>
                    </div>

                    <div className="flex-1">
                        <h3 className="text-2xl md:text-3xl font-bold text-slate-800 dark:text-white leading-tight mb-10">
                            {q.text}
                        </h3>

                        {q.type === 'MCQ' && (
                            <div className="grid grid-cols-1 gap-4">
                                {q.options.map((opt, i) => (
                                    <button 
                                        key={i}
                                        onClick={() => setUserAnswers({...userAnswers, [currentIdx]: i})}
                                        className={`flex items-center gap-4 p-6 border-2 rounded-[1.5rem] transition-all text-left ${userAnswers[currentIdx] === i ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-900/20' : 'border-slate-100 dark:border-slate-700 hover:border-slate-200 hover:bg-slate-50'}`}
                                    >
                                        <div className={`h-8 w-8 rounded-full flex items-center justify-center font-black text-sm ${userAnswers[currentIdx] === i ? 'bg-indigo-600 text-white' : 'bg-slate-100 dark:bg-slate-700 text-slate-400'}`}>
                                            {String.fromCharCode(65 + i)}
                                        </div>
                                        <span className={`text-lg font-bold ${userAnswers[currentIdx] === i ? 'text-indigo-900 dark:text-indigo-200' : 'text-slate-700 dark:text-slate-300'}`}>
                                            {opt}
                                        </span>
                                    </button>
                                ))}
                            </div>
                        )}

                        {(q.type === 'ShortAnswer' || q.type === 'FillBlanks') && (
                            <div className="mt-8">
                                <label className="text-xs font-black text-slate-400 uppercase tracking-widest block mb-4">Type your answer below</label>
                                <textarea 
                                    value={userAnswers[currentIdx] || ''}
                                    onChange={e => setUserAnswers({...userAnswers, [currentIdx]: e.target.value})}
                                    className="w-full bg-slate-50 dark:bg-slate-900/50 border-2 border-slate-100 dark:border-slate-700 rounded-3xl p-6 text-xl font-bold text-slate-800 dark:text-white outline-none focus:border-indigo-500 transition-all min-h-[200px]"
                                    placeholder="Your response..."
                                />
                            </div>
                        )}
                    </div>

                    <div className="flex justify-between items-center mt-12 pt-8 border-t border-slate-100 dark:border-slate-700">
                        <button 
                            disabled={currentIdx === 0}
                            onClick={() => setCurrentIdx(prev => prev - 1)}
                            className="flex items-center gap-2 px-8 py-4 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-200 rounded-2xl font-black text-xs uppercase tracking-widest disabled:opacity-30"
                        >
                            <ChevronLeft size={18} /> Previous
                        </button>
                        
                        <div className="flex gap-2">
                             {questions.map((_, i) => (
                                <div key={i} className={`h-1.5 w-6 rounded-full ${i === currentIdx ? 'bg-indigo-600' : userAnswers[i] !== undefined ? 'bg-emerald-400' : 'bg-slate-200 dark:bg-slate-700'}`} />
                             ))}
                        </div>

                        <button 
                            onClick={() => currentIdx === questions.length - 1 ? handleSubmit() : setCurrentIdx(prev => prev + 1)}
                            className="flex items-center gap-2 px-10 py-4 bg-slate-900 dark:bg-white dark:text-slate-900 text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:scale-105 active:scale-95 transition-all shadow-xl shadow-slate-900/20"
                        >
                            {currentIdx === questions.length - 1 ? 'Submit Exam' : 'Next Question'} <ChevronRight size={18} />
                        </button>
                    </div>
                </div>

                {/* Sidebar: Question Palette */}
                <div className="w-80 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-[2.5rem] p-8 hidden lg:flex flex-col shadow-sm">
                    <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-6">Question Palette</h3>
                    
                    <div className="grid grid-cols-4 gap-3 mb-auto">
                        {questions.map((_, i) => (
                            <button 
                                key={i}
                                onClick={() => setCurrentIdx(i)}
                                className={`h-12 w-12 rounded-xl flex items-center justify-center font-black text-sm relative transition-all ${
                                    currentIdx === i ? 'ring-4 ring-indigo-500/20 bg-indigo-600 text-white' : 
                                    flagged.has(i) ? 'bg-amber-100 text-amber-600 border border-amber-200' :
                                    userAnswers[i] !== undefined ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' : 
                                    'bg-slate-50 dark:bg-slate-700 text-slate-400 border border-slate-100 dark:border-slate-600'
                                }`}
                            >
                                {i + 1}
                                {flagged.has(i) && <div className="absolute -top-1 -right-1 h-3 w-3 bg-amber-500 rounded-full border-2 border-white shadow-sm" />}
                            </button>
                        ))}
                    </div>

                    <div className="mt-8 space-y-3">
                        <div className="flex items-center gap-3 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                            <div className="h-3 w-3 rounded bg-emerald-400" /> Answered
                        </div>
                        <div className="flex items-center gap-3 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                            <div className="h-3 w-3 rounded bg-amber-400" /> Flagged for Review
                        </div>
                        <div className="flex items-center gap-3 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                            <div className="h-3 w-3 rounded bg-slate-200 dark:bg-slate-600" /> Not Visited
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ExamTaker;
