import { NumberMatchPair, NumberMatchQuestion } from './types';
import { randInt, shuffle } from '../utils/random';

const getLevelConfig = (level: number) => {
  if (level <= 2) return { pairCount: 3, minVal: 1, maxVal: 8 };
  if (level <= 4) return { pairCount: 4, minVal: 1, maxVal: 12 };
  if (level <= 6) return { pairCount: 5, minVal: 2, maxVal: 20 };
  if (level <= 8) return { pairCount: 6, minVal: 3, maxVal: 30 };
  return { pairCount: 8, minVal: 5, maxVal: 50 };
};

type PairType = '+' | '-' | 'x';

const generatePairContent = (
  type: PairType,
  minVal: number,
  maxVal: number
): { expression: string; result: number } => {
  let a: number, b: number, result: number, expression: string;

  switch (type) {
    case '+':
      a = randInt(minVal, maxVal);
      b = randInt(minVal, maxVal);
      result = a + b;
      expression = `${a}+${b}`;
      break;
    case '-':
      a = randInt(minVal, maxVal);
      b = randInt(minVal, a); // ensure non-negative
      result = a - b;
      expression = `${a}-${b}`;
      break;
    case 'x':
      a = randInt(minVal, Math.min(maxVal, 12));
      b = randInt(minVal, Math.min(maxVal, 12));
      result = a * b;
      expression = `${a}×${b}`;
      break;
  }

  return { expression: expression!, result: result! };
};

export const generateNumberMatch = (level: number): NumberMatchQuestion => {
  const config = getLevelConfig(level);
  const pairTypes: PairType[] = level <= 4 ? ['+'] : level <= 7 ? ['+', '-'] : ['+', '-', 'x'];

  const usedResults = new Set<number>();
  const cards: NumberMatchPair[] = [];

  for (let i = 0; i < config.pairCount; i++) {
    let pair: { expression: string; result: number };
    let attempts = 0;

    do {
      const type = pairTypes[randInt(0, pairTypes.length - 1)];
      pair = generatePairContent(type, config.minVal, config.maxVal);
      attempts++;
    } while (usedResults.has(pair.result) && attempts < 50);

    usedResults.add(pair.result);

    // Add expression card
    cards.push({
      id: `expr-${i}`,
      display: pair.expression,
      matchValue: pair.result,
      isFlipped: false,
      isMatched: false,
    });

    // Add result card
    cards.push({
      id: `result-${i}`,
      display: `${pair.result}`,
      matchValue: pair.result,
      isFlipped: false,
      isMatched: false,
    });
  }

  return {
    mode: 'numberMatch',
    pairs: shuffle(cards),
    level,
    totalPairs: config.pairCount,
  };
};
