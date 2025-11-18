
import React, { useState } from 'react';
import { ChevronDownIcon } from '../icons';

interface AccordionProps {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
  icon?: React.ComponentType<{ className?: string }>;
  titleClassName?: string;
}

const Accordion: React.FC<AccordionProps> = ({ title, children, defaultOpen = false, icon: Icon, titleClassName }) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="border border-slate-200 dark:border-slate-700 rounded-xl overflow-hidden bg-white dark:bg-slate-800 shadow-md">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex justify-between items-center p-5 text-left font-semibold text-lg text-slate-800 dark:text-slate-100"
      >
        <div className="flex items-center space-x-3">
          {Icon && <Icon className="w-6 h-6 text-sky-500" />}
          <span className={titleClassName}>{title}</span>
        </div>
        <ChevronDownIcon className={`w-6 h-6 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      {isOpen && (
        <div className="p-5 border-t border-slate-200 dark:border-slate-700">
          {children}
        </div>
      )}
    </div>
  );
};

export default Accordion;
