import type { OnyxThemeConfig, ResolvedOnyxTheme } from './types';
import { defaultTheme } from './defaults';

/**
 * Deep-merge user config with defaults.
 */
export function mergeTheme(config: OnyxThemeConfig = {}): ResolvedOnyxTheme {
  return {
    mode: config.mode ?? defaultTheme.mode,
    colors: { ...defaultTheme.colors, ...config.colors },
    radius: { ...defaultTheme.radius, ...config.radius },
    transitions: { ...defaultTheme.transitions, ...config.transitions },
  };
}
