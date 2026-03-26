import { MissingNumberQuestion } from './types';
import { randInt, buildOptions } from '../utils/random';

const getLevelConfig = (level: number) => {
  if (level <= 2) return { steps: [1], startMin: 1, startMax: 10, seqLen: 4 };
  if (level <= 4) return { steps: [1, 2], startMin: 1, startMax: 20, seqLen: 4 };
  if (level <= 6) return { steps: [2, 3, 5], startMin: 1, startMax: 50, seqLen: 5 };
  if (level <= 8) return { steps: [3, 5, 10], startMin: 1, startMax: 100, seqLen: 5 };
  return { steps: [5, 10, 15, 20], startMin: 10, startMax: 200, seqLen: 6 };
};

export const generateMissingNumber = (level: number): MissingNumberQuestion => {
  const config = getLevelConfig(level);
  const step = config.steps[randInt(0, config.steps.length - 1)];
  const start = randInt(config.startMin, config.startMax);

  // Generate full sequence
  const fullSequence: number[] = [];
  for (let i = 0; i < config.seqLen; i++) {
    fullSequence.push(start + i * step);
  }

  // Pick a position to hide (not the first one)
  const missingIndex = randInt(1, config.seqLen - 1);
  const correctAnswer = fullSequence[missingIndex];

  // Create display sequence with null for missing
  const sequence: (number | null)[] = fullSequence.map((n, i) =>
    i === missingIndex ? null : n
  );

  const options = buildOptions(correctAnswer, 0, 99999);

  return {
    mode: 'missingNumber',
    sequence,
    step,
    missingIndex,
    options,
    correctAnswer,
    level,
  };
};
