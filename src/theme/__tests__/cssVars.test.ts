import { describe, it, expect } from 'vitest';
import { themeToCssVars, themeToCssString } from '../cssVars';
import { defaultTheme } from '../defaults';

describe('themeToCssVars', () => {
  it('maps all theme values to CSS custom properties', () => {
    const vars = themeToCssVars(defaultTheme);
    expect(vars['--veil-accent']).toBe('#7B6BF7');
    expect(vars['--veil-radius']).toBe('6px');
    expect(vars['--veil-transition-fast']).toBe('100ms');
  });

  it('includes all expected CSS variable keys', () => {
    const vars = themeToCssVars(defaultTheme);
    const keys = Object.keys(vars);
    expect(keys).toContain('--veil-ink');
    expect(keys).toContain('--veil-surface');
    expect(keys).toContain('--veil-text-primary');
    expect(keys).toContain('--veil-border');
    expect(keys).toContain('--veil-ring');
    expect(keys).toContain('--veil-overlay');
    expect(keys).toContain('--veil-radius-lg');
    expect(keys).toContain('--veil-transition-base');
  });
});

describe('themeToCssString', () => {
  it('generates a valid CSS block', () => {
    const css = themeToCssString(defaultTheme);
    expect(css).toContain(':root {');
    expect(css).toContain('--veil-accent: #7B6BF7;');
    expect(css).toContain('}');
  });

  it('uses custom selector when provided', () => {
    const css = themeToCssString(defaultTheme, '[data-veil-theme]');
    expect(css).toContain('[data-veil-theme] {');
  });
});
