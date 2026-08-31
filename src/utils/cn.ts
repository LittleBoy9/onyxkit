import { type ClassValue, clsx } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

/**
 * tailwind-merge only knows Tailwind's built-in scales. Our custom `veil-*`
 * scales for radius, shadow, duration and opacity are invisible to it, so
 * `cn('rounded-veil-full', 'rounded-none')` used to keep *both* classes and let
 * CSS source order decide — meaning a consumer's `className` override silently
 * lost. Colour utilities were unaffected (any value is valid for a colour
 * group), which is why this only bit the non-colour scales.
 *
 * Registering the scales here makes conflict resolution work everywhere `cn()`
 * is used, so the last class always wins.
 */
const VEIL_RADIUS = ['veil', 'veil-xs', 'veil-sm', 'veil-md', 'veil-lg', 'veil-xl', 'veil-full'];
const VEIL_SHADOW = ['veil-surface', 'veil-overlay', 'veil-field'];
const VEIL_DURATION = ['veil-fast', 'veil-base', 'veil-slow'];
const VEIL_OPACITY = ['veil-disabled'];

const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      rounded: [{ rounded: VEIL_RADIUS }],
      // Only the boxShadow tokens. `shadow-veil-overlay-strong` and friends are
      // shadow *colours*, which tailwind-merge already handles as a colour group.
      shadow: [{ shadow: VEIL_SHADOW }],
      duration: [{ duration: VEIL_DURATION }],
      opacity: [{ opacity: VEIL_OPACITY }],
    },
  },
});

/**
 * Combines clsx and tailwind-merge for clean, conflict-free Tailwind class
 * strings, including this library's custom `veil-*` scales.
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}
