
import React, { useEffect, useState } from 'react';
import { Category, Question, AIExplanationResponse } from '../types';
import { Button } from './Button';
import { getAIAnalysis } from '../services/geminiService';

interface ResultSummaryProps {
  category: Category;
  score: number;
  total: number;
  userAnswers: number[];
  questions: Question[];
  onRestart: () => void;
  onSwitchTrack: () => void;
}

export const ResultSummary: React.FC<ResultSummaryProps> = ({
  category,
  score,
  total,
  userAnswers,
  questions,
  onRestart,
  onSwitchTrack
}) => {
  const [aiAnalysis, setAiAnalysis] = useState<AIExplanationResponse | null>(null);
  const [loading, setLoading] = useState(true);

  const percentage = Math.round((score / total) * 100);
  
  useEffect(() => {
    const fetchAnalysis = async () => {
      const mistakes = questions
        .map((q, i) => ({ 
          question: q.text, 
          userAnswer: q.options[userAnswers[i]], 
          correctAnswer: q.options[q.correctAnswerIndex],
          explanation: q.explanation,
          isCorrect: userAnswers[i] === q.correctAnswerIndex 
        }))
        .filter(m => !m.isCorrect)
        .slice(0, 5);

      const analysis = await getAIAnalysis(category, score, total, mistakes as any);
      setAiAnalysis(analysis);
      setLoading(false);
    };

    fetchAnalysis();
  }, [category, score, total, questions, userAnswers]);

  const getScoreColor = () => {
    if (percentage >= 80) return 'text-emerald-400';
    if (percentage >= 50) return 'text-yellow-400';
    return 'text-red-400';
  };

  return (
    <div className="w-full max-w-4xl mx-auto p-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="glass-panel rounded-3xl p-8 md:p-12 mb-8 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 opacity-10">
            <i className="fas fa-trophy text-9xl"></i>
        </div>
        
        <div className="text-center mb-10">
          <h1 className="text-4xl md:text-5xl font-black mb-4">Quiz Complete!</h1>
          <div className={`text-6xl md:text-7xl font-bold mb-4 ${getScoreColor()}`}>
            {score} <span className="text-2xl text-slate-500 font-normal">/ {total}</span>
          </div>
          <p className="text-xl text-slate-400">
            You scored {percentage}% in <span className="text-blue-400 font-bold">{category}</span>
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-6">
            <h3 className="text-2xl font-bold flex items-center text-blue-300">
                <i className="fas fa-chart-line mr-3"></i> Performance Analysis
            </h3>
            
            {loading ? (
              <div className="flex flex-col items-center justify-center p-8 bg-slate-800/30 rounded-2xl animate-pulse border border-slate-700/50">
                <i className="fas fa-robot text-3xl text-blue-500 mb-4 animate-bounce"></i>
                <p className="text-slate-400 text-center text-sm">AI is generating your mentor feedback...</p>
              </div>
            ) : aiAnalysis && (
              <div className="space-y-6 bg-slate-800/30 p-6 rounded-2xl border border-slate-700 animate-in fade-in duration-300">
                <div>
                  <h4 className="font-bold text-white mb-2 uppercase text-xs tracking-widest text-slate-500">AI Mentor's Summary</h4>
                  <p className="text-slate-300 leading-relaxed text-sm">{aiAnalysis.summary}</p>
                </div>
                
                <div>
                  <h4 className="font-bold text-white mb-3 uppercase text-xs tracking-widest text-slate-500">Key Tips</h4>
                  <ul className="space-y-2">
                    {aiAnalysis.tips.map((tip, i) => (
                      <li key={i} className="flex items-start text-slate-300 text-sm">
                        <span className="text-emerald-500 mr-2 mt-0.5"><i className="fas fa-check-circle"></i></span>
                        {tip}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>

          <div className="space-y-6">
            <h3 className="text-2xl font-bold flex items-center text-purple-300">
                <i className="fas fa-graduation-cap mr-3"></i> Next Steps
            </h3>
            
            <div className="bg-slate-800/30 p-6 rounded-2xl border border-slate-700">
                {aiAnalysis?.furtherReading && aiAnalysis.furtherReading.length > 0 && (
                    <div className="mb-6">
                        <h4 className="font-bold text-white mb-3 uppercase text-xs tracking-widest text-slate-500">Further Reading</h4>
                        <div className="flex flex-wrap gap-2">
                            {aiAnalysis.furtherReading.map((topic, i) => (
                                <span key={i} className="bg-purple-900/30 text-purple-300 px-3 py-1 rounded-full text-xs border border-purple-500/30">
                                    {topic}
                                </span>
                            ))}
                        </div>
                    </div>
                )}
                
                <div className="space-y-4">
                    <Button fullWidth onClick={onRestart} size="lg">
                        <i className="fas fa-redo mr-2"></i> Retake Assessment
                    </Button>
                    <Button fullWidth variant="outline" onClick={onSwitchTrack}>
                        <i className="fas fa-th-large mr-2"></i> Switch Track
                    </Button>
                </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
