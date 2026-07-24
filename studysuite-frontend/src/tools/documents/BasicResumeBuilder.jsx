import React, { useState, useRef } from 'react';
import { FileText, Download, Briefcase, GraduationCap, User, Loader2, Sparkles, Wand2, ArrowRight, Plus, Trash2, Upload, Scan } from 'lucide-react';
import { PDFDocument, rgb, StandardFonts } from 'pdf-lib';
import Tesseract from 'tesseract.js';
import ToolLayout from '../../components/layout/ToolLayout';

const BasicResumeBuilder = () => {
    const [isGenerating, setIsGenerating] = useState(false);
    const [isParsing, setIsParsing] = useState(false);
    const [parsingStatus, setParsingStatus] = useState('');
    const [activeTab, setActiveTab] = useState('personal');
    const fileInputRef = useRef(null);

    const [resumeData, setResumeData] = useState({
        personal: {
            fullName: '',
            email: '',
            phone: '',
            linkedin: '',
            summary: ''
        },
        education: [
            {
                degree: '',
                university: '',
                graduationYear: '',
                gpa: ''
            }
        ],
        experience: [
            {
                title: '',
                company: '',
                duration: '',
                description: ''
            }
        ],
        skills: ''
    });

    const handleChange = (section, field, value, index = null) => {
        setResumeData(prev => {
            if (index !== null) {
                const updatedSection = [...prev[section]];
                updatedSection[index] = { ...updatedSection[index], [field]: value };
                return { ...prev, [section]: updatedSection };
            }
            return {
                ...prev,
                [section]: {
                    ...prev[section],
                    [field]: value
                }
            };
        });
    };

    const addEntry = (section) => {
        const newEntry = section === 'education'
            ? { degree: '', university: '', graduationYear: '', gpa: '' }
            : { title: '', company: '', duration: '', description: '' };

        setResumeData(prev => ({
            ...prev,
            [section]: [...prev[section], newEntry]
        }));
    };

    const removeEntry = (section, index) => {
        setResumeData(prev => ({
            ...prev,
            [section]: prev[section].filter((_, i) => i !== index)
        }));
    };

    const handleSkillsChange = (e) => {
        setResumeData(prev => ({ ...prev, skills: e.target.value }));
    };

    const handleFileUpload = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        // Check if file is a PDF
        if (file.type === 'application/pdf') {
            setParsingStatus('PDF scanning not supported. Please use an image or copy-paste text.');
            setTimeout(() => setParsingStatus(''), 5000);
            return;
        }

        try {
            setIsParsing(true);
            setParsingStatus('Initializing OCR engine...');
            
            // In Tesseract.js v5+, createWorker is async and takes the language
            const worker = await Tesseract.createWorker('eng', 1, {
                logger: m => {
                    if (m.status === 'recognizing text') {
                        setParsingStatus(`Scanning: ${Math.round(m.progress * 100)}%`);
                    }
                },
                // Add worker cache and other performance options if needed
            });

            const { data: { text } } = await worker.recognize(file);
            await worker.terminate();

            setParsingStatus('Extracting information...');
            parseResumeText(text);
            setParsingStatus('Scan complete!');
            setTimeout(() => setParsingStatus(''), 3000);
        } catch (error) {
            console.error('OCR Error:', error);
            setParsingStatus('Error scanning document. Please try a clearer image.');
        } finally {
            setIsParsing(false);
        }
    };

    const parseResumeText = (text) => {
        // Basic heuristic-based parsing
        const lines = text.split('\n').map(l => l.trim()).filter(Boolean);
        
        // Extract Name (usually first line)
        if (lines.length > 0 && lines[0].length < 30) {
            handleChange('personal', 'fullName', lines[0]);
        }

        // Extract Email
        const emailRegex = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/;
        const emailMatch = text.match(emailRegex);
        if (emailMatch) {
            handleChange('personal', 'email', emailMatch[0]);
        }

        // Extract Phone
        const phoneRegex = /(\+?\d{1,3}[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}/;
        const phoneMatch = text.match(phoneRegex);
        if (phoneMatch) {
            handleChange('personal', 'phone', phoneMatch[0]);
        }

        // Add a summary of what was found to the personal summary
        const foundData = `Parsed from scan:\n${text.substring(0, 300)}...`;
        handleChange('personal', 'summary', foundData);
    };

    const generatePDF = async () => {
        try {
            setIsGenerating(true);
            const pdfDoc = await PDFDocument.create();
            let page = pdfDoc.addPage([595.28, 841.89]);
            const { width, height } = page.getSize();

            const timesRomanFont = await pdfDoc.embedFont(StandardFonts.TimesRoman);
            const timesRomanBoldFont = await pdfDoc.embedFont(StandardFonts.TimesRomanBold);

            let currentY = height - 50;

            const checkPageOverflow = (neededHeight) => {
                if (currentY - neededHeight < 50) {
                    page = pdfDoc.addPage([595.28, 841.89]);
                    currentY = height - 50;
                    return true;
                }
                return false;
            };

            // Header
            page.drawText(resumeData.personal.fullName || 'Your Name', {
                x: 50,
                y: currentY,
                size: 24,
                font: timesRomanBoldFont,
                color: rgb(0, 0, 0)
            });
            currentY -= 20;

            const contactInfo = [resumeData.personal.email, resumeData.personal.phone, resumeData.personal.linkedin].filter(Boolean).join(' | ');
            page.drawText(contactInfo || 'email@example.com | (123) 456-7890', {
                x: 50,
                y: currentY,
                size: 10,
                font: timesRomanFont,
                color: rgb(0.3, 0.3, 0.3)
            });
            currentY -= 30;

            // Summary
            if (resumeData.personal.summary) {
                page.drawText('SUMMARY', { x: 50, y: currentY, size: 12, font: timesRomanBoldFont });
                page.drawLine({ start: { x: 50, y: currentY - 2 }, end: { x: width - 50, y: currentY - 2 }, thickness: 1 });
                currentY -= 20;

                const summaryWords = resumeData.personal.summary.split(' ');
                let summaryLine = '';
                for (const word of summaryWords) {
                    if ((summaryLine + word).length > 90) {
                        page.drawText(summaryLine, { x: 50, y: currentY, size: 11, font: timesRomanFont });
                        currentY -= 15;
                        summaryLine = word + ' ';
                        checkPageOverflow(15);
                    } else {
                        summaryLine += word + ' ';
                    }
                }
                page.drawText(summaryLine, { x: 50, y: currentY, size: 11, font: timesRomanFont });
                currentY -= 30;
            }

            // Education
            page.drawText('EDUCATION', { x: 50, y: currentY, size: 12, font: timesRomanBoldFont });
            page.drawLine({ start: { x: 50, y: currentY - 2 }, end: { x: width - 50, y: currentY - 2 }, thickness: 1 });
            currentY -= 20;

            for (const edu of resumeData.education) {
                checkPageOverflow(50);
                page.drawText(edu.degree || 'Degree Name', { x: 50, y: currentY, size: 11, font: timesRomanBoldFont });
                page.drawText(edu.graduationYear || '', { x: width - 100, y: currentY, size: 11, font: timesRomanFont });
                currentY -= 15;

                page.drawText(edu.university || 'University Name', { x: 50, y: currentY, size: 11, font: timesRomanFont });
                if (edu.gpa) {
                    page.drawText(`GPA: ${edu.gpa}`, { x: width - 120, y: currentY, size: 11, font: timesRomanFont });
                }
                currentY -= 25;
            }
            currentY -= 10;

            // Experience
            page.drawText('EXPERIENCE', { x: 50, y: currentY, size: 12, font: timesRomanBoldFont });
            page.drawLine({ start: { x: 50, y: currentY - 2 }, end: { x: width - 50, y: currentY - 2 }, thickness: 1 });
            currentY -= 20;

            for (const exp of resumeData.experience) {
                checkPageOverflow(60);
                page.drawText(exp.title || 'Job Title', { x: 50, y: currentY, size: 11, font: timesRomanBoldFont });
                page.drawText(exp.duration || '', { x: width - 140, y: currentY, size: 11, font: timesRomanFont });
                currentY -= 15;

                page.drawText(exp.company || 'Company Name', { x: 50, y: currentY, size: 11, font: timesRomanFont, color: rgb(0.3, 0.3, 0.3) });
                currentY -= 15;

                if (exp.description) {
                    const expWords = exp.description.split(' ');
                    let expLine = '';
                    for (const word of expWords) {
                        if ((expLine + word).length > 90) {
                            checkPageOverflow(15);
                            page.drawText(expLine, { x: 50, y: currentY, size: 11, font: timesRomanFont });
                            currentY -= 15;
                            expLine = word + ' ';
                        } else {
                            expLine += word + ' ';
                        }
                    }
                    page.drawText(expLine, { x: 50, y: currentY, size: 11, font: timesRomanFont });
                    currentY -= 20;
                }
                currentY -= 10;
            }

            // Skills
            checkPageOverflow(50);
            page.drawText('TECHNICAL SKILLS', { x: 50, y: currentY, size: 12, font: timesRomanBoldFont });
            page.drawLine({ start: { x: 50, y: currentY - 2 }, end: { x: width - 50, y: currentY - 2 }, thickness: 1 });
            currentY -= 20;

            const skillsText = resumeData.skills || 'JavaScript, React, Node.js';
            const skillLines = skillsText.split('\n');
            for(const line of skillLines) {
                checkPageOverflow(15);
                page.drawText(line, { x: 50, y: currentY, size: 11, font: timesRomanFont });
                currentY -= 15;
            }

            const pdfBytes = await pdfDoc.save();
            const blob = new Blob([pdfBytes], { type: 'application/pdf' });
            const url = URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.download = `${resumeData.personal.fullName.replace(/\s+/g, '_') || 'StudySuite_Resume'}.pdf`;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);

        } catch (error) {
            console.error('Error generating PDF:', error);
        } finally {
            setIsGenerating(false);
        }
    };

    return (
        <ToolLayout
            title="Professional Resume Engine"
            subtitle="Build ATS-optimized, high-conversion resumes instantly. Zero server footprint ensures your career data is yours alone."
            badge="Career Suite"
        >
            <div className="max-w-6xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">

                    {/* Form Controls */}
                    <div className="lg:col-span-3 space-y-6">
                        <div className="glass-card rounded-[2.5rem] overflow-hidden">
                            {/* Navigation Tabs */}
                            <div className="flex bg-slate-50/50 dark:bg-slate-900/50 border-b border-slate-100 dark:border-slate-800">
                                <button
                                    onClick={() => setActiveTab('personal')}
                                    className={`flex-1 py-6 text-[10px] font-black uppercase tracking-[0.2em] flex flex-col items-center gap-2 transition-all ${activeTab === 'personal'
                                            ? 'bg-white dark:bg-slate-800 text-indigo-600 shadow-sm'
                                            : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-200'
                                        }`}
                                >
                                    <User className="h-5 w-5" /> Identity
                                </button>
                                <button
                                    onClick={() => setActiveTab('education')}
                                    className={`flex-1 py-6 text-[10px] font-black uppercase tracking-[0.2em] flex flex-col items-center gap-2 transition-all ${activeTab === 'education'
                                            ? 'bg-white dark:bg-slate-800 text-indigo-600 shadow-sm'
                                            : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-200'
                                        }`}
                                >
                                    <GraduationCap className="h-5 w-5" /> Academic
                                </button>
                                <button
                                    onClick={() => setActiveTab('experience')}
                                    className={`flex-1 py-6 text-[10px] font-black uppercase tracking-[0.2em] flex flex-col items-center gap-2 transition-all ${activeTab === 'experience'
                                            ? 'bg-white dark:bg-slate-800 text-primary-600 shadow-sm'
                                            : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-200'
                                        }`}
                                >
                                    <Briefcase className="h-5 w-5" /> Professional
                                </button>
                            </div>

                            {/* Section Content */}
                            <div className="p-8 lg:p-12">
                                {activeTab === 'personal' && (
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 animate-fade-in-up">
                                        <div className="sm:col-span-2 space-y-3">
                                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Full Legal Name</label>
                                            <input
                                                type="text"
                                                className="w-full bg-slate-50/50 dark:bg-slate-800/50 rounded-2xl border-0 py-4 px-6 text-slate-900 dark:text-white font-bold placeholder:text-slate-300 focus:ring-2 focus:ring-primary-500/50"
                                                value={resumeData.personal.fullName}
                                                onChange={(e) => handleChange('personal', 'fullName', e.target.value)}
                                            />
                                        </div>
                                        <div className="space-y-3">
                                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Email Address</label>
                                            <input
                                                type="email"
                                                className="w-full bg-slate-50/50 dark:bg-slate-800/50 rounded-2xl border-0 py-4 px-6 text-slate-900 dark:text-white font-bold focus:ring-2 focus:ring-indigo-500/50"
                                                value={resumeData.personal.email}
                                                onChange={(e) => handleChange('personal', 'email', e.target.value)}
                                            />
                                        </div>
                                        <div className="space-y-3">
                                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Contact Number</label>
                                            <input
                                                type="tel"
                                                className="w-full bg-slate-50/50 dark:bg-slate-800/50 rounded-2xl border-0 py-4 px-6 text-slate-900 dark:text-white font-bold focus:ring-2 focus:ring-indigo-500/50"
                                                value={resumeData.personal.phone}
                                                onChange={(e) => handleChange('personal', 'phone', e.target.value)}
                                            />
                                        </div>
                                        <div className="sm:col-span-2 space-y-3">
                                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Professional Summary</label>
                                            <textarea
                                                rows={5}
                                                className="w-full bg-slate-50/50 dark:bg-slate-800/50 rounded-3xl border-0 py-6 px-8 text-slate-900 dark:text-white font-medium leading-relaxed resize-none focus:ring-2 focus:ring-primary-500/50"
                                                placeholder="Briefly describe your core value proposition..."
                                                value={resumeData.personal.summary}
                                                onChange={(e) => handleChange('personal', 'summary', e.target.value)}
                                            />
                                        </div>
                                    </div>
                                )}

                                {activeTab === 'education' && (
                                    <div className="space-y-10 animate-fade-in-up">
                                        {resumeData.education.map((edu, index) => (
                                            <div key={index} className="grid grid-cols-1 sm:grid-cols-2 gap-8 p-6 bg-slate-50/30 dark:bg-slate-800/30 rounded-[2rem] relative border border-slate-100 dark:border-slate-800">
                                                {index > 0 && (
                                                    <button 
                                                        onClick={() => removeEntry('education', index)}
                                                        className="absolute -top-3 -right-3 h-8 w-8 bg-white dark:bg-slate-700 text-red-500 rounded-full shadow-lg flex items-center justify-center hover:scale-110 transition-all border border-slate-100 dark:border-slate-600"
                                                    >
                                                        <Trash2 className="h-4 w-4" />
                                                    </button>
                                                )}
                                                <div className="sm:col-span-2 space-y-3">
                                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Degree & Major</label>
                                                    <input
                                                        type="text"
                                                        className="w-full bg-white dark:bg-slate-800 rounded-2xl border-0 py-4 px-6 text-slate-900 dark:text-white font-bold"
                                                        placeholder="e.g. BS Computer Science"
                                                        value={edu.degree}
                                                        onChange={(e) => handleChange('education', 'degree', e.target.value, index)}
                                                    />
                                                </div>
                                                <div className="sm:col-span-2 space-y-3">
                                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Institution</label>
                                                    <input
                                                        type="text"
                                                        className="w-full bg-white dark:bg-slate-800 rounded-2xl border-0 py-4 px-6 text-slate-900 dark:text-white font-bold"
                                                        value={edu.university}
                                                        onChange={(e) => handleChange('education', 'university', e.target.value, index)}
                                                    />
                                                </div>
                                                <div className="space-y-3">
                                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Graduation Year</label>
                                                    <input
                                                        type="text"
                                                        className="w-full bg-white dark:bg-slate-800 rounded-2xl border-0 py-4 px-6 text-slate-900 dark:text-white font-bold"
                                                        value={edu.graduationYear}
                                                        onChange={(e) => handleChange('education', 'graduationYear', e.target.value, index)}
                                                    />
                                                </div>
                                                <div className="space-y-3">
                                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">GPA / Score</label>
                                                    <input
                                                        type="text"
                                                        className="w-full bg-white dark:bg-slate-800 rounded-2xl border-0 py-4 px-6 text-slate-900 dark:text-white font-bold"
                                                        value={edu.gpa}
                                                        onChange={(e) => handleChange('education', 'gpa', e.target.value, index)}
                                                    />
                                                </div>
                                            </div>
                                        ))}
                                        <button 
                                            onClick={() => addEntry('education')}
                                            className="w-full py-4 border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-2xl text-slate-400 hover:text-indigo-500 hover:border-indigo-500/50 transition-all flex items-center justify-center gap-2 font-bold text-sm"
                                        >
                                            <Plus className="h-4 w-4" /> Add Academic Milestone
                                        </button>
                                    </div>
                                )}

                                {activeTab === 'experience' && (
                                    <div className="space-y-10 animate-fade-in-up">
                                        {resumeData.experience.map((exp, index) => (
                                            <div key={index} className="grid grid-cols-1 sm:grid-cols-2 gap-8 p-6 bg-slate-50/30 dark:bg-slate-800/30 rounded-[2rem] relative border border-slate-100 dark:border-slate-800">
                                                {index > 0 && (
                                                    <button 
                                                        onClick={() => removeEntry('experience', index)}
                                                        className="absolute -top-3 -right-3 h-8 w-8 bg-white dark:bg-slate-700 text-red-500 rounded-full shadow-lg flex items-center justify-center hover:scale-110 transition-all border border-slate-100 dark:border-slate-600"
                                                    >
                                                        <Trash2 className="h-4 w-4" />
                                                    </button>
                                                )}
                                                <div className="space-y-3">
                                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Job Title</label>
                                                    <input
                                                        type="text"
                                                        className="w-full bg-white dark:bg-slate-800 rounded-2xl border-0 py-4 px-6 text-slate-900 dark:text-white font-bold"
                                                        value={exp.title}
                                                        onChange={(e) => handleChange('experience', 'title', e.target.value, index)}
                                                    />
                                                </div>
                                                <div className="space-y-3">
                                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Company</label>
                                                    <input
                                                        type="text"
                                                        className="w-full bg-white dark:bg-slate-800 rounded-2xl border-0 py-4 px-6 text-slate-900 dark:text-white font-bold"
                                                        value={exp.company}
                                                        onChange={(e) => handleChange('experience', 'company', e.target.value, index)}
                                                    />
                                                </div>
                                                <div className="sm:col-span-2 space-y-3">
                                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Description</label>
                                                    <textarea
                                                        rows={4}
                                                        className="w-full bg-white dark:bg-slate-800 rounded-2xl border-0 py-4 px-6 text-slate-900 dark:text-white font-medium"
                                                        value={exp.description}
                                                        onChange={(e) => handleChange('experience', 'description', e.target.value, index)}
                                                    />
                                                </div>
                                            </div>
                                        ))}
                                        <button 
                                            onClick={() => addEntry('experience')}
                                            className="w-full py-4 border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-2xl text-slate-400 hover:text-indigo-500 hover:border-indigo-500/50 transition-all flex items-center justify-center gap-2 font-bold text-sm"
                                        >
                                            <Plus className="h-4 w-4" /> Add Professional Entry
                                        </button>
                                        <div className="sm:col-span-2 space-y-3 pt-4 border-t border-slate-100 dark:border-slate-800">
                                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Technical Stack & Skills</label>
                                            <textarea
                                                rows={3}
                                                className="w-full bg-slate-50/50 dark:bg-slate-800/50 rounded-2xl border-0 py-4 px-6 text-slate-900 dark:text-white font-bold focus:ring-2 focus:ring-indigo-500/50"
                                                placeholder="e.g. React, Python, AWS, Jenkins"
                                                value={resumeData.skills}
                                                onChange={handleSkillsChange}
                                            />
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Sidebar Actions */}
                    <div className="lg:col-span-1 space-y-6">
                        <div className="glass-card rounded-[2.5rem] p-8 text-center sticky top-24 border-indigo-500/20 overflow-hidden group">
                            <div className="absolute -top-10 -right-10 w-32 h-32 bg-indigo-500/20 blur-3xl rounded-full group-hover:bg-indigo-500/30 transition-all duration-700"></div>

                            <div className="relative z-10">
                                <div className="h-20 w-20 bg-indigo-100 dark:bg-indigo-900/40 rounded-[2rem] flex items-center justify-center mx-auto mb-8">
                                    <FileText className="h-10 w-10 text-indigo-500" />
                                </div>
                                <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] mb-8">Resume Intelligence</h3>

                                <div className="space-y-4 mb-10">
                                    <div className="flex items-center gap-3 p-4 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-white/20">
                                        <Sparkles className="h-4 w-4 text-indigo-500" />
                                        <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">ATS Optimized</span>
                                    </div>
                                    
                                    {/* Scan Action */}
                                    <input 
                                        type="file" 
                                        ref={fileInputRef} 
                                        className="hidden" 
                                        accept="image/*" 
                                        onChange={handleFileUpload}
                                    />
                                    <button
                                        onClick={() => fileInputRef.current?.click()}
                                        disabled={isParsing}
                                        className="w-full flex items-center justify-center gap-3 py-4 rounded-2xl bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-primary-400 text-[10px] font-black uppercase tracking-widest hover:bg-indigo-100 transition-all border border-indigo-200/50"
                                    >
                                        {isParsing ? (
                                            <>
                                                <Loader2 className="h-4 w-4 animate-spin" />
                                                <span>{parsingStatus || 'Scanning...'}</span>
                                            </>
                                        ) : (
                                            <>
                                                <Scan className="h-4 w-4" />
                                                <span>Scan Existing</span>
                                            </>
                                        )}
                                    </button>
                                </div>

                                <button
                                    onClick={generatePDF}
                                    disabled={isGenerating || isParsing}
                                    className="w-full flex items-center justify-center gap-3 py-5 rounded-2xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-black uppercase tracking-[0.15em] hover:scale-105 active:scale-95 transition-all shadow-xl disabled:opacity-50"
                                >
                                    {isGenerating ? (
                                        <>
                                            <Loader2 className="h-4 w-4 animate-spin" />
                                            <span>Building...</span>
                                        </>
                                    ) : (
                                        <>
                                            <span>Export PDF</span>
                                            <Download className="h-4 w-4" />
                                        </>
                                    )}
                                </button>

                                <div className="mt-8 p-4 rounded-2xl bg-slate-50/50 dark:bg-slate-800/30 border border-slate-100 dark:border-slate-800">
                                    <p className="text-[9px] font-bold text-slate-400 uppercase tracking-tighter leading-relaxed">
                                        Standard Times New Roman formatting applied for maximum recruiter compatibility.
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

export default BasicResumeBuilder;
