
import React from 'react';
import { Question } from '../types';

interface QuestionCardProps {
  question: Question;
  selectedOptionIndex: number | null;
  onSelectOption: (index: number) => void;
  currentIndex: number;
  totalQuestions: number;
  timeLeft: number;
}

export const QuestionCard: React.FC<QuestionCardProps> = ({
  question,
  selectedOptionIndex,
  onSelectOption,
  currentIndex,
  totalQuestions,
  timeLeft
}) => {
  return (
    <div className="w-full max-w-2xl mx-auto relative">
      <div className="flex justify-between items-center mb-6">
        <span className="text-blue-400 font-medium tracking-wider uppercase text-xs">
          Question {currentIndex + 1} of {totalQuestions}
        </span>
        
        <div className="flex items-center gap-4">
          <div className={`flex items-center gap-2 px-3 py-1 rounded-full border ${timeLeft <= 3 ? 'bg-red-900/40 border-red-500 text-red-200 animate-pulse' : 'bg-slate-900/40 border-slate-700 text-slate-300'}`}>
            <i className="fas fa-clock text-xs"></i>
            <span className="font-mono text-sm font-bold">{timeLeft}s</span>
          </div>
          <span className="bg-blue-900/40 text-blue-300 px-2 py-1 rounded text-xs border border-blue-500/30">
            {question.category}
          </span>
        </div>
      </div>

      <h2 className="text-xl md:text-2xl font-bold mb-8 leading-tight">
        {question.text}
      </h2>

      <div className="space-y-4">
        {question.options.map((option, index) => {
          const isSelected = selectedOptionIndex === index;
          
          return (
            <button
              key={index}
              onClick={() => onSelectOption(index)}
              className={`w-full text-left p-4 rounded-xl border-2 transition-all duration-200 flex items-center group
                ${isSelected 
                  ? 'border-blue-500 bg-blue-900/20 text-white ring-1 ring-blue-500' 
                  : 'border-slate-700 bg-slate-800/50 hover:border-slate-500 text-slate-300 hover:bg-slate-800'
                }`}
            >
              <div className={`w-8 h-8 rounded-full flex items-center justify-center mr-4 font-bold border
                ${isSelected 
                  ? 'bg-blue-600 border-blue-400 text-white' 
                  : 'bg-slate-700 border-slate-600 text-slate-400 group-hover:border-slate-400'
                }`}>
                {String.fromCharCode(65 + index)}
              </div>
              <span className="text-lg">{option}</span>
            </button>
          );
        })}
      </div>
      
      {/* Bottom Progress Timer Bar */}
      <div className="mt-8 h-1 w-full bg-slate-800 rounded-full overflow-hidden">
        <div 
          className={`h-full transition-all duration-1000 linear ${timeLeft <= 3 ? 'bg-red-500' : 'bg-blue-500'}`}
          style={{ width: `${(timeLeft / 10) * 100}%` }}
        />
      </div>
    </div>
  );
};
