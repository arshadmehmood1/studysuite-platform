import React, { useState } from 'react';
import { FileText, Copy, CheckCircle2, Sparkles, Wand2, ArrowRight, Layout, MessageSquare } from 'lucide-react';
import ToolLayout from '../../components/layout/ToolLayout';

const CoverLetterGenerator = () => {
    const [formData, setFormData] = useState({
        jobTitle: '',
        companyName: '',
        hiringManager: '',
        recipientName: '',
        keySkills: '',
        experienceYears: '',
        tone: 'professional' // professional, enthusiastic, confident
    });

    const [generatedLetter, setGeneratedLetter] = useState('');
    const [copied, setCopied] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const generateLetter = () => {
        const { jobTitle, companyName, recipientName, keySkills, experienceYears, tone } = formData;
        const greeting = recipientName ? `Dear ${recipientName},` : `Dear Hiring Manager,`;

        let intro = '';
        let body = '';
        let conclusion = '';

        if (tone === 'enthusiastic') {
            intro = `I am absolutely thrilled to apply for the ${jobTitle || '[Job Title]'} position at ${companyName || '[Company Name]'}. I have been following your team's innovative work and would be honored to contribute my skills.`;
            body = `With ${experienceYears || '[X]'} years of experience in the field, I have developed a strong foundation in ${keySkills || '[Skill 1, Skill 2]'}. I am highly motivated by challenges and thrive in collaborative environments where I can learn and make an immediate impact.`;
            conclusion = `I would welcome the opportunity to discuss how my passion and background align with the goals of ${companyName || '[Company Name]'}. Thank you for considering my application.`;
        } else if (tone === 'confident') {
            intro = `Please accept my application for the ${jobTitle || '[Job Title]'} role at ${companyName || '[Company Name]'}. My track record of driving results makes me a strong fit for this opportunity.`;
            body = `Over the past ${experienceYears || '[X]'} years, I have successfully leveraged my expertise in ${keySkills || '[Skill 1, Skill 2]'} to deliver measurable outcomes. I am confident in my ability to step into this role and immediately begin contributing to your team's objectives.`;
            conclusion = `I look forward to detailing how my strategic approach will benefit ${companyName || '[Company Name]'}. Thank you for your time.`;
        } else {
            intro = `I am writing to express my strong interest in the ${jobTitle || '[Job Title]'} position at ${companyName || '[Company Name]'}, as advertised.`;
            body = `During my ${experienceYears || '[X]'} years in the industry, I have cultivated specialized expertise in ${keySkills || '[Skill 1, Skill 2]'}. My professional background reflects a consistent dedication to high-quality work and effective problem-solving, which I aim to bring to your organization.`;
            conclusion = `I would appreciate the chance to further discuss my qualifications in an interview. Thank you for your review and consideration of my candidacy.`;
        }

        const template = `${greeting}\n\n${intro}\n\n${body}\n\n${conclusion}\n\nSincerely,\n[Your Name]`;
        setGeneratedLetter(template);
    };

    const handleCopy = () => {
        navigator.clipboard.writeText(generatedLetter);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <ToolLayout
            title="Strategic Narrative Engine"
            subtitle="Draft high-impact cover letters tailored to your target role. Leverage professional psychographics for maximum recruiter engagement."
            badge="Career Suite"
        >
            <div className="max-w-6xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">

                    {/* Persona & Context Form */}
                    <div className="space-y-6">
                        <div className="glass-card rounded-[3rem] p-8 lg:p-12 border-indigo-500/10">
                            <div className="flex items-center gap-3 mb-10">
                                <Wand2 className="h-6 w-6 text-indigo-500" />
                                <h3 className="text-xl font-black text-slate-900 dark:text-white uppercase tracking-tighter">Letter Blueprint</h3>
                            </div>

                            <div className="space-y-8">
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Target Position</label>
                                        <input
                                            type="text"
                                            name="jobTitle"
                                            className="w-full bg-slate-50 dark:bg-slate-800/50 rounded-2xl border-0 py-4 px-6 text-slate-900 dark:text-white font-bold focus:ring-2 focus:ring-indigo-500/50"
                                            placeholder="e.g. Senior Strategist"
                                            value={formData.jobTitle}
                                            onChange={handleChange}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Target Company</label>
                                        <input
                                            type="text"
                                            name="companyName"
                                            className="w-full bg-slate-50 dark:bg-slate-800/50 rounded-2xl border-0 py-4 px-6 text-slate-900 dark:text-white font-bold focus:ring-2 focus:ring-indigo-500/50"
                                            placeholder="e.g. Global Tech Hub"
                                            value={formData.companyName}
                                            onChange={handleChange}
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Hiring Persona (Optional)</label>
                                    <input
                                        type="text"
                                        name="recipientName"
                                        className="w-full bg-slate-50 dark:bg-slate-800/50 rounded-2xl border-0 py-4 px-6 text-slate-900 dark:text-white font-bold focus:ring-2 focus:ring-indigo-500/50"
                                        placeholder="e.g. Dr. Arshad Mehmood"
                                        value={formData.recipientName}
                                        onChange={handleChange}
                                    />
                                </div>

                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Core Competencies</label>
                                    <input
                                        type="text"
                                        name="keySkills"
                                        className="w-full bg-slate-50 dark:bg-slate-800/50 rounded-2xl border-0 py-4 px-6 text-slate-900 dark:text-white font-bold focus:ring-2 focus:ring-indigo-500/50"
                                        placeholder="React, Growth Strategist, Team Lead"
                                        value={formData.keySkills}
                                        onChange={handleChange}
                                    />
                                </div>

                                <div className="grid grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Domain Tenure</label>
                                        <input
                                            type="number"
                                            name="experienceYears"
                                            className="w-full bg-slate-50 dark:bg-slate-800/50 rounded-2xl border-0 py-4 px-6 text-slate-900 dark:text-white font-bold focus:ring-2 focus:ring-indigo-500/50"
                                            placeholder="Years"
                                            value={formData.experienceYears}
                                            onChange={handleChange}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Engagement Tone</label>
                                        <select
                                            name="tone"
                                            className="w-full bg-slate-50 dark:bg-slate-800/50 rounded-2xl border-0 py-4 px-6 text-slate-900 dark:text-white font-bold focus:ring-2 focus:ring-indigo-500/50"
                                            value={formData.tone}
                                            onChange={handleChange}
                                        >
                                            <option value="professional">Professional</option>
                                            <option value="enthusiastic">Enthusiastic</option>
                                            <option value="confident">Confident</option>
                                        </select>
                                    </div>
                                </div>

                                <button
                                    onClick={generateLetter}
                                    className="w-full flex items-center justify-center gap-3 py-6 rounded-2xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-black uppercase tracking-[0.2em] hover:scale-105 active:scale-95 transition-all shadow-xl shadow-indigo-500/10 group"
                                >
                                    Synthesize Narrative <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Output & Feedback Pane */}
                    <div className="space-y-6">
                        <div className="glass-card rounded-[3rem] overflow-hidden flex flex-col h-full border-indigo-500/10 min-h-[600px] lg:min-h-0">
                            <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-slate-50/50 dark:bg-slate-900/50">
                                <div className="flex items-center gap-3">
                                    <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></div>
                                    <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-400">Generated Draft</h3>
                                </div>
                                <button
                                    onClick={handleCopy}
                                    disabled={!generatedLetter}
                                    className={`flex items-center gap-2 px-6 py-2 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${copied
                                            ? 'bg-emerald-500 text-white'
                                            : 'bg-indigo-600 text-white hover:scale-105 active:scale-95 shadow-lg shadow-indigo-500/20 disabled:opacity-30'
                                        }`}
                                >
                                    {copied ? <CheckCircle2 className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                                    {copied ? 'Copied' : 'Copy'}
                                </button>
                            </div>

                            <div className="p-10 lg:p-14 flex-1 font-serif text-lg text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-wrap overflow-y-auto selection:bg-indigo-500/20">
                                {generatedLetter ? (
                                    generatedLetter
                                ) : (
                                    <div className="h-full flex flex-col items-center justify-center text-center opacity-40">
                                        <Layout className="h-16 w-16 mb-6 text-slate-300" />
                                        <p className="text-sm font-black uppercase tracking-widest text-slate-400">Draft Pending Configuration</p>
                                        <p className="text-xs font-bold text-slate-400 mt-2 max-w-[200px]">Define your career context in the blueprint to generate a targeted narrative.</p>
                                    </div>
                                )}
                            </div>

                            {generatedLetter && (
                                <div className="p-4 bg-emerald-50/50 dark:bg-emerald-900/20 border-t border-emerald-100 dark:border-emerald-800/50 text-center">
                                    <p className="text-[10px] font-black text-emerald-600 uppercase tracking-widest flex items-center justify-center gap-2">
                                        <Sparkles className="h-3 w-3" /> Narrative Contextually Optimized
                                    </p>
                                </div>
                            )}
                        </div>
                    </div>

                </div>
            </div>
        </ToolLayout>
    );
};

export default CoverLetterGenerator;
