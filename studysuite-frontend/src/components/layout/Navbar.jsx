import React from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, BookOpen } from 'lucide-react';

const Navbar = () => {
    const [isOpen, setIsOpen] = React.useState(false);

    return (
        <nav className="sticky top-0 z-50 glass border-b border-slate-200/80 dark:border-slate-800/80 transition-all duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16">
                    <div className="flex">
                        <Link to="/" className="flex-shrink-0 flex items-center">
                            <BookOpen className="h-8 w-8 text-primary-600 dark:text-primary-400" />
                            <span className="ml-2 text-xl font-bold text-slate-900 dark:text-white">
                                StudySuite
                            </span>
                        </Link>
                    </div>

                    <div className="hidden sm:ml-6 sm:flex sm:items-center space-x-8">
                        <Link to="/tools/pdf" className="text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white px-3 py-2 text-sm font-medium transition-colors">PDF Tools</Link>
                        <Link to="/tools/calculators" className="text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white px-3 py-2 text-sm font-medium transition-colors">Calculators</Link>
                        <Link to="/tools/productivity" className="text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white px-3 py-2 text-sm font-medium transition-colors">Productivity</Link>

                        <Link to="/premium" className="bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-md font-medium text-sm transition-colors flex items-center justify-center">
                            Premium
                        </Link>
                    </div>

                    <div className="-mr-2 flex items-center sm:hidden">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="inline-flex items-center justify-center p-2 rounded-md text-slate-400 hover:text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 dark:hover:text-white focus:outline-none focus:ring-2 focus:ring-inset focus:ring-primary-500"
                        >
                            {isOpen ? <X className="block h-6 w-6" /> : <Menu className="block h-6 w-6" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile menu */}
            {isOpen && (
                <div className="sm:hidden">
                    <div className="pt-2 pb-3 space-y-1">
                        <Link to="/tools/pdf" className="block px-3 py-2 text-base font-medium text-slate-700 hover:text-slate-900 hover:bg-slate-50 dark:text-slate-300 dark:hover:text-white dark:hover:bg-slate-800">PDF Tools</Link>
                        <Link to="/tools/calculators" className="block px-3 py-2 text-base font-medium text-slate-700 hover:text-slate-900 hover:bg-slate-50 dark:text-slate-300 dark:hover:text-white dark:hover:bg-slate-800">Calculators</Link>
                        <Link to="/tools/productivity" className="block px-3 py-2 text-base font-medium text-slate-700 hover:text-slate-900 hover:bg-slate-50 dark:text-slate-300 dark:hover:text-white dark:hover:bg-slate-800">Productivity</Link>
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
