import React from 'react';

interface EndScreenProps {
  score: number;
  totalQuestions: number;
  onRestart: () => void;
}

const EndScreen: React.FC<EndScreenProps> = ({ score, totalQuestions, onRestart }) => {
  const percentage = totalQuestions > 0 ? Math.round((score / totalQuestions) * 100) : 0;
  
  const getFeedbackMessage = () => {
    if (percentage === 100) return "Perfect Score! You're a Word Master!";
    if (percentage >= 75) return "Excellent Job! You've got a great vocabulary.";
    if (percentage >= 50) return "Good work! Keep practicing.";
    return "Nice try! Every game is a learning opportunity.";
  };

  return (
    <div className="text-center animate-fade-in-up flex flex-col items-center justify-center p-8 bg-white rounded-2xl shadow-2xl border border-slate-200">
      <h2 className="text-4xl font-bold mb-2 text-transparent bg-clip-text bg-gradient-to-r from-cyan-500 to-fuchsia-600">Game Over!</h2>
      <p className="text-slate-500 mb-6 text-lg">{getFeedbackMessage()}</p>
      
      <div className="bg-slate-100 rounded-lg p-6 mb-8 w-full max-w-xs">
        <p className="text-slate-500 text-sm">Your Final Score</p>
        <p className="text-5xl font-bold text-slate-900 my-2">{score} / {totalQuestions}</p>
        <div className="w-full bg-slate-300 rounded-full h-2.5">
          <div className="bg-cyan-500 h-2.5 rounded-full" style={{ width: `${percentage}%` }}></div>
        </div>
      </div>
      
      <button
        onClick={onRestart}
        className="bg-cyan-600 hover:bg-cyan-700 text-white font-bold py-3 px-8 rounded-lg shadow-lg transform transition duration-300 hover:scale-105 focus:outline-none focus:ring-4 focus:ring-cyan-500 focus:ring-opacity-50"
      >
        Play Again
      </button>
    </div>
  );
};

export default EndScreen;