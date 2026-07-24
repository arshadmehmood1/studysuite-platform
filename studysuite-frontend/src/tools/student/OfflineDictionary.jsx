import React, { useState } from 'react';
import ToolLayout from '../../components/layout/ToolLayout';
import { Search, Book, GraduationCap, ChevronRight } from 'lucide-react';

const DICTIONARY_DATA = [
    { word: 'Pragmatic', def: 'Dealing with things sensibly and realistically in a way that is based on practical rather than theoretical considerations.' },
    { word: 'Epistemology', def: 'The theory of knowledge, especially with regard to its methods, validity, and scope.' },
    { word: 'Cognitive', def: 'Relating to the mental action or process of acquiring knowledge and understanding through thought, experience, and the senses.' },
    { word: 'Methodology', def: 'A system of methods used in a particular area of study or activity.' },
    { word: 'Abstract', def: 'Existing in thought or as an idea but not having a physical or concrete existence.' },
    { word: 'Syllabus', def: 'An outline of the subjects in a course of study or teaching.' },
    { word: 'Pedagogy', def: 'The method and practice of teaching, especially as an academic subject or theoretical concept.' },
    { word: 'Hypothesis', def: 'A proposed explanation made on the basis of limited evidence as a starting point for further investigation.' }
];

export default function OfflineDictionary() {
    const [query, setQuery] = useState('');
    
    const results = query 
        ? DICTIONARY_DATA.filter(d => d.word.toLowerCase().includes(query.toLowerCase()))
        : DICTIONARY_DATA;

    return (
        <ToolLayout
            title="Academic Lexicon"
            subtitle="An offline-first dictionary for high-level academic terminology."
        >
            <div className="max-w-4xl mx-auto pb-40">
                <div className="bg-[#1E293B] rounded-[3rem] p-10 border border-slate-700">
                    <div className="relative mb-12">
                        <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-500" size={24} />
                        <input 
                            value={query}
                            onChange={e => setQuery(e.target.value)}
                            placeholder="Search academic terms..." 
                            className="w-full bg-slate-800 border-0 rounded-[2rem] py-6 pl-16 pr-8 text-xl font-bold ring-1 ring-slate-600 focus:ring-4 focus:ring-indigo-500/20 outline-none transition-all text-white placeholder:text-slate-500"
                        />
                    </div>

                    <div className="space-y-6">
                        {results.length > 0 ? results.map(item => (
                            <div key={item.word} className="p-8 bg-slate-800/50 rounded-[2.5rem] border border-slate-700 group hover:bg-indigo-500/10 hover:border-indigo-500/30 transition-all">
                                <div className="flex items-center gap-3 mb-3">
                                    <Book size={18} className="text-indigo-400" />
                                    <h3 className="text-2xl font-black text-white tracking-tight">{item.word}</h3>
                                </div>
                                <p className="text-sm font-medium text-slate-400 leading-relaxed pl-7">
                                    {item.def}
                                </p>
                            </div>
                        )) : (
                            <div className="py-20 text-center flex flex-col items-center">
                                <GraduationCap size={48} className="text-slate-600 mb-4" />
                                <p className="text-slate-500 font-bold uppercase tracking-widest text-xs">No local match found</p>
                            </div>
                        )}
                    </div>
                </div>

                <div className="mt-8 flex justify-center">
                    <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">SECURE OFFLINE DATABASE &bull; V.1.0</p>
                </div>
            </div>
        </ToolLayout>
    );
}
