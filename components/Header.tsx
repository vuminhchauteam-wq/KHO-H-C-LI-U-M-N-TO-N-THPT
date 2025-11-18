
import React from 'react';
import { BookOpenIcon } from './icons';

const Header: React.FC = () => {
  return (
    <header className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm sticky top-0 z-50 shadow-sm border-b border-slate-200 dark:border-slate-800">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-3">
             <BookOpenIcon className="h-8 w-8 text-sky-500" />
            <span className="text-xl font-bold text-slate-800 dark:text-slate-100">
              Toán Mentor THPT
            </span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
