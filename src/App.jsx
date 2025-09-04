import React, { useState, useEffect, useCallback } from 'react';
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom';

// --- Helper Functions & Constants ---
const HIGH_SCORES_KEY = 'quizHighScores';
const QUESTION_TIME_LIMIT = 30; // 30 seconds

// --- Reusable UI Components ---
const ProgressBar = ({ current, total }) => {
    const percentage = (current / total) * 100;
    return (
        <div className="w-full bg-black/30 rounded-full h-2.5 mb-4">
            {/* Cosmic Glow Gradient */}
            <div
                className="bg-gradient-to-r from-teal-300 to-violet-400 h-2.5 rounded-full"
                style={{ width: `${percentage}%`, transition: 'width 0.5s ease-in-out' }}
            ></div>
        </div>
    );
};

const Timer = ({ timeLeft }) => {
    const percentage = (timeLeft / QUESTION_TIME_LIMIT) * 100;
    const strokeDashoffset = 283 - (283 * percentage) / 100; // 2 * PI * 45
    // Aurora-inspired colors
    const colorClass = percentage > 50 ? 'text-teal-300' : percentage > 20 ? 'text-violet-400' : 'text-pink-500';

    return (
        <div className="relative w-20 h-20 flex items-center justify-center">
            <svg className="absolute w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                <circle className="text-white/10" strokeWidth="8" stroke="currentColor" fill="transparent" r="45" cx="50" cy="50" />
                <circle
                    className={colorClass}
                    strokeWidth="8"
                    strokeDasharray="283"
                    strokeDashoffset={strokeDashoffset}
                    strokeLinecap="round"
                    stroke="currentColor"
                    fill="transparent"
                    r="45"
                    cx="50"
                    cy="50"
                    style={{ transition: 'stroke-dashoffset 1s linear, stroke 0.5s linear' }}
                />
            </svg>
            <span className={`text-2xl font-bold ${colorClass}`}>{timeLeft}</span>
        </div>
    );
};

