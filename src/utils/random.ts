/** Return a random integer in [min, max] inclusive */
export const randInt = (min: number, max: number): number =>
  Math.floor(Math.random() * (max - min + 1)) + min;

/** Generate `count` unique distractor values around `correct`, each differing by at least 1 */
export const generateDistractors = (
  correct: number,
  count: number,
  minVal: number = 0,
  maxVal: number = 99999
): number[] => {
  const distractors = new Set<number>();
  let attempts = 0;
  while (distractors.size < count && attempts < 200) {
    const offset = randInt(1, Math.max(5, Math.floor(correct * 0.3) || 5));
    const candidate = Math.random() > 0.5 ? correct + offset : correct - offset;
    if (candidate !== correct && candidate >= minVal && candidate <= maxVal) {
      distractors.add(candidate);
    }
    attempts++;
  }
  // Fallback: fill remaining with simple offsets
  let fallback = 1;
  while (distractors.size < count) {
    const candidate = correct + fallback;
    if (candidate !== correct && candidate >= minVal && candidate <= maxVal && !distractors.has(candidate)) {
      distractors.add(candidate);
    }
    fallback = fallback > 0 ? -fallback : -fallback + 1;
  }
  return Array.from(distractors);
};

/** Shuffle an array in-place (Fisher-Yates) */
export const shuffle = <T>(arr: T[]): T[] => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

/** Build 4 options (1 correct + 3 distractors) shuffled */
export const buildOptions = (correct: number, minVal: number = 0, maxVal: number = 99999) => {
  const distractors = generateDistractors(correct, 3, minVal, maxVal);
  const options = [
    { value: correct, isCorrect: true },
    ...distractors.map((d) => ({ value: d, isCorrect: false })),
  ];
  return shuffle(options);
};
