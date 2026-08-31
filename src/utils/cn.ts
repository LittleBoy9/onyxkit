import { type ClassValue, clsx } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

/**
 * tailwind-merge only knows Tailwind's built-in scales. Our custom `onyx-*`
 * scales for radius, shadow, duration and opacity are invisible to it, so
 * `cn('rounded-onyx-full', 'rounded-none')` used to keep *both* classes and let
 * CSS source order decide — meaning a consumer's `className` override silently
 * lost. Colour utilities were unaffected (any value is valid for a colour
 * group), which is why this only bit the non-colour scales.
 *
 * Registering the scales here makes conflict resolution work everywhere `cn()`
 * is used, so the last class always wins.
 */
const ONYX_RADIUS = ['onyx', 'onyx-xs', 'onyx-sm', 'onyx-md', 'onyx-lg', 'onyx-xl', 'onyx-full'];
const ONYX_SHADOW = ['onyx-surface', 'onyx-overlay', 'onyx-field'];
const ONYX_DURATION = ['onyx-fast', 'onyx-base', 'onyx-slow'];
const ONYX_OPACITY = ['onyx-disabled'];

const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      rounded: [{ rounded: ONYX_RADIUS }],
      // Only the boxShadow tokens. `shadow-onyx-overlay-strong` and friends are
      // shadow *colours*, which tailwind-merge already handles as a colour group.
      shadow: [{ shadow: ONYX_SHADOW }],
      duration: [{ duration: ONYX_DURATION }],
      opacity: [{ opacity: ONYX_OPACITY }],
    },
  },
});

/**
 * Combines clsx and tailwind-merge for clean, conflict-free Tailwind class
 * strings, including this library's custom `onyx-*` scales.
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}
