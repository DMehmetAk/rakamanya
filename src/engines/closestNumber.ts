import { ClosestNumberQuestion, Option } from './types';
import { randInt, shuffle } from '../utils/random';

const getLevelConfig = (level: number) => {
  if (level <= 2) return { targetMin: 1, targetMax: 15, spreadMin: 1, spreadMax: 5 };
  if (level <= 4) return { targetMin: 5, targetMax: 30, spreadMin: 2, spreadMax: 10 };
  if (level <= 6) return { targetMin: 10, targetMax: 100, spreadMin: 5, spreadMax: 30 };
  if (level <= 8) return { targetMin: 50, targetMax: 500, spreadMin: 10, spreadMax: 60 };
  return { targetMin: 100, targetMax: 999, spreadMin: 15, spreadMax: 100 };
};

export const generateClosestNumber = (level: number): ClosestNumberQuestion => {
  const config = getLevelConfig(level);
  const targetNumber = randInt(config.targetMin, config.targetMax);

  // Generate the closest option (small offset)
  const closestOffset = randInt(1, Math.max(2, Math.floor(config.spreadMin * 0.8)));
  const closestValue = Math.random() > 0.5
    ? targetNumber + closestOffset
    : targetNumber - closestOffset;

  // Generate 3 farther options
  const farOptions: number[] = [];
  let attempts = 0;
  while (farOptions.length < 3 && attempts < 100) {
    const offset = randInt(config.spreadMin, config.spreadMax);
    const val = Math.random() > 0.5 ? targetNumber + offset : targetNumber - offset;
    const dist = Math.abs(val - targetNumber);
    if (
      val > 0 &&
      val !== closestValue &&
      val !== targetNumber &&
      dist > Math.abs(closestValue - targetNumber) &&
      !farOptions.includes(val)
    ) {
      farOptions.push(val);
    }
    attempts++;
  }

  // Fallback
  while (farOptions.length < 3) {
    const val = targetNumber + (farOptions.length + 2) * config.spreadMax;
    if (!farOptions.includes(val) && val !== closestValue) {
      farOptions.push(val);
    }
  }

  const correctAnswer = closestValue;
  const options: Option[] = shuffle([
    { value: closestValue, isCorrect: true },
    ...farOptions.map((v) => ({ value: v, isCorrect: false })),
  ]);

  return {
    mode: 'closestNumber',
    targetNumber,
    options,
    correctAnswer,
    level,
  };
};
