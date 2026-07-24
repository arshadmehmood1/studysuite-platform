import { PDFDocument } from 'pdf-lib';

/**
 * Splits a PDF file into multiple 1-page PDF blobs.
 * 
 * @param {File} file - The PDF file to split.
 * @returns {Promise<string[]>} - Array of URLs representing the split PDF pages.
 */
export const splitPdf = async (file) => {
    if (!file) throw new Error('No file provided');

    const arrayBuffer = await file.arrayBuffer();
    const sourcePdf = await PDFDocument.load(arrayBuffer);
    const totalPages = sourcePdf.getPageCount();

    if (totalPages <= 1) throw new Error('PDF must have more than 1 page to split.');

    const splitBlobs = [];

    for (let i = 0; i < totalPages; i++) {
        const newPdf = await PDFDocument.create();
        const [copiedPage] = await newPdf.copyPages(sourcePdf, [i]);
        newPdf.addPage(copiedPage);

        const pdfBytes = await newPdf.save();
        const blob = new Blob([pdfBytes], { type: 'application/pdf' });
        splitBlobs.push(URL.createObjectURL(blob));
    }

    return splitBlobs;
};

/**
 * Merges multiple PDF files into a single PDF blob.
 * 
 * @param {File[]} files - Array of PDF files to merge.
 * @returns {Promise<string>} - URL representing the merged PDF.
 */
export const mergePdfs = async (files) => {
    if (!files || files.length < 2) {
        throw new Error('Please provide at least 2 PDF files to merge.');
    }

    const mergedPdf = await PDFDocument.create();

    for (const file of files) {
        const arrayBuffer = await file.arrayBuffer();
        const pdf = await PDFDocument.load(arrayBuffer);
        const copiedPages = await mergedPdf.copyPages(pdf, pdf.getPageIndices());
        copiedPages.forEach((page) => mergedPdf.addPage(page));
    }

    const pdfBytes = await mergedPdf.save();
    const blob = new Blob([pdfBytes], { type: 'application/pdf' });
    return URL.createObjectURL(blob);
};
