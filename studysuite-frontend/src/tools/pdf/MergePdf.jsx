import React, { useState, useRef } from 'react';
import { UploadCloud, File as FileIcon, Trash2, ArrowRight, CheckCircle2, Loader2, Plus, Sparkles } from 'lucide-react';
import { mergePdfs } from '../../services/pdfService';
import ToolLayout from '../../components/layout/ToolLayout';

const MergePdf = () => {
    const [files, setFiles] = useState([]);
    const [isDragging, setIsDragging] = useState(false);
    const [isMerging, setIsMerging] = useState(false);
    const [mergedPdfUrl, setMergedPdfUrl] = useState(null);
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
        const droppedFiles = Array.from(e.dataTransfer.files).filter(f => f.type === 'application/pdf');
        if (droppedFiles.length > 0) {
            setFiles(prev => [...prev, ...droppedFiles]);
            setError(null);
            setMergedPdfUrl(null);
        }
    };

    const handleFileSelect = (e) => {
        const selectedFiles = Array.from(e.target.files).filter(f => f.type === 'application/pdf');
        if (selectedFiles.length > 0) {
            setFiles(prev => [...prev, ...selectedFiles]);
            setError(null);
            setMergedPdfUrl(null);
        }
    };

    const removeFile = (index) => {
        setFiles(prev => prev.filter((_, i) => i !== index));
        setMergedPdfUrl(null);
    };

    const handleMerge = async () => {
        if (files.length < 2) {
            setError('Please upload at least 2 PDF files to merge.');
            return;
        }

        try {
            setIsMerging(true);
            setError(null);
            await new Promise(resolve => setTimeout(resolve, 800)); // Simulating processing for "wow" effect
            const url = await mergePdfs(files);
            setMergedPdfUrl(url);
        } catch (err) {
            console.error(err);
            setError(err.message || 'An error occurred while merging PDFs.');
        } finally {
            setIsMerging(false);
        }
    };

    return (
        <ToolLayout
            title="Professional PDF Merger"
            subtitle="Combine multiple PDFs into a single polished document instantly. 100% secure, processed entirely on your device."
            badge="Document Suite"
        >
            <div className="max-w-4xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                    {/* Upload & List Column */}
                    <div className="lg:col-span-2 space-y-6">
                        <div
                            className={`relative group cursor-pointer glass-card rounded-[2.5rem] border-2 border-dashed p-12 text-center transition-all ${isDragging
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
                                multiple
                                accept="application/pdf"
                                onChange={handleFileSelect}
                            />
                            <div className="flex flex-col items-center">
                                <div className="h-20 w-20 bg-indigo-100 dark:bg-indigo-900/30 rounded-3xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
                                    <UploadCloud className="h-10 w-10 text-indigo-600 dark:text-indigo-400" />
                                </div>
                                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Drop your PDFs here</h3>
                                <p className="text-slate-500 dark:text-slate-400 text-sm max-w-xs mx-auto mb-6">
                                    Or click to browse from your computer. No files ever leave your browser.
                                </p>
                                <div className="px-6 py-2 rounded-full glass border-indigo-500/20 text-xs font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-widest">
                                    Privacy First Processing
                                </div>
                            </div>
                        </div>

                        {/* File Sequence View */}
                        {files.length > 0 && (
                            <div className="space-y-4">
                                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest px-2 flex justify-between items-center">
                                    <span>Merge Sequence</span>
                                    <span>{files.length} Files Selected</span>
                                </h3>
                                <div className="space-y-3">
                                    {files.map((file, index) => (
                                        <div key={`${file.name}-${index}`} className="group glass-card rounded-2xl p-4 flex items-center justify-between hover:border-indigo-500/30 transition-all">
                                            <div className="flex items-center gap-4">
                                                <div className="h-10 w-10 bg-rose-100 dark:bg-rose-900/20 rounded-xl flex items-center justify-center font-bold text-rose-600 dark:text-rose-400 text-xs">
                                                    PDF
                                                </div>
                                                <div>
                                                    <p className="text-sm font-bold text-slate-700 dark:text-slate-200 truncate max-w-[200px] sm:max-w-md">{file.name}</p>
                                                    <p className="text-[10px] font-medium text-slate-400 uppercase">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                                                </div>
                                            </div>
                                            <button
                                                onClick={(e) => { e.stopPropagation(); removeFile(index); }}
                                                className="p-2 text-slate-300 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/20 rounded-lg transition-all"
                                            >
                                                <Trash2 className="h-5 w-5" />
                                            </button>
                                        </div>
                                    ))}
                                    <button
                                        onClick={() => fileInputRef.current?.click()}
                                        className="w-full py-4 border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-2xl flex items-center justify-center gap-2 text-slate-400 hover:text-indigo-500 hover:border-indigo-500/50 transition-all group"
                                    >
                                        <Plus className="h-5 w-5 group-hover:rotate-90 transition-transform" />
                                        <span className="text-sm font-bold uppercase tracking-widest">Add More Files</span>
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Status & Action Column */}
                    <div className="lg:col-span-1">
                        <div className="glass-card rounded-[2.5rem] p-8 text-center sticky top-24 border-indigo-500/20 overflow-hidden group">
                            <div className="absolute -top-10 -right-10 w-32 h-32 bg-indigo-500/20 blur-3xl rounded-full group-hover:bg-indigo-500/30 transition-all duration-700"></div>

                            {mergedPdfUrl ? (
                                <div className="relative z-10 animate-fade-in-up">
                                    <div className="h-24 w-24 bg-emerald-100 dark:bg-emerald-900/30 rounded-[2rem] flex items-center justify-center mx-auto mb-6 shadow-lg shadow-emerald-500/20">
                                        <CheckCircle2 className="h-12 w-12 text-emerald-600 dark:text-emerald-400" />
                                    </div>
                                    <h3 className="text-2xl font-black text-slate-900 dark:text-white mb-2">Ready to Go!</h3>
                                    <p className="text-sm text-slate-500 dark:text-slate-400 mb-8 font-medium">Your merged document has been generated successfully.</p>

                                    <a
                                        href={mergedPdfUrl}
                                        download="StudySuite-Merged.pdf"
                                        className="w-full flex items-center justify-center gap-2 rounded-2xl bg-slate-900 dark:bg-white px-6 py-4 text-sm font-bold text-white dark:text-slate-900 hover:scale-105 transition-all shadow-xl group"
                                    >
                                        Download PDF <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                                    </a>

                                    <button
                                        onClick={() => { setMergedPdfUrl(null); setFiles([]); }}
                                        className="mt-6 text-xs font-bold text-slate-400 hover:text-indigo-500 uppercase tracking-widest"
                                    >
                                        Start New Merge
                                    </button>
                                </div>
                            ) : (
                                <div className="relative z-10">
                                    <div className="h-20 w-20 bg-slate-100 dark:bg-slate-800 rounded-3xl flex items-center justify-center mx-auto mb-6">
                                        <FileIcon className="h-10 w-10 text-slate-400" />
                                    </div>
                                    <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-8">Merge Queue</h3>

                                    <div className="space-y-4 mb-8">
                                        <div className="flex justify-between text-sm">
                                            <span className="text-slate-500 font-medium">Total Files</span>
                                            <span className="text-slate-900 dark:text-white font-bold">{files.length}</span>
                                        </div>
                                        <div className="flex justify-between text-sm">
                                            <span className="text-slate-500 font-medium">Total Size</span>
                                            <span className="text-slate-900 dark:text-white font-bold">
                                                {(files.reduce((acc, f) => acc + f.size, 0) / 1024 / 1024).toFixed(2)} MB
                                            </span>
                                        </div>
                                    </div>

                                    {error && (
                                        <div className="mb-6 p-4 text-xs font-bold text-rose-500 bg-rose-50 dark:bg-rose-950/30 rounded-2xl border border-rose-100 dark:border-rose-900/50">
                                            {error}
                                        </div>
                                    )}

                                    <button
                                        onClick={handleMerge}
                                        disabled={files.length < 2 || isMerging}
                                        className="w-full flex items-center justify-center gap-2 rounded-2xl bg-indigo-600 px-6 py-4 text-sm font-bold text-white shadow-lg shadow-indigo-500/30 hover:bg-indigo-500 hover:scale-105 disabled:opacity-50 disabled:scale-100 transition-all group"
                                    >
                                        {isMerging ? (
                                            <>
                                                <Loader2 className="h-5 w-5 animate-spin" />
                                                <span>Processing...</span>
                                            </>
                                        ) : (
                                            <>
                                                <span>Merge Now</span>
                                                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                                            </>
                                        )}
                                    </button>

                                    <div className="mt-8 flex items-center justify-center gap-2 text-[10px] font-bold text-slate-400 uppercase tracking-tighter">
                                        <Sparkles className="h-3 w-3" />
                                        <span>WASM Powered Processing</span>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                </div>
            </div>
        </ToolLayout>
    );
};

export default MergePdf;
