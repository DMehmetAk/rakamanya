export const Colors = {
  // Primary palette (Sky Blue)
  primary: '#006C92',
  primaryContainer: '#00BDFD',
  primaryDim: '#005F81',
  primaryFixed: '#00BDFD',
  primaryFixedDim: '#00AFEA',
  onPrimary: '#FFFFFF',
  onPrimaryContainer: '#003549',
  onPrimaryFixed: '#001A27',
  onPrimaryFixedVariant: '#003E56',
  inversePrimary: '#00BDFD',

  // Secondary palette (Coral Red)
  secondary: '#C31F29',
  secondaryContainer: '#FFC3BE',
  secondaryDim: '#B10E1E',
  secondaryFixed: '#FFC3BE',
  secondaryFixedDim: '#FFAFAA',
  onSecondary: '#FFFFFF',
  onSecondaryContainer: '#940014',
  onSecondaryFixed: '#70000D',
  onSecondaryFixedVariant: '#A60018',

  // Tertiary palette (Purple)
  tertiary: '#A300DA',
  tertiaryContainer: '#E291FF',
  tertiaryDim: '#9000C1',
  tertiaryFixed: '#E291FF',
  tertiaryFixedDim: '#DB7CFF',
  onTertiary: '#FFFFFF',
  onTertiaryContainer: '#530071',
  onTertiaryFixed: '#2D003F',
  onTertiaryFixedVariant: '#600082',

  // Surface / Background
  surface: '#FFFDF0',
  surfaceBright: '#FFFDF0',
  surfaceDim: '#E4E3D2',
  surfaceContainer: '#F6F4E5',
  surfaceContainerHigh: '#F0EFDF',
  surfaceContainerHighest: '#EAE9D8',
  surfaceContainerLow: '#FCFAEC',
  surfaceContainerLowest: '#FFFFFF',
  surfaceVariant: '#EAE9D8',
  surfaceTint: '#006C92',
  background: '#FFFDF0',
  onBackground: '#383830',
  onSurface: '#383830',
  onSurfaceVariant: '#65655B',
  inverseSurface: '#0E0F08',
  inverseOnSurface: '#9E9D92',

  // Outline
  outline: '#818176',
  outlineVariant: '#BBBAAE',

  // Error
  error: '#C0262D',
  errorDim: '#9F0519',
  errorContainer: '#FB5151',
  onError: '#FFFFFF',
  onErrorContainer: '#570008',

  // Game-specific accent colors
  gameYellow: '#FFCC00',
  gameSkyBlue: '#00BFFF',
  gameRed: '#FF4D4D',
  gamePurple: '#BF00FF',
  gameGreen: '#00D97E',
  gameGold: '#FFD700',
  gameBrightGreen: '#00E676',
  gameBrightYellow: '#FFEA00',

  // Shadow colors for toy-style buttons
  shadowYellow: '#C9A500',
  shadowBlue: '#006C92',
  shadowRed: '#A60018',
  shadowPurple: '#600082',
  shadowGreen: '#00A859',
  shadowGold: '#B8860B',

  // Misc
  white: '#FFFFFF',
  black: '#000000',
  transparent: 'transparent',
} as const;

export type ColorKey = keyof typeof Colors;
