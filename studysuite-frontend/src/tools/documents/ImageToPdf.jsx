import React, { useState, useRef } from 'react';
import { UploadCloud, FileIcon, Loader2, Download, Image as ImageIcon, Trash2, ArrowRight, CheckCircle2, Sparkles, Layers } from 'lucide-react';
import { PDFDocument } from 'pdf-lib';
import ToolLayout from '../../components/layout/ToolLayout';

const ImageToPdf = () => {
    const [images, setImages] = useState([]);
    const [isGenerating, setIsGenerating] = useState(false);
    const [error, setError] = useState(null);
    const fileInputRef = useRef(null);

    const handleImageUpload = (e) => {
        const files = Array.from(e.target.files);
        const imageFiles = files.filter(f => f.type.startsWith('image/'));

        if (imageFiles.length === 0) {
            setError("Please upload valid image files (JPG, PNG).");
            return;
        }

        const newImages = imageFiles.map(file => ({
            id: Date.now() + Math.random(),
            file,
            preview: URL.createObjectURL(file)
        }));

        setImages(prev => [...prev, ...newImages]);
        setError(null);
    };

    const removeImage = (id) => {
        setImages(images.filter(img => img.id !== id));
    };

    const generatePdf = async () => {
        if (images.length === 0) return;

        try {
            setIsGenerating(true);
            setError(null);
            const pdfDoc = await PDFDocument.create();

            for (const img of images) {
                const imageBytes = await img.file.arrayBuffer();
                let pdfImage;

                if (img.file.type === 'image/jpeg' || img.file.type === 'image/jpg') {
                    pdfImage = await pdfDoc.embedJpg(imageBytes);
                } else if (img.file.type === 'image/png') {
                    pdfImage = await pdfDoc.embedPng(imageBytes);
                } else {
                    continue;
                }

                const { width, height } = pdfImage.scale(1);
                const page = pdfDoc.addPage([width, height]);
                page.drawImage(pdfImage, {
                    x: 0,
                    y: 0,
                    width: width,
                    height: height
                });
            }

            const pdfBytes = await pdfDoc.save();
            const blob = new Blob([pdfBytes], { type: 'application/pdf' });
            const url = URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.download = `StudySuite_Portfolio_${Date.now()}.pdf`;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);

        } catch (err) {
            console.error(err);
            setError('An error occurred while creating the PDF.');
        } finally {
            setIsGenerating(false);
        }
    };

    return (
        <ToolLayout
            title="Image to PDF Portfolio"
            subtitle="Batch-process your documents, sketches, and notes into a single optimized PDF. Professional-grade local generation."
            badge="Document Suite"
        >
            <div className="max-w-6xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">

                    {/* Interaction Zone */}
                    <div className="lg:col-span-3 space-y-6">
                        {/* Upload Zone */}
                        <div
                            className={`group cursor-pointer glass-card rounded-[2.5rem] border-2 border-dashed p-10 lg:p-16 text-center transition-all ${images.length > 0
                                    ? 'border-indigo-500/30 bg-indigo-500/5'
                                    : 'border-slate-200 dark:border-slate-800 hover:border-indigo-500/50 hover:bg-slate-50 dark:hover:bg-slate-800/20'
                                }`}
                            onClick={() => fileInputRef.current?.click()}
                        >
                            <input
                                ref={fileInputRef}
                                type="file"
                                multiple
                                accept="image/jpeg, image/png"
                                className="sr-only"
                                onChange={handleImageUpload}
                            />
                            <div className="h-16 w-16 bg-indigo-100 dark:bg-indigo-900/30 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-500">
                                <UploadCloud className="h-8 w-8 text-indigo-600 dark:text-indigo-400" />
                            </div>
                            <h3 className="text-xl font-black text-slate-900 dark:text-white mb-2">Initialize Image Batch</h3>
                            <p className="text-slate-500 dark:text-slate-400 text-xs font-bold uppercase tracking-widest max-w-xs mx-auto">
                                Select multiple JPG/PNG frames to merge into a single PDF
                            </p>
                        </div>

                        {error && (
                            <div className="p-4 rounded-2xl bg-rose-50 dark:bg-rose-950/30 border border-rose-100 dark:border-rose-900 text-rose-500 text-[11px] font-black uppercase tracking-widest text-center">
                                {error}
                            </div>
                        )}

                        {/* Preview Grid */}
                        {images.length > 0 && (
                            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6 animate-fade-in-up">
                                {images.map((img, index) => (
                                    <div key={img.id} className="glass-card rounded-3xl overflow-hidden aspect-[3/4] group relative border-indigo-500/10">
                                        <img src={img.preview} alt={`Preview ${index}`} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                                        <div className="absolute inset-0 bg-slate-900/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center p-4">
                                            <button
                                                onClick={(e) => { e.stopPropagation(); removeImage(img.id); }}
                                                className="h-12 w-12 bg-rose-500 text-white rounded-2xl flex items-center justify-center hover:scale-110 transition-transform shadow-xl"
                                            >
                                                <Trash2 className="h-5 w-5" />
                                            </button>
                                            <p className="mt-3 text-[10px] font-black text-white uppercase tracking-widest">Shred Item</p>
                                        </div>
                                        <div className="absolute top-4 left-4 h-8 w-8 bg-black/60 backdrop-blur-md rounded-lg flex items-center justify-center text-[10px] font-black text-white px-2">
                                            #{index + 1}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Sidebar Actions */}
                    <div className="lg:col-span-1">
                        <div className="glass-card rounded-[2.5rem] p-8 text-center sticky top-24 border-indigo-500/20 overflow-hidden group">
                            <div className="absolute -top-10 -right-10 w-32 h-32 bg-indigo-500/20 blur-3xl rounded-full group-hover:bg-indigo-500/30 transition-all duration-700"></div>

                            <div className="relative z-10">
                                <div className="h-20 w-20 bg-indigo-100 dark:bg-indigo-900/40 rounded-[2rem] flex items-center justify-center mx-auto mb-8">
                                    <Layers className="h-10 w-10 text-indigo-500" />
                                </div>
                                <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-2 font-heading">Batch Assembler</h3>
                                <div className="text-5xl font-black tracking-tighter text-slate-900 dark:text-white mb-2">
                                    {images.length}
                                </div>
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-10">Items Loaded</p>

                                <div className="space-y-4 mb-10">
                                    <div className="flex items-center gap-3 p-4 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-white/20">
                                        <Sparkles className="h-4 w-4 text-indigo-500" />
                                        <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">Optimized Stream</span>
                                    </div>
                                </div>

                                <button
                                    onClick={generatePdf}
                                    disabled={isGenerating || images.length === 0}
                                    className="w-full flex items-center justify-center gap-3 py-5 rounded-2xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-black uppercase tracking-[0.15em] hover:scale-105 active:scale-95 transition-all shadow-xl shadow-indigo-500/10 group disabled:opacity-30 disabled:scale-100"
                                >
                                    {isGenerating ? (
                                        <>
                                            <Loader2 className="h-4 w-4 animate-spin" />
                                            <span>Merging...</span>
                                        </>
                                    ) : (
                                        <>
                                            <span>Assemble PDF</span>
                                            <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                                        </>
                                    )}
                                </button>

                                {images.length > 0 && (
                                    <button
                                        onClick={() => setImages([])}
                                        className="mt-6 text-[10px] font-black text-slate-400 hover:text-rose-500 uppercase tracking-[0.2em] transition-colors"
                                    >
                                        Clear Entire Batch
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </ToolLayout>
    );
};

export default ImageToPdf;
