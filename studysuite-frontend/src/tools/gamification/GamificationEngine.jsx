import React from 'react';
import PremiumLayout from '../../components/layout/PremiumLayout';
import { useStudyEngine } from '../../context/StudyEngineContext';

const GamificationEngine = () => {
    const { xp, streak, badges } = useStudyEngine();

    return (
        <PremiumLayout>
            <div className="p-8">
                <h1 className="text-3xl font-bold mb-6 text-white">Level Up Your Journey</h1>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-3xl p-6 text-white shadow-xl">
                        <h3 className="text-lg font-bold mb-2">Total XP</h3>
                        <p className="text-4xl font-black">{xp.toLocaleString()}</p>
                    </div>
                    <div className="bg-gradient-to-br from-orange-400 to-rose-500 rounded-3xl p-6 text-white shadow-xl">
                        <h3 className="text-lg font-bold mb-2">Current Streak</h3>
                        <p className="text-4xl font-black">{streak} Days</p>
                    </div>
                    <div className="bg-[#1E293B] border text-center border-slate-700 rounded-3xl p-6 shadow-sm flex flex-col justify-center items-center">
                        <h3 className="text-lg font-bold mb-2 text-white">Badges Unlocked</h3>
                        <p className="text-4xl font-black text-emerald-400">{badges.length}</p>
                    </div>
                </div>
            </div>
        </PremiumLayout>
    );
};

export default GamificationEngine;
