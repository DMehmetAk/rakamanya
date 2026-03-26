export type GameMode =
  | 'countAndTap'
  | 'doubleTrouble'
  | 'easyMath'
  | 'missingNumber'
  | 'closestNumber'
  | 'numberMatch'
  | 'challenge';

export interface Option {
  value: number;
  isCorrect: boolean;
}

export interface BaseQuestion {
  mode: GameMode;
  options: Option[];
  correctAnswer: number;
  level: number;
}

export interface CountAndTapQuestion extends BaseQuestion {
  mode: 'countAndTap';
  emoji: string;
  itemCount: number;
  itemPositions: { x: number; y: number }[];
}

export interface DoubleTroubleQuestion extends BaseQuestion {
  mode: 'doubleTrouble';
  operandA: number;
  operandB: number;
}

export interface EasyMathQuestion extends BaseQuestion {
  mode: 'easyMath';
  operandA: number;
  operandB: number;
  operator: '+' | '-';
}

export interface MissingNumberQuestion extends BaseQuestion {
  mode: 'missingNumber';
  sequence: (number | null)[];
  step: number;
  missingIndex: number;
}

export interface ClosestNumberQuestion extends BaseQuestion {
  mode: 'closestNumber';
  targetNumber: number;
}

export interface NumberMatchPair {
  id: string;
  display: string;
  matchValue: number;
  isFlipped: boolean;
  isMatched: boolean;
}

export interface NumberMatchQuestion {
  mode: 'numberMatch';
  pairs: NumberMatchPair[];
  level: number;
  totalPairs: number;
}

export type GameQuestion =
  | CountAndTapQuestion
  | DoubleTroubleQuestion
  | EasyMathQuestion
  | MissingNumberQuestion
  | ClosestNumberQuestion;

export interface GameConfig {
  mode: GameMode;
  questionsPerRound: number;
  level: number;
}

export interface GameResult {
  mode: GameMode;
  score: number;
  correctAnswers: number;
  totalQuestions: number;
  level: number;
}
