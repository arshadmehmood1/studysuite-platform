import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import LandingPage from './pages/LandingPage';
import MergePdf from './tools/pdf/MergePdf';
import SplitPdf from './tools/pdf/SplitPdf';
import CompressPdf from './tools/pdf/CompressPdf';
import PdfToWord from './tools/pdf/PdfToWord';
import GpaCalculator from './tools/calculators/GpaCalculator';
import CgpaCalculator from './tools/calculators/CgpaCalculator';
import AggregateCalculator from './tools/calculators/AggregateCalculator';
import AttendanceCalculator from './tools/calculators/AttendanceCalculator';
import MarksPredictor from './tools/calculators/MarksPredictor';
import PomodoroTimer from './tools/productivity/PomodoroTimer';
import TodoList from './tools/productivity/TodoList';
import WordCounter from './tools/productivity/WordCounter';
import FlashcardEngine from './tools/flashcards/FlashcardEngine';
import StudyPlanner from './tools/productivity/StudyPlanner';
import ZenLock from './tools/productivity/ZenLock';
import BasicResumeBuilder from './tools/documents/BasicResumeBuilder';
import ImageToPdf from './tools/documents/ImageToPdf';
import CoverLetterGenerator from './tools/documents/CoverLetterGenerator';
import FileConverter from './tools/documents/FileConverter';

import SyllabusTracker from './tools/student/SyllabusTracker';
import SimpleBudgetTracker from './tools/student/SimpleBudgetTracker';
import ExamPrepPlanner from './tools/student/ExamPrepPlanner';
import PastPaperOrganizer from './tools/student/PastPaperOrganizer';
import CourseSystem from './tools/course/CourseSystem';
import ExamBuilder from './tools/exams/ExamBuilder';
import CollaborationHub from './tools/collaboration/CollaborationHub';
import GamificationEngine from './tools/gamification/GamificationEngine';
import OfflineDictionary from './tools/student/OfflineDictionary';
import AdminConsole from './tools/admin/AdminConsole';
import AnalyticsHub from './tools/gamification/AnalyticsHub';
import CategoryPage from './pages/CategoryPage';
import AllToolsPage from './pages/AllToolsPage';
import PremiumDashboard from './pages/PremiumDashboard';
import PremiumLayout from './components/layout/PremiumLayout';

import { StudyEngineProvider } from './context/StudyEngineContext';
import StickyNotesPage from './pages/StickyNotesPage';

// NEW Document Context
import { DocumentProvider } from './context/DocumentContext';
import DocumentWorkspace from './tools/documents/DocumentWorkspace';
import StickyNotes from './components/dashboard/StickyNotes';

function AppContent() {
  const location = useLocation();
  // Hide global nav/footer on premium and all tool routes
  const isPremium = location.pathname.startsWith('/tools') || location.pathname.startsWith('/premium');

  const wrapPremium = (element) => <PremiumLayout>{element}</PremiumLayout>;

  return (
    <div className="flex min-h-screen flex-col">
      {!isPremium && <Navbar />}
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/tools/pdf/merge" element={wrapPremium(<MergePdf />)} />
          <Route path="/tools/pdf/split" element={wrapPremium(<SplitPdf />)} />
          <Route path="/tools/pdf/compress" element={wrapPremium(<CompressPdf />)} />
          <Route path="/tools/pdf/word" element={wrapPremium(<PdfToWord />)} />
          <Route path="/tools/calculators/gpa" element={wrapPremium(<GpaCalculator />)} />
          <Route path="/tools/calculators/cgpa" element={wrapPremium(<CgpaCalculator />)} />
          <Route path="/tools/calculators/aggregate" element={wrapPremium(<AggregateCalculator />)} />
          <Route path="/tools/calculators/attendance" element={wrapPremium(<AttendanceCalculator />)} />
          <Route path="/tools/calculators/marks-predictor" element={wrapPremium(<MarksPredictor />)} />
          <Route path="/tools/productivity/pomodoro" element={wrapPremium(<PomodoroTimer />)} />
          <Route path="/tools/productivity/todo" element={wrapPremium(<TodoList />)} />
          <Route path="/tools/productivity/planner" element={wrapPremium(<StudyPlanner />)} />
          <Route path="/tools/productivity/zen" element={wrapPremium(<ZenLock />)} />
          <Route path="/tools/productivity/word-counter" element={wrapPremium(<WordCounter />)} />
          <Route path="/tools/productivity/flashcards" element={wrapPremium(<FlashcardEngine />)} />
          <Route path="/tools/documents/resume" element={wrapPremium(<BasicResumeBuilder />)} />
          <Route path="/tools/documents/image-to-pdf" element={wrapPremium(<ImageToPdf />)} />
          <Route path="/tools/documents/cover-letter" element={wrapPremium(<CoverLetterGenerator />)} />
          <Route path="/tools/documents/converter" element={wrapPremium(<FileConverter />)} />
          <Route path="/tools/documents/workspace" element={wrapPremium(<DocumentWorkspace />)} />
          
          <Route path="/tools/student/syllabus" element={wrapPremium(<SyllabusTracker />)} />
          <Route path="/tools/student/budget" element={wrapPremium(<SimpleBudgetTracker />)} />
          <Route path="/tools/student/exam-prep" element={wrapPremium(<ExamPrepPlanner />)} />
          <Route path="/tools/student/past-papers" element={wrapPremium(<PastPaperOrganizer />)} />
          <Route path="/tools/student/dictionary" element={wrapPremium(<OfflineDictionary />)} />
          <Route path="/tools/course/system" element={wrapPremium(<CourseSystem />)} />
          <Route path="/tools/exams/builder" element={wrapPremium(<ExamBuilder />)} />
          <Route path="/tools/collaboration/hub" element={wrapPremium(<CollaborationHub />)} />
          <Route path="/tools/gamification/engine" element={wrapPremium(<GamificationEngine />)} />
          <Route path="/tools/gamification/analytics" element={wrapPremium(<AnalyticsHub />)} />
          <Route path="/tools/productivity/sticky-notes" element={wrapPremium(<StickyNotesPage />)} />
          <Route path="/tools/admin/console" element={wrapPremium(<AdminConsole />)} />

          <Route path="/tools" element={wrapPremium(<AllToolsPage />)} />
          <Route path="/tools/:categoryId" element={wrapPremium(<CategoryPage />)} />
          <Route path="/premium" element={wrapPremium(<PremiumDashboard />)} />
        </Routes>
      </main>
      {!isPremium && <Footer />}
      <StickyNotes />
    </div>
  );
}

function App() {
  return (
    <StudyEngineProvider>
      <DocumentProvider>
        <Router>
          <AppContent />
        </Router>
      </DocumentProvider>
    </StudyEngineProvider>
  );
}

export default App;
