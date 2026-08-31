import type { OnyxThemeConfig } from './types';

/**
 * Type-safe helper for creating a theme configuration object.
 * Provides autocomplete and validation while offering zero runtime overhead.
 *
 * @example
 * ```ts
 * const customTheme = createTheme({
 *   colors: {
 *     accent: '#6366f1',
 *     danger: 'oklch(60% 0.22 25)',
 *   },
 *   radius: {
 *     base: '8px',
 *     lg: '14px',
 *   },
 * });
 *
 * <ThemeProvider theme={customTheme}>...</ThemeProvider>
 * ```
 */
export function createTheme(config: OnyxThemeConfig): OnyxThemeConfig {
  return config;
}
