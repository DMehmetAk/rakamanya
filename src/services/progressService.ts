import AsyncStorage from '@react-native-async-storage/async-storage';
import { GameMode } from '../engines/types';

export const MAX_LEVELS = 10;
export const QUESTIONS_PER_LEVEL = 10;

export interface LevelProgress {
  stars: number; // 0-3
  score: number;
  completed: boolean;
}

export interface ModeProgress {
  levels: Record<number, LevelProgress>; // level 1-10
  highScore: number;
  totalStars: number;
  unlockedLevel: number; // next level to play (1-10)
}

export interface AllProgress {
  modes: Record<GameMode, ModeProgress>;
  totalStars: number;
  totalScore: number;
}

const STORAGE_KEY = 'rakamanya_progress_v1';

const defaultModeProgress = (): ModeProgress => ({
  levels: {},
  highScore: 0,
  totalStars: 0,
  unlockedLevel: 1,
});

export const defaultAllProgress = (): AllProgress => ({
  modes: {
    countAndTap: defaultModeProgress(),
    doubleTrouble: defaultModeProgress(),
    easyMath: defaultModeProgress(),
    missingNumber: defaultModeProgress(),
    closestNumber: defaultModeProgress(),
    numberMatch: defaultModeProgress(),
    challenge: defaultModeProgress(),
  },
  totalStars: 0,
  totalScore: 0,
});

export const loadProgress = async (): Promise<AllProgress> => {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultAllProgress();
    const stored = JSON.parse(raw) as AllProgress;
    // Merge to handle new game modes added later
    const defaults = defaultAllProgress();
    return {
      ...defaults,
      ...stored,
      modes: {
        ...defaults.modes,
        ...stored.modes,
      },
    };
  } catch {
    return defaultAllProgress();
  }
};

export const saveProgress = async (progress: AllProgress): Promise<void> => {
  try {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Silently fail – game still runs
  }
};

export const saveLevelResult = async (
  mode: GameMode,
  level: number,
  score: number,
  stars: number
): Promise<AllProgress> => {
  const progress = await loadProgress();
  const modeProgress = progress.modes[mode];

  const prevLevel = modeProgress.levels[level];
  const prevStars = prevLevel?.stars ?? 0;
  const prevScore = prevLevel?.score ?? 0;

  const isImprovedStars = stars > prevStars;
  const starDiff = Math.max(0, stars - prevStars);
  const scoreDiff = Math.max(0, score - prevScore);

  modeProgress.levels[level] = {
    stars: Math.max(prevStars, stars),
    score: Math.max(prevScore, score),
    completed: true,
  };

  // Unlock next level if this is the furthest completed
  if (stars > 0 && level >= modeProgress.unlockedLevel && level < MAX_LEVELS) {
    modeProgress.unlockedLevel = level + 1;
  }

  // Recompute mode totals
  modeProgress.highScore = Math.max(modeProgress.highScore, score);
  modeProgress.totalStars = Object.values(modeProgress.levels).reduce(
    (sum, l) => sum + (l.stars ?? 0),
    0
  );

  progress.modes[mode] = modeProgress;

  // Recompute global totals
  progress.totalStars = Object.values(progress.modes).reduce(
    (sum, m) => sum + (m.totalStars ?? 0),
    0
  );
  progress.totalScore = Object.values(progress.modes).reduce(
    (sum, m) => sum + Object.values(m.levels).reduce((s, l) => s + (l.score ?? 0), 0),
    0
  );

  await saveProgress(progress);
  return progress;
};

export const getModeProgress = (progress: AllProgress, mode: GameMode): ModeProgress => {
  return progress.modes[mode] ?? defaultModeProgress();
};
