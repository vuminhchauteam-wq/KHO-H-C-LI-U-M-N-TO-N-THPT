import type React from 'react';

export interface QuizOption {
  id: string;
  text: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: QuizOption[];
  correctAnswerId: string;
  explanationSteps: string[]; // Updated from explanation to explanationSteps
}

export interface Example {
  id: string;
  problem: string;
  solution: string;
}

export enum Difficulty {
  Easy = 'Nhận biết',
  Medium = 'Thông hiểu',
  Hard = 'Vận dụng',
  VeryHard = 'Vận dụng cao',
}

export interface Exercise {
  id: string;
  problem: string;
  difficulty: Difficulty;
  solution: string[]; // Added for detailed step-by-step solutions
}

export interface Chapter {
  id: string;
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  theory: string[];
  examples: Example[];
  exercises: Exercise[];
  quiz: QuizQuestion[];
}

// New types for Personalized Learning Path
export type Proficiency = 'Trung bình' | 'Khá' | 'Giỏi';
export type ScoreGoal = 8 | 9 | 10;

export interface LearningPath {
  level: Proficiency;
  goal: ScoreGoal;
}
