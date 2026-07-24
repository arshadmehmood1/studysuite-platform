import React, { useState } from 'react';
import { 
    Layers, 
    Plus, 
    Play, 
    RotateCcw, 
    Check, 
    X,
    ChevronLeft,
    BrainCircuit,
    Award
} from 'lucide-react';
import ToolLayout from '../../components/layout/ToolLayout';
import { useStudyEngine } from '../../context/StudyEngineContext';

// Leitner Spaced Repetition Intervals (in milliseconds)
const DAY_MS = 24 * 60 * 60 * 1000;
const BUCKET_INTERVALS = {
    1: DAY_MS * 1, // Bucket 1: 1 day
    2: DAY_MS * 3, // Bucket 2: 3 days
    3: DAY_MS * 7, // Bucket 3: 7 days
    EASY: DAY_MS * 14 // Bonus interval for "Easy"
};

export default function FlashcardEngine() {
    const { decks, setDecks, addXP } = useStudyEngine();

    const [activeDeck, setActiveDeck] = useState(null);
    const [studyQueue, setStudyQueue] = useState([]);
    const [studyIndex, setStudyIndex] = useState(0);
    const [showAnswer, setShowAnswer] = useState(false);

    const [newDeckTitle, setNewDeckTitle] = useState('');
    const [newFront, setNewFront] = useState('');
    const [newBack, setNewBack] = useState('');

    const handleCreateDeck = () => {
        if (!newDeckTitle.trim()) return;
        const newDeck = {
            id: Date.now(),
            title: newDeckTitle,
            cards: []
        };
        setDecks([...decks, newDeck]);
        setNewDeckTitle('');
        addXP(10, 'Created a flashcard deck');
    };

    const handleAddCard = () => {
        if (!newFront.trim() || !newBack.trim() || !activeDeck) return;
        
        const updatedDecks = decks.map(deck => {
            if (deck.id === activeDeck.id) {
                const newCard = {
                    id: Date.now(),
                    front: newFront,
                    back: newBack,
                    bucket: 1,
                    nextReview: Date.now(), // Due immediately
                    mistakes: 0
                };
                return { ...deck, cards: [...deck.cards, newCard] };
            }
            return deck;
        });

        setDecks(updatedDecks);
        // Also update local active state
        setActiveDeck(updatedDecks.find(d => d.id === activeDeck.id));
        setNewFront('');
        setNewBack('');
        addXP(5, 'Added flashcard');
    };

    // Calculate how many cards are currently due
    const getDueCardsCount = (deck) => {
        const now = Date.now();
        return deck.cards.filter(c => now >= c.nextReview).length;
    };

    const startStudySession = (deck) => {
        const now = Date.now();
        const dueCards = deck.cards.filter(c => now >= c.nextReview);
        if (dueCards.length === 0) return alert("No cards due! You're all caught up.");
        
        setStudyQueue(dueCards);
        setStudyIndex(0);
        setShowAnswer(false);
        setActiveDeck(deck);
    };

    const processCardAnswer = (rating) => {
        const card = studyQueue[studyIndex];
        let newBucket = card.bucket;
        let nextReviewAdd = BUCKET_INTERVALS[1];
        let mistakes = card.mistakes;

        if (rating === 'AGAIN') {
            newBucket = 1;
            mistakes += 1;
            nextReviewAdd = 0;
        } else if (rating === 'GOOD') {
            newBucket = Math.min(3, card.bucket + 1);
            nextReviewAdd = BUCKET_INTERVALS[newBucket];
        } else if (rating === 'EASY') {
            newBucket = 3;
            nextReviewAdd = BUCKET_INTERVALS.EASY;
        }

        const nextReviewTime = Date.now() + nextReviewAdd;

        const updatedDecks = decks.map(deck => {
            if (deck.id === activeDeck.id) {
                const updatedCards = deck.cards.map(c => {
                    if (c.id === card.id) {
                        return { ...c, bucket: newBucket, nextReview: nextReviewTime, mistakes };
                    }
                    return c;
                });
                return { ...deck, cards: updatedCards };
            }
            return deck;
        });

        setDecks(updatedDecks);
        addXP(2, 'Reviewed a flashcard');

        if (studyIndex < studyQueue.length - 1) {
            setStudyIndex(prev => prev + 1);
            setShowAnswer(false);
        } else {
            addXP(50, 'Completed Flashcard Review Session');
            setStudyQueue([]);
            setActiveDeck(null);
        }
    };

    // UI Renders Phase 3: Active Study Session
    if (studyQueue.length > 0) {
        const card = studyQueue[studyIndex];
        const progress = ((studyIndex) / studyQueue.length) * 100;

        return (
            <ToolLayout title="Spaced Repetition Review">
                <div className="max-w-3xl mx-auto">
                    <div className="flex justify-between items-center mb-6">
                        <button onClick={() => setStudyQueue([])} className="flex items-center gap-2 text-slate-400 hover:text-white font-bold text-sm">
                            <ChevronLeft size={16} /> Exit Session
                        </button>
                        <span className="font-bold text-slate-400 text-sm">Card {studyIndex + 1} / {studyQueue.length}</span>
                    </div>

                    <div className="w-full bg-slate-700 h-2 rounded-full mb-8 overflow-hidden">
                        <div className="h-full bg-indigo-500 transition-all" style={{ width: `${progress}%` }}></div>
                    </div>

                    <div className="bg-[#1E293B] rounded-3xl border border-slate-700 min-h-[400px] flex flex-col items-center justify-center p-12 text-center relative overflow-hidden transition-all duration-300 transform perspective-1000">
                        {/* Front of Card */}
                        <div className={`w-full transition-opacity duration-300 ${showAnswer ? 'opacity-50 text-base mb-8' : 'opacity-100 text-3xl font-bold text-white'}`}>
                            {card.front}
                        </div>

                        {/* Divider */}
                        {showAnswer && <hr className="w-24 border-slate-600 my-8" />}

                        {/* Back of Card */}
                        {showAnswer && (
                            <div className="w-full text-2xl font-semibold text-indigo-400">
                                {card.back}
                            </div>
                        )}

                        {!showAnswer ? (
                            <button 
                                onClick={() => setShowAnswer(true)}
                                className="absolute bottom-8 px-8 py-3 bg-indigo-500/20 text-indigo-400 font-bold rounded-xl hover:bg-indigo-500/30 hover:scale-105 transition-all outline-none"
                            >
                                Tap to flip
                            </button>
                        ) : (
                            <div className="absolute bottom-8 flex gap-4 w-full px-8">
                                <button onClick={() => processCardAnswer('AGAIN')} className="flex-1 py-3 bg-rose-500/10 text-rose-400 font-bold rounded-xl hover:bg-rose-500/20 border border-transparent hover:border-rose-500/30 flex flex-col items-center justify-center gap-1">
                                    <span>Again (Hard)</span>
                                    <span className="text-[10px] text-rose-500/70">Due {'<'}1m</span>
                                </button>
                                <button onClick={() => processCardAnswer('GOOD')} className="flex-1 py-3 bg-indigo-500/10 text-indigo-400 font-bold rounded-xl hover:bg-indigo-500/20 border border-transparent hover:border-indigo-500/30 flex flex-col items-center justify-center gap-1">
                                    <span>Good</span>
                                    <span className="text-[10px] text-indigo-500/70">Due in 3d</span>
                                </button>
                                <button onClick={() => processCardAnswer('EASY')} className="flex-1 py-3 bg-emerald-500/10 text-emerald-400 font-bold rounded-xl hover:bg-emerald-500/20 border border-transparent hover:border-emerald-500/30 flex flex-col items-center justify-center gap-1">
                                    <span>Easy</span>
                                    <span className="text-[10px] text-emerald-500/70">Due in 14d</span>
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </ToolLayout>
        );
    }

    // UI Renders Phase 2: Deck Manager
    if (activeDeck) {
        const dueCount = getDueCardsCount(activeDeck);
        return (
            <ToolLayout title={activeDeck.title}>
                <div className="max-w-5xl mx-auto space-y-8">
                    <button onClick={() => setActiveDeck(null)} className="flex items-center gap-2 text-slate-400 hover:text-white font-bold text-sm">
                        <ChevronLeft size={16} /> Back to Decks
                    </button>

                    <div className="grid lg:grid-cols-3 gap-6">
                        <div className="lg:col-span-1 space-y-6">
                            {/* Start Study Card */}
                            <div className="bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-3xl p-6 text-white shadow-lg">
                                <BrainCircuit size={32} className="mb-4 text-indigo-200" />
                                <h3 className="text-xl font-bold mb-1">Study Session</h3>
                                <p className="text-indigo-100 text-sm font-medium mb-6">{dueCount} cards due for review</p>
                                <button 
                                    onClick={() => startStudySession(activeDeck)}
                                    disabled={dueCount === 0}
                                    className="w-full py-3 bg-white text-indigo-600 font-black rounded-xl hover:scale-105 transition-transform disabled:opacity-50 flex justify-center items-center gap-2"
                                >
                                    <Play size={18} fill="currentColor"/> {dueCount > 0 ? "Review Now" : "All Caught Up"}
                                </button>
                            </div>

                            {/* Add Card Form */}
                            <div className="bg-[#1E293B] rounded-3xl border border-slate-700 p-6">
                                <h3 className="text-sm font-bold text-white mb-4">Add Flashcard</h3>
                                <div className="space-y-4">
                                    <div>
                                        <label className="text-xs font-bold text-slate-400 uppercase">Front</label>
                                        <textarea value={newFront} onChange={e=>setNewFront(e.target.value)} className="w-full bg-slate-800 border border-slate-600 rounded-xl p-3 text-sm min-h-[80px] outline-none focus:border-indigo-400 text-white placeholder:text-slate-500" placeholder="Question or prompt..."></textarea>
                                    </div>
                                    <div>
                                        <label className="text-xs font-bold text-slate-400 uppercase">Back</label>
                                        <textarea value={newBack} onChange={e=>setNewBack(e.target.value)} className="w-full bg-slate-800 border border-slate-600 rounded-xl p-3 text-sm min-h-[80px] outline-none focus:border-indigo-400 text-white placeholder:text-slate-500" placeholder="Answer..."></textarea>
                                    </div>
                                    <button onClick={handleAddCard} className="w-full py-2.5 bg-indigo-600 text-white font-bold rounded-xl text-sm flex items-center justify-center gap-2 hover:bg-indigo-500 transition-colors">
                                        <Plus size={16} /> Save Card
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Card List Area */}
                        <div className="lg:col-span-2">
                            <div className="bg-[#1E293B] rounded-3xl border border-slate-700 overflow-hidden flex flex-col h-full">
                                <div className="p-6 border-b border-slate-700 flex justify-between items-center bg-slate-800/50">
                                    <h3 className="font-bold text-white">Card Database ({activeDeck.cards.length})</h3>
                                </div>
                                <div className="p-6 space-y-3 overflow-y-auto max-h-[500px]">
                                    {activeDeck.cards.length === 0 ? (
                                        <p className="text-slate-400 text-sm font-medium text-center">No cards explicitly built in this deck yet.</p>
                                    ) : (
                                        activeDeck.cards.slice().reverse().map(c => (
                                            <div key={c.id} className="p-4 border border-slate-600 rounded-xl hover:border-indigo-500/30 transition-colors bg-slate-800/50 flex gap-4">
                                                <div className="flex-1 border-r border-slate-700 pr-4">
                                                    <p className="text-xs font-bold text-slate-500 mb-1">FRONT</p>
                                                    <p className="text-sm font-medium text-slate-200">{c.front}</p>
                                                </div>
                                                <div className="flex-1 pl-4">
                                                    <p className="text-xs font-bold text-slate-500 mb-1">BACK</p>
                                                    <p className="text-sm font-medium text-indigo-400">{c.back}</p>
                                                </div>
                                                <div className="flex flex-col items-end justify-center w-24">
                                                    <span className="text-[10px] font-bold uppercase py-1 px-2 bg-slate-700 text-slate-400 rounded">Bucket {c.bucket}</span>
                                                    <span className="text-[10px] font-bold mt-1 text-slate-500">{c.mistakes} mistakes</span>
                                                </div>
                                            </div>
                                        ))
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </ToolLayout>
        );
    }

    // UI Renders Phase 1: Deck Dashboard
    return (
        <ToolLayout
            title="Spaced Repetition Flashcards"
            subtitle="Deep Leitner-system algorithmic offline retention engine."
        >
            <div className="max-w-5xl mx-auto space-y-8">
                
                {/* Create Deck Bar */}
                <div className="flex gap-4 p-6 bg-[#1E293B] rounded-3xl border border-slate-700 items-center">
                    <Layers className="text-indigo-400" />
                    <input 
                        value={newDeckTitle}
                        onChange={e=>setNewDeckTitle(e.target.value)}
                        placeholder="New Deck Name (e.g. Neuroscience 101)" 
                        className="flex-1 bg-transparent text-lg font-bold outline-none text-white placeholder:text-slate-500"
                    />
                    <button onClick={handleCreateDeck} className="px-6 py-2.5 bg-indigo-500 text-white font-bold rounded-xl text-sm flex items-center gap-2 hover:bg-indigo-600 shadow-sm shadow-indigo-500/20 transition-all">
                        <Plus size={16}/> Create Deck
                    </button>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {decks.map(deck => {
                        const dueCount = getDueCardsCount(deck);
                        const isPerfect = deck.cards.length > 0 && dueCount === 0;
                        
                        return (
                            <div key={deck.id} onClick={() => setActiveDeck(deck)} className="bg-[#1E293B] rounded-3xl border border-slate-700 p-6 flex flex-col justify-between h-48 cursor-pointer hover:border-indigo-400 hover:shadow-lg hover:shadow-indigo-500/10 transition-all group relative overflow-hidden">
                                {isPerfect && <div className="absolute top-0 right-0 p-4 opacity-10"><Award size={64}/></div>}
                                
                                <div>
                                    <h3 className="text-lg font-bold text-white group-hover:text-indigo-400 transition-colors">{deck.title}</h3>
                                    <p className="text-sm font-medium text-slate-400 mt-1">{deck.cards.length} Total Cards</p>
                                </div>
                                <div className="flex justify-between items-center mt-4">
                                    {dueCount > 0 ? (
                                        <span className="px-3 py-1.5 bg-rose-500/10 text-rose-400 text-xs font-bold rounded-lg border border-rose-500/20 flex items-center gap-2">
                                            <div className="w-2 h-2 rounded-full bg-rose-500 animate-pulse"></div> {dueCount} Due Now
                                        </span>
                                    ) : (
                                        <span className="px-3 py-1.5 bg-emerald-500/10 text-emerald-400 text-xs font-bold rounded-lg border border-emerald-500/20 flex items-center gap-1.5">
                                            <Check size={14}/> Up to date
                                        </span>
                                    )}
                                </div>
                            </div>
                        )
                    })}
                </div>

            </div>
        </ToolLayout>
    );
}
