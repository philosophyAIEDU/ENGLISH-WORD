
export enum Difficulty {
  Easy = 'Easy',
  Medium = 'Medium',
  Hard = 'Hard',
}

export interface WordAndClue {
  word: string;
  clue: string;
}

export interface GameData extends WordAndClue {
  imageUrl: string;
  scrambledWord: string;
}

export type GameState = 'start' | 'playing' | 'loading' | 'end';
