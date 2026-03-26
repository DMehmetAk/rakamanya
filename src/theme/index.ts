export { Colors } from './colors';
export { Typography } from './typography';

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
} as const;

export const BorderRadius = {
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  full: 9999,
} as const;

export const ANSWER_BUTTON_COLORS = [
  { bg: '#FFCC00', shadow: '#C9A500' },
  { bg: '#00BFFF', shadow: '#006C92' },
  { bg: '#FF4D4D', shadow: '#A60018' },
  { bg: '#BF00FF', shadow: '#600082' },
] as const;

export const GAME_MODE_COLORS = {
  closestNumber: { bg: '#00BDFD', shadow: '#005F81' },
  doubleTrouble: { bg: '#FFC3BE', shadow: '#940014' },
  countAndTap: { bg: '#E291FF', shadow: '#600082' },
  easyMath: { bg: '#FFE66D', shadow: '#B18500' },
  missingNumber: { bg: '#00BDFD', shadow: '#005F81' },
  numberMatch: { bg: '#FFC3BE', shadow: '#940014' },
  challenge: { bg: '#2D003F', shadow: '#1A0026' },
} as const;
