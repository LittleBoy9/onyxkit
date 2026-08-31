'use client';

import * as React from 'react';
import type { OnyxThemeConfig } from './types';
import { mergeTheme } from './merge';
import { themeToCssVars } from './cssVars';

export interface ThemeProviderProps {
  /** Theme configuration — partial overrides of the default Midnight Ink theme. */
  theme?: OnyxThemeConfig;
  /** Additional className for the wrapper element. */
  className?: string;
  /** Child components. */
  children: React.ReactNode;
}

const ThemeContext = React.createContext<OnyxThemeConfig>({});

/**
 * Provides custom theming to all onyxkit components within its subtree.
 *
 * CSS custom properties are injected via inline styles on a wrapper `<div>`,
 * so all child components automatically pick up the themed values.
 *
 * @example
 * ```tsx
 * <ThemeProvider theme={{ colors: { accent: '#6366f1' } }}>
 *   <App />
 * </ThemeProvider>
 * ```
 */
export function ThemeProvider({ theme, className, children }: ThemeProviderProps) {
  const resolved = React.useMemo(() => mergeTheme(theme), [theme]);
  const cssVars = React.useMemo(() => themeToCssVars(resolved), [resolved]);

  return (
    <ThemeContext.Provider value={theme ?? {}}>
      <div
        className={className}
        // colorScheme so native controls (date/time inputs, scrollbars) inside
        // a themed subtree render against the right ground.
        style={{ colorScheme: resolved.mode, ...cssVars }}
        data-onyx-theme=""
        data-mode={resolved.mode}
      >
        {children}
      </div>
    </ThemeContext.Provider>
  );
}

/**
 * Read the current theme configuration from the nearest ThemeProvider.
 * Returns `{}` if no provider is present.
 */
export function useTheme(): OnyxThemeConfig {
  return React.useContext(ThemeContext);
}
