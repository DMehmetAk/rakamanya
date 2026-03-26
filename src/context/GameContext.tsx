import React, { createContext, useContext, useReducer } from 'react';
import { GameMode, GameResult } from '../engines/types';

interface GameState {
  currentMode: GameMode | null;
  score: number;
  streak: number;
  correctAnswers: number;
  totalQuestions: number;
  currentQuestionIndex: number;
  level: number;
  isPlaying: boolean;
}

type GameAction =
  | { type: 'START_GAME'; mode: GameMode; level: number }
  | { type: 'ANSWER_CORRECT'; points: number }
  | { type: 'ANSWER_WRONG' }
  | { type: 'NEXT_QUESTION' }
  | { type: 'END_GAME' }
  | { type: 'RESET' };

const initialState: GameState = {
  currentMode: null,
  score: 0,
  streak: 0,
  correctAnswers: 0,
  totalQuestions: 0,
  currentQuestionIndex: 0,
  level: 1,
  isPlaying: false,
};

const gameReducer = (state: GameState, action: GameAction): GameState => {
  switch (action.type) {
    case 'START_GAME':
      return {
        ...initialState,
        currentMode: action.mode,
        level: action.level,
        isPlaying: true,
      };
    case 'ANSWER_CORRECT':
      return {
        ...state,
        score: state.score + action.points,
        streak: state.streak + 1,
        correctAnswers: state.correctAnswers + 1,
        totalQuestions: state.totalQuestions + 1,
      };
    case 'ANSWER_WRONG':
      return {
        ...state,
        streak: 0,
        totalQuestions: state.totalQuestions + 1,
      };
    case 'NEXT_QUESTION':
      return {
        ...state,
        currentQuestionIndex: state.currentQuestionIndex + 1,
      };
    case 'END_GAME':
      return {
        ...state,
        isPlaying: false,
      };
    case 'RESET':
      return initialState;
    default:
      return state;
  }
};

interface GameContextType {
  state: GameState;
  dispatch: React.Dispatch<GameAction>;
  getResult: () => GameResult;
}

const GameContext = createContext<GameContextType | null>(null);

export const useGameContext = () => {
  const ctx = useContext(GameContext);
  if (!ctx) throw new Error('useGameContext must be used within GameProvider');
  return ctx;
};

export const GameProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(gameReducer, initialState);

  const getResult = (): GameResult => ({
    mode: state.currentMode || 'easyMath',
    score: state.score,
    correctAnswers: state.correctAnswers,
    totalQuestions: state.totalQuestions,
    level: state.level,
  });

  return (
    <GameContext.Provider value={{ state, dispatch, getResult }}>
      {children}
    </GameContext.Provider>
  );
};
