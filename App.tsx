import React, { useState } from 'react';
import type { Chapter, LearningPath } from './types';
import { mathChapters } from './data/mathData';
import Header from './components/Header';
import ChapterList from './components/ChapterList';
import ChapterDetail from './components/ChapterDetail';
import LearningPathSetup from './components/LearningPathSetup';

const App: React.FC = () => {
  const [selectedChapter, setSelectedChapter] = useState<Chapter | null>(null);
  const [learningPath, setLearningPath] = useState<LearningPath | null>(null);

  const handleSelectChapter = (chapter: Chapter) => {
    setSelectedChapter(chapter);
    window.scrollTo(0, 0);
  };

  const handleGoBack = () => {
    setSelectedChapter(null);
    window.scrollTo(0, 0);
  };
  
  const handleStartPath = (path: LearningPath) => {
    setLearningPath(path);
  }
  
  const handleChangePath = () => {
    setLearningPath(null);
    setSelectedChapter(null);
  }

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-900 text-slate-800 dark:text-slate-200 transition-colors duration-300">
      <Header />
      <main className="container mx-auto p-4 md:p-8">
        {selectedChapter ? (
          <ChapterDetail chapter={selectedChapter} onBack={handleGoBack} learningPath={learningPath} />
        ) : (
          <div>
            {!learningPath ? (
              <LearningPathSetup onStartPath={handleStartPath} />
            ) : (
              <div>
                <div className="text-center mb-12">
                   <div className="inline-block bg-sky-100 dark:bg-sky-900/50 text-sky-800 dark:text-sky-300 rounded-full px-4 py-2 mb-4">
                      Lộ trình của bạn: <strong>{learningPath.level}</strong> - Mục tiêu: <strong>{learningPath.goal}+ điểm</strong>
                      <button onClick={handleChangePath} className="ml-3 text-sm font-semibold hover:underline">Thay đổi</button>
                   </div>
                  <h1 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-sky-500 to-emerald-500">
                    Chinh phục Toán THPT Quốc Gia
                  </h1>
                  <p className="mt-4 text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
                    Nắm vững kiến thức trọng tâm theo sách Kết nối tri thức. Luyện tập với ví dụ, bài tập và câu hỏi trắc nghiệm đa dạng.
                  </p>
                </div>
                <ChapterList chapters={mathChapters} onSelectChapter={handleSelectChapter} />
              </div>
            )}
          </div>
        )}
      </main>
       <footer className="text-center p-4 mt-8 text-slate-500 dark:text-slate-400 border-t border-slate-200 dark:border-slate-800">
        <p>&copy; 2024 Toán Mentor THPT. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default App;
