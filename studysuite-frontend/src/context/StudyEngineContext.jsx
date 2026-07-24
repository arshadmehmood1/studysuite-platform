import React, { createContext, useContext, useState, useEffect } from 'react';

const StudyEngineContext = createContext(null);

export const StudyEngineProvider = ({ children }) => {
    // Analytics & Gamification State
    const [xp, setXP] = useState(3660); // Level 4
    const [streak, setStreak] = useState(12);
    const [badges, setBadges] = useState(['Early Bird', 'Deep Focus']);
    const [xpHistory, setXpHistory] = useState([420, 680, 510, 890, 440, 720, 0]); // Mon -> Sun
    const [totalStudySeconds, setTotalStudySeconds] = useState(7265);

    // Academic State
    const [courses, setCourses] = useState([]);
    const [quizzes, setQuizzes] = useState([]);
    const [tasks, setTasks] = useState([]);
    const [decks, setDecks] = useState([]); // Flashcard Decks
    const [academicProfile, setAcademicProfile] = useState({ gpa: '0.00', courses: [] });
    const [attendance, setAttendance] = useState([]); // { subject: string, attended: number, total: number }
    const [semesterConfig, setSemesterConfig] = useState({ 
        startDate: new Date().toISOString().split('T')[0], 
        endDate: new Date(Date.now() + 120 * 24 * 60 * 60 * 1000).toISOString().split('T')[0] // 4 months default
    });
    
    const [lastCourseId, setLastCourseId] = useState(null);
    const [lastLessonId, setLastLessonId] = useState(null);
    
    // Notification/Confetti event trigger
    const [latestEvent, setLatestEvent] = useState(null);

    // Question Bank & Exam History
    const [questionBank, setQuestionBank] = useState([]);
    const [examHistory, setExamHistory] = useState([]);

    // Initial Load from LocalStorage
    useEffect(() => {
        const loadState = () => {
            try {
                // Core Stats
                const storedXp = localStorage.getItem('ss_xp');
                const storedXpHistory = localStorage.getItem('ss_xpHistory');
                if (storedXpHistory && JSON.parse(storedXpHistory).length > 0) {
                    setXpHistory(JSON.parse(storedXpHistory));
                    if (storedXp) setXP(parseInt(storedXp, 10));
                } else {
                    setXpHistory([
                        { date: 'Mon', xp: 120 }, { date: 'Tue', xp: 450 },
                        { date: 'Wed', xp: 300 }, { date: 'Thu', xp: 600 },
                        { date: 'Fri', xp: 200 }, { date: 'Sat', xp: 800 },
                        { date: 'Sun', xp: 150 }
                    ]);
                    setXP(2620);
                }

                const storedStreak = localStorage.getItem('ss_streak');
                if (storedStreak) setStreak(parseInt(storedStreak, 10));
                else setStreak(12);

                const storedBadges = localStorage.getItem('ss_badges');
                if (storedBadges) setBadges(JSON.parse(storedBadges));
                
                const storedTime = localStorage.getItem('ss_study_seconds');
                if (storedTime) setTotalStudySeconds(parseInt(storedTime, 10));

                // Courses & Learning
                const storedCourses = localStorage.getItem('ss_courses');
                if (storedCourses && JSON.parse(storedCourses).length > 0) {
                    setCourses(JSON.parse(storedCourses));
                } else {
                    setCourses([
                        { 
                            id: 1, 
                            title: 'Advanced Web Development', 
                            progress: 45, 
                            modules: [
                                { 
                                    id: 101, 
                                    title: 'Frontend Architecture', 
                                    lessons: [
                                        { id: '1011', title: 'React Performance Patterns', type: 'video', duration: '24:05', completed: true },
                                        { id: '1012', title: 'Context vs Redux Guide', type: 'pdf', duration: '2.4 MB', completed: false }
                                    ] 
                                },
                                { 
                                    id: 102, 
                                    title: 'Backend Design', 
                                    lessons: [
                                        { id: '1021', title: 'Express Middleware Deep Dive', type: 'video', duration: '32:10', completed: false }
                                    ] 
                                }
                            ] 
                        },
                        { 
                            id: 2, 
                            title: 'Data Structures & Algorithms', 
                            progress: 10, 
                            modules: [
                                { 
                                    id: 201, 
                                    title: 'Complexity Analysis', 
                                    lessons: [
                                        { id: '2011', title: 'Big O Notation Overview', type: 'pdf', duration: '1.2 MB', completed: true },
                                        { id: '2012', title: 'Space vs Time Tradeoffs', type: 'video', duration: '15:40', completed: false }
                                    ] 
                                }
                            ] 
                        }
                    ]);
                    setLastCourseId(1);
                    setLastLessonId('1012');
                }

                const storedTasks = localStorage.getItem('ss_tasks');
                if (storedTasks && JSON.parse(storedTasks).length > 0) {
                    setTasks(JSON.parse(storedTasks));
                } else {
                    setTasks([
                        { id: 1, title: 'Complete Project Architecture', category: 'Study', completed: false, priority: 'High', xp: 250 },
                        { id: 2, title: 'Review DBMS Lecture Notes', category: 'Exam', completed: true, priority: 'Medium', xp: 150 },
                        { id: 3, title: 'Lab Exercise: React Context', category: 'Practical', completed: false, priority: 'High', xp: 200 }
                    ]);
                }

                const storedDecks = localStorage.getItem('ss_decks');
                if (storedDecks && JSON.parse(storedDecks).length > 0) {
                    setDecks(JSON.parse(storedDecks));
                } else {
                    setDecks([
                        { 
                            id: 1, 
                            title: 'Sample: Capitals', 
                            cards: [
                                { id: 101, front: 'What is the capital of France?', back: 'Paris', bucket: 1, nextReview: Date.now(), mistakes: 0 },
                                { id: 102, front: 'What is the capital of Japan?', back: 'Tokyo', bucket: 1, nextReview: Date.now(), mistakes: 0 }
                            ] 
                        }
                    ]);
                }

                const storedProfile = localStorage.getItem('ss_academic_profile');
                if (storedProfile && JSON.parse(storedProfile).courses?.length > 0) {
                    setAcademicProfile(JSON.parse(storedProfile));
                } else {
                    const oldGpa = localStorage.getItem('studysuite_gpa') || '3.85';
                    setAcademicProfile({
                        name: 'Ali',
                        gpa: oldGpa,
                        courses: [
                            { name: 'Computer Science', grade: 'A', credits: 4 },
                            { name: 'Advanced Math', grade: 'B+', credits: 3 }
                        ]
                    });
                }

                const storedAttendance = localStorage.getItem('ss_attendance');
                if (storedAttendance && JSON.parse(storedAttendance).length > 0) {
                    setAttendance(JSON.parse(storedAttendance));
                } else {
                    setAttendance([
                        { id: 1, subject: 'Web Dev', attended: 12, total: 15, color: 'indigo' },
                        { id: 2, subject: 'Algorithms', attended: 8, total: 10, color: 'emerald' },
                        { id: 3, subject: 'Database', attended: 14, total: 14, color: 'amber' }
                    ]);
                }

                const storedBank = localStorage.getItem('ss_question_bank');
                if (storedBank) setQuestionBank(JSON.parse(storedBank));

                const storedHistory = localStorage.getItem('ss_exam_history');
                if (storedHistory) setExamHistory(JSON.parse(storedHistory));

                const storedSemConfig = localStorage.getItem('ss_semester_config');
                if (storedSemConfig) setSemesterConfig(JSON.parse(storedSemConfig));

            } catch (e) {
                console.error("Local storage load failed", e);
            }
        };
        loadState();
    }, []);

    // Global study session clock tick
    useEffect(() => {
        const interval = setInterval(() => {
            setTotalStudySeconds(prev => prev + 1);
        }, 1000);
        return () => clearInterval(interval);
    }, []);

    // Save hooks
    useEffect(() => {
        localStorage.setItem('ss_xp', xp.toString());
        localStorage.setItem('ss_xpHistory', JSON.stringify(xpHistory));
        localStorage.setItem('ss_streak', streak.toString());
        localStorage.setItem('ss_badges', JSON.stringify(badges));
        localStorage.setItem('ss_courses', JSON.stringify(courses));
        localStorage.setItem('ss_tasks', JSON.stringify(tasks));
        localStorage.setItem('ss_decks', JSON.stringify(decks));
        localStorage.setItem('ss_academic_profile', JSON.stringify(academicProfile));
        localStorage.setItem('ss_attendance', JSON.stringify(attendance));
        localStorage.setItem('ss_semester_config', JSON.stringify(semesterConfig));
        localStorage.setItem('ss_study_seconds', totalStudySeconds.toString());
        localStorage.setItem('ss_question_bank', JSON.stringify(questionBank));
        localStorage.setItem('ss_exam_history', JSON.stringify(examHistory));
        if (lastCourseId) localStorage.setItem('ss_lastCourseId', lastCourseId.toString());
        if (lastLessonId) localStorage.setItem('ss_lastLessonId', lastLessonId.toString());
    }, [xp, streak, badges, xpHistory, totalStudySeconds, courses, quizzes, tasks, decks, academicProfile, attendance, semesterConfig, questionBank, examHistory, lastCourseId, lastLessonId]);

    // Actions
    const addXP = (amount, reason) => {
        setXP(prev => prev + amount);
        
        // Add to today's history bin
        const day = new Date().getDay(); // 0 is Sun, 1 is Mon
        const idx = day === 0 ? 6 : day - 1;
        setXpHistory(prev => {
            const newHistory = [...prev];
            newHistory[idx] += amount;
            return newHistory;
        });

        setLatestEvent({ type: 'XP_GAIN', amount, reason, timestamp: Date.now() });
    };

    const completeTask = (taskId) => {
        setTasks(prev => prev.map(t => t.id === taskId ? { ...t, completed: !t.completed } : t));
        const isCompleting = !tasks.find(t => t.id === taskId)?.completed;
        if (isCompleting) {
            addXP(25, 'Task Completed');
        }
    };

    const addCourse = (title) => {
        setCourses(prev => [...prev, { id: Date.now(), title, progress: 0, modules: [] }]);
    };

    const addModuleToCourse = (courseId, moduleTitle) => {
        setCourses(prev => prev.map(c => {
            if (c.id === courseId) {
                return { ...c, modules: [...c.modules, { id: Date.now(), title: moduleTitle, lessons: [] }] };
            }
            return c;
        }));
    };

    const addLessonToModule = (courseId, moduleId, lesson) => {
        setCourses(prev => prev.map(c => {
            if (c.id === courseId) {
                const updatedModules = c.modules.map(m => {
                    if (m.id === moduleId) {
                        return { ...m, lessons: [...m.lessons, lesson] };
                    }
                    return m;
                });
                return { ...c, modules: updatedModules };
            }
            return c;
        }));
    };

    // Smart Recommendations Algorithm
    const getRecommendations = () => {
        const recommendations = [];
        
        // Check flashcards due
        const dueCards = decks.reduce((acc, deck) => 
            acc + deck.cards.filter(c => c.nextReview <= Date.now()).length, 0);
        if (dueCards > 0) recommendations.push({ type: 'Flashcards', text: `${dueCards} cards due for review`, priority: 'High' });

        // Check attendance shortfall
        attendance.forEach(sub => {
            const pct = (sub.attended / sub.total) * 100;
            if (pct < 75) recommendations.push({ type: 'Attendance', text: `Attendance for ${sub.subject} is below 75%`, priority: 'Critical' });
        });

        // Check course progress
        academicProfile.courses.forEach(course => {
            if (course.credits === '0' || !course.credits) return; // Simple skip
            // If it's a real course without much progress
            if (recommendations.length < 3) {
                recommendations.push({ type: 'Course', text: `Push forward in ${course.name}`, priority: 'Medium' });
            }
        });

        return recommendations;
    };

    return (
        <StudyEngineContext.Provider value={{
            xp, streak, addXP, xpHistory, setXpHistory,
            courses, setCourses,
            tasks, completeTask, setTasks,
            quizzes, setQuizzes,
            decks, setDecks,
            academicProfile, setAcademicProfile,
            attendance, setAttendance,
            semesterConfig, setSemesterConfig,
            questionBank, setQuestionBank,
            examHistory, setExamHistory,
            addQuestionToBank: (q) => setQuestionBank(prev => [...prev, { ...q, id: Date.now(), createdAt: new Date().toISOString() }]),
            updateQuestionInBank: (id, q) => setQuestionBank(prev => prev.map(item => item.id === id ? { ...item, ...q } : item)),
            deleteQuestionFromBank: (id) => setQuestionBank(prev => prev.filter(q => q.id !== id)),
            recordExamAttempt: (a) => setExamHistory(prev => [...prev, { ...a, id: Date.now(), timestamp: new Date().toISOString() }]),
            getRecommendations,
            totalStudySeconds,
            latestEvent,
            lastCourseId, setLastCourseId,
            lastLessonId, setLastLessonId
        }}>
            {children}
        </StudyEngineContext.Provider>
    );
};

export const useStudyEngine = () => useContext(StudyEngineContext);
