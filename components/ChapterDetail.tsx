import React, { useState, useMemo } from 'react';
import type { Chapter, QuizQuestion, LearningPath, Difficulty } from '../types';
import { Difficulty as DifficultyEnum } from '../types';
import Card from './ui/Card';
import Accordion from './ui/Accordion';
import ProgressBar from './ui/ProgressBar';
import Badge from './ui/Badge';
import { ArrowLeftIcon, LightBulbIcon, PencilIcon, QuestionMarkCircleIcon } from './icons';

interface ChapterDetailProps {
  chapter: Chapter;
  onBack: () => void;
  learningPath: LearningPath | null;
}

// FIX: Changed component signature to use React.FC to correctly handle the `key` prop in maps.
const TextWithBold: React.FC<{ text: string }> = ({ text }) => {
    const parts = text.split('**');
    return (
        <p className="mb-3 leading-relaxed text-slate-600 dark:text-slate-400">
            {parts.map((part, index) =>
                index % 2 === 1 ? <strong key={index} className="font-semibold text-slate-800 dark:text-slate-200">{part}</strong> : part
            )}
        </p>
    );
};

const QuizSection: React.FC<{ questions: QuizQuestion[] }> = ({ questions }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, string>>({});
  const [showResults, setShowResults] = useState(false);

  const handleAnswerSelect = (questionId: string, optionId: string) => {
    if (showResults) return;
    setSelectedAnswers(prev => ({ ...prev, [questionId]: optionId }));
  };

  const handleSubmit = () => {
    setShowResults(true);
  };

  const handleReset = () => {
    setSelectedAnswers({});
    setShowResults(false);
    setCurrentQuestionIndex(0);
  }

  const score = Object.entries(selectedAnswers).reduce((acc, [qId, oId]) => {
    const question = questions.find(q => q.id === qId);
    if (question && question.correctAnswerId === oId) {
      return acc + 1;
    }
    return acc;
  }, 0);

  if (showResults) {
    return (
       <Card>
        <h3 className="text-2xl font-bold mb-4 text-center">Kết quả</h3>
        <div className="flex flex-col items-center mb-6">
          <p className="text-lg">Bạn đã trả lời đúng <span className="font-bold text-2xl text-green-500">{score}</span> / <span className="font-bold text-2xl">{questions.length}</span> câu.</p>
          <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-4 mt-4">
             <div className="bg-green-500 h-4 rounded-full" style={{ width: `${(score / questions.length) * 100}%` }}></div>
          </div>
        </div>
        <div className="space-y-4">
          {questions.map(q => {
             const userAnswerId = selectedAnswers[q.id];
             const isCorrect = userAnswerId === q.correctAnswerId;
             return (
              <div key={q.id} className="p-4 border rounded-lg bg-slate-50 dark:bg-slate-800/50 border-slate-200 dark:border-slate-700">
                <p className="font-semibold">{q.question}</p>
                <p className={`mt-2 ${isCorrect ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                  {isCorrect ? 'Chính xác!' : `Sai rồi. Đáp án đúng là: ${q.options.find(o => o.id === q.correctAnswerId)?.text}`}
                </p>
                <Accordion title="Xem giải thích chi tiết" titleClassName="text-sm text-sky-600 dark:text-sky-400">
                    <ol className="text-sm text-slate-600 dark:text-slate-400 mt-2 space-y-2 list-decimal list-inside">
                        {q.explanationSteps.map((step, index) => <li key={index}>{step}</li>)}
                    </ol>
                </Accordion>
              </div>
             )
          })}
        </div>
        <button onClick={handleReset} className="mt-6 w-full bg-sky-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-sky-700 transition-colors">Làm lại</button>
      </Card>
    );
  }

  const currentQuestion = questions[currentQuestionIndex];

  return (
    <Card>
      <ProgressBar current={currentQuestionIndex + 1} total={questions.length} />
      <div className="mt-6">
        <h4 className="text-lg font-semibold mb-4">{currentQuestion.question}</h4>
        <div className="space-y-3">
          {currentQuestion.options.map(option => (
            <button
              key={option.id}
              onClick={() => handleAnswerSelect(currentQuestion.id, option.id)}
              className={`w-full text-left p-3 border-2 rounded-lg transition-all ${selectedAnswers[currentQuestion.id] === option.id ? 'border-sky-500 bg-sky-50 dark:bg-sky-900/50' : 'border-slate-300 dark:border-slate-600 hover:bg-slate-100 dark:hover:bg-slate-800'}`}
            >
              {option.text}
            </button>
          ))}
        </div>
        <div className="flex justify-between mt-6">
            <button 
                onClick={() => setCurrentQuestionIndex(i => Math.max(0, i-1))}
                disabled={currentQuestionIndex === 0}
                className="bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-200 font-bold py-2 px-4 rounded-lg hover:bg-slate-300 dark:hover:bg-slate-600 disabled:opacity-50 transition-colors"
            >
                Câu trước
            </button>
            {currentQuestionIndex === questions.length - 1 ? (
                 <button 
                    onClick={handleSubmit}
                    disabled={!selectedAnswers[currentQuestion.id]}
                    className="bg-green-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-green-700 disabled:opacity-50 transition-colors"
                >
                    Nộp bài
                </button>
            ) : (
                <button 
                    onClick={() => setCurrentQuestionIndex(i => Math.min(questions.length - 1, i+1))}
                    disabled={!selectedAnswers[currentQuestion.id]}
                    className="bg-sky-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-sky-700 disabled:opacity-50 transition-colors"
                >
                    Câu tiếp theo
                </button>
            )}
        </div>
      </div>
    </Card>
  );
};

const getInitialDifficultyFilter = (path: LearningPath | null): Set<Difficulty> => {
    if (!path) return new Set(Object.values(DifficultyEnum));

    const { level, goal } = path;
    const filter = new Set<Difficulty>();
    filter.add(DifficultyEnum.Easy);
    filter.add(DifficultyEnum.Medium);

    if ((level === 'Trung bình' && goal >= 9) || level === 'Khá' || level === 'Giỏi') {
        filter.add(DifficultyEnum.Hard);
    }
    if (((level === 'Khá' && goal >= 9) || level === 'Giỏi')) {
        filter.add(DifficultyEnum.VeryHard);
    }
    return filter;
};

const ChapterDetail: React.FC<ChapterDetailProps> = ({ chapter, onBack, learningPath }) => {
  const [difficultyFilter, setDifficultyFilter] = useState<Set<Difficulty>>(() => getInitialDifficultyFilter(learningPath));

  const handleFilterChange = (difficulty: Difficulty) => {
    setDifficultyFilter(prev => {
        const newSet = new Set(prev);
        if (newSet.has(difficulty)) {
            newSet.delete(difficulty);
        } else {
            newSet.add(difficulty);
        }
        return newSet;
    });
  };

  const filteredExercises = useMemo(() => {
    return chapter.exercises.filter(ex => difficultyFilter.has(ex.difficulty));
  }, [chapter.exercises, difficultyFilter]);

  return (
    <div>
      <button onClick={onBack} className="flex items-center space-x-2 text-sky-600 dark:text-sky-400 font-semibold mb-6 hover:underline">
        <ArrowLeftIcon className="w-5 h-5" />
        <span>Quay lại danh sách chương</span>
      </button>

      <div className="text-center mb-10">
        <chapter.icon className="h-16 w-16 text-sky-500 mx-auto mb-4" />
        <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-slate-100">{chapter.title}</h1>
        <p className="mt-2 text-slate-600 dark:text-slate-400">{chapter.description}</p>
      </div>
      
      <div className="space-y-8">
        <Accordion title="Tổng hợp lý thuyết" icon={LightBulbIcon} defaultOpen>
          {chapter.theory.map((paragraph, index) => <TextWithBold key={index} text={paragraph} />)}
        </Accordion>
        
        <Accordion title="Ví dụ minh họa" icon={PencilIcon} defaultOpen>
           <div className="space-y-6">
            {chapter.examples.map((example, index) => (
                <div key={example.id} className="p-4 border-l-4 border-sky-500 bg-slate-100 dark:bg-slate-800/50 rounded-r-lg">
                    <p className="font-semibold text-slate-800 dark:text-slate-200">Ví dụ {index + 1}: {example.problem}</p>
                    <p className="mt-2 text-green-700 dark:text-green-400">
                        <span className="font-bold">Lời giải:</span> {example.solution}
                    </p>
                </div>
            ))}
           </div>
        </Accordion>

        <Accordion title="Bài tập vận dụng" icon={PencilIcon} defaultOpen>
            <div className="p-4 bg-slate-100 dark:bg-slate-800/50 rounded-lg mb-4">
                <p className="font-semibold mb-2">Lọc bài tập theo độ khó:</p>
                <div className="flex flex-wrap gap-2">
                    {Object.values(DifficultyEnum).map(diff => (
                        <label key={diff} className="flex items-center space-x-2 cursor-pointer">
                            <input
                                type="checkbox"
                                checked={difficultyFilter.has(diff)}
                                onChange={() => handleFilterChange(diff)}
                                className="h-4 w-4 rounded border-gray-300 text-sky-600 focus:ring-sky-500"
                            />
                            <span>{diff}</span>
                        </label>
                    ))}
                </div>
                 <p className="text-xs text-slate-500 mt-2">Lộ trình của bạn đã đề xuất bộ lọc này. Bạn có thể tùy chỉnh để luyện tập thêm.</p>
            </div>
            <div className="space-y-4">
            {filteredExercises.length > 0 ? filteredExercises.map((exercise, index) => (
                <div key={exercise.id} className="p-4 bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700">
                    <div className="flex items-start space-x-4">
                       <span className="font-bold text-sky-500 mt-1">Bài {index + 1}:</span>
                       <div className="flex-1">
                           <p className="text-slate-700 dark:text-slate-300">{exercise.problem}</p>
                           <Badge difficulty={exercise.difficulty} />
                       </div>
                    </div>
                    <div className="mt-3">
                        <Accordion title="Xem lời giải chi tiết" titleClassName="text-sm">
                             <ol className="text-sm text-slate-600 dark:text-slate-400 mt-2 space-y-2 list-inside">
                                {exercise.solution.map((step, i) => <li key={i}>{step}</li>)}
                            </ol>
                        </Accordion>
                    </div>
                </div>
            )) : <p className="text-center text-slate-500">Không có bài tập nào phù hợp với bộ lọc hiện tại.</p>}
            </div>
        </Accordion>

        <Accordion title="Trắc nghiệm củng cố" icon={QuestionMarkCircleIcon}>
          <QuizSection questions={chapter.quiz} />
        </Accordion>

      </div>
    </div>
  );
};

export default ChapterDetail;
