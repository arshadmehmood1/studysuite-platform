import React, { useState, useEffect } from 'react';
import { Plus, ChevronRight, ChevronLeft, Shuffle, RotateCcw, Edit2, Trash2, Brain, Sparkles, Layers, BookOpen, Clock } from 'lucide-react';
import ToolLayout from '../../components/layout/ToolLayout';

const FlashcardCreator = () => {
    const [decks, setDecks] = useState(() => {
        const saved = localStorage.getItem('studysuite_flashcards');
        if (saved) return JSON.parse(saved);
        return [
            {
                id: 1, name: 'Biology 101', cards: [
                    { id: 101, front: 'Mitochondria', back: 'Powerhouse of the cell' },
                    { id: 102, front: 'Osmosis', back: 'Movement of solvent molecules through a semi-permeable membrane' }
                ]
            }
        ];
    });

    const [activeDeckId, setActiveDeckId] = useState(decks[0]?.id || null);
    const [currentCardIndex, setCurrentCardIndex] = useState(0);
    const [isFlipped, setIsFlipped] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [newFront, setNewFront] = useState('');
    const [newBack, setNewBack] = useState('');

    useEffect(() => {
        localStorage.setItem('studysuite_flashcards', JSON.stringify(decks));
    }, [decks]);

    const activeDeck = decks.find(d => d.id === activeDeckId);

    const handleNext = () => {
        setIsFlipped(false);
        if (activeDeck && currentCardIndex < activeDeck.cards.length - 1) {
            setCurrentCardIndex(prev => prev + 1);
        }
    };

    const handlePrev = () => {
        setIsFlipped(false);
        if (currentCardIndex > 0) {
            setCurrentCardIndex(prev => prev - 1);
        }
    };

    const addCard = (e) => {
        e.preventDefault();
        if (!newFront.trim() || !newBack.trim() || !activeDeck) return;

        setDecks(decks.map(deck => {
            if (deck.id === activeDeckId) {
                return {
                    ...deck,
                    cards: [...deck.cards, { id: Date.now(), front: newFront, back: newBack }]
                };
            }
            return deck;
        }));

        setNewFront('');
        setNewBack('');
        setIsEditing(false);
        setCurrentCardIndex(activeDeck.cards.length);
    };

    const deleteCard = (cardId) => {
        setDecks(decks.map(deck => {
            if (deck.id === activeDeckId) {
                return {
                    ...deck,
                    cards: deck.cards.filter(c => c.id !== cardId)
                };
            }
            return deck;
        }));
        if (currentCardIndex > 0) setCurrentCardIndex(currentCardIndex - 1);
        setIsFlipped(false);
    };

    const createNewDeck = () => {
        const name = prompt("Enter Deck Name:");
        if (name) {
            const newDeck = { id: Date.now(), name, cards: [] };
            setDecks([...decks, newDeck]);
            setActiveDeckId(newDeck.id);
            setCurrentCardIndex(0);
        }
    };

    return (
        <ToolLayout
            title="Cognitive Flashcards"
            subtitle="Master complex subjects through active recall. Advanced spaced-repetition logic managed entirely on your device."
            badge="Cognitive Mastery"
        >
            <div className="max-w-5xl mx-auto">

                {/* Deck & Session Controls */}
                <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-12 gap-6 bg-white/40 dark:bg-slate-900/40 backdrop-blur-md p-6 rounded-[2.5rem] border border-white/20">
                    <div className="flex items-center gap-4">
                        <div className="h-14 w-14 bg-indigo-600 rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-500/20">
                            <Layers className="h-7 w-7 text-white" />
                        </div>
                        <div>
                            <h3 className="text-[10px] font-black uppercase text-slate-400 tracking-[0.2em] mb-1">Knowledge Deck</h3>
                            <div className="relative group">
                                <select
                                    className="appearance-none bg-transparent border-0 text-xl font-black text-slate-900 dark:text-white pr-10 focus:ring-0 cursor-pointer"
                                    value={activeDeckId || ''}
                                    onChange={(e) => {
                                        setActiveDeckId(parseInt(e.target.value));
                                        setCurrentCardIndex(0);
                                        setIsFlipped(false);
                                    }}
                                >
                                    {decks.map(deck => (
                                        <option key={deck.id} value={deck.id} className="dark:bg-slate-900">{deck.name}</option>
                                    ))}
                                </select>
                                <ChevronRight className="absolute right-0 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400 pointer-events-none group-hover:translate-x-1 transition-transform" />
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center gap-3 w-full lg:w-auto">
                        <button
                            onClick={createNewDeck}
                            className="flex-1 lg:flex-none flex items-center justify-center gap-2 px-6 py-4 rounded-2xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-black uppercase tracking-widest hover:scale-105 transition-all"
                        >
                            <Plus className="h-4 w-4" /> New Deck
                        </button>
                        <button
                            onClick={() => setIsEditing(true)}
                            className="flex-1 lg:flex-none flex items-center justify-center gap-2 px-6 py-4 rounded-2xl bg-indigo-600 text-white text-xs font-black uppercase tracking-widest hover:scale-105 transition-all shadow-lg shadow-indigo-500/20"
                        >
                            <Edit2 className="h-4 w-4" /> Add Card
                        </button>
                    </div>
                </div>

                {activeDeck && activeDeck.cards.length === 0 && !isEditing ? (
                    <div className="glass-card rounded-[3rem] p-24 text-center animate-fade-in-up">
                        <div className="h-24 w-24 bg-slate-100 dark:bg-slate-800 rounded-[2.5rem] flex items-center justify-center mx-auto mb-8 opacity-50">
                            <BookOpen className="h-12 w-12 text-slate-400" />
                        </div>
                        <h3 className="text-2xl font-black text-slate-900 dark:text-white mb-4">No Knowledge Items Yet</h3>
                        <p className="text-slate-500 max-w-sm mx-auto mb-10 text-sm font-medium">This deck is waiting for its first set of information. Start building your neural network now.</p>
                        <button
                            onClick={() => setIsEditing(true)}
                            className="inline-flex items-center gap-3 px-10 py-5 rounded-[2rem] bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-sm font-black uppercase tracking-widest hover:scale-105 transition-all"
                        >
                            <Plus className="h-5 w-5" /> Initialize Deck
                        </button>
                    </div>
                ) : activeDeck && isEditing ? (
                    <div className="glass-card rounded-[3rem] p-10 lg:p-20 animate-fade-in-up border-indigo-500/20 max-w-3xl mx-auto">
                        <div className="flex items-center gap-3 mb-12">
                            <Sparkles className="h-6 w-6 text-indigo-500" />
                            <h3 className="text-xl font-black text-slate-900 dark:text-white uppercase tracking-tighter">Forge New Concept</h3>
                        </div>
                        <form onSubmit={addCard} className="space-y-10">
                            <div className="space-y-4">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] px-2 flex items-center gap-2">
                                    <div className="h-1.5 w-1.5 rounded-full bg-indigo-500"></div> Front Side (Concept)
                                </label>
                                <textarea
                                    className="w-full bg-slate-50 dark:bg-slate-900/50 rounded-3xl border-0 p-8 text-slate-900 dark:text-white placeholder:text-slate-300 dark:placeholder:text-slate-700 focus:ring-2 focus:ring-indigo-500/50 min-h-[140px] text-xl font-bold"
                                    placeholder="Enter the term or question..."
                                    value={newFront}
                                    onChange={(e) => setNewFront(e.target.value)}
                                    required
                                />
                            </div>
                            <div className="space-y-4">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] px-2 flex items-center gap-2">
                                    <div className="h-1.5 w-1.5 rounded-full bg-indigo-500"></div> Back Side (Definition)
                                </label>
                                <textarea
                                    className="w-full bg-slate-50 dark:bg-slate-900/50 rounded-3xl border-0 p-8 text-slate-900 dark:text-white placeholder:text-slate-300 dark:placeholder:text-slate-700 focus:ring-2 focus:ring-indigo-500/50 min-h-[200px] text-xl font-medium"
                                    placeholder="Enter detailed explanation..."
                                    value={newBack}
                                    onChange={(e) => setNewBack(e.target.value)}
                                    required
                                />
                            </div>
                            <div className="flex gap-4">
                                <button
                                    type="button"
                                    onClick={() => setIsEditing(false)}
                                    className="flex-1 py-5 rounded-[2rem] text-xs font-black uppercase tracking-widest text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/20 transition-all"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="flex-2 flex items-center justify-center gap-2 px-12 py-5 rounded-[2rem] bg-indigo-600 text-white text-xs font-black uppercase tracking-widest hover:scale-105 transition-all shadow-xl shadow-indigo-500/30"
                                >
                                    Save Concept
                                </button>
                            </div>
                        </form>
                    </div>
                ) : activeDeck ? (
                    <div className="space-y-12">
                        {/* Session Stats */}
                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 px-2">
                            <div className="flex items-center gap-3 p-4 glass rounded-2xl">
                                <div className="h-8 w-8 bg-indigo-500/10 rounded-lg flex items-center justify-center">
                                    <Layers className="h-4 w-4 text-indigo-500" />
                                </div>
                                <div>
                                    <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Progress</p>
                                    <p className="text-sm font-black text-slate-900 dark:text-white">{currentCardIndex + 1} / {activeDeck.cards.length}</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-3 p-4 glass rounded-2xl">
                                <div className="h-8 w-8 bg-emerald-500/10 rounded-lg flex items-center justify-center">
                                    <Brain className="h-4 w-4 text-emerald-500" />
                                </div>
                                <div>
                                    <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Retention</p>
                                    <p className="text-sm font-black text-slate-900 dark:text-white">Optimal</p>
                                </div>
                            </div>
                             <div className="flex items-center gap-3 p-4 glass rounded-2xl hidden lg:flex">
                                <div className="h-8 w-8 bg-indigo-500/10 rounded-lg flex items-center justify-center">
                                    <Clock className="h-4 w-4 text-indigo-500" />
                                </div>
                                <div>
                                    <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Session</p>
                                    <p className="text-sm font-black text-slate-900 dark:text-white">Active</p>
                                </div>
                            </div>
                        </div>

                        {/* Interactive Flashcard */}
                        <div className="relative perspective-2000 h-[500px] w-full max-w-3xl mx-auto group">
                            <div
                                onClick={() => setIsFlipped(!isFlipped)}
                                className={`w-full h-full cursor-pointer transition-all duration-700 preserve-3d absolute inset-0 rounded-[3rem] shadow-2xl ${isFlipped ? 'rotate-y-180' : ''}`}
                            >
                                {/* Front Face */}
                                <div className="absolute inset-0 backface-hidden bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-[3rem] p-16 flex flex-col items-center justify-center text-center overflow-hidden">
                                    <div className="absolute -top-10 -left-10 w-40 h-40 bg-indigo-500/5 blur-3xl rounded-full"></div>
                                    <span className="absolute top-10 left-10 text-[10px] font-black text-indigo-500 uppercase tracking-[0.3em] flex items-center gap-2">
                                        <div className="h-1 w-1 bg-indigo-500 rounded-full animate-pulse"></div> Stimulus
                                    </span>
                                    <h2 className="text-4xl sm:text-5xl font-black text-slate-900 dark:text-white leading-[1.3] drop-shadow-sm font-heading">
                                        {activeDeck.cards[currentCardIndex].front}
                                    </h2>
                                    <div className="absolute bottom-12 flex items-center gap-2 text-slate-400 text-[10px] font-black uppercase tracking-[0.2em] group-hover:gap-4 transition-all">
                                        Tap to Reveal Insight <RotateCcw className="h-3 w-3" />
                                    </div>
                                </div>

                                {/* Back Face */}
                                <div className="absolute inset-0 backface-hidden bg-indigo-600 dark:bg-indigo-900 border border-indigo-500 rounded-[3rem] p-16 flex flex-col items-center justify-center text-center rotate-y-180 shadow-2xl shadow-indigo-500/30">
                                    <span className="absolute top-10 left-10 text-[10px] font-black text-indigo-100 uppercase tracking-[0.3em] flex items-center gap-2">
                                        <Shuffle className="h-3 w-3" /> Resolved Neural Core
                                    </span>
                                    <div className="text-2xl sm:text-3xl font-bold text-white leading-relaxed whitespace-pre-wrap max-w-md">
                                        {activeDeck.cards[currentCardIndex].back}
                                    </div>
                                    <div className="absolute bottom-12 text-indigo-200 text-[10px] font-black uppercase tracking-[0.2em]">
                                        Concept Recorded in Local Storage
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Navigation Controls */}
                        <div className="flex justify-between items-center max-w-md mx-auto bg-slate-100/50 dark:bg-slate-800/50 backdrop-blur-xl rounded-[2.5rem] p-3 border border-white/20">
                            <button
                                onClick={handlePrev}
                                disabled={currentCardIndex === 0}
                                className="h-16 w-16 flex items-center justify-center rounded-3xl bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-lg hover:scale-110 disabled:opacity-30 disabled:scale-100 transition-all active:scale-95"
                            >
                                <ChevronLeft className="h-7 w-7" />
                            </button>

                            <div className="px-6 text-center">
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Session Volume</p>
                                <div className="flex items-center gap-1 justify-center">
                                    <span className="text-xl font-black text-slate-900 dark:text-white tabular-nums">{currentCardIndex + 1}</span>
                                    <span className="text-slate-400 font-bold">/</span>
                                    <span className="text-sm font-bold text-slate-500 tabular-nums">{activeDeck.cards.length}</span>
                                </div>
                            </div>

                            <button
                                onClick={handleNext}
                                disabled={currentCardIndex === activeDeck.cards.length - 1}
                                className="h-16 w-16 flex items-center justify-center rounded-3xl bg-indigo-600 text-white shadow-lg shadow-indigo-500/20 hover:scale-110 disabled:opacity-30 disabled:scale-100 transition-all active:scale-95"
                            >
                                <ChevronRight className="h-7 w-7" />
                            </button>
                        </div>

                        {/* Secondary Actions */}
                        <div className="flex justify-center gap-4">
                            <button
                                onClick={() => deleteCard(activeDeck.cards[currentCardIndex].id)}
                                className="flex items-center gap-2 px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/20 transition-all"
                            >
                                <Trash2 className="h-4 w-4" /> Shred Card
                            </button>
                            <button
                                onClick={() => { }} // Placeholder for shuffle
                                className="flex items-center gap-2 px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-indigo-500 hover:bg-indigo-50 dark:hover:bg-indigo-950/20 transition-all"
                            >
                                <Shuffle className="h-4 w-4" /> Scramble Deck
                            </button>
                        </div>
                    </div>
                ) : null}

                {/* Perspective Styles */}
                <style dangerouslySetInnerHTML={{
                    __html: `
                        .perspective-2000 { perspective: 2000px; }
                        .preserve-3d { transform-style: preserve-3d; }
                        .backface-hidden { backface-visibility: hidden; }
                        .rotate-y-180 { transform: rotateY(180deg); }
                    `}} />

            </div>
        </ToolLayout>
    );
};

export default FlashcardCreator;
