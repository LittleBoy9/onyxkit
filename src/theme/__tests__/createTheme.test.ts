import { describe, it, expect } from 'vitest';
import { createTheme } from '../createTheme';

describe('createTheme', () => {
  it('returns the config object as-is', () => {
    const config = {
      colors: { accent: '#d4a373' },
      radius: { base: '8px' },
    };
    expect(createTheme(config)).toBe(config);
  });

  it('accepts partial config', () => {
    const config = { colors: { danger: '#ef4444' } };
    expect(createTheme(config)).toEqual(config);
  });

  it('accepts empty config', () => {
    expect(createTheme({})).toEqual({});
  });
});
