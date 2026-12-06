import { describe, it, expect } from 'vitest';
import { themeToCssVars, themeToCssString } from '../cssVars';
import { defaultTheme } from '../defaults';
import { mergeTheme } from '../merge';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

describe('themeToCssVars', () => {
  it('maps all theme values to CSS custom properties', () => {
    const vars = themeToCssVars(defaultTheme);
    expect(vars['--onyx-accent']).toBe('#7B6BF7');
    expect(vars['--onyx-radius']).toBe('6px');
    expect(vars['--onyx-transition-fast']).toBe('100ms');
  });

  it('includes all expected CSS variable keys', () => {
    const vars = themeToCssVars(defaultTheme);
    const keys = Object.keys(vars);
    expect(keys).toContain('--onyx-ink');
    expect(keys).toContain('--onyx-surface');
    expect(keys).toContain('--onyx-text-primary');
    expect(keys).toContain('--onyx-border');
    expect(keys).toContain('--onyx-ring');
    expect(keys).toContain('--onyx-overlay');
    expect(keys).toContain('--onyx-radius-lg');
    expect(keys).toContain('--onyx-transition-base');
  });
});

describe('themeToCssString', () => {
  it('generates a valid CSS block', () => {
    const css = themeToCssString(defaultTheme);
    expect(css).toContain(':root {');
    expect(css).toContain('--onyx-accent: #7B6BF7;');
    expect(css).toContain('}');
  });

  it('uses custom selector when provided', () => {
    const css = themeToCssString(defaultTheme, '[data-onyx-theme]');
    expect(css).toContain('[data-onyx-theme] {');
  });
});

/**
 * A custom property holding var()/calc() is substituted against the element it
 * is declared on. --onyx-accent-hover and the --onyx-radius-* scale live on
 * :root in variables.css, so overriding --onyx-accent or --onyx-radius on the
 * provider's wrapper used to leave them resolving against :root — a themed
 * accent kept the stock violet hover, a themed radius kept the stock 6px scale.
 */
describe('derived tokens follow an overridden base', () => {
  it('re-derives accent hover and active from the theme accent', () => {
    const vars = themeToCssVars(mergeTheme({ colors: { accent: '#FF0000' } }));

    expect(vars['--onyx-accent']).toBe('#FF0000');
    expect(vars['--onyx-accent-hover']).toContain('#FF0000');
    expect(vars['--onyx-accent-active']).toContain('#FF0000');
    // and must not still be pointing at the default violet
    expect(vars['--onyx-accent-hover']).not.toContain('7B6BF7');
  });

  it('lightens on a dark ground and darkens on a light one', () => {
    const dark = themeToCssVars(mergeTheme({ colors: { accent: '#FF0000' } }));
    expect(dark['--onyx-accent-hover']).toContain('white');

    const light = themeToCssVars(mergeTheme({ mode: 'light', colors: { accent: '#FF0000' } }));
    expect(light['--onyx-accent-hover']).toContain('black');
    expect(light['--onyx-accent-hover']).not.toContain('white');
  });

  it('re-derives the whole radius scale from the theme radius', () => {
    const vars = themeToCssVars(mergeTheme({ radius: { base: '20px', lg: '32px' } }));

    expect(vars['--onyx-radius']).toBe('20px');
    expect(vars['--onyx-radius-md']).toBe('20px');
    expect(vars['--onyx-radius-xs']).toBe('calc(20px * 0.5)');
    expect(vars['--onyx-radius-sm']).toBe('calc(20px * 0.75)');
    expect(vars['--onyx-radius-xl']).toBe('calc(32px * 1.5)');
    // not left at the 6px/10px defaults
    for (const key of ['--onyx-radius-xs', '--onyx-radius-sm', '--onyx-radius-xl']) {
      expect(vars[key]).not.toContain('6px');
      expect(vars[key]).not.toContain('10px');
    }
  });

  it('defaults to dark', () => {
    expect(mergeTheme().mode).toBe('dark');
    expect(mergeTheme({ mode: 'light' }).mode).toBe('light');
  });

  it('derives the secondary accent from the accent unless set explicitly', () => {
    const derived = themeToCssVars(mergeTheme({ colors: { accent: '#FF0000' } }));
    // Emitted next to --onyx-accent on the same element, so var() resolves to
    // the themed accent rather than :root's.
    expect(derived['--onyx-accent-secondary']).toContain('var(--onyx-accent)');
    expect(derived['--onyx-accent-secondary']).not.toContain('A78BFA');

    const explicit = themeToCssVars(mergeTheme({ colors: { accent: '#FF0000', accentSecondary: '#00FF00' } }));
    expect(explicit['--onyx-accent-secondary']).toBe('#00FF00');
  });
});

describe('variables.css', () => {
  // A string, not new URL(): under jsdom the global URL is jsdom's, which
  // fileURLToPath rejects.
  const css = readFileSync(resolve(dirname(fileURLToPath(import.meta.url)), '../../styles/variables.css'), 'utf8');
  const declared = (token: string) => css.match(new RegExp(`${token}:\\s*([^;]+);`))?.[1].trim();

  it('derives --onyx-accent-secondary from --onyx-accent, matching the JS default', () => {
    expect(declared('--onyx-accent-secondary')).toContain('var(--onyx-accent)');
    expect(declared('--onyx-accent-secondary')).toBe(defaultTheme.colors.accentSecondary);
  });
});
