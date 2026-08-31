import type { VeilThemeConfig, ResolvedVeilTheme } from './types';
import { defaultTheme } from './defaults';

/**
 * Deep-merge user config with defaults.
 */
export function mergeTheme(config: VeilThemeConfig = {}): ResolvedVeilTheme {
  return {
    colors: { ...defaultTheme.colors, ...config.colors },
    radius: { ...defaultTheme.radius, ...config.radius },
    transitions: { ...defaultTheme.transitions, ...config.transitions },
  };
}
