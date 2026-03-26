import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import {
  AllProgress,
  loadProgress,
  saveLevelResult,
  getModeProgress,
  ModeProgress,
  defaultAllProgress,
} from '../services/progressService';
import { GameMode } from '../engines/types';

// Re-export for convenience
export type { AllProgress, ModeProgress };
export { getModeProgress };

interface ProgressContextType {
  progress: AllProgress;
  isLoading: boolean;
  recordLevelComplete: (mode: GameMode, level: number, score: number, stars: number) => Promise<void>;
  refreshProgress: () => Promise<void>;
}

const ProgressContext = createContext<ProgressContextType | null>(null);

export const useProgress = () => {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error('useProgress must be used within ProgressProvider');
  return ctx;
};

export const ProgressProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [progress, setProgress] = useState<AllProgress>(defaultAllProgress());
  const [isLoading, setIsLoading] = useState(true);

  const refreshProgress = useCallback(async () => {
    setIsLoading(true);
    const p = await loadProgress();
    setProgress(p);
    setIsLoading(false);
  }, []);

  useEffect(() => {
    refreshProgress();
  }, [refreshProgress]);

  const recordLevelComplete = useCallback(
    async (mode: GameMode, level: number, score: number, stars: number) => {
      const updated = await saveLevelResult(mode, level, score, stars);
      setProgress(updated);
    },
    []
  );

  return (
    <ProgressContext.Provider value={{ progress, isLoading, recordLevelComplete, refreshProgress }}>
      {children}
    </ProgressContext.Provider>
  );
};
