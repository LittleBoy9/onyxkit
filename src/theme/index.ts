export type {
  VeilColors,
  VeilRadius,
  VeilTransitions,
  VeilThemeConfig,
  ResolvedVeilTheme,
} from './types';

export { defaultTheme } from './defaults';
export { mergeTheme } from './merge';
export { createTheme } from './createTheme';
export { themeToCssVars, themeToCssString } from './cssVars';
export { ThemeProvider, useTheme } from './ThemeProvider';
export type { ThemeProviderProps } from './ThemeProvider';
