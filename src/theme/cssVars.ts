import type { ResolvedOnyxTheme } from './types';

/**
 * Accent hover/active, matching variables.css: a dark ground lifts the accent
 * toward white on hover and presses it toward black on active, while a light
 * ground darkens for both, because lightening on white loses contrast.
 */
function mixAccent(theme: ResolvedOnyxTheme, state: 'hover' | 'active'): string {
  const accent = theme.colors.accent;
  if (theme.mode === 'light') {
    return `color-mix(in oklab, ${accent}, black ${state === 'hover' ? 10 : 18}%)`;
  }
  return state === 'hover'
    ? `color-mix(in oklab, ${accent}, white 12%)`
    : `color-mix(in oklab, ${accent}, black 12%)`;
}

/**
 * Map resolved theme values to CSS custom property names.
 * Returns a React `style` object ready for inline application.
 */
export function themeToCssVars(theme: ResolvedOnyxTheme): Record<string, string> {
  return {
    '--onyx-ink': theme.colors.ink,
    '--onyx-surface': theme.colors.surface,
    '--onyx-surface-elevated': theme.colors.surfaceElevated,
    '--onyx-surface-2': theme.colors.surface2,
    '--onyx-surface-3': theme.colors.surface3,

    '--onyx-text-primary': theme.colors.textPrimary,
    '--onyx-text-secondary': theme.colors.textSecondary,
    '--onyx-text-muted': theme.colors.textMuted,
    '--onyx-text-placeholder': theme.colors.textPlaceholder,

    '--onyx-accent': theme.colors.accent,
    '--onyx-accent-secondary': theme.colors.accentSecondary,
    '--onyx-accent-ink': theme.colors.accentInk,

    '--onyx-danger': theme.colors.danger,
    '--onyx-success': theme.colors.success,
    '--onyx-warning': theme.colors.warning,
    '--onyx-info': theme.colors.info,

    '--onyx-border': theme.colors.border,
    '--onyx-border-strong': theme.colors.borderStrong,
    '--onyx-border-subtle': theme.colors.borderSubtle,
    '--onyx-border-focus': theme.colors.borderFocus,

    '--onyx-ring': theme.colors.ring,
    '--onyx-overlay': theme.colors.overlay,
    '--onyx-overlay-strong': theme.colors.overlayStrong,
    '--onyx-overlay-heavy': theme.colors.overlayHeavy,

    '--onyx-radius': theme.radius.base,
    '--onyx-radius-lg': theme.radius.lg,

    /*
     * Derived tokens have to be re-emitted here, not left to variables.css.
     *
     * A custom property containing var()/calc() is substituted against the
     * element it is *declared* on. --onyx-accent-hover and the --onyx-radius-*
     * scale are declared on :root, so overriding --onyx-accent or
     * --onyx-radius on the provider's wrapper left them resolving against
     * :root's defaults — a themed accent kept the stock violet hover, and a
     * themed radius kept the stock 6px scale.
     */
    '--onyx-accent-hover': mixAccent(theme, 'hover'),
    '--onyx-accent-active': mixAccent(theme, 'active'),

    '--onyx-radius-xs': `calc(${theme.radius.base} * 0.5)`,
    '--onyx-radius-sm': `calc(${theme.radius.base} * 0.75)`,
    '--onyx-radius-md': theme.radius.base,
    '--onyx-radius-xl': `calc(${theme.radius.lg} * 1.5)`,

    '--onyx-transition-fast': theme.transitions.fast,
    '--onyx-transition-base': theme.transitions.base,
    '--onyx-transition-slow': theme.transitions.slow,
  };
}

/**
 * Generate a raw CSS string from a resolved theme.
 * Useful for injecting into a `<style>` tag.
 */
export function themeToCssString(theme: ResolvedOnyxTheme, selector = ':root'): string {
  const vars = themeToCssVars(theme);
  const declarations = Object.entries(vars)
    .filter(([, v]) => v !== undefined)
    .map(([k, v]) => `  ${k}: ${v};`)
    .join('\n');
  return `${selector} {\n${declarations}\n}`;
}
