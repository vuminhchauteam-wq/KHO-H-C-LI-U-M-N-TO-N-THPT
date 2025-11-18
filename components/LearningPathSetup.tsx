import React, { useState } from 'react';
import type { LearningPath, Proficiency, ScoreGoal } from '../types';
import Card from './ui/Card';
import { TargetIcon } from './icons';

interface LearningPathSetupProps {
    onStartPath: (path: LearningPath) => void;
}

const levels: Proficiency[] = ['Trung bình', 'Khá', 'Giỏi'];
const goals: ScoreGoal[] = [8, 9, 10];

const LearningPathSetup: React.FC<LearningPathSetupProps> = ({ onStartPath }) => {
    const [level, setLevel] = useState<Proficiency>('Trung bình');
    const [goal, setGoal] = useState<ScoreGoal>(8);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onStartPath({ level, goal });
    }

    return (
        <Card className="max-w-2xl mx-auto">
            <div className="text-center">
                <TargetIcon className="h-16 w-16 text-sky-500 mx-auto mb-4" />
                <h1 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-slate-100">
                    Xây dựng Lộ trình học tập
                </h1>
                <p className="mt-2 text-slate-600 dark:text-slate-400">
                    Hãy cho chúng tôi biết trình độ và mục tiêu của bạn để nhận được lộ trình ôn tập phù hợp nhất.
                </p>
            </div>

            <form onSubmit={handleSubmit} className="mt-8 space-y-6">
                <div>
                    <label className="block text-lg font-semibold text-slate-700 dark:text-slate-300 mb-3">
                        1. Trình độ hiện tại của bạn?
                    </label>
                    <div className="grid grid-cols-3 gap-3">
                        {levels.map(l => (
                            <button
                                type="button"
                                key={l}
                                onClick={() => setLevel(l)}
                                className={`p-4 border-2 rounded-lg font-semibold transition-all duration-200 ${level === l ? 'border-sky-500 bg-sky-50 dark:bg-sky-900/50 text-sky-600 dark:text-sky-300' : 'border-slate-300 dark:border-slate-600 hover:border-sky-400'}`}
                            >
                                {l}
                            </button>
                        ))}
                    </div>
                </div>

                <div>
                    <label className="block text-lg font-semibold text-slate-700 dark:text-slate-300 mb-3">
                        2. Mục tiêu điểm số của bạn?
                    </label>
                    <div className="grid grid-cols-3 gap-3">
                        {goals.map(g => (
                            <button
                                type="button"
                                key={g}
                                onClick={() => setGoal(g)}
                                className={`p-4 border-2 rounded-lg font-semibold transition-all duration-200 ${goal === g ? 'border-sky-500 bg-sky-50 dark:bg-sky-900/50 text-sky-600 dark:text-sky-300' : 'border-slate-300 dark:border-slate-600 hover:border-sky-400'}`}
                            >
                                {g}+ điểm
                            </button>
                        ))}
                    </div>
                </div>

                <button
                    type="submit"
                    className="w-full bg-sky-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-sky-700 transition-colors text-lg"
                >
                    Bắt đầu ôn tập
                </button>
            </form>
        </Card>
    );
};

export default LearningPathSetup;
