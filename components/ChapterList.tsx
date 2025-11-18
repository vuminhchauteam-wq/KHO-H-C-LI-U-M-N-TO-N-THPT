
import React from 'react';
import type { Chapter } from '../types';
import Card from './ui/Card';

interface ChapterListProps {
  chapters: Chapter[];
  onSelectChapter: (chapter: Chapter) => void;
}

const ChapterList: React.FC<ChapterListProps> = ({ chapters, onSelectChapter }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {chapters.map((chapter) => (
        <Card
          key={chapter.id}
          onClick={() => onSelectChapter(chapter)}
          className="cursor-pointer group hover:border-sky-500 dark:hover:border-sky-500 transition-all duration-300 transform hover:-translate-y-1"
        >
            <div className="flex items-start space-x-4">
                <div className="bg-sky-100 dark:bg-sky-900/50 p-3 rounded-lg">
                    <chapter.icon className="h-8 w-8 text-sky-500" />
                </div>
                <div>
                    <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100 group-hover:text-sky-600 dark:group-hover:text-sky-400">
                        {chapter.title}
                    </h2>
                    <p className="mt-2 text-slate-600 dark:text-slate-400">
                        {chapter.description}
                    </p>
                </div>
            </div>
        </Card>
      ))}
    </div>
  );
};

export default ChapterList;
