import React from 'react';
import { Plus, Trash2, Calculator, RotateCcw, ArrowRight } from 'lucide-react';
import { gradePoints, calculateGpa } from '../../services/calculatorService';
import ToolLayout from '../../components/layout/ToolLayout';
import { useStudyEngine } from '../../context/StudyEngineContext';

const GpaCalculator = () => {
    const { academicProfile, setAcademicProfile, addXP } = useStudyEngine();

    const courses = academicProfile?.courses?.length > 0 ? academicProfile.courses : [
        { id: 1, name: '', grade: 'A', credits: '3' },
        { id: 2, name: '', grade: 'A', credits: '3' },
        { id: 3, name: '', grade: 'B+', credits: '3' },
        { id: 4, name: '', grade: 'B', credits: '3' },
    ];
    const gpa = academicProfile?.gpa || '0.00';

    const _setCourses = (updatedCourses) => {
        const newGpa = calculateGpa(updatedCourses);
        setAcademicProfile({ courses: updatedCourses, gpa: newGpa });
        if (parseFloat(newGpa) > 3.0) addXP(2, "GPA Tracked (3.0+)");
    };

    const addCourse = () => {
        _setCourses([...courses, { id: Date.now(), name: '', grade: 'A', credits: '3' }]);
    };

    const removeCourse = (id) => {
        if (courses.length > 1) {
            _setCourses(courses.filter((course) => course.id !== id));
        }
    };

    const updateCourse = (id, field, value) => {
        _setCourses(
            courses.map((course) =>
                course.id === id ? { ...course, [field]: value } : course
            )
        );
    };

    const clearAll = () => {
        _setCourses([
            { id: Date.now(), name: '', grade: 'A', credits: '3' },
            { id: Date.now() + 1, name: '', grade: 'A', credits: '3' },
        ]);
    };

    return (
        <ToolLayout
            title="Semester GPA Calculator"
            subtitle="Precision-engineered for HEC standard grading systems. Instant local processing for total privacy."
            badge="Academic Excellence"
        >
            <div className="flex flex-col lg:flex-row gap-8">
                {/* Calculator Form */}
                <div className="flex-1 glass-card rounded-[2rem] p-6 sm:p-10">
                    {/* Headers */}
                    <div className="hidden sm:grid grid-cols-12 gap-4 mb-6 text-xs font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
                        <div className="col-span-1 text-center">#</div>
                        <div className="col-span-5">Course Name</div>
                        <div className="col-span-3">Grade</div>
                        <div className="col-span-2 text-center">Credits</div>
                        <div className="col-span-1"></div>
                    </div>

                    {/* Course Rows */}
                    <div className="space-y-4">
                        {courses.map((course, index) => (
                            <div key={course.id} className="grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-4 items-center group">
                                <div className="hidden sm:flex col-span-1 justify-center text-slate-400 font-bold group-hover:text-indigo-500 transition-colors">
                                    {index + 1}
                                </div>

                                <div className="col-span-1 sm:col-span-5 relative">
                                    <label className="sm:hidden text-xs font-bold text-slate-400 uppercase mb-2 block">Course Name</label>
                                    <input
                                        type="text"
                                        placeholder={`Course ${index + 1}`}
                                        className="w-full rounded-xl border-0 py-3 px-4 text-slate-900 shadow-sm ring-1 ring-inset ring-slate-200 focus:ring-2 focus:ring-inset focus:ring-indigo-600 dark:bg-slate-800/50 dark:text-white dark:ring-slate-700/50 sm:text-sm transition-all"
                                        value={course.name}
                                        onChange={(e) => updateCourse(course.id, 'name', e.target.value)}
                                    />
                                </div>

                                <div className="col-span-1 sm:col-span-3">
                                    <label className="sm:hidden text-xs font-bold text-slate-400 uppercase mb-2 block">Grade</label>
                                    <select
                                        className="w-full rounded-xl border-0 py-3 pl-4 pr-10 text-slate-900 shadow-sm ring-1 ring-inset ring-slate-200 focus:ring-2 focus:ring-inset focus:ring-indigo-600 dark:bg-slate-800/50 dark:text-white dark:ring-slate-700/50 sm:text-sm transition-all appearance-none bg-[url('data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20fill%3D%22none%22%20viewBox%3D%220%200%2020%2020%22%3E%3Cpath%20stroke%3D%22%236b7280%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%20stroke-width%3D%221.5%22%20d%3D%22m6%208%204%204%204-4%22%2F%3E%3C%2Fsvg%3E')] bg-[length:1.25em_1.25em] bg-[right_0.5rem_center] bg-no-repeat"
                                        value={course.grade}
                                        onChange={(e) => updateCourse(course.id, 'grade', e.target.value)}
                                    >
                                        {Object.keys(gradePoints).map((grade) => (
                                            <option key={grade} value={grade} className="dark:bg-slate-900">{grade}</option>
                                        ))}
                                    </select>
                                </div>

                                <div className="col-span-1 sm:col-span-2">
                                    <label className="sm:hidden text-xs font-bold text-slate-400 uppercase mb-2 block">Credits</label>
                                    <input
                                        type="number"
                                        min="0"
                                        max="6"
                                        className="w-full text-center rounded-xl border-0 py-3 px-4 text-slate-900 shadow-sm ring-1 ring-inset ring-slate-200 focus:ring-2 focus:ring-inset focus:ring-indigo-600 dark:bg-slate-800/50 dark:text-white dark:ring-slate-700/50 sm:text-sm transition-all"
                                        value={course.credits}
                                        onChange={(e) => updateCourse(course.id, 'credits', e.target.value)}
                                    />
                                </div>

                                <div className="col-span-1 flex justify-end sm:justify-center mt-2 sm:mt-0">
                                    <button
                                        onClick={() => removeCourse(course.id)}
                                        disabled={courses.length === 1}
                                        className="p-3 text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl disabled:opacity-0 transition-all"
                                        title="Remove Course"
                                    >
                                        <Trash2 className="h-5 w-5" />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Actions */}
                    <div className="mt-10 flex flex-col sm:flex-row justify-between items-center gap-4 pt-8 border-t border-slate-100 dark:border-slate-800/50">
                        <button
                            onClick={addCourse}
                            className="w-full sm:w-auto flex items-center justify-center gap-2 rounded-xl bg-slate-100 dark:bg-slate-800 px-6 py-3 text-sm font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 transition-all group"
                        >
                            <Plus className="h-5 w-5 group-hover:rotate-90 transition-transform" /> Add Course
                        </button>
                        <button
                            onClick={clearAll}
                            className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 text-sm font-bold text-slate-400 hover:text-red-500 transition-colors"
                        >
                            <RotateCcw className="h-5 w-5" /> Clear All
                        </button>
                    </div>
                </div>

                {/* Results Sidebar */}
                <div className="w-full lg:w-80">
                    <div className="glass-card rounded-[2rem] p-8 text-center sticky top-24 border-indigo-500/20 overflow-hidden group">
                        {/* Accent Glow */}
                        <div className="absolute -top-10 -right-10 w-32 h-32 bg-indigo-500/20 blur-3xl rounded-full group-hover:bg-indigo-500/30 transition-all duration-700"></div>

                        <div className="relative z-10">
                            <div className="flex items-center justify-center h-20 w-20 bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-3xl shadow-lg shadow-indigo-500/30 mb-8 mx-auto rotate-3 group-hover:rotate-0 transition-transform duration-500">
                                <Calculator className="h-10 w-10 text-white" />
                            </div>
                            <h2 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-2">Semester GPA</h2>
                            <div className="text-7xl font-black tracking-tighter text-slate-900 dark:text-white mb-8">
                                {gpa}
                            </div>

                            <div className="space-y-4 text-left">
                                <div className="bg-slate-100/50 dark:bg-slate-800/50 rounded-2xl p-4 border border-white/20">
                                    <div className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">Total Credits</div>
                                    <div className="text-2xl font-bold text-slate-900 dark:text-white mt-1">
                                        {courses.reduce((sum, course) => sum + (parseFloat(course.credits) || 0), 0)}
                                    </div>
                                </div>
                                <div className="bg-slate-100/50 dark:bg-slate-800/50 rounded-2xl p-4 border border-white/20">
                                    <div className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">Grading Standard</div>
                                    <div className="text-xl font-bold text-slate-900 dark:text-white mt-1">HEC 4.0 Scale</div>
                                </div>
                            </div>

                            <button className="mt-10 w-full flex items-center justify-center gap-2 rounded-xl bg-slate-900 dark:bg-white px-6 py-4 text-sm font-bold text-white dark:text-slate-900 hover:scale-105 transition-all shadow-xl">
                                Export Result <ArrowRight className="h-4 w-4" />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </ToolLayout>
    );
};

export default GpaCalculator;
