import { CountAndTapQuestion } from './types';
import { randInt, buildOptions } from '../utils/random';

const EMOJIS = ['🍎', '🍊', '🌟', '🎈', '🐶', '🐱', '🐸', '🦋', '🌸', '🍓', '🚗', '⚽'];

const getLevelConfig = (level: number) => {
  if (level <= 2) return { min: 1, max: 4 };
  if (level <= 4) return { min: 2, max: 6 };
  if (level <= 6) return { min: 3, max: 9 };
  if (level <= 8) return { min: 5, max: 12 };
  return { min: 7, max: 15 };
};

const generatePositions = (count: number): { x: number; y: number }[] => {
  const positions: { x: number; y: number }[] = [];
  const cellSize = 100 / Math.ceil(Math.sqrt(count + 2));

  for (let i = 0; i < count; i++) {
    let x: number, y: number;
    let attempts = 0;
    do {
      x = randInt(5, 85);
      y = randInt(5, 85);
      attempts++;
    } while (
      attempts < 50 &&
      positions.some(
        (p) => Math.abs(p.x - x) < cellSize * 0.6 && Math.abs(p.y - y) < cellSize * 0.6
      )
    );
    positions.push({ x, y });
  }
  return positions;
};

export const generateCountAndTap = (level: number): CountAndTapQuestion => {
  const config = getLevelConfig(level);
  const itemCount = randInt(config.min, config.max);
  const emoji = EMOJIS[randInt(0, EMOJIS.length - 1)];
  const positions = generatePositions(itemCount);
  const options = buildOptions(itemCount, 1, config.max + 3);

  return {
    mode: 'countAndTap',
    emoji,
    itemCount,
    itemPositions: positions,
    options,
    correctAnswer: itemCount,
    level,
  };
};
