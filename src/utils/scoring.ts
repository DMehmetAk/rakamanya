const BASE_POINTS = 10;
const STREAK_BONUS = 5;

export const calculateScore = (
  isCorrect: boolean,
  streak: number,
  level: number
): number => {
  if (!isCorrect) return 0;
  return BASE_POINTS + streak * STREAK_BONUS + level * 2;
};

export const calculateStars = (correct: number, total: number): number => {
  const ratio = total > 0 ? correct / total : 0;
  if (ratio >= 1) return 3;
  if (ratio >= 0.7) return 2;
  if (ratio >= 0.4) return 1;
  return 0;
};
