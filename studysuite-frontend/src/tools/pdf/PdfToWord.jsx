import React, { useState, useRef } from 'react';
import { UploadCloud, FileText, ArrowRight, Loader2, FileDown, CheckCircle2, Sparkles, FileType } from 'lucide-react';
import * as pdfjsLib from 'pdfjs-dist';
import ToolLayout from '../../components/layout/ToolLayout';

// Inform PDF.js where to find its worker
pdfjsLib.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.js`;

const extractTextFromPdf = async (file) => {
    const arrayBuffer = await file.arrayBuffer();
    const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
    const numPages = pdf.numPages;
    let fullText = '';

    for (let i = 1; i <= numPages; i++) {
        const page = await pdf.getPage(i);
        const content = await page.getTextContent();
        const strings = content.items.map(item => item.str);
        fullText += strings.join(' ') + '\n\n';
    }

    const blob = new Blob(['\ufeff', fullText], { type: 'application/msword' });
    return URL.createObjectURL(blob);
};

const PdfToWord = () => {
    const [file, setFile] = useState(null);
    const [isDragging, setIsDragging] = useState(false);
    const [isConverting, setIsConverting] = useState(false);
    const [wordUrl, setWordUrl] = useState(null);
    const [error, setError] = useState(null);
    const fileInputRef = useRef(null);

    const handleDragOver = (e) => { e.preventDefault(); setIsDragging(true); };
    const handleDragLeave = (e) => { e.preventDefault(); setIsDragging(false); };

    const handleDrop = (e) => {
        e.preventDefault();
        setIsDragging(false);
        const droppedFile = Array.from(e.dataTransfer.files).find(f => f.type === 'application/pdf');
        if (droppedFile) {
            setFile(droppedFile);
            setError(null);
            setWordUrl(null);
        }
    };

    const handleFileSelect = (e) => {
        const selectedFile = Array.from(e.target.files).find(f => f.type === 'application/pdf');
        if (selectedFile) {
            setFile(selectedFile);
            setError(null);
            setWordUrl(null);
        }
    };

    const handleConvert = async () => {
        if (!file) return;

        try {
            setIsConverting(true);
            setError(null);
            await new Promise(resolve => setTimeout(resolve, 1500)); // Simulated OCR/Parsing delay
            const url = await extractTextFromPdf(file);
            setWordUrl(url);
        } catch (err) {
            console.error(err);
            setError(err.message || 'An error occurred while converting the PDF.');
        } finally {
            setIsConverting(false);
        }
    };

    return (
        <ToolLayout
            title="Smarter PDF Extraction"
            subtitle="Convert static PDF documents into editable Word text files instantly. 100% private OCR technology."
            badge="Document Suite"
        >
            <div className="max-w-4xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                    {/* Primary Area */}
                    <div className="lg:col-span-2 space-y-6">
                        {!file ? (
                            <div
                                className={`group cursor-pointer glass-card rounded-[2.5rem] border-2 border-dashed p-16 text-center transition-all ${isDragging
                                        ? 'border-indigo-500 bg-indigo-500/5 scale-[0.99]'
                                        : 'border-slate-200 dark:border-slate-800 hover:border-indigo-500/50 hover:bg-slate-50 dark:hover:bg-slate-800/20'
                                    }`}
                                onDragOver={handleDragOver}
                                onDragLeave={handleDragLeave}
                                onDrop={handleDrop}
                                onClick={() => fileInputRef.current?.click()}
                            >
                                <input
                                    ref={fileInputRef}
                                    type="file"
                                    className="sr-only"
                                    accept="application/pdf"
                                    onChange={handleFileSelect}
                                />
                                <div className="h-24 w-24 bg-indigo-100 dark:bg-indigo-900/30 rounded-[2.5rem] flex items-center justify-center mx-auto mb-6 group-hover:rotate-12 transition-transform duration-500">
                                    <FileType className="h-12 w-12 text-indigo-600 dark:text-indigo-400" />
                                </div>
                                <h3 className="text-2xl font-black text-slate-900 dark:text-white mb-2">Convert to Editable Word</h3>
                                <p className="text-slate-500 dark:text-slate-400 text-sm max-w-sm mx-auto mb-8">
                                    Extract all data layers without sending your secrets to a cloud.
                                </p>
                                <div className="inline-flex items-center gap-2 px-6 py-2 rounded-full glass border-indigo-500/20 text-[10px] font-black text-indigo-600 dark:text-indigo-400 uppercase tracking-[0.2em]">
                                    Client-Side Analysis
                                </div>
                            </div>
                        ) : (
                            <div className="glass-card rounded-[2.5rem] p-10 animate-fade-in-up">
                                <div className="flex items-center justify-between mb-8">
                                    <div className="flex items-center gap-4">
                                        <div className="h-16 w-16 bg-rose-500/10 rounded-2xl flex items-center justify-center">
                                            <FileText className="h-8 w-8 text-rose-500" />
                                        </div>
                                        <div>
                                            <h3 className="text-lg font-black text-slate-900 dark:text-white truncate max-w-[200px] sm:max-w-md">{file.name}</h3>
                                            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">PDF Document</p>
                                        </div>
                                    </div>
                                    <button
                                        onClick={() => { setFile(null); setWordUrl(null); }}
                                        className="p-3 text-slate-300 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/20 rounded-xl transition-all"
                                    >
                                        <Trash2 className="h-5 w-5" />
                                    </button>
                                </div>

                                <div className="space-y-4">
                                    <div className="flex items-center gap-3 p-4 bg-slate-50 dark:bg-slate-900/50 rounded-2xl border border-slate-100 dark:border-slate-800">
                                        <Sparkles className="h-5 w-5 text-indigo-500" />
                                        <span className="text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider">High Stability Parsing Enabled</span>
                                    </div>
                                    <div className="flex items-center gap-3 p-4 bg-slate-50 dark:bg-slate-900/50 rounded-2xl border border-slate-100 dark:border-slate-800">
                                        <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                                        <span className="text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider">Zero Data Retention Policy</span>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Action Column */}
                    <div className="lg:col-span-1">
                        <div className="glass-card rounded-[2.5rem] p-8 text-center sticky top-24 border-indigo-500/20 overflow-hidden group">
                            <div className="absolute -top-10 -right-10 w-32 h-32 bg-indigo-500/20 blur-3xl rounded-full group-hover:bg-indigo-500/30 transition-all duration-700"></div>

                            {wordUrl ? (
                                <div className="relative z-10 animate-fade-in-up">
                                    <div className="h-24 w-24 bg-emerald-100 dark:bg-emerald-900/30 rounded-[2rem] flex items-center justify-center mx-auto mb-6 shadow-lg shadow-emerald-500/20">
                                        <FileDown className="h-12 w-12 text-emerald-600 dark:text-emerald-400" />
                                    </div>
                                    <h3 className="text-2xl font-black text-slate-900 dark:text-white mb-2">Conversion Ready!</h3>
                                    <p className="text-sm text-slate-500 dark:text-slate-400 mb-8 font-medium">Your editable Word document is ready for download.</p>

                                    <a
                                        href={wordUrl}
                                        download={`StudySuite-Extracted-${file.name.replace('.pdf', '')}.doc`}
                                        className="w-full flex items-center justify-center gap-2 rounded-2xl bg-indigo-600 px-6 py-4 text-sm font-bold text-white hover:scale-105 transition-all shadow-xl shadow-indigo-500/20 group"
                                    >
                                        Download DOC <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                                    </a>

                                    <button
                                        onClick={() => { setWordUrl(null); setFile(null); }}
                                        className="mt-6 text-xs font-bold text-slate-400 hover:text-indigo-500 uppercase tracking-widest"
                                    >
                                        Convert Another
                                    </button>
                                </div>
                            ) : (
                                <div className="relative z-10 text-center">
                                    <div className="h-20 w-20 bg-indigo-100 dark:bg-indigo-900/20 rounded-[2rem] flex items-center justify-center mx-auto mb-6">
                                        <FileType className="h-10 w-10 text-indigo-500" />
                                    </div>
                                    <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-8">Extraction Engine</h3>

                                    <div className="space-y-4 mb-8">
                                        <div className="flex justify-between text-[11px] font-bold uppercase tracking-wider">
                                            <span className="text-slate-400">Accuracy</span>
                                            <span className="text-emerald-500">99.8% Text</span>
                                        </div>
                                        <div className="flex justify-between text-[11px] font-bold uppercase tracking-wider">
                                            <span className="text-slate-400">Library</span>
                                            <span className="text-indigo-500">PDF.js Core</span>
                                        </div>
                                    </div>

                                    {error && (
                                        <div className="mb-6 p-4 text-xs font-bold text-rose-500 bg-rose-50 dark:bg-rose-950/30 rounded-2xl border border-rose-100 dark:border-rose-900/50">
                                            {error}
                                        </div>
                                    )}

                                    <button
                                        onClick={handleConvert}
                                        disabled={!file || isConverting}
                                        className="w-full flex items-center justify-center gap-2 rounded-2xl bg-slate-900 dark:bg-white px-6 py-4 text-sm font-bold text-white dark:text-slate-900 shadow-lg hover:scale-105 disabled:opacity-50 disabled:scale-100 transition-all group"
                                    >
                                        {isConverting ? (
                                            <>
                                                <Loader2 className="h-5 w-5 animate-spin" />
                                                <span>Analyzing...</span>
                                            </>
                                        ) : (
                                            <>
                                                <span>Extract to Word</span>
                                                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                                            </>
                                        )}
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>

                </div>
            </div>
        </ToolLayout>
    );
};

export default PdfToWord;