// --- Screen Components ---
const StartScreen = ({ onStart }) => {
    const [difficulty, setDifficulty] = useState('easy');
    const [highScores, setHighScores] = useState([]);

    useEffect(() => {
        try {
            const scores = JSON.parse(localStorage.getItem(HIGH_SCORES_KEY)) || [];
            setHighScores(scores);
        } catch (e) {
            console.error("Failed to parse high scores", e);
            setHighScores([]);
        }
    }, []);

    const difficultyLevels = {
        easy: '🧘‍♂️ Easy',
        medium: '🤔 Medium',
        hard: '🧠 Hard'
    };

    return (
        <div className="text-center animate-fade-in max-w-lg w-full">
            <h1 className="text-5xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-teal-300 to-violet-400">
                QuizMaster Pro
            </h1>
            <p className="text-lg text-slate-300 mb-8">Embark on a Cosmic Challenge</p>

            <div className="mb-8">
                <h3 className="text-2xl font-semibold mb-3">Select Difficulty</h3>
                <div className="flex justify-center gap-4">
                    {Object.entries(difficultyLevels).map(([level, text]) => (
                        <button
                            key={level}
                            onClick={() => setDifficulty(level)}
                            className={`px-4 py-2 rounded-lg font-semibold transition-all duration-200 capitalize w-36 border flex items-center justify-center gap-2 ${
                                difficulty === level ? 'bg-violet-500 text-white border-violet-400 scale-105 shadow-lg shadow-violet-500/30' : 'bg-white/5 border-white/10 hover:bg-white/10'
                            }`}
                        >
                            {text}
                        </button>
                    ))}
                </div>
            </div>

            <button
                onClick={() => onStart(difficulty)}
                className="bg-teal-400 hover:bg-teal-300 text-gray-900 font-bold py-3 px-8 rounded-lg text-xl transition-all duration-200 transform hover:scale-105 active:scale-95 shadow-lg shadow-teal-400/30 flex items-center justify-center gap-2 mx-auto"
            >
                Start Quiz 🚀
            </button>

            {highScores.length > 0 && (
                <div className="mt-12">
                    <h2 className="text-2xl font-semibold mb-4">🏆 High Scores</h2>
                    <ul className="bg-black/20 backdrop-blur-lg border border-white/10 p-4 rounded-xl space-y-2 text-left">
                        {highScores.map((item, index) => (
                            <li key={index} className="flex justify-between items-center p-2 rounded-md bg-black/20">
                                <span className="font-semibold capitalize">
                                    {index + 1}. {item.difficulty}
                                </span>
                                <span className="font-bold text-teal-300">{item.score} points</span>
                                <span className="text-xs text-slate-400">{new Date(item.date).toLocaleDateString()}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
    );
};

const QuizScreen = ({ questions, onComplete, onHome }) => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [answers, setAnswers] = useState([]);
    const [timeLeft, setTimeLeft] = useState(QUESTION_TIME_LIMIT);
    const [isAnswered, setIsAnswered] = useState(false);
    const navigate = useNavigate();

    const handleNext = useCallback(() => {
        setIsAnswered(false);
        setTimeLeft(QUESTION_TIME_LIMIT);
        if (currentIndex < questions.length - 1) {
            setCurrentIndex(prev => prev + 1);
        } else {
            onComplete(answers);
            navigate('/results');
        }
    }, [currentIndex, questions.length, onComplete, answers, navigate]);

    useEffect(() => {
        if (isAnswered) return;
        const timer = setInterval(() => {
            setTimeLeft(prev => {
                if (prev === 1) {
                    setAnswers(prevAns => [
                        ...prevAns,
                        { question: questions[currentIndex].question, answer: "No Answer", isCorrect: false }
                    ]);
                    handleNext();
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);
        return () => clearInterval(timer);
    }, [currentIndex, handleNext, questions, isAnswered]);

    const handleAnswerSelect = (option) => {
        if (isAnswered) return;
        setIsAnswered(true);
        const isCorrect = questions[currentIndex].answer === option;
        setAnswers(prevAns => [...prevAns, { question: questions[currentIndex].question, answer: option, isCorrect }]);
    };

    const handleSkip = () => {
        if (isAnswered) return;
        setAnswers(prevAns => [...prevAns, { question: questions[currentIndex].question, answer: "Skipped", isCorrect: false }]);
        handleNext();
    };

    if (!questions || questions.length === 0) {
        return <div className="text-center">Loading questions...</div>;
    }

    const currentQuestion = questions[currentIndex];
    const userAnswerInfo = answers[currentIndex];

    return (
        <div className="relative w-full max-w-2xl mx-auto p-4 md:p-6 bg-black/20 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl animate-fade-in">
            {/* --- NEW HOME BUTTON --- */}
            <button 
                onClick={onHome} 
                className="absolute top-4 left-4 w-12 h-12 bg-white/5 border border-white/10 rounded-full flex items-center justify-center text-2xl hover:bg-white/20 transition-colors"
                aria-label="Go to Home"
            >
                🏠
            </button>
            
            <div className="flex justify-between items-center mb-4">
                <div className="text-lg font-semibold text-slate-200">
                    Question {currentIndex + 1} of {questions.length}
                </div>
                <Timer timeLeft={timeLeft} />
            </div>
            <ProgressBar current={currentIndex + 1} total={questions.length} />

            <div className="p-6 rounded-lg mb-6">
                <h2
                    className="text-2xl font-semibold text-center text-slate-100"
                    dangerouslySetInnerHTML={{ __html: currentQuestion.question }}
                ></h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {currentQuestion.options.map((option) => {
                    const isSelected = isAnswered && userAnswerInfo?.answer === option;
                    const isCorrectAnswer = isAnswered && currentQuestion.answer === option;
                    
                    let buttonClass = 'bg-white/5 border-white/10 hover:bg-white/20';
                    if (isAnswered) {
                        if (isCorrectAnswer) {
                            buttonClass = 'bg-green-500 border-green-400 text-white scale-105';
                        } else if (isSelected) {
                            buttonClass = 'bg-red-600 border-red-500 text-white';
                        } else {
                            buttonClass = 'bg-white/5 border-white/10 opacity-50 cursor-not-allowed';
                        }
                    }

                    return (
                        <button
                            key={option}
                            onClick={() => handleAnswerSelect(option)}
                            disabled={isAnswered}
                            className={`p-4 rounded-lg text-left text-lg font-medium transition-all duration-300 transform border ${buttonClass}`}
                        >
                            <span dangerouslySetInnerHTML={{ __html: option }} />
                        </button>
                    );
                })}
            </div>

            <div className="mt-8 flex justify-end h-12">
                {!isAnswered && (
                    <button
                        onClick={handleSkip}
                        className="bg-white/5 border-white/10 hover:bg-white/20 font-bold py-2 px-8 rounded-lg transition-all duration-200 flex items-center justify-center gap-2"
                    >
                        Skip ⏩
                    </button>
                )}
                {isAnswered && (
                    <button
                        onClick={handleNext}
                        className="bg-teal-400 hover:bg-teal-300 text-gray-900 font-bold py-2 px-8 rounded-lg transition-all duration-200 transform hover:scale-105 shadow-lg shadow-teal-400/30 animate-fade-in flex items-center justify-center gap-2"
                    >
                        {currentIndex < questions.length - 1 ? 'Next ➡️' : 'Submit ✨'}
                    </button>
                )}
            </div>
        </div>
    );
};

const ResultsScreen = ({ onRestart, onHome, questions: propQuestions, answers: propAnswers, difficulty: propDifficulty }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { questions = propQuestions, answers = propAnswers, difficulty = propDifficulty } = location.state || {};

  useEffect(() => {
    if (!questions || !answers) {
      navigate('/');
    }
  }, [questions, answers, navigate]);

  if (!questions || !answers) return null;

    const score = answers.reduce((acc, userAnswer) => acc + (userAnswer.isCorrect ? 1 : 0), 0);
    const percentage = Math.round((score / questions.length) * 100);

    useEffect(() => {
        try {
            const highScores = JSON.parse(localStorage.getItem(HIGH_SCORES_KEY)) || [];
            const newScore = { score, difficulty, date: new Date().toISOString() };
            highScores.push(newScore);
            highScores.sort((a, b) => b.score - a.score);
            localStorage.setItem(HIGH_SCORES_KEY, JSON.stringify(highScores.slice(0, 10)));
        } catch (e) {
            console.error("Failed to save high score", e);
        }
    }, [score, difficulty]);

    let feedback = { message: "The cosmos is vast...", color: "text-red-400" };
    if (percentage === 100) feedback = { message: "A Perfect Constellation!", color: "text-green-400" };
    else if (percentage >= 70) feedback = { message: "A Supernova Performance!", color: "text-teal-300" };
    else if (percentage >= 40) feedback = { message: "Stardust in the Making!", color: "text-violet-400" };

    return (
        <div className="relative w-full max-w-3xl mx-auto p-4 md:p-6 animate-fade-in">
             {/* --- NEW HOME BUTTON --- */}
             <button 
                onClick={onHome} 
                className="absolute top-0 left-0 w-12 h-12 bg-white/5 border border-white/10 rounded-full flex items-center justify-center text-2xl hover:bg-white/20 transition-colors z-10"
                aria-label="Go to Home"
            >
                🏠
            </button>

            <div className="bg-black/20 backdrop-blur-xl border border-white/10 p-8 rounded-2xl shadow-2xl text-center mb-8">
                <h1 className="text-4xl font-bold mb-2">Results</h1>
                <p className={`text-2xl font-semibold ${feedback.color}`}>{feedback.message}</p>
                <p className="text-5xl font-bold my-4 text-slate-100">
                    You Scored {score} / {questions.length}
                </p>
                <button
                    onClick={onRestart}
                    className="mt-6 bg-violet-500 hover:bg-violet-400 text-white font-bold py-3 px-8 rounded-lg text-lg transition-all duration-200 transform hover:scale-105 active:scale-95 shadow-lg shadow-violet-500/30 flex items-center justify-center gap-2 mx-auto"
                >
                    Play Again 🔄
                </button>
            </div>

            <h2 className="text-2xl font-semibold mb-4 text-center">Answer Review</h2>
            <div className="space-y-4">
                {questions.map((question, index) => {
                    const userAnswer = answers[index];
                    const isCorrect = userAnswer?.isCorrect;
                    return (
                        <div key={index} className={`p-4 rounded-xl border ${isCorrect ? 'bg-green-500/10 border-green-500/20' : 'bg-red-500/10 border-red-500/20'}`}>
                            <p
                                className="font-semibold text-lg mb-2 text-slate-200"
                                dangerouslySetInnerHTML={{ __html: `${index + 1}. ${question.question}` }}
                            />
                            <p className="text-sm text-slate-400">
                                Your answer:{" "}
                                <span
                                    className={`font-bold ${isCorrect ? 'text-green-300' : 'text-red-300'}`}
                                    dangerouslySetInnerHTML={{ __html: userAnswer?.answer || "Not answered" }}
                                />
                            </p>
                            {!isCorrect && (
                                <p className="text-sm text-slate-400">
                                    Correct answer:{" "}
                                    <span
                                        className="font-bold text-green-300"
                                        dangerouslySetInnerHTML={{ __html: question.answer }}
                                    />
                                </p>
                            )}
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

// --- Main App Component ---
export default function App() {
    const [questions, setQuestions] = useState([]);
    const [quizAnswers, setQuizAnswers] = useState([]);
    const [quizDifficulty, setQuizDifficulty] = useState('easy');
    const navigate = useNavigate();

    const handleStartQuiz = async (difficulty) => {
        try {
            const response = await fetch('/questions.json');
            if (!response.ok) throw new Error("Network response was not ok.");
            const data = await response.json();
            const shuffledQuestions = data[difficulty].sort(() => Math.random() - 0.5);
            setQuestions(shuffledQuestions);
            setQuizDifficulty(difficulty);
            setQuizAnswers([]);
            navigate('/quiz');
        } catch (error) {
            console.error("Failed to fetch questions:", error);
            alert("Could not load quiz questions. Please check your connection and try again.");
        }
    };

    const handleCompleteQuiz = (finalAnswers) => {
        setQuizAnswers(finalAnswers);
        navigate('/results', { state: { questions, answers: finalAnswers, difficulty: quizDifficulty } });
    };

    const handleRestartQuiz = () => {
        setQuestions([]);
        setQuizAnswers([]);
        navigate('/');
    };
    
    // --- NEW HOME NAVIGATION FUNCTION ---
    const handleHome = () => {
        if(window.confirm("Are you sure you want to go home? Your current progress will be lost.")){
            setQuestions([]);
            setQuizAnswers([]);
            navigate('/');
        }
    };

    return (
        <div className="bg-gradient-to-br from-gray-900 via-purple-950 to-gray-900 text-slate-200 min-h-screen flex items-center justify-center font-sans p-4">
            <Routes>
                <Route path="/" element={<StartScreen onStart={handleStartQuiz} />} />
                <Route
                    path="/quiz"
                    element={
                        questions.length > 0 ? (
                            <QuizScreen 
                                questions={questions} 
                                onComplete={handleCompleteQuiz} 
                                onHome={handleHome}
                            />
                        ) : (
                            <div className="text-center text-xl">Preparing your quiz...</div>
                        )
                    }
                />
                <Route
                    path="/results"
                    element={
                        <ResultsScreen
                            onRestart={handleRestartQuiz}
                            onHome={handleHome}
                            questions={questions}
                            answers={quizAnswers}
                            difficulty={quizDifficulty}
                        />
                    }
                />
            </Routes>
        </div>
    );
}