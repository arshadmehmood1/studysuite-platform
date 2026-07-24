import React, { useState, useEffect, useRef } from 'react';
import { 
    BookOpen, 
    Plus, 
    Folder, 
    FileText, 
    Video, 
    UploadCloud, 
    CheckCircle2,
    Download,
    Search,
    PlayCircle
} from 'lucide-react';
import ToolLayout from '../../components/layout/ToolLayout';
import { useStudyEngine } from '../../context/StudyEngineContext';
import { saveFile } from '../../utils/indexedDB';

const CourseSystem = () => {
    const { 
        courses, addCourse, addModuleToCourse, addLessonToModule, 
        completeTask, addXP, lastCourseId, setLastCourseId, 
        lastLessonId, setLastLessonId 
    } = useStudyEngine();
    
    // Auto-select first course if none selected
    const [activeCourseId, setActiveCourseId] = useState(null);
    useEffect(() => {
        if (courses.length > 0 && !activeCourseId) {
            setActiveCourseId(courses[0].id);
        }
    }, [courses]);

    const activeCourse = courses.find(c => c.id === activeCourseId) || courses[0];
    const [isDragging, setIsDragging] = useState(false);

    const handleResumeLesson = () => {
        if (lastCourseId) setActiveCourseId(lastCourseId);
        // In a real app, this would also open/scroll to the specific lesson
        alert(`Resuming Lesson: ${lastLessonId || 'Last accessed content'}`);
    };

    const handleCreateCourse = () => {
        const title = prompt("Enter new course title:");
        if (title) {
            addCourse(title);
        }
    };

    const handleCreateModule = () => {
        if (!activeCourse) return;
        const title = prompt("Enter new module folder name:");
        if (title) {
            addModuleToCourse(activeCourse.id, title);
        }
    };

    // Drag and Drop Logic
    const onDragOver = (e) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const onDragLeave = () => {
        setIsDragging(false);
    };

    const onDrop = async (e, moduleId) => {
        e.preventDefault();
        setIsDragging(false);
        
        if (!moduleId) {
            alert("Please create a module first, and drag directly into a module!");
            return;
        }

        const files = Array.from(e.dataTransfer.files);
        
        for (const file of files) {
            const fileId = `file_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
            
            // Determine type
            let type = 'doc';
            if (file.type.includes('pdf')) type = 'pdf';
            if (file.type.includes('video') || file.name.endsWith('.mp4')) type = 'video';

            const sizeMb = (file.size / (1024 * 1024)).toFixed(1);

            // Save to IndexedDB locally
            const saved = await saveFile(fileId, file, { name: file.name, type });
            
            if (saved) {
                // Add to Global Context state
                addLessonToModule(activeCourse.id, moduleId, {
                    id: fileId,
                    title: file.name,
                    type,
                    duration: `${sizeMb} MB`,
                    completed: false
                });
                addXP(10, 'Uploaded Study Material');
            }
        }
    };

    if (!activeCourse) {
        return (
            <ToolLayout title="Course & Content System" subtitle="Manage your multi-course enrollments">
                <div className="flex justify-center items-center h-64">
                    <button onClick={handleCreateCourse} className="px-6 py-3 bg-indigo-500 text-white rounded-xl font-bold">Create Your First Course</button>
                </div>
            </ToolLayout>
        );
    }

    return (
        <ToolLayout
            title="Course & Content System"
            subtitle="Manage your multi-course enrollments, structure lessons, and track content progress locally."
            isPremium={true}
            maxWidth="max-w-none"
        >
            <div className="flex flex-col lg:flex-row gap-8 w-full h-[700px]">
                
                {/* Sidebar: Course List */}
                <div className="w-full lg:w-80 flex flex-col gap-4">
                    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4">
                        <button onClick={handleCreateCourse} className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-indigo-500 text-white font-bold hover:bg-indigo-600 transition-colors">
                            <Plus size={18} /> New Course Enrollment
                        </button>
                    </div>

                    <div className="flex-1 overflow-y-auto space-y-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4">
                        <div className="flex items-center justify-between mb-4 px-2">
                            <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">My Courses</h3>
                            <span className="text-xs font-bold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 px-2 py-1 rounded-md">{courses.length}</span>
                        </div>
                        
                        {courses.map(course => (
                            <div 
                                key={course.id}
                                onClick={() => setActiveCourseId(course.id)}
                                className={`p-4 rounded-xl border cursor-pointer transition-colors ${activeCourse.id === course.id ? 'bg-indigo-50 dark:bg-indigo-500/10 border-indigo-200 dark:border-indigo-500/30' : 'bg-slate-50 dark:bg-slate-800/50 border-slate-200 dark:border-slate-800 hover:border-indigo-300'}`}
                            >
                                <div className="flex gap-3 mb-3">
                                    <div className="p-2 bg-indigo-100 dark:bg-indigo-900/50 rounded-lg text-indigo-600 dark:text-indigo-400 h-fit">
                                        <BookOpen size={16} />
                                    </div>
                                    <div className="flex-1 overflow-hidden">
                                        <h4 className="text-sm font-bold text-slate-900 dark:text-white leading-tight mb-1 truncate">{course.title}</h4>
                                        <p className="text-[10px] uppercase font-bold tracking-wider text-slate-500">{course.modules.length} Modules</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="flex-1 h-1.5 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                                        <div className="h-full bg-indigo-500 rounded-full" style={{ width: `${course.progress}%` }}></div>
                                    </div>
                                    <span className="text-[10px] font-bold text-slate-600 dark:text-slate-400">{course.progress}%</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Main Content Area: Modules & Lessons */}
                <div className="flex-1 flex flex-col bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-sm">
                    {/* Header */}
                    <div className="p-6 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 flex justify-between items-center">
                        <div>
                            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">{activeCourse.title}</h2>
                            <div className="flex items-center gap-4 text-xs font-bold text-slate-500">
                                <span className="flex items-center gap-1.5"><Folder size={14} className="text-indigo-500"/> {activeCourse.modules.length} Total Modules</span>
                                <span className="flex items-center gap-1.5"><Download size={14} className="text-emerald-500" /> Offline Sync Active</span>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            <button onClick={handleCreateModule} className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 text-slate-600" title="Create New Module">
                                <Plus size={18} />
                            </button>
                            <button 
                                onClick={handleResumeLesson}
                                disabled={!lastLessonId}
                                className={`px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2 transition-all shadow-sm ${lastLessonId ? 'bg-indigo-500 text-white hover:bg-indigo-600' : 'bg-slate-100 text-slate-400 cursor-not-allowed'}`}
                            >
                                <PlayCircle size={18} /> Resume Last Lesson
                            </button>
                        </div>
                    </div>

                    {/* Modules List */}
                    <div className="flex-1 overflow-y-auto p-6 space-y-6">
                        {activeCourse.modules.length === 0 ? (
                            <div className="text-center py-20 text-slate-500 flex flex-col items-center">
                                <Folder size={48} className="mb-4 opacity-50" />
                                <p className="mb-4">This course has no modules yet.</p>
                                <button onClick={handleCreateModule} className="px-6 py-2 bg-indigo-100 text-indigo-700 rounded-xl font-bold">Add First Module</button>
                            </div>
                        ) : (
                            activeCourse.modules.map((module) => (
                                <div 
                                    key={module.id} 
                                    className={`border-2 rounded-2xl overflow-hidden bg-white dark:bg-slate-900 transition-all ${isDragging ? 'border-dashed border-indigo-500 bg-indigo-50/50' : 'border-slate-200 dark:border-slate-800'}`}
                                    onDragOver={onDragOver}
                                    onDragLeave={onDragLeave}
                                    onDrop={(e) => onDrop(e, module.id)}
                                >
                                    <div className="p-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 flex justify-between items-center">
                                        <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2"><Folder size={16} className="text-indigo-400"/> {module.title}</h3>
                                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest bg-white px-2 py-1 rounded border border-slate-200">Drop Files Here</span>
                                    </div>
                                    <div className="divide-y divide-slate-100 dark:divide-slate-800/50 min-h-[60px]">
                                        {module.lessons.length === 0 && (
                                            <div className="p-6 text-center text-sm font-medium text-slate-400">
                                                Drag & drop PDFs, Docs, or Videos to add lessons directly locally.
                                            </div>
                                        )}
                                        {module.lessons.map((lesson) => (
                                            <div 
                                                key={lesson.id} 
                                                onClick={() => {
                                                    setLastCourseId(activeCourse.id);
                                                    setLastLessonId(lesson.id);
                                                }}
                                                className="p-4 flex items-center gap-4 hover:bg-slate-50 dark:hover:bg-slate-800/30 cursor-pointer transition-colors group"
                                            >
                                                <button className={`flex-shrink-0 flex items-center justify-center h-6 w-6 rounded-full border ${lesson.completed ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-slate-300 dark:border-slate-600 text-transparent group-hover:border-indigo-400'}`}>
                                                    <CheckCircle2 size={14} className={lesson.completed ? "opacity-100" : "opacity-0"}/>
                                                </button>
                                                
                                                <div className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 flex-shrink-0">
                                                    {lesson.type === 'video' ? <Video size={16} /> : lesson.type === 'pdf' ? <FileText size={16} className="text-rose-500" /> : <FileText size={16} />}
                                                </div>
                                                
                                                <div className="flex-1">
                                                    <h4 className={`text-sm font-semibold mb-1 ${lesson.completed ? 'text-slate-500 dark:text-slate-400 line-through' : 'text-slate-900 dark:text-white'}`}>{lesson.title}</h4>
                                                    <div className="flex items-center gap-3 text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                                                        <span className="bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-md">{lesson.type}</span>
                                                        <span>{lesson.duration}</span>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>

                {/* Sidebar Right: Course Resources */}
                <div className="hidden xl:flex w-72 flex-col gap-6">
                    <div className="bg-[#0F172A] rounded-[2rem] p-6 text-white shadow-xl">
                        <h4 className="text-sm font-black uppercase tracking-widest mb-4 flex items-center gap-2 text-indigo-400">
                            <FileText size={16} /> Course Memo
                        </h4>
                        <textarea 
                            className="w-full h-32 bg-white/5 border border-white/10 rounded-xl p-3 text-xs text-slate-300 focus:outline-none focus:border-indigo-500 transition-colors resize-none placeholder:text-slate-600"
                            placeholder="Jot down quick thoughts about this course..."
                        ></textarea>
                    </div>

                    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-[2rem] p-6 flex flex-col gap-4">
                        <h4 className="text-xs font-black uppercase tracking-widest text-slate-400">Quick Resources</h4>
                        <div className="space-y-2">
                            {['Syllabus.pdf', 'ReadingList.doc', 'ExamCriteria.pdf'].map(res => (
                                <div key={res} className="flex items-center gap-3 p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-100 dark:border-slate-800 hover:border-indigo-200 transition-all cursor-pointer group">
                                    <Download size={14} className="text-slate-400 group-hover:text-indigo-500" />
                                    <span className="text-xs font-bold text-slate-600 dark:text-slate-400 truncate">{res}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

            </div>
        </ToolLayout>
    );
};

export default CourseSystem;
