import { describe, it, expect } from 'vitest';
import { mergeTheme } from '../merge';
import { defaultTheme } from '../defaults';

describe('mergeTheme', () => {
  it('returns defaults when no config is passed', () => {
    const result = mergeTheme();
    expect(result.colors.accent).toBe(defaultTheme.colors.accent);
    expect(result.radius.base).toBe(defaultTheme.radius.base);
    expect(result.transitions.fast).toBe(defaultTheme.transitions.fast);
  });

  it('overrides individual color values', () => {
    const result = mergeTheme({
      colors: { accent: '#2FA084', accentSecondary: '#4A4466', danger: '#ef4444' },
    });
    expect(result.colors.accent).toBe('#2FA084');
    expect(result.colors.accentSecondary).toBe('#4A4466');
    expect(result.colors.danger).toBe('#ef4444');
    // Unchanged values fall back to defaults
    expect(result.colors.success).toBe(defaultTheme.colors.success);
  });

  it('overrides radius values', () => {
    const result = mergeTheme({
      radius: { base: '8px', lg: '16px' },
    });
    expect(result.radius.base).toBe('8px');
    expect(result.radius.lg).toBe('16px');
  });

  it('overrides transition values', () => {
    const result = mergeTheme({
      transitions: { fast: '50ms', slow: '400ms' },
    });
    expect(result.transitions.fast).toBe('50ms');
    expect(result.transitions.slow).toBe('400ms');
    expect(result.transitions.base).toBe(defaultTheme.transitions.base);
  });

  it('deep-merges across all categories simultaneously', () => {
    const result = mergeTheme({
      colors: { accent: 'oklch(60% 0.2 200)' },
      radius: { base: '4px' },
    });
    expect(result.colors.accent).toBe('oklch(60% 0.2 200)');
    expect(result.radius.base).toBe('4px');
    expect(result.transitions.fast).toBe(defaultTheme.transitions.fast);
  });
});
