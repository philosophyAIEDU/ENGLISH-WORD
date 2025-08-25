import React from 'react';
import { Difficulty } from '../types';
import { SparklesIcon } from './IconComponents';

interface StartScreenProps {
  onStartGame: (difficulty: Difficulty) => void;
  error: string | null;
}

const StartScreen: React.FC<StartScreenProps> = ({ onStartGame, error }) => {
  const difficultyLevels: Difficulty[] = [Difficulty.Easy, Difficulty.Medium, Difficulty.Hard];
  const buttonColors = {
    [Difficulty.Easy]: 'bg-green-500 hover:bg-green-600',
    [Difficulty.Medium]: 'bg-yellow-500 hover:bg-yellow-600',
    [Difficulty.Hard]: 'bg-red-500 hover:bg-red-600',
  }

  return (
    <div className="text-center animate-fade-in-up flex flex-col items-center justify-center p-8 bg-white rounded-2xl shadow-2xl border border-slate-200">
      <div className="flex items-center gap-4 mb-4">
        <SparklesIcon className="w-12 h-12 text-cyan-500" />
        <h1 className="text-5xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-cyan-500 to-fuchsia-600">
          Word Weaver
        </h1>
      </div>
      <p className="text-slate-500 mb-8 max-w-md">
        Select a difficulty to start weaving words! An image will appear, and your goal is to guess the hidden word.
      </p>

      {error && (
        <div className="bg-red-100 border border-red-300 text-red-700 p-3 rounded-lg mb-6">
          {error}
        </div>
      )}

      <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
        {difficultyLevels.map((level) => (
          <button
            key={level}
            onClick={() => onStartGame(level)}
            className={`w-48 text-white font-bold py-4 px-6 rounded-lg shadow-lg transform transition duration-300 hover:scale-105 focus:outline-none focus:ring-4 focus:ring-opacity-50 ${buttonColors[level]}`}
          >
            {level}
          </button>
        ))}
      </div>
    </div>
  );
};

export default StartScreen;