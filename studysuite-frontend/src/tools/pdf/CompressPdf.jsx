import React, { useState, useRef } from 'react';
import { UploadCloud, File as FileIcon, ArrowRight, Loader2, Minimize2, CheckCircle2, Sparkles, Zap } from 'lucide-react';
import { PDFDocument } from 'pdf-lib';
import ToolLayout from '../../components/layout/ToolLayout';

const compressPdfLocally = async (file) => {
    const arrayBuffer = await file.arrayBuffer();
    const pdfDoc = await PDFDocument.load(arrayBuffer);
    
    // Enabling object streams compresses the PDF structure more efficiently
    const compressedBytes = await pdfDoc.save({ 
        useObjectStreams: true,
        addOriginalLineBreaks: false
    });
    
    const blob = new Blob([compressedBytes], { type: 'application/pdf' });
    return URL.createObjectURL(blob);
};

const CompressPdf = () => {
    const [file, setFile] = useState(null);
    const [isDragging, setIsDragging] = useState(false);
    const [isCompressing, setIsCompressing] = useState(false);
    const [compressedUrl, setCompressedUrl] = useState(null);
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
            setCompressedUrl(null);
        }
    };

    const handleFileSelect = (e) => {
        const selectedFile = Array.from(e.target.files).find(f => f.type === 'application/pdf');
        if (selectedFile) {
            setFile(selectedFile);
            setError(null);
            setCompressedUrl(null);
        }
    };

    const handleCompress = async () => {
        if (!file) return;

        try {
            setIsCompressing(true);
            setError(null);
            await new Promise(resolve => setTimeout(resolve, 1000)); // Simulated AI optimization delay
            const url = await compressPdfLocally(file);
            setCompressedUrl(url);
        } catch (err) {
            console.error(err);
            setError(err.message || 'An error occurred while compressing the PDF.');
        } finally {
            setIsCompressing(false);
        }
    };

    return (
        <ToolLayout
            title="Intelligent PDF Compressor"
            subtitle="Reduce file size without compromising structural integrity. Local optimization engine for maximum security."
            badge="Document Suite"
        >
            <div className="max-w-4xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                    {/* Interaction Zone */}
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
                                <div className="h-20 w-20 bg-indigo-100 dark:bg-indigo-900/30 rounded-3xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-500">
                                    <Minimize2 className="h-10 w-10 text-indigo-600 dark:text-indigo-400" />
                                </div>
                                <h3 className="text-2xl font-black text-slate-900 dark:text-white mb-2">Compress your PDF</h3>
                                <p className="text-slate-500 dark:text-slate-400 text-sm max-w-xs mx-auto mb-8">
                                    Optimizing large documents has never been safer. No cloud, just browser power.
                                </p>
                                <div className="inline-flex items-center gap-2 px-6 py-2 rounded-full glass border-indigo-500/20 text-[10px] font-black text-indigo-600 dark:text-indigo-400 uppercase tracking-[0.2em]">
                                    Secure Local Compression
                                </div>
                            </div>
                        ) : (
                            <div className="glass-card rounded-[2.5rem] p-10 animate-fade-in-up">
                                <div className="flex items-center justify-between mb-8">
                                    <div className="flex items-center gap-4">
                                        <div className="h-16 w-16 bg-indigo-500/10 rounded-2xl flex items-center justify-center">
                                            <FileIcon className="h-8 w-8 text-indigo-500" />
                                        </div>
                                        <div>
                                            <h3 className="text-lg font-black text-slate-900 dark:text-white truncate max-w-[200px] sm:max-w-md">{file.name}</h3>
                                            <div className="flex items-center gap-2 mt-1">
                                                <span className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-[10px] font-bold text-slate-400 uppercase">Original</span>
                                                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                                            </div>
                                        </div>
                                    </div>
                                    <button
                                        onClick={() => { setFile(null); setCompressedUrl(null); }}
                                        className="p-3 text-slate-300 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/20 rounded-xl transition-all"
                                    >
                                        <Trash2 className="h-5 w-5" />
                                    </button>
                                </div>

                                <div className="p-8 bg-slate-50 dark:bg-slate-900/50 rounded-[2rem] border border-dashed border-slate-200 dark:border-slate-800 text-center">
                                    <Zap className="h-10 w-10 text-amber-500 mx-auto mb-4" />
                                    <h4 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-widest mb-2">Optimization Intensity</h4>
                                    <p className="text-xs text-slate-500 dark:text-slate-400 mb-6">Standard structural optimization for zero-loss integrity.</p>
                                    <div className="h-2 w-full bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                                        <div className="h-full bg-indigo-500 w-[60%] rounded-full"></div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Action Sidebar */}
                    <div className="lg:col-span-1">
                        <div className="glass-card rounded-[2.5rem] p-8 text-center sticky top-24 border-indigo-500/20 overflow-hidden group">
                            <div className="absolute -top-10 -right-10 w-32 h-32 bg-indigo-500/20 blur-3xl rounded-full group-hover:bg-indigo-500/30 transition-all duration-700"></div>

                            {compressedUrl ? (
                                <div className="relative z-10 animate-fade-in-up text-center">
                                    <div className="h-24 w-24 bg-emerald-100 dark:bg-emerald-900/30 rounded-[2rem] flex items-center justify-center mx-auto mb-6 shadow-lg shadow-emerald-500/20 rotate-3 group-hover:rotate-0 transition-all">
                                        <CheckCircle2 className="h-12 w-12 text-emerald-600 dark:text-emerald-400" />
                                    </div>
                                    <h3 className="text-2xl font-black text-slate-900 dark:text-white mb-2">Optimized!</h3>
                                    <p className="text-sm text-slate-500 dark:text-slate-400 mb-8 font-medium">Your PDF structure has been streamlined for web delivery.</p>

                                    <a
                                        href={compressedUrl}
                                        download={`StudySuite-Compressed-${file.name}`}
                                        className="w-full flex items-center justify-center gap-2 rounded-2xl bg-emerald-600 px-6 py-4 text-sm font-bold text-white hover:scale-105 transition-all shadow-xl shadow-emerald-500/20 group"
                                    >
                                        Download PDF <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                                    </a>

                                    <button
                                        onClick={() => { setCompressedUrl(null); setFile(null); }}
                                        className="mt-6 text-xs font-bold text-slate-400 hover:text-indigo-500 uppercase tracking-widest"
                                    >
                                        Compress Another
                                    </button>
                                </div>
                            ) : (
                                <div className="relative z-10">
                                    <div className="h-20 w-20 bg-indigo-100 dark:bg-indigo-900/20 rounded-[2rem] flex items-center justify-center mx-auto mb-6 group-hover:scale-90 transition-transform duration-500">
                                        <Minimize2 className="h-10 w-10 text-indigo-500" />
                                    </div>
                                    <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-8">Compression Engine</h3>

                                    <div className="space-y-4 mb-8">
                                        <div className="flex justify-between text-[11px] font-bold uppercase tracking-wider">
                                            <span className="text-slate-400">Integrity</span>
                                            <span className="text-emerald-500">Lossless</span>
                                        </div>
                                        <div className="flex justify-between text-[11px] font-bold uppercase tracking-wider">
                                            <span className="text-slate-400">Engine</span>
                                            <span className="text-indigo-500">PDF-Lib 1.11</span>
                                        </div>
                                    </div>

                                    {error && (
                                        <div className="mb-6 p-4 text-xs font-bold text-rose-500 bg-rose-50 dark:bg-rose-950/30 rounded-2xl border border-rose-100 dark:border-rose-900/50">
                                            {error}
                                        </div>
                                    )}

                                    <button
                                        onClick={handleCompress}
                                        disabled={!file || isCompressing}
                                        className="w-full flex items-center justify-center gap-2 rounded-2xl bg-slate-900 dark:bg-white px-6 py-4 text-sm font-bold text-white dark:text-slate-900 shadow-lg hover:scale-105 disabled:opacity-50 disabled:scale-100 transition-all group"
                                    >
                                        {isCompressing ? (
                                            <>
                                                <Loader2 className="h-5 w-5 animate-spin" />
                                                <span>Optimizing...</span>
                                            </>
                                        ) : (
                                            <>
                                                <span>Shrink File</span>
                                                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                                            </>
                                        )}
                                    </button>

                                    <div className="mt-8 flex items-center justify-center gap-2 text-[10px] font-bold text-slate-400 uppercase tracking-tighter">
                                        <Sparkles className="h-3 w-3" />
                                        <span>Native Browser Processing</span>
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

export default CompressPdf;
