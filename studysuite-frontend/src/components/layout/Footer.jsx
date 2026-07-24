import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="glass border-t border-slate-200/80 dark:border-slate-800/80 mt-auto">
            <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row justify-between items-center">
                    <div className="flex justify-center md:justify-start space-x-2 items-center">
                        <BookOpen className="h-6 w-6 text-primary-600 dark:text-primary-400" />
                        <span className="text-xl font-bold text-slate-900 dark:text-white">StudySuite</span>
                    </div>
                    <p className="mt-8 text-base text-slate-400 md:mt-0 md:order-1">
                        &copy; {new Date().getFullYear()} StudySuite.pk. All rights reserved. Built for Pakistani Students.
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
