import React, { useState, useEffect } from 'react';
import { Plus, Check, Trash2, Calendar, Sparkles, LayoutList, CheckCircle2 } from 'lucide-react';
import ToolLayout from '../../components/layout/ToolLayout';

const TodoList = () => {
    const [todos, setTodos] = useState(() => {
        const saved = localStorage.getItem('studysuite_todos');
        if (saved) {
            return JSON.parse(saved);
        }
        return [
            { id: 1, text: 'Review Calculus notes', completed: false },
            { id: 2, text: 'Submit Physics Assignment', completed: true }
        ];
    });

    const [inputValue, setInputValue] = useState('');

    useEffect(() => {
        localStorage.setItem('studysuite_todos', JSON.stringify(todos));
    }, [todos]);

    const addTodo = (e) => {
        e.preventDefault();
        if (inputValue.trim() === '') return;

        setTodos([
            ...todos,
            { id: Date.now(), text: inputValue.trim(), completed: false }
        ]);
        setInputValue('');
    };

    const toggleTodo = (id) => {
        setTodos(
            todos.map(todo =>
                todo.id === id ? { ...todo, completed: !todo.completed } : todo
            )
        );
    };

    const deleteTodo = (id) => {
        setTodos(todos.filter(todo => todo.id !== id));
    };

    const clearCompleted = () => {
        setTodos(todos.filter(todo => !todo.completed));
    };

    const activeTodosCount = todos.filter(t => !t.completed).length;

    return (
        <ToolLayout
            title="Strategic Task Board"
            subtitle="Organize your academic life with precision. Local persistence ensures your tasks are always available, even offline."
            badge="Productivity Tool"
        >
            <div className="max-w-4xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                    {/* Input & List Column */}
                    <div className="lg:col-span-2 space-y-6">
                        {/* Task Input */}
                        <div className="glass-card rounded-[2.5rem] p-4 flex items-center group focus-within:ring-2 focus-within:ring-indigo-500/50 transition-all">
                            <form onSubmit={addTodo} className="flex-1 flex items-center">
                                <Plus className="ml-4 h-6 w-6 text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
                                <input
                                    type="text"
                                    className="w-full bg-transparent border-0 py-5 px-4 text-slate-900 dark:text-white placeholder:text-slate-400 focus:ring-0 sm:text-xl font-bold"
                                    placeholder="What's the next priority?"
                                    value={inputValue}
                                    onChange={(e) => setInputValue(e.target.value)}
                                />
                                <button
                                    type="submit"
                                    className="mr-2 px-6 py-3 rounded-2xl bg-indigo-600 text-white text-sm font-black uppercase tracking-widest hover:scale-105 active:scale-95 transition-all"
                                >
                                    Add
                                </button>
                            </form>
                        </div>

                        {/* The List */}
                        <div className="glass-card rounded-[2.5rem] overflow-hidden">
                            <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center">
                                <h3 className="text-xs font-black uppercase tracking-[0.2em] text-slate-400 flex items-center gap-2">
                                    <LayoutList className="h-4 w-4" />
                                    Active Priorities
                                </h3>
                                {todos.some(t => t.completed) && (
                                    <button
                                        onClick={clearCompleted}
                                        className="text-[10px] font-black uppercase tracking-widest text-rose-500 hover:text-rose-600 transition-colors"
                                    >
                                        Extract Completed
                                    </button>
                                )}
                            </div>

                            <div className="divide-y divide-slate-50 dark:divide-slate-800/50">
                                {todos.length === 0 ? (
                                    <div className="p-20 text-center flex flex-col items-center">
                                        <div className="h-20 w-20 bg-slate-100 dark:bg-slate-800 rounded-[2rem] flex items-center justify-center mb-6 opacity-50">
                                            <Calendar className="h-10 w-10 text-slate-400" />
                                        </div>
                                        <p className="text-xl font-black text-slate-900 dark:text-white mb-2">Maximum Efficiency Attained</p>
                                        <p className="text-sm font-medium text-slate-400 max-w-xs">Your priority list is empty. Add a new task to resume flow.</p>
                                    </div>
                                ) : (
                                    todos.map((todo) => (
                                        <div
                                            key={todo.id}
                                            className={`flex items-center gap-6 p-6 hover:bg-slate-50 dark:hover:bg-slate-800/20 transition-all group ${todo.completed ? 'opacity-50' : ''
                                                }`}
                                        >
                                            <button
                                                onClick={() => toggleTodo(todo.id)}
                                                className={`flex-shrink-0 h-8 w-8 rounded-xl border-2 flex items-center justify-center transition-all ${todo.completed
                                                        ? 'bg-emerald-500 border-emerald-500 text-white rotate-0'
                                                        : 'border-slate-200 dark:border-slate-700 hover:border-indigo-500 group-hover:rotate-12'
                                                    }`}
                                            >
                                                {todo.completed && <Check className="h-5 w-5 stroke-[3]" />}
                                            </button>

                                            <span className={`flex-1 text-lg font-bold transition-all ${todo.completed
                                                    ? 'text-slate-400 line-through'
                                                    : 'text-slate-700 dark:text-slate-200'
                                                }`}>
                                                {todo.text}
                                            </span>

                                            <button
                                                onClick={() => deleteTodo(todo.id)}
                                                className="opacity-0 group-hover:opacity-100 p-3 text-slate-300 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/30 rounded-xl transition-all"
                                            >
                                                <Trash2 className="h-5 w-5" />
                                            </button>
                                        </div>
                                    ))
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Stats Sidebar */}
                    <div className="lg:col-span-1">
                        <div className="glass-card rounded-[2.5rem] p-8 text-center sticky top-24 border-indigo-500/20 overflow-hidden group">
                            <div className="absolute -top-10 -right-10 w-32 h-32 bg-indigo-500/20 blur-3xl rounded-full group-hover:bg-indigo-500/30 transition-all duration-700"></div>

                            <div className="relative z-10">
                                <div className="h-20 w-20 bg-indigo-600 rounded-[2rem] flex items-center justify-center mx-auto mb-8 shadow-xl shadow-indigo-500/30">
                                    <Sparkles className="h-10 w-10 text-white" />
                                </div>
                                <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.25em] mb-2">Tasks Pending</h3>
                                <div className="text-7xl font-black tracking-tighter text-slate-900 dark:text-white mb-8">
                                    {activeTodosCount}
                                </div>

                                <div className="space-y-4 mb-10">
                                    <div className="bg-slate-100/50 dark:bg-slate-800/50 rounded-2xl p-4 flex items-center justify-between border border-white/20">
                                        <span className="text-[10px] font-black uppercase text-slate-500 tracking-widest">Efficiency</span>
                                        <span className="text-sm font-black text-slate-900 dark:text-white">
                                            {todos.length > 0 ? Math.round(((todos.length - activeTodosCount) / todos.length) * 100) : 0}%
                                        </span>
                                    </div>
                                    <div className="bg-slate-100/50 dark:bg-slate-800/50 rounded-2xl p-4 flex items-center justify-between border border-white/20">
                                        <span className="text-[10px] font-black uppercase text-slate-500 tracking-widest">Total Logs</span>
                                        <span className="text-sm font-black text-slate-900 dark:text-white">{todos.length}</span>
                                    </div>
                                </div>

                                <div className="p-4 bg-emerald-50 dark:bg-emerald-950/20 rounded-2xl border border-emerald-100 dark:border-emerald-900/50 flex items-center gap-3">
                                    <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                                    <p className="text-[10px] font-black uppercase tracking-widest text-emerald-600 text-left">
                                        Auto-saved to Local Storage
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </ToolLayout>
    );
};

export default TodoList;
