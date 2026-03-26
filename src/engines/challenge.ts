import { GameQuestion } from './types';
import { generateCountAndTap } from './countAndTap';
import { generateDoubleTrouble } from './doubleTrouble';
import { generateEasyMath } from './easyMath';
import { generateMissingNumber } from './missingNumber';
import { generateClosestNumber } from './closestNumber';
import { randInt } from '../utils/random';

type QuestionGenerator = (level: number) => GameQuestion;

const generators: QuestionGenerator[] = [
  generateCountAndTap,
  generateDoubleTrouble,
  generateEasyMath,
  generateMissingNumber,
  generateClosestNumber,
];

export const generateChallengeQuestion = (level: number): GameQuestion => {
  const generator = generators[randInt(0, generators.length - 1)];
  return generator(level);
};

export const generateChallengeRound = (level: number, count: number = 10): GameQuestion[] => {
  const questions: GameQuestion[] = [];
  for (let i = 0; i < count; i++) {
    questions.push(generateChallengeQuestion(level));
  }
  return questions;
};
