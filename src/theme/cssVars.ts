import type { ResolvedVeilTheme } from './types';

/**
 * Accent hover/active, matching variables.css: a dark ground lifts the accent
 * toward white on hover and presses it toward black on active, while a light
 * ground darkens for both, because lightening on white loses contrast.
 */
function mixAccent(theme: ResolvedVeilTheme, state: 'hover' | 'active'): string {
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
export function themeToCssVars(theme: ResolvedVeilTheme): Record<string, string> {
  return {
    '--veil-ink': theme.colors.ink,
    '--veil-surface': theme.colors.surface,
    '--veil-surface-elevated': theme.colors.surfaceElevated,
    '--veil-surface-2': theme.colors.surface2,
    '--veil-surface-3': theme.colors.surface3,

    '--veil-text-primary': theme.colors.textPrimary,
    '--veil-text-secondary': theme.colors.textSecondary,
    '--veil-text-muted': theme.colors.textMuted,
    '--veil-text-placeholder': theme.colors.textPlaceholder,

    '--veil-accent': theme.colors.accent,
    '--veil-accent-secondary': theme.colors.accentSecondary,
    '--veil-accent-ink': theme.colors.accentInk,

    '--veil-danger': theme.colors.danger,
    '--veil-success': theme.colors.success,
    '--veil-warning': theme.colors.warning,
    '--veil-info': theme.colors.info,

    '--veil-border': theme.colors.border,
    '--veil-border-strong': theme.colors.borderStrong,
    '--veil-border-subtle': theme.colors.borderSubtle,
    '--veil-border-focus': theme.colors.borderFocus,

    '--veil-ring': theme.colors.ring,
    '--veil-overlay': theme.colors.overlay,
    '--veil-overlay-strong': theme.colors.overlayStrong,
    '--veil-overlay-heavy': theme.colors.overlayHeavy,

    '--veil-radius': theme.radius.base,
    '--veil-radius-lg': theme.radius.lg,

    /*
     * Derived tokens have to be re-emitted here, not left to variables.css.
     *
     * A custom property containing var()/calc() is substituted against the
     * element it is *declared* on. --veil-accent-hover and the --veil-radius-*
     * scale are declared on :root, so overriding --veil-accent or
     * --veil-radius on the provider's wrapper left them resolving against
     * :root's defaults — a themed accent kept the stock violet hover, and a
     * themed radius kept the stock 6px scale.
     */
    '--veil-accent-hover': mixAccent(theme, 'hover'),
    '--veil-accent-active': mixAccent(theme, 'active'),

    '--veil-radius-xs': `calc(${theme.radius.base} * 0.5)`,
    '--veil-radius-sm': `calc(${theme.radius.base} * 0.75)`,
    '--veil-radius-md': theme.radius.base,
    '--veil-radius-xl': `calc(${theme.radius.lg} * 1.5)`,

    '--veil-transition-fast': theme.transitions.fast,
    '--veil-transition-base': theme.transitions.base,
    '--veil-transition-slow': theme.transitions.slow,
  };
}

/**
 * Generate a raw CSS string from a resolved theme.
 * Useful for injecting into a `<style>` tag.
 */
export function themeToCssString(theme: ResolvedVeilTheme, selector = ':root'): string {
  const vars = themeToCssVars(theme);
  const declarations = Object.entries(vars)
    .filter(([, v]) => v !== undefined)
    .map(([k, v]) => `  ${k}: ${v};`)
    .join('\n');
  return `${selector} {\n${declarations}\n}`;
}
