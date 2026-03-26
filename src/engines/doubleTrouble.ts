import { DoubleTroubleQuestion } from './types';
import { randInt, buildOptions } from '../utils/random';

const getLevelConfig = (level: number) => {
  if (level <= 2) return { min: 1, max: 3 };
  if (level <= 4) return { min: 1, max: 5 };
  if (level <= 6) return { min: 2, max: 7 };
  if (level <= 8) return { min: 3, max: 10 };
  return { min: 4, max: 12 };
};

export const generateDoubleTrouble = (level: number): DoubleTroubleQuestion => {
  const config = getLevelConfig(level);
  const operandA = randInt(config.min, config.max);
  const operandB = randInt(config.min, config.max);
  const correctAnswer = operandA * operandB;

  const options = buildOptions(correctAnswer, 1, 99999);

  return {
    mode: 'doubleTrouble',
    operandA,
    operandB,
    options,
    correctAnswer,
    level,
  };
};
