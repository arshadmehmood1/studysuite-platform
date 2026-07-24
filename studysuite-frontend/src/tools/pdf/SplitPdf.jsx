import React, { useState, useRef } from 'react';
import { UploadCloud, File as FileIcon, Trash2, ArrowRight, CheckCircle2, Loader2, Scissors, Sparkles } from 'lucide-react';
import { splitPdf } from '../../services/pdfService';
import ToolLayout from '../../components/layout/ToolLayout';

const SplitPdf = () => {
    const [file, setFile] = useState(null);
    const [pageRanges, setPageRanges] = useState('');
    const [isDragging, setIsDragging] = useState(false);
    const [isSplitting, setIsSplitting] = useState(false);
    const [splitPdfUrl, setSplitPdfUrl] = useState(null);
    const [error, setError] = useState(null);
    const fileInputRef = useRef(null);

    const handleDragOver = (e) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const handleDragLeave = (e) => {
        e.preventDefault();
        setIsDragging(false);
    };

    const handleDrop = (e) => {
        e.preventDefault();
        setIsDragging(false);
        const droppedFile = Array.from(e.dataTransfer.files).find(f => f.type === 'application/pdf');
        if (droppedFile) {
            setFile(droppedFile);
            setError(null);
            setSplitPdfUrl(null);
        }
    };

    const handleFileSelect = (e) => {
        const selectedFile = e.target.files[0];
        if (selectedFile && selectedFile.type === 'application/pdf') {
            setFile(selectedFile);
            setError(null);
            setSplitPdfUrl(null);
        }
    };

    const handleSplit = async () => {
        if (!file) {
            setError('Please upload a PDF file to split.');
            return;
        }
        if (!pageRanges) {
            setError('Please enter page ranges (e.g. 1-3, 5).');
            return;
        }

        try {
            setIsSplitting(true);
            setError(null);
            await new Promise(resolve => setTimeout(resolve, 800)); // Haptic simulation
            const url = await splitPdf(file, pageRanges);
            setSplitPdfUrl(url);
        } catch (err) {
            console.error(err);
            setError(err.message || 'An error occurred while splitting the PDF.');
        } finally {
            setIsSplitting(false);
        }
    };

    return (
        <ToolLayout
            title="Surgical PDF Splitter"
            subtitle="Extract specific pages or ranges from any PDF document with pinpoint accuracy. Completely client-side."
            badge="Document Suite"
        >
            <div className="max-w-4xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                    {/* Input Column */}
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
                                <UploadCloud className="mx-auto h-16 w-16 text-indigo-400 group-hover:scale-110 transition-transform duration-500 mb-6" />
                                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Target your PDF</h3>
                                <p className="text-slate-500 dark:text-slate-400 text-sm max-w-xs mx-auto mb-8">
                                    Drop the file you want to deconstruct.
                                </p>
                                <div className="inline-flex items-center gap-2 px-6 py-2 rounded-full glass border-indigo-500/20 text-[10px] font-black text-indigo-600 dark:text-indigo-400 uppercase tracking-[0.2em]">
                                    Secure Browser Extraction
                                </div>
                            </div>
                        ) : (
                            <div className="glass-card rounded-[2.5rem] p-10 animate-fade-in-up">
                                <div className="flex items-center justify-between mb-8">
                                    <div className="flex items-center gap-4">
                                        <div className="h-14 w-14 bg-rose-500/10 rounded-2xl flex items-center justify-center">
                                            <FileIcon className="h-8 w-8 text-rose-500" />
                                        </div>
                                        <div>
                                            <h3 className="text-lg font-bold text-slate-900 dark:text-white truncate max-w-[200px] sm:max-w-md">{file.name}</h3>
                                            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                                        </div>
                                    </div>
                                    <button
                                        onClick={() => { setFile(null); setSplitPdfUrl(null); }}
                                        className="p-3 text-slate-300 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/20 rounded-xl transition-all"
                                    >
                                        <Trash2 className="h-5 w-5" />
                                    </button>
                                </div>

                                <div className="space-y-6">
                                    <div>
                                        <label className="text-xs font-bold text-slate-400 uppercase tracking-[0.15em] mb-4 block">Extraction Range</label>
                                        <input
                                            type="text"
                                            placeholder="e.g. 1-5, 8, 11-15"
                                            className="w-full rounded-2xl border-0 py-5 px-6 text-slate-900 shadow-sm ring-1 ring-inset ring-slate-200 focus:ring-2 focus:ring-inset focus:ring-indigo-600 dark:bg-slate-800/50 dark:text-white dark:ring-slate-700/50 sm:text-xl font-black transition-all placeholder:text-slate-300 dark:placeholder:text-slate-600"
                                            value={pageRanges}
                                            onChange={(e) => setPageRanges(e.target.value)}
                                        />
                                        <div className="mt-4 flex items-start gap-2 p-4 bg-indigo-50 dark:bg-indigo-900/10 rounded-xl border border-indigo-100 dark:border-indigo-900/30">
                                            <Sparkles className="h-4 w-4 text-indigo-500 mt-0.5 flex-shrink-0" />
                                            <p className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400 uppercase leading-relaxed tracking-wider">
                                                Use hyphens for ranges (1-3) and commas for separate pages (1, 4, 9).
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                    </div>

                    {/* Status Column */}
                    <div className="lg:col-span-1">
                        <div className="glass-card rounded-[2.5rem] p-8 text-center sticky top-24 border-indigo-500/20 overflow-hidden group">
                            <div className="absolute -top-10 -right-10 w-32 h-32 bg-indigo-500/20 blur-3xl rounded-full group-hover:bg-indigo-500/30 transition-all duration-700"></div>

                            {splitPdfUrl ? (
                                <div className="relative z-10 animate-fade-in-up">
                                    <div className="h-24 w-24 bg-emerald-100 dark:bg-emerald-900/30 rounded-[2rem] flex items-center justify-center mx-auto mb-6 shadow-lg shadow-emerald-500/20">
                                        <CheckCircle2 className="h-12 w-12 text-emerald-600 dark:text-emerald-400" />
                                    </div>
                                    <h3 className="text-2xl font-black text-slate-900 dark:text-white mb-2">Split Success!</h3>
                                    <p className="text-sm text-slate-500 dark:text-slate-400 mb-8 font-medium">Your extracted pages are ready for download.</p>

                                    <a
                                        href={splitPdfUrl}
                                        download="StudySuite-Split.zip"
                                        className="w-full flex items-center justify-center gap-2 rounded-2xl bg-slate-900 dark:bg-white px-6 py-4 text-sm font-bold text-white dark:text-slate-900 hover:scale-105 transition-all shadow-xl group"
                                    >
                                        Download Files <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                                    </a>

                                    <button
                                        onClick={() => { setSplitPdfUrl(null); setFile(null); setPageRanges(''); }}
                                        className="mt-6 text-xs font-bold text-slate-400 hover:text-indigo-500 uppercase tracking-widest"
                                    >
                                        Reset Tool
                                    </button>
                                </div>
                            ) : (
                                <div className="relative z-10">
                                    <div className="h-20 w-20 bg-indigo-100 dark:bg-indigo-900/20 rounded-[2rem] flex items-center justify-center mx-auto mb-6 group-hover:rotate-12 transition-transform duration-500">
                                        <Scissors className="h-10 w-10 text-indigo-500" />
                                    </div>
                                    <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-8">Extraction Engine</h3>

                                    <div className="space-y-4 mb-8">
                                        <div className="flex justify-between text-[11px] font-bold uppercase tracking-wider">
                                            <span className="text-slate-400">Status</span>
                                            <span className={file ? 'text-indigo-500' : 'text-slate-300'}>
                                                {file ? 'Loaded' : 'Awaiting File'}
                                            </span>
                                        </div>
                                        <div className="flex justify-between text-[11px] font-bold uppercase tracking-wider">
                                            <span className="text-slate-400">Ranges</span>
                                            <span className={pageRanges ? 'text-emerald-500' : 'text-slate-300'}>
                                                {pageRanges ? 'Configured' : 'Needs Input'}
                                            </span>
                                        </div>
                                    </div>

                                    {error && (
                                        <div className="mb-6 p-4 text-xs font-bold text-rose-500 bg-rose-50 dark:bg-rose-950/30 rounded-2xl border border-rose-100 dark:border-rose-900/50">
                                            {error}
                                        </div>
                                    )}

                                    <button
                                        onClick={handleSplit}
                                        disabled={!file || !pageRanges || isSplitting}
                                        className="w-full flex items-center justify-center gap-2 rounded-2xl bg-indigo-600 px-6 py-4 text-sm font-bold text-white shadow-lg shadow-indigo-500/30 hover:bg-indigo-500 hover:scale-105 disabled:opacity-50 disabled:scale-100 transition-all group"
                                    >
                                        {isSplitting ? (
                                            <>
                                                <Loader2 className="h-5 w-5 animate-spin" />
                                                <span>Extracting...</span>
                                            </>
                                        ) : (
                                            <>
                                                <span>Execute Split</span>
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

export default SplitPdf;
