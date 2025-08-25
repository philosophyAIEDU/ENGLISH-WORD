import React, { useState, useEffect, FormEvent } from 'react';
import type { GameData } from '../types';
import { LightbulbIcon, CheckCircleIcon, XCircleIcon } from './IconComponents';

interface GameScreenProps {
  gameData: GameData;
  onAnswerSubmit: (isCorrect: boolean) => void;
  currentQuestion: number;
  totalQuestions: number;
}

type FeedbackState = 'idle' | 'correct' | 'incorrect';

const GameScreen: React.FC<GameScreenProps> = ({ gameData, onAnswerSubmit, currentQuestion, totalQuestions }) => {
  const [userInput, setUserInput] = useState('');
  const [showClue, setShowClue] = useState(false);
  const [feedback, setFeedback] = useState<FeedbackState>('idle');

  useEffect(() => {
    setUserInput('');
    setShowClue(false);
    setFeedback('idle');
  }, [gameData]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!userInput.trim()) return;

    const isCorrect = userInput.trim().toLowerCase() === gameData.word.toLowerCase();
    setFeedback(isCorrect ? 'correct' : 'incorrect');

    setTimeout(() => {
      onAnswerSubmit(isCorrect);
    }, 1000);
  };

  const getBorderColor = () => {
    switch (feedback) {
      case 'correct': return 'border-green-500 ring-green-500';
      case 'incorrect': return 'border-red-500 ring-red-500';
      default: return 'border-slate-300 focus-within:border-cyan-500 focus-within:ring-cyan-500';
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto p-6 bg-white rounded-2xl shadow-2xl border border-slate-200 animate-fade-in">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-500 to-fuchsia-600">Guess the Word</h2>
        <span className="text-slate-500 font-semibold px-3 py-1 bg-slate-200 rounded-full">{currentQuestion} / {totalQuestions}</span>
      </div>

      <div className="relative w-full aspect-square bg-slate-200 rounded-xl mb-6 overflow-hidden shadow-lg">
        <img src={gameData.imageUrl} alt="Word hint" className="w-full h-full object-cover" />
      </div>

      <div className="text-center mb-4">
        <div className="flex justify-center items-center gap-2 flex-wrap">
          {gameData.scrambledWord.split('').map((char, index) => (
            <span key={index} className="bg-slate-200 text-slate-900 w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center text-2xl font-bold rounded-md uppercase">
              {char}
            </span>
          ))}
        </div>
      </div>
      
      <div className="text-center mb-6">
        <button onClick={() => setShowClue(!showClue)} className="flex items-center justify-center mx-auto gap-2 text-cyan-600 hover:text-cyan-500 transition-colors">
          <LightbulbIcon className="w-5 h-5" />
          <span>{showClue ? 'Hide' : 'Show'} Clue</span>
        </button>
        {showClue && (
          <p className="text-slate-600 mt-2 p-3 bg-slate-100 rounded-lg animate-fade-in-sm">{gameData.clue}</p>
        )}
      </div>

      <form onSubmit={handleSubmit}>
        <div className={`relative flex items-center border-2 rounded-lg transition-all duration-300 ${getBorderColor()}`}>
          <input
            type="text"
            value={userInput}
            onChange={(e) => setUserInput(e.target.value)}
            placeholder="Your guess..."
            disabled={feedback !== 'idle'}
            className="w-full bg-slate-50 p-4 rounded-lg focus:outline-none text-lg text-slate-900 disabled:opacity-50"
            autoFocus
          />
           {feedback === 'correct' && <CheckCircleIcon className="absolute right-4 w-6 h-6 text-green-500" />}
           {feedback === 'incorrect' && <XCircleIcon className="absolute right-4 w-6 h-6 text-red-500" />}
        </div>
        <button 
          type="submit" 
          disabled={feedback !== 'idle'}
          className="w-full mt-4 bg-cyan-600 hover:bg-cyan-700 text-white font-bold py-4 px-6 rounded-lg shadow-lg transform transition duration-300 focus:outline-none focus:ring-4 focus:ring-cyan-500 focus:ring-opacity-50 disabled:bg-slate-400 disabled:cursor-not-allowed"
        >
          Submit
        </button>
      </form>
    </div>
  );
};

export default GameScreen;