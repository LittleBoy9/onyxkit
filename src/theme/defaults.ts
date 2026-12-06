import type { ResolvedOnyxTheme } from './types';

/**
 * Default onyxkit theme — Midnight Iris
 *
 * Source of truth for the palette. These values MUST stay in sync with the
 * `:root` block in `styles/variables.css` (the CSS layer used when no
 * ThemeProvider is present).
 *
 * Every colour is a plain CSS colour in any format — hex, `rgb()`, `hsl()`,
 * `oklch()`, a named colour. Tailwind reads them through `color-mix()`, so
 * opacity modifiers work whatever format you choose.
 */
export const defaultTheme: ResolvedOnyxTheme = {
  // Midnight Iris is dark-first; light ships as [data-theme="light"].
  mode: 'dark',
  colors: {
    ink: '#0E0F12',
    surface: '#16181C',
    surfaceElevated: '#1E2127',
    surface2: '#1E2127',
    surface3: '#2A2E36',

    textPrimary: '#F1F2F3',
    textSecondary: '#A0A4AB',
    textMuted: '#6E727A',
    textPlaceholder: '#52565E',

    accent: '#7B6BF7',
    // Derived from the accent (matches variables.css), so a theme that only
    // sets `accent` gets a matching secondary instead of the stock lavender.
    accentSecondary: 'color-mix(in oklab, var(--onyx-accent) 76%, white)',
    accentInk: '#FFFFFF',

    danger: '#F05540',
    success: '#25C26B',
    warning: '#E2A93B',
    info: '#4F9CF9',

    border: 'rgba(255, 255, 255, 0.08)',
    borderStrong: 'rgba(255, 255, 255, 0.15)',
    borderSubtle: 'rgba(255, 255, 255, 0.06)',
    borderFocus: 'color-mix(in srgb, var(--onyx-accent) 40%, transparent)',

    ring: 'color-mix(in srgb, var(--onyx-accent) 25%, transparent)',
    overlay: 'oklch(0% 0 0 / 0.6)',
    overlayStrong: 'oklch(0% 0 0 / 0.7)',
    overlayHeavy: 'oklch(0% 0 0 / 0.9)',
  },
  radius: {
    base: '6px',
    lg: '10px',
  },
  transitions: {
    fast: '100ms',
    base: '150ms',
    slow: '250ms',
  },
};
