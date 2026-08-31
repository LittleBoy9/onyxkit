import { describe, it, expect } from 'vitest';
import { themeToCssVars, themeToCssString } from '../cssVars';
import { defaultTheme } from '../defaults';
import { mergeTheme } from '../merge';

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

/**
 * A custom property holding var()/calc() is substituted against the element it
 * is declared on. --veil-accent-hover and the --veil-radius-* scale live on
 * :root in variables.css, so overriding --veil-accent or --veil-radius on the
 * provider's wrapper used to leave them resolving against :root — a themed
 * accent kept the stock violet hover, a themed radius kept the stock 6px scale.
 */
describe('derived tokens follow an overridden base', () => {
  it('re-derives accent hover and active from the theme accent', () => {
    const vars = themeToCssVars(mergeTheme({ colors: { accent: '#FF0000' } }));

    expect(vars['--veil-accent']).toBe('#FF0000');
    expect(vars['--veil-accent-hover']).toContain('#FF0000');
    expect(vars['--veil-accent-active']).toContain('#FF0000');
    // and must not still be pointing at the default violet
    expect(vars['--veil-accent-hover']).not.toContain('7B6BF7');
  });

  it('lightens on a dark ground and darkens on a light one', () => {
    const dark = themeToCssVars(mergeTheme({ colors: { accent: '#FF0000' } }));
    expect(dark['--veil-accent-hover']).toContain('white');

    const light = themeToCssVars(mergeTheme({ mode: 'light', colors: { accent: '#FF0000' } }));
    expect(light['--veil-accent-hover']).toContain('black');
    expect(light['--veil-accent-hover']).not.toContain('white');
  });

  it('re-derives the whole radius scale from the theme radius', () => {
    const vars = themeToCssVars(mergeTheme({ radius: { base: '20px', lg: '32px' } }));

    expect(vars['--veil-radius']).toBe('20px');
    expect(vars['--veil-radius-md']).toBe('20px');
    expect(vars['--veil-radius-xs']).toBe('calc(20px * 0.5)');
    expect(vars['--veil-radius-sm']).toBe('calc(20px * 0.75)');
    expect(vars['--veil-radius-xl']).toBe('calc(32px * 1.5)');
    // not left at the 6px/10px defaults
    for (const key of ['--veil-radius-xs', '--veil-radius-sm', '--veil-radius-xl']) {
      expect(vars[key]).not.toContain('6px');
      expect(vars[key]).not.toContain('10px');
    }
  });

  it('defaults to dark', () => {
    expect(mergeTheme().mode).toBe('dark');
    expect(mergeTheme({ mode: 'light' }).mode).toBe('light');
  });
});
