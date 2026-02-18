
import React, { useState, useEffect, useRef } from 'react';
import { Category, QuizState, User, Attempt } from './types';
import { QUESTIONS } from './constants';
import { QuestionCard } from './components/QuestionCard';
import { ResultSummary } from './components/ResultSummary';
import { Auth } from './components/Auth';
import { Dashboard } from './components/Dashboard';
import { AdminDashboard } from './components/AdminDashboard';
import { storageService } from './services/storageService';

const QUESTION_TIMEOUT = 10;

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(storageService.getSession());
  const [currentCategory, setCurrentCategory] = useState<Category | null>(null);
  const [timeLeft, setTimeLeft] = useState(QUESTION_TIMEOUT);
  const timerRef = useRef<number | null>(null);

  const [quizState, setQuizState] = useState<QuizState>({
    currentCategory: null,
    questions: [],
    currentQuestionIndex: 0,
    userAnswers: [],
    isFinished: false,
    score: 0,
    incidents: 0,
  });

  // Handle Integrity Proctoring (Tab Switch Detection)
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.hidden && currentCategory && !quizState.isFinished) {
        setQuizState(prev => ({ ...prev, incidents: prev.incidents + 1 }));
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => document.removeEventListener("visibilitychange", handleVisibilityChange);
  }, [currentCategory, quizState.isFinished]);

  // Handle Timer Logic
  useEffect(() => {
    if (currentCategory && !quizState.isFinished) {
      setTimeLeft(QUESTION_TIMEOUT);
      if (timerRef.current) clearInterval(timerRef.current);
      
      timerRef.current = window.setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            handleSelectOption(-1); 
            return QUESTION_TIMEOUT;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [currentCategory, quizState.currentQuestionIndex, quizState.isFinished]);

  const handleAuth = (user: User) => {
    setCurrentUser(user);
  };

  const handleLogout = () => {
    storageService.setSession(null);
    setCurrentUser(null);
    setCurrentCategory(null);
  };

  const startQuiz = (category: Category) => {
    const categoryQuestions = QUESTIONS[category] || [];
    const shuffled = [...categoryQuestions].sort(() => 0.5 - Math.random()).slice(0, 10);
    
    setQuizState({
      currentCategory: category,
      questions: shuffled,
      currentQuestionIndex: 0,
      userAnswers: [],
      isFinished: false,
      score: 0,
      incidents: 0,
    });
    setCurrentCategory(category);
  };

  const handleSelectOption = (index: number) => {
    const currentQuestion = quizState.questions[quizState.currentQuestionIndex];
    const isCorrect = index === currentQuestion.correctAnswerIndex;
    const nextIndex = quizState.currentQuestionIndex + 1;
    const isLast = nextIndex === quizState.questions.length;
    const finalScore = isCorrect ? quizState.score + 1 : quizState.score;

    if (isLast && currentUser) {
      if (timerRef.current) clearInterval(timerRef.current);
      const attempt: Attempt = {
        id: Math.random().toString(36).substr(2, 9),
        category: quizState.currentCategory!,
        score: finalScore,
        total: quizState.questions.length,
        date: new Date().toISOString(),
        incidents: quizState.incidents
      };
      storageService.saveAttempt(currentUser.username, attempt);
      setCurrentUser(storageService.getSession());
    }

    setQuizState(prev => ({
      ...prev,
      userAnswers: [...prev.userAnswers, index],
      score: finalScore,
      currentQuestionIndex: isLast ? prev.currentQuestionIndex : nextIndex,
      isFinished: isLast,
    }));
  };

  const resetQuiz = () => {
    if (currentCategory) {
      startQuiz(currentCategory);
    }
  };

  const goToDashboard = () => {
    setCurrentCategory(null);
  };

  const renderContent = () => {
    if (!currentUser) return <Auth onAuthSuccess={handleAuth} />;

    if (currentUser.isAdmin) {
      return (
        <div className="min-h-screen bg-slate-950 text-white py-12">
          <AdminDashboard onLogout={handleLogout} />
        </div>
      );
    }

    if (!currentCategory) {
      return (
        <div className="min-h-screen bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900 via-slate-950 to-black text-white py-12">
          <Dashboard user={currentUser} onSelectTrack={startQuiz} onLogout={handleLogout} />
        </div>
      );
    }

    if (quizState.isFinished) {
      return (
        <div className="min-h-screen bg-slate-950 py-12 px-4 flex items-center justify-center">
          <ResultSummary
            category={currentCategory}
            score={quizState.score}
            total={quizState.questions.length}
            userAnswers={quizState.userAnswers}
            questions={quizState.questions}
            onRestart={resetQuiz}
            onSwitchTrack={goToDashboard}
          />
        </div>
      );
    }

    const currentQuestion = quizState.questions[quizState.currentQuestionIndex];
    const progress = ((quizState.currentQuestionIndex + 1) / quizState.questions.length) * 100;

    return (
      <div className="min-h-screen bg-slate-950 flex flex-col text-white">
        <div className="sticky top-0 z-10 bg-slate-950/80 backdrop-blur-md border-b border-slate-800 p-4">
            <div className="max-w-3xl mx-auto flex items-center justify-between">
                <button onClick={goToDashboard} className="text-slate-400 hover:text-white transition-all flex items-center gap-2 text-sm font-medium">
                    <i className="fas fa-arrow-left"></i>
                    <span className="hidden sm:inline">Abort</span>
                </button>
                <div className="flex-1 mx-8 h-2 bg-slate-800 rounded-full overflow-hidden shadow-inner">
                    <div className="h-full bg-gradient-to-r from-blue-600 to-indigo-500 transition-all duration-500 ease-out" style={{ width: `${progress}%` }} />
                </div>
                <div className="text-slate-400 font-mono text-sm min-w-[3ch] text-right">{Math.round(progress)}%</div>
            </div>
        </div>

        <div className="flex-1 flex items-center justify-center p-6">
            <div className="w-full max-w-3xl animate-in slide-in-from-bottom-4 fade-in duration-500">
                <QuestionCard
                    question={currentQuestion}
                    selectedOptionIndex={null}
                    onSelectOption={handleSelectOption}
                    currentIndex={quizState.currentQuestionIndex}
                    totalQuestions={quizState.questions.length}
                    timeLeft={timeLeft}
                />
            </div>
        </div>
        
        {quizState.incidents > 0 && (
          <div className="fixed bottom-24 left-1/2 -translate-x-1/2 bg-red-500/20 text-red-400 px-4 py-2 rounded-full border border-red-500/30 text-xs font-bold animate-bounce">
            <i className="fas fa-exclamation-triangle mr-2"></i> Integrity Alert: Tab Switch Detected
          </div>
        )}

        <div className="p-6 text-center text-slate-500 text-[10px] tracking-widest uppercase flex items-center justify-center gap-4">
            <div className="flex items-center gap-1">
              <i className="fas fa-bolt text-yellow-500"></i>
              <span>High Intensity Mode</span>
            </div>
            <div className="w-1 h-1 bg-slate-800 rounded-full"></div>
            <div className="flex items-center gap-1">
              <i className="fas fa-shield-alt text-blue-500/50"></i>
              <span>Verified Assessment</span>
            </div>
        </div>
      </div>
    );
  };

  return <>{renderContent()}</>;
};

export default App;
