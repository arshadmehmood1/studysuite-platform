import React, { createContext, useContext, useState, useEffect } from 'react';

const DocumentContext = createContext(null);

export const DocumentProvider = ({ children }) => {
    const [documents, setDocuments] = useState([]);
    const [activeDocId, setActiveDocId] = useState(null);

    // Initial Load
    useEffect(() => {
        const stored = localStorage.getItem('ss_docs');
        if (stored) {
            const parsed = JSON.parse(stored);
            setDocuments(parsed);
            if (parsed.length > 0) setActiveDocId(parsed[0].id);
        } else {
            const defaultDoc = {
                id: 'doc-' + Date.now(),
                title: 'Getting Started',
                parentId: null,
                isExpanded: true,
                pinned: false,
                locked: false,
                password: '',
                tags: ['General', 'Intro'],
                icon: '🚀',
                cover: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop',
                font: 'sans',
                archived: false,
                blocks: [
                    { id: 'b1', type: 'h1', content: 'Welcome to your Workspace 🚀', align: 'left', indent: 0 },
                    { id: 'b2', type: 'p', content: 'This is a local, secure alternative to Notion and Google Docs. Try typing `/` to see commands!', align: 'left', indent: 0 }
                ]
            };
            setDocuments([defaultDoc]);
            setActiveDocId(defaultDoc.id);
        }
    }, []);

    // Auto-Save
    useEffect(() => {
        if (documents.length > 0) {
            localStorage.setItem('ss_docs', JSON.stringify(documents));
        }
    }, [documents]);

    const activeDoc = documents.find(d => d.id === activeDocId) || null;

    const createDocument = (parentId = null, skeletalDoc = null) => {
        const newDoc = skeletalDoc || {
            id: 'doc-' + Date.now(),
            title: 'Untitled Document',
            parentId,
            isExpanded: true,
            pinned: false,
            locked: false,
            password: '',
            tags: [],
            icon: '📝',
            cover: 'https://images.unsplash.com/photo-1544652478-6653e09f18a2?q=80&w=2670&auto=format&fit=crop',
            font: 'sans',
            archived: false,
            blocks: [{ 
                id: 'b-' + Date.now(), 
                type: 'p', 
                content: '', 
                align: 'left', 
                indent: 0,
                style: {
                    fontSize: '16px',
                    lineHeight: '1.6',
                    color: 'inherit',
                    highlight: 'transparent'
                }
            }]
        };

        if (parentId) {
            setDocuments(prev => prev.map(d => d.id === parentId ? { ...d, isExpanded: true } : d).concat(newDoc));
        } else {
            setDocuments(prev => [...prev, newDoc]);
        }
        
        setActiveDocId(newDoc.id);
    };

    const updateDocumentContent = (docId, patches) => {
        setDocuments(prev => prev.map(d => d.id === docId ? { ...d, ...patches } : d));
    };

    const deleteDocument = (docId) => {
        // recursively find and delete children
        const getChildrenIds = (id, allDocs) => {
            const children = allDocs.filter(d => d.parentId === id);
            return [...children.map(c => c.id), ...children.flatMap(c => getChildrenIds(c.id, allDocs))];
        };

        setDocuments(prev => {
            const toDelete = new Set([docId, ...getChildrenIds(docId, prev)]);
            const newDocs = prev.filter(d => !toDelete.has(d.id));
            if (activeDocId === docId) {
                // If we deleted the active doc, snap to the first available or null
                setActiveDocId(newDocs.length > 0 ? newDocs[0].id : null);
            }
            return newDocs;
        });
    };

    const toggleExpand = (docId) => {
        setDocuments(prev => prev.map(d => d.id === docId ? { ...d, isExpanded: !d.isExpanded } : d));
    };

    const updateBlocks = (docId, newBlocks) => {
        setDocuments(prev => prev.map(d => d.id === docId ? { ...d, blocks: newBlocks } : d));
    };

    const togglePinned = (docId) => {
        setDocuments(prev => prev.map(d => d.id === docId ? { ...d, pinned: !d.pinned } : d));
    };

    const updateTags = (docId, tags) => {
        setDocuments(prev => prev.map(d => d.id === docId ? { ...d, tags } : d));
    };

    const searchDocuments = (query) => {
        if (!query.trim()) return documents;
        const lowQuery = query.toLowerCase();
        return documents.filter(doc => 
            doc.title.toLowerCase().includes(lowQuery) || 
            doc.tags.some(t => t.toLowerCase().includes(lowQuery)) ||
            doc.blocks.some(b => b.content.toLowerCase().includes(lowQuery))
        );
    };

    const toggleLock = (docId, password = '') => {
        setDocuments(prev => prev.map(d => d.id === docId ? { ...d, locked: !d.locked, password } : d));
    };

    // Sticky Notes Logic
    const [stickyNotes, setStickyNotes] = useState(() => {
        const stored = localStorage.getItem('ss_sticky_notes');
        return stored ? JSON.parse(stored) : [];
    });

    useEffect(() => {
        localStorage.setItem('ss_sticky_notes', JSON.stringify(stickyNotes));
    }, [stickyNotes]);

    const addStickyNote = (content) => {
        const colors = ['Yellow', 'Pink', 'Blue', 'Green', 'Orange', 'Purple'];
        const x = 40 + (stickyNotes.length % 5) * 60;
        const y = 40 + (stickyNotes.length % 4) * 50;
        const colorName = colors[stickyNotes.length % colors.length];
        setStickyNotes([...stickyNotes, { id: Date.now(), content, color: '', colorName, pinned: false, x, y }]);
    };

    const updateStickyNote = (id, patches) => {
        setStickyNotes(prev => prev.map(n => n.id === id ? { ...n, ...patches } : n));
    };

    const deleteStickyNote = (id) => {
        setStickyNotes(stickyNotes.filter(n => n.id !== id));
    };

    return (
        <DocumentContext.Provider value={{
            documents,
            activeDocId,
            setActiveDocId,
            activeDoc,
            createDocument,
            updateDocumentContent,
            deleteDocument,
            toggleExpand,
            updateBlocks,
            togglePinned,
            updateTags,
            searchDocuments,
            toggleLock,
            stickyNotes,
            addStickyNote,
            updateStickyNote,
            deleteStickyNote
        }}>
            {children}
        </DocumentContext.Provider>
    );
};

export const useDocuments = () => useContext(DocumentContext);
