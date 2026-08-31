import type { ResolvedVeilTheme } from './types';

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
