import React from 'react';
import { Difficulty } from '../../types';

interface BadgeProps {
  difficulty: Difficulty;
}

const difficultyMap: Record<Difficulty, string> = {
  [Difficulty.Easy]: 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300',
  [Difficulty.Medium]: 'bg-sky-100 text-sky-800 dark:bg-sky-900/50 dark:text-sky-300',
  [Difficulty.Hard]: 'bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-300',
  [Difficulty.VeryHard]: 'bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-300',
};


const Badge: React.FC<BadgeProps> = ({ difficulty }) => {
  return (
    <span className={`mt-2 inline-block px-2.5 py-0.5 text-xs font-medium rounded-full ${difficultyMap[difficulty]}`}>
        {difficulty}
    </span>
  );
};

export default Badge;
