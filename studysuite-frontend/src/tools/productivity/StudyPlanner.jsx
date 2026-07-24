import React, { useState } from 'react';
import ToolLayout from '../../components/layout/ToolLayout';
import { useStudyEngine } from '../../context/StudyEngineContext';
import { Calendar as CalendarIcon, GripVertical, CheckCircle2, AlertCircle, Plus } from 'lucide-react';

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

export default function StudyPlanner() {
    const { tasks, setTasks, addXP } = useStudyEngine();
    
    // Convert generic tasks to include a `day` if they don't have one
    const localTasks = tasks.map(t => ({ ...t, day: t.day || 'Unassigned' }));

    const [newTaskTitle, setNewTaskTitle] = useState('');
    
    const handleAddTask = () => {
        if (!newTaskTitle.trim()) return;
        const newTask = {
            id: Date.now(),
            title: newTaskTitle,
            completed: false,
            day: 'Unassigned'
        };
        setTasks([...tasks, newTask]);
        setNewTaskTitle('');
        addXP(5, 'Added a task to the weekly planner');
    };

    const handleDragStart = (e, taskId) => {
        e.dataTransfer.setData('taskId', taskId.toString());
        e.dataTransfer.effectAllowed = 'move';
    };

    const handleDragOver = (e) => {
        e.preventDefault();
        e.dataTransfer.dropEffect = 'move';
    };

    const handleDrop = (e, targetDay) => {
        e.preventDefault();
        const taskId = parseInt(e.dataTransfer.getData('taskId'));
        if (!taskId) return;

        const globalTasks = tasks.map(t => {
            if (t.id === taskId) {
                return { ...t, day: targetDay };
            }
            return t;
        });

        setTasks(globalTasks);
        addXP(2, 'Organized planner');
    };

    const toggleComplete = (taskId) => {
        const globalTasks = tasks.map(t => {
            if (t.id === taskId) return { ...t, completed: !t.completed };
            return t;
        });
        setTasks(globalTasks);
        addXP(10, 'Completed a planned task');
    };

    // Derived states
    const unassignedTasks = localTasks.filter(t => t.day === 'Unassigned');

    return (
        <ToolLayout
            title="Weekly Study Architect"
            subtitle="Drag and drop your syllabus into a cohesive offline weekly plan."
        >
            <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-8 pb-10">
                
                {/* Lateral Sidebar - Inbox */}
                <div className="w-full lg:w-80 flex-shrink-0 space-y-6">
                    <div className="bg-[#1E293B] rounded-3xl p-6 border border-slate-700">
                        <h3 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
                            <AlertCircle size={16} className="text-orange-400"/> Unassigned Inbox ({unassignedTasks.length})
                        </h3>
                        
                        {/* Add Task Input */}
                        <div className="flex gap-2 mb-6">
                            <input 
                                value={newTaskTitle}
                                onChange={e=>setNewTaskTitle(e.target.value)}
                                onKeyDown={e => e.key === 'Enter' && handleAddTask()}
                                placeholder="New syllabus task..." 
                                className="flex-1 bg-slate-800 border border-slate-600 rounded-xl px-4 py-2.5 text-sm font-medium outline-none focus:border-indigo-500 text-white placeholder:text-slate-500"
                            />
                            <button onClick={handleAddTask} className="p-3 bg-indigo-500 text-white rounded-xl shadow-sm hover:bg-indigo-600 transition-colors">
                                <Plus size={16}/>
                            </button>
                        </div>

                        {/* Unassigned Dropzone */}
                        <div 
                            className="space-y-3 min-h-[200px] p-2 bg-slate-800/50 rounded-xl border-2 border-dashed border-slate-600"
                            onDragOver={handleDragOver}
                            onDrop={(e) => handleDrop(e, 'Unassigned')}
                        >
                            {unassignedTasks.length === 0 && <p className="text-xs text-slate-500 font-medium text-center mt-6">Inbox empty. Perfectly organized.</p>}
                            {unassignedTasks.map(task => (
                                <div 
                                    key={task.id} 
                                    draggable
                                    onDragStart={(e) => handleDragStart(e, task.id)}
                                    className={`p-3 rounded-xl border cursor-grab active:cursor-grabbing flex items-center justify-between transition-all ${task.completed ? 'bg-slate-800 border-slate-700 opacity-60' : 'bg-slate-800/80 border-slate-600 hover:border-indigo-500/50'}`}
                                >
                                    <div className="flex items-center gap-3 truncate">
                                        <GripVertical size={14} className="text-slate-500" />
                                        <button onClick={() => toggleComplete(task.id)} className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${task.completed ? 'bg-indigo-500 border-indigo-500' : 'border-slate-500 hover:border-indigo-400'}`}>
                                            {task.completed && <CheckCircle2 size={12} className="text-white" />}
                                        </button>
                                        <span className={`text-sm font-bold truncate ${task.completed ? 'text-slate-500 line-through' : 'text-slate-200'}`}>{task.title}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="bg-indigo-500 rounded-3xl p-6 text-white shadow-md shadow-indigo-500/20">
                        <CalendarIcon size={32} className="mb-4 text-indigo-200" />
                        <h3 className="text-lg font-bold mb-2">Master Syllabus Planner</h3>
                        <p className="text-sm font-medium text-indigo-100 italic">"Failing to plan is planning to fail." Build your offline week systematically.</p>
                    </div>
                </div>

                {/* Calendar Board */}
                <div className="flex-1 bg-[#1E293B] rounded-3xl p-8 border border-slate-700 overflow-x-auto">
                    <div className="flex gap-4 min-w-[800px] h-full">
                        {DAYS.map(day => {
                            const dayTasks = localTasks.filter(t => t.day === day);
                            return (
                                <div 
                                    key={day} 
                                    className="flex-1 flex flex-col min-w-[150px]"
                                    onDragOver={handleDragOver}
                                    onDrop={(e) => handleDrop(e, day)}
                                >
                                    <div className="text-xs font-black uppercase tracking-widest text-slate-400 mb-4 px-2 border-b border-slate-700 pb-2">
                                        {day}
                                        <span className="bg-slate-700 text-slate-400 ml-2 px-1.5 py-0.5 rounded text-[10px]">{dayTasks.length}</span>
                                    </div>
                                    
                                    <div className="flex-1 space-y-3 bg-slate-800/30 border-2 border-dashed border-transparent hover:border-slate-600 hover:bg-slate-800/50 rounded-2xl p-2 transition-all">
                                        {dayTasks.map(task => (
                                            <div 
                                                key={task.id} 
                                                draggable
                                                onDragStart={(e) => handleDragStart(e, task.id)}
                                                className={`p-3 rounded-xl border cursor-grab active:cursor-grabbing flex items-start gap-2 transition-all ${task.completed ? 'bg-slate-800 border-slate-700 opacity-60' : 'bg-slate-800/80 border-slate-600 hover:border-indigo-500/50'}`}
                                            >
                                                <button onClick={() => toggleComplete(task.id)} className={`mt-0.5 w-4 h-4 rounded-full border-2 flex-shrink-0 flex items-center justify-center transition-colors ${task.completed ? 'bg-indigo-500 border-indigo-500' : 'border-slate-500 hover:border-indigo-400'}`}>
                                                    {task.completed && <CheckCircle2 size={10} className="text-white" />}
                                                </button>
                                                <span className={`text-xs font-bold leading-snug break-words ${task.completed ? 'text-slate-500 line-through' : 'text-slate-200'}`}>{task.title}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                </div>

            </div>
        </ToolLayout>
    );
}
