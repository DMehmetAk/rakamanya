import { GameMode, GameResult } from '../engines/types';

export type RootStackParamList = {
  MainTabs: undefined;
  LevelMap: { mode: GameMode };
  CountAndTap: { level: number };
  DoubleTrouble: { level: number };
  EasyMath: { level: number };
  MissingNumber: { level: number };
  ClosestNumber: { level: number };
  NumberMatch: { level: number };
  Challenge: { level: number };
  LevelComplete: { result: GameResult };
  Settings: undefined;
};

export type BottomTabParamList = {
  Home: undefined;
  Awards: undefined;
  Help: undefined;
};
