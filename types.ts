
export enum Category {
  JAVASCRIPT = 'JavaScript',
  REACT = 'React',
  ANGULAR = 'Angular',
  HTML = 'HTML',
  CSS = 'CSS'
}

export interface Question {
  id: string;
  category: Category;
  text: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
}

export interface Attempt {
  id: string;
  category: Category;
  score: number;
  total: number;
  date: string;
  incidents: number; // Number of times tab was switched
}

export interface User {
  username: string;
  fullName: string;
  email: string;
  mobile: string;
  designation: string;
  history: Attempt[];
  isAdmin?: boolean;
}

export interface QuizState {
  currentCategory: Category | null;
  questions: Question[];
  currentQuestionIndex: number;
  userAnswers: number[];
  isFinished: boolean;
  score: number;
  incidents: number;
}

export interface AIExplanationResponse {
  summary: string;
  tips: string[];
  furtherReading: string[];
}

export interface AIHiringRecommendation {
  verdict: 'Strongly Recommend' | 'Recommend' | 'Consider' | 'Do Not Recommend';
  technicalScore: number;
  analysis: string;
  interviewFocusArea: string;
}
