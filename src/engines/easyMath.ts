import { EasyMathQuestion } from './types';
import { randInt, buildOptions } from '../utils/random';

const getLevelConfig = (level: number) => {
  if (level <= 2) return { min: 1, max: 10, ops: ['+'] as const };
  if (level <= 4) return { min: 5, max: 20, ops: ['+'] as const };
  if (level <= 6) return { min: 10, max: 50, ops: ['+', '-'] as const };
  if (level <= 8) return { min: 20, max: 100, ops: ['+', '-'] as const };
  return { min: 100, max: 999, ops: ['+', '-'] as const };
};

export const generateEasyMath = (level: number): EasyMathQuestion => {
  const config = getLevelConfig(level);
  const operator = config.ops[randInt(0, config.ops.length - 1)];

  let operandA = randInt(config.min, config.max);
  let operandB = randInt(config.min, config.max);

  // For subtraction, ensure A >= B so result is non-negative
  if (operator === '-' && operandA < operandB) {
    [operandA, operandB] = [operandB, operandA];
  }

  const correctAnswer = operator === '+' ? operandA + operandB : operandA - operandB;
  const options = buildOptions(correctAnswer, 0, 99999);

  return {
    mode: 'easyMath',
    operandA,
    operandB,
    operator,
    options,
    correctAnswer,
    level,
  };
};
