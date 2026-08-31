import { describe, it, expect } from 'vitest';
import { cn } from '../cn';

describe('cn', () => {
  it('merges and dedupes standard Tailwind conflicts', () => {
    expect(cn('px-4', 'px-8')).toBe('px-8');
    expect(cn('bg-veil-accent', 'bg-red-500')).toBe('bg-red-500');
  });

  it('resolves conflicts on the custom veil radius scale', () => {
    // Regression: tailwind-merge did not know these scales, so both classes
    // survived and CSS source order decided which won.
    expect(cn('rounded-veil-full', 'rounded-none')).toBe('rounded-none');
    expect(cn('rounded-lg', 'rounded-veil-xl')).toBe('rounded-veil-xl');
    expect(cn('rounded-veil', 'rounded-veil-lg')).toBe('rounded-veil-lg');
  });

  it('resolves conflicts on the veil shadow, duration and opacity scales', () => {
    expect(cn('shadow-veil-overlay', 'shadow-none')).toBe('shadow-none');
    expect(cn('duration-veil-slow', 'duration-100')).toBe('duration-100');
    expect(cn('opacity-veil-disabled', 'opacity-100')).toBe('opacity-100');
  });

  it('keeps a shadow size and a shadow colour together', () => {
    // Different CSS concerns — these must not cancel each other out.
    expect(cn('shadow-lg', 'shadow-veil-overlay-strong')).toBe('shadow-lg shadow-veil-overlay-strong');
  });

  it('supports conditional and array inputs via clsx', () => {
    const off = false as boolean;
    expect(cn('a', off && 'b', ['c', null], { d: true, e: false })).toBe('a c d');
  });
});
