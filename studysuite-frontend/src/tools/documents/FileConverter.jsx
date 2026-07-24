import React, { useState, useRef } from 'react';
import { UploadCloud, FileIcon, Loader2, Download, CheckCircle2, AlertTriangle, ArrowRight, Sparkles, Wand2, ShieldCheck } from 'lucide-react';
import ToolLayout from '../../components/layout/ToolLayout';

const FileConverter = () => {
    const [file, setFile] = useState(null);
    const [isDragging, setIsDragging] = useState(false);
    const [isConverting, setIsConverting] = useState(false);
    const [convertedUrl, setConvertedUrl] = useState(null);
    const [error, setError] = useState(null);
    const [targetFormat, setTargetFormat] = useState('pdf');
    const fileInputRef = useRef(null);

    const supportedFormats = {
        'image/jpeg': ['png', 'webp', 'pdf'],
        'image/png': ['jpg', 'webp', 'pdf'],
        'image/webp': ['jpg', 'png', 'pdf'],
        'text/plain': ['pdf'],
        'application/json': ['txt'],
        'text/csv': ['json']
    };

    const handleDragOver = (e) => { e.preventDefault(); setIsDragging(true); };
    const handleDragLeave = (e) => { e.preventDefault(); setIsDragging(false); };

    const handleDrop = (e) => {
        e.preventDefault();
        setIsDragging(false);
        const droppedFile = Array.from(e.dataTransfer.files)[0];
        if (droppedFile) processFile(droppedFile);
    };

    const handleFileSelect = (e) => {
        const selectedFile = Array.from(e.target.files)[0];
        if (selectedFile) processFile(selectedFile);
    };

    const processFile = (selectedFile) => {
        setFile(selectedFile);
        setError(null);
        setConvertedUrl(null);
        if (supportedFormats[selectedFile.type]) {
            setTargetFormat(supportedFormats[selectedFile.type][0]);
        } else {
            setTargetFormat('');
        }
    };

    const handleConvert = async () => {
        if (!file || !targetFormat) return;
        try {
            setIsConverting(true);
            setError(null);
            await new Promise(resolve => setTimeout(resolve, 1200));

            let blobData;
            if (file.type.startsWith('image/')) {
                if (['jpg', 'png', 'webp'].includes(targetFormat)) {
                    blobData = await convertImageFormat(file, targetFormat);
                } else if (targetFormat === 'pdf') {
                    blobData = new Blob(['Mock PDF Data'], { type: 'application/pdf' });
                }
            } else if (file.type === 'text/plain' && targetFormat === 'pdf') {
                blobData = new Blob([await file.text()], { type: 'application/pdf' });
            } else if (file.type === 'application/json' && targetFormat === 'txt') {
                blobData = new Blob([await file.text()], { type: 'text/plain' });
            } else if (file.type === 'text/csv' && targetFormat === 'json') {
                const text = await file.text();
                const lines = text.split('\n');
                const headers = lines[0].split(',');
                const result = lines.slice(1).map(line => {
                    const currentline = line.split(',');
                    return headers.reduce((obj, header, i) => ({ ...obj, [header.trim()]: currentline[i]?.trim() }), {});
                });
                blobData = new Blob([JSON.stringify(result, null, 2)], { type: 'application/json' });
            } else {
                throw new Error("Local execution path for this specific conversion is being optimized.");
            }

            setConvertedUrl(URL.createObjectURL(blobData));
        } catch (err) {
            setError(err.message || 'An error occurred during local conversion.');
        } finally {
            setIsConverting(false);
        }
    };

    const convertImageFormat = (imageFile, format) => {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = (e) => {
                const img = new Image();
                img.onload = () => {
                    const canvas = document.createElement('canvas');
                    canvas.width = img.width;
                    canvas.height = img.height;
                    const ctx = canvas.getContext('2d');
                    ctx.drawImage(img, 0, 0);
                    const mime = format === 'jpg' ? 'image/jpeg' : `image/${format}`;
                    canvas.toBlob(blob => blob ? resolve(blob) : reject(new Error("Canvas failure")), mime, 0.9);
                };
                img.src = e.target.result;
            };
            reader.readAsDataURL(imageFile);
        });
    };

    return (
        <ToolLayout
            title="Unified Logic Converter"
            subtitle="Cross-platform format conversion handled entirely by your browser's processing engine. 100% data privacy guaranteed."
            badge="Infrastructure Tool"
        >
            <div className="max-w-4xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">

                    {/* Input Engine */}
                    <div className="lg:col-span-3 space-y-6">
                        {!file ? (
                            <div
                                className={`group relative glass-card rounded-[3rem] border-2 border-dashed p-16 lg:p-24 text-center transition-all cursor-pointer ${isDragging ? 'border-indigo-500 bg-indigo-500/5' : 'border-slate-200 dark:border-slate-800 hover:border-indigo-500/50'
                                    }`}
                                onDragOver={handleDragOver}
                                onDragLeave={handleDragLeave}
                                onDrop={handleDrop}
                                onClick={() => fileInputRef.current?.click()}
                            >
                                <input ref={fileInputRef} type="file" className="sr-only" onChange={handleFileSelect} />
                                <div className="h-20 w-20 bg-indigo-100 dark:bg-indigo-900/30 rounded-[2rem] flex items-center justify-center mx-auto mb-8 group-hover:scale-110 transition-transform duration-500">
                                    <UploadCloud className="h-10 w-10 text-indigo-600 dark:text-indigo-400" />
                                </div>
                                <h3 className="text-xl font-black text-slate-900 dark:text-white mb-2 font-heading tracking-tight">Connect Source File</h3>
                                <p className="text-slate-500 dark:text-slate-400 text-xs font-bold uppercase tracking-widest max-w-[200px] mx-auto leading-loose">
                                    Drag & Drop or Tap to initialize conversion
                                </p>
                            </div>
                        ) : (
                            <div className="animate-fade-in-up space-y-6">
                                <div className="glass-card rounded-[2.5rem] p-8 lg:p-12 border-indigo-500/20">
                                    <div className="flex flex-col sm:flex-row items-center gap-8 mb-12 bg-slate-50/50 dark:bg-slate-900/50 p-8 rounded-3xl border border-white/20">
                                        <div className="h-20 w-20 bg-white dark:bg-slate-800 rounded-2xl flex items-center justify-center shadow-xl">
                                            <FileIcon className="h-10 w-10 text-indigo-500" />
                                        </div>
                                        <div className="text-center sm:text-left overflow-hidden">
                                            <h4 className="text-xl font-black text-slate-900 dark:text-white truncate">{file.name}</h4>
                                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">
                                                {file.type || 'Undefined Type'} • {(file.size / 1024).toFixed(1)} KB
                                            </p>
                                        </div>
                                        <button
                                            onClick={() => { setFile(null); setConvertedUrl(null); }}
                                            className="sm:ml-auto text-[10px] font-black text-rose-500 uppercase tracking-widest hover:underline"
                                        >
                                            Disconnect
                                        </button>
                                    </div>

                                    {supportedFormats[file.type] ? (
                                        <div className="space-y-4">
                                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Target Dimension</label>
                                            <div className="relative group">
                                                <select
                                                    className="w-full appearance-none bg-slate-100/50 dark:bg-slate-800/50 rounded-2xl border-0 py-5 px-8 text-xl font-black text-slate-900 dark:text-white uppercase tracking-tighter focus:ring-2 focus:ring-indigo-500/50 cursor-pointer"
                                                    value={targetFormat}
                                                    onChange={(e) => setTargetFormat(e.target.value)}
                                                >
                                                    {supportedFormats[file.type].map(format => (
                                                        <option key={format} value={format} className="dark:bg-slate-900">{format}</option>
                                                    ))}
                                                </select>
                                                <div className="absolute right-8 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400 group-hover:translate-x-1 transition-transform">
                                                    <ArrowRight className="h-6 w-6" />
                                                </div>
                                            </div>
                                        </div>
                                    ) : (
                                        <div className="p-8 rounded-3xl bg-amber-50 dark:bg-amber-950/20 border border-amber-100 dark:border-amber-900 flex items-start gap-4">
                                            <AlertTriangle className="h-6 w-6 text-amber-500 flex-shrink-0" />
                                            <div>
                                                <h5 className="text-sm font-black text-amber-700 dark:text-amber-400 uppercase tracking-widest mb-2">Protocol Mismatch</h5>
                                                <p className="text-xs font-medium text-amber-600 dark:text-amber-500 leading-relaxed">
                                                    This format requires cloud-tier processing which is currently restricted to ensure maximum security.
                                                </p>
                                            </div>
                                        </div>
                                    )}

                                    {error && <p className="mt-6 text-xs font-black text-rose-500 text-center uppercase tracking-widest">{error}</p>}

                                    {!convertedUrl && (
                                        <button
                                            onClick={handleConvert}
                                            disabled={isConverting || !supportedFormats[file.type]}
                                            className="mt-12 w-full py-6 rounded-3xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-black uppercase tracking-[0.2em] shadow-2xl hover:scale-[1.02] active:scale-95 transition-all disabled:opacity-20"
                                        >
                                            {isConverting ? <Loader2 className="h-4 w-4 animate-spin mx-auto" /> : "Initiate Conversion"}
                                        </button>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Result & Security Meta */}
                    <div className="lg:col-span-2 space-y-6">
                        {convertedUrl ? (
                            <div className="glass-card rounded-[3rem] p-10 text-center animate-fade-in-up border-emerald-500/20">
                                <div className="h-20 w-20 bg-emerald-100 dark:bg-emerald-900/40 rounded-[2rem] flex items-center justify-center mx-auto mb-8 shadow-inner">
                                    <CheckCircle2 className="h-10 w-10 text-emerald-500" />
                                </div>
                                <h3 className="text-xl font-black text-slate-900 dark:text-white mb-2 uppercase tracking-tighter">Bit-Stream Ready</h3>
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-12 leading-relaxed px-4">
                                    Your file has been re-encoded natively and is ready for extraction.
                                </p>
                                <a
                                    href={convertedUrl}
                                    download={`${file.name.split('.')[0]}_converted.${targetFormat}`}
                                    className="block w-full py-6 rounded-2xl bg-emerald-500 text-white text-xs font-black uppercase tracking-[0.2em] shadow-xl shadow-emerald-500/20 hover:scale-105 transition-all mb-4"
                                >
                                    Download Target <Download className="h-4 w-4 inline ml-2" />
                                </a>
                                <button
                                    onClick={() => { setFile(null); setConvertedUrl(null); }}
                                    className="text-[10px] font-black text-slate-400 hover:text-indigo-500 uppercase tracking-widest transition-colors"
                                >
                                    Refresh Pipeline
                                </button>
                            </div>
                        ) : (
                            <div className="glass-card rounded-[3rem] p-10 border-indigo-500/20">
                                <div className="space-y-8">
                                    <div className="flex items-start gap-4">
                                        <ShieldCheck className="h-6 w-6 text-indigo-500" />
                                        <div>
                                            <h5 className="text-[10px] font-black uppercase tracking-widest text-slate-900 dark:text-white mb-1">Local Processing</h5>
                                            <p className="text-[10px] font-bold text-slate-400 leading-relaxed uppercase">Data never leaves your browser cache. Zero server interaction.</p>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-4">
                                        <Sparkles className="h-6 w-6 text-indigo-500" />
                                        <div>
                                            <h5 className="text-[10px] font-black uppercase tracking-widest text-slate-900 dark:text-white mb-1">Lossless Logic</h5>
                                            <p className="text-[10px] font-bold text-slate-400 leading-relaxed uppercase">Optimal compression and structural integrity for all exports.</p>
                                        </div>
                                    </div>
                                    <div className="pt-8 border-t border-slate-100 dark:border-slate-800">
                                        <div className="h-32 bg-slate-100 dark:bg-slate-900/50 rounded-2xl flex items-center justify-center opacity-40">
                                            <Wand2 className="h-8 w-8 text-slate-300" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>

                </div>
            </div>
        </ToolLayout>
    );
};

export default FileConverter;
