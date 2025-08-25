import React, { useState, useCallback } from 'react';
import { Difficulty, GameData, GameState } from './types';
import { generateGameData } from './services/geminiService';
import StartScreen from './components/StartScreen';
import GameScreen from './components/GameScreen';
import EndScreen from './components/EndScreen';
import Loader from './components/Loader';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>('start');
  const [gameData, setGameData] = useState<GameData[]>([]);
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [error, setError] = useState<string | null>(null);

  const handleStartGame = useCallback(async (difficulty: Difficulty) => {
    setGameState('loading');
    setError(null);
    try {
      const data = await generateGameData(difficulty);
      if(data.length === 0) {
        throw new Error("Failed to generate game data. The API might have returned an empty list.");
      }
      setGameData(data);
      setCurrentWordIndex(0);
      setScore(0);
      setGameState('playing');
    } catch (err) {
      console.error(err);
      setError('Could not start the game. Please try again later.');
      setGameState('start');
    }
  }, []);

  const handleAnswerSubmit = (isCorrect: boolean) => {
    if (isCorrect) {
      setScore(prev => prev + 1);
    }

    if (currentWordIndex < gameData.length - 1) {
      setCurrentWordIndex(prev => prev + 1);
    } else {
      setGameState('end');
    }
  };
  
  const handleRestart = () => {
    setGameState('start');
    setGameData([]);
  };

  const renderContent = () => {
    switch (gameState) {
      case 'start':
        return <StartScreen onStartGame={handleStartGame} error={error} />;
      case 'loading':
        return <Loader />;
      case 'playing':
        return (
          <GameScreen
            gameData={gameData[currentWordIndex]}
            onAnswerSubmit={handleAnswerSubmit}
            currentQuestion={currentWordIndex + 1}
            totalQuestions={gameData.length}
          />
        );
      case 'end':
        return <EndScreen score={score} totalQuestions={gameData.length} onRestart={handleRestart} />;
      default:
        return <StartScreen onStartGame={handleStartGame} error={error} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-800 flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-2xl mx-auto">
        {renderContent()}
      </div>
    </div>
  );
};

export default App;