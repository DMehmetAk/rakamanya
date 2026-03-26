import { useState, useCallback, useRef } from 'react';
import { GameMode, Option, GameQuestion } from '../engines/types';
import { useGameContext } from '../context/GameContext';
import { calculateScore } from '../utils/scoring';

const QUESTIONS_PER_ROUND = 10;
const FEEDBACK_DELAY = 1200;

interface UseGameProps {
  mode: GameMode;
  level: number;
  generateQuestion: (level: number) => GameQuestion;
  onRoundComplete: () => void;
}

export const useGame = ({ mode, level, generateQuestion, onRoundComplete }: UseGameProps) => {
  const { state, dispatch } = useGameContext();
  const [question, setQuestion] = useState<GameQuestion>(() => generateQuestion(level));
  const [selectedOption, setSelectedOption] = useState<Option | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [lastPoints, setLastPoints] = useState(0);
  const questionCount = useRef(0);

  const startGame = useCallback(() => {
    dispatch({ type: 'START_GAME', mode, level });
    setQuestion(generateQuestion(level));
    setSelectedOption(null);
    setShowFeedback(false);
    questionCount.current = 0;
  }, [mode, level, dispatch, generateQuestion]);

  const handleAnswer = useCallback(
    (option: Option) => {
      if (showFeedback) return;

      setSelectedOption(option);
      setShowFeedback(true);
      setIsCorrect(option.isCorrect);

      if (option.isCorrect) {
        const points = calculateScore(true, state.streak, level);
        setLastPoints(points);
        dispatch({ type: 'ANSWER_CORRECT', points });
      } else {
        setLastPoints(0);
        dispatch({ type: 'ANSWER_WRONG' });
      }

      // Move to next question after delay
      setTimeout(() => {
        questionCount.current++;
        if (questionCount.current >= QUESTIONS_PER_ROUND) {
          dispatch({ type: 'END_GAME' });
          onRoundComplete();
        } else {
          dispatch({ type: 'NEXT_QUESTION' });
          setQuestion(generateQuestion(level));
          setSelectedOption(null);
          setShowFeedback(false);
        }
      }, FEEDBACK_DELAY);
    },
    [showFeedback, state.streak, level, dispatch, generateQuestion, onRoundComplete]
  );

  return {
    question,
    selectedOption,
    showFeedback,
    isCorrect,
    lastPoints,
    score: state.score,
    streak: state.streak,
    progress: questionCount.current / QUESTIONS_PER_ROUND,
    questionNumber: questionCount.current + 1,
    totalQuestions: QUESTIONS_PER_ROUND,
    handleAnswer,
    startGame,
  };
};
