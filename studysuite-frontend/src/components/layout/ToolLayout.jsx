import React from 'react';
import { Sparkles } from 'lucide-react';
import { useLocation } from 'react-router-dom';

const ToolLayout = ({
    title,
    subtitle,
    badge = "StudySuite Utility",
    children,
    maxWidth = "max-w-7xl",
    isPremium = false
}) => {
    const location = useLocation();
    const isInDashboard = location.pathname.startsWith('/tools/');
    const activeIsPremium = isPremium || isInDashboard;

    return (
        <div className={`relative min-h-screen ${activeIsPremium ? '' : 'bg-slate-50 dark:bg-[#0B0F19] py-20'} px-4 sm:px-6 lg:px-8 overflow-hidden font-sans w-full`}>
            {/* Background Decorations */}
            {!activeIsPremium && (
                <>
                    <div className="absolute top-0 -left-4 w-72 h-72 bg-indigo-400/20 dark:bg-indigo-600/10 rounded-full blur-[80px] animate-blob"></div>
                    <div className="absolute top-20 -right-4 w-72 h-72 bg-indigo-400/20 dark:bg-indigo-600/10 rounded-full blur-[80px] animate-blob animate-delay-200"></div>
                    <div className="absolute -bottom-8 left-1/2 w-96 h-96 bg-indigo-400/10 dark:bg-indigo-600/10 rounded-full blur-[100px] animate-blob animate-delay-400"></div>
                </>
            )}

            <div className={`relative z-10 mx-auto ${activeIsPremium ? 'max-w-none' : maxWidth}`}>
                {/* Tool Header */}
                <div className={`text-center mb-10 animate-fade-in-up`}>
                    {badge && (
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass border-indigo-500/20 text-indigo-600 dark:text-indigo-400 text-[10px] font-bold uppercase tracking-widest mb-6 shadow-sm">
                            <Sparkles className="h-3 w-3" />
                            <span>{badge}</span>
                        </div>
                    )}

                    <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-6xl mb-4 font-heading">
                        {title.split(' ').map((word, i) => (
                            <React.Fragment key={i}>
                                {i === title.split(' ').length - 1 ? (
                                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-indigo-400">{word}</span>
                                ) : (
                                    word + ' '
                                )}
                            </React.Fragment>
                        ))}
                    </h1>

                    {subtitle && (
                        <p className="mt-4 text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
                            {subtitle}
                        </p>
                    )}
                </div>

                {/* Tool Content */}
                <div className="animate-fade-in-up animate-delay-200">
                    {children}
                </div>
            </div>
        </div>
    );
};

export default ToolLayout;
