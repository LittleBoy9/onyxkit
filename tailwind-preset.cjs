/**
 * onyxkit Tailwind CSS preset.
 *
 * Maps the `--onyx-*` design tokens to Tailwind theme keys, so the classes the
 * components use (`bg-onyx-surface`, `rounded-onyx-lg`, `shadow-onyx-overlay`,
 * `duration-onyx-fast`, …) actually generate CSS. Without it, Tailwind finds those
 * class names in onyxkit's files but has no theme value for them, and emits nothing.
 *
 *   // tailwind.config.js
 *   import onyxkit from 'onyxkit/tailwind-preset';
 *   export default {
 *     presets: [onyxkit],
 *     content: ['./src/**\/*.{ts,tsx}', './node_modules/onyxkit/dist/**\/*.js'],
 *   };
 *
 * This file is also the library's own source of truth: the root and playground
 * Tailwind configs use it, so consumers get exactly what the components are built
 * against. Plain CommonJS so it loads from both `require()` and `import` configs.
 */

/**
 * Every colour token is read through color-mix() rather than an RGB tuple, so
 * opacity modifiers (`bg-onyx-accent/10`) work whatever format the token is in.
 * @param {string} name token name without the `--onyx-` prefix
 */
const token = (name) =>
  `color-mix(in srgb, var(--onyx-${name}) calc(<alpha-value> * 100%), transparent)`;

const COLOR_TOKENS = [
  'ink',
  'surface',
  'surface-elevated',
  'surface-2',
  'surface-3',
  'text-primary',
  'text-secondary',
  'text-muted',
  'text-placeholder',
  'accent',
  'accent-hover',
  'accent-active',
  'accent-secondary',
  'accent-ink',
  'danger',
  'success',
  'warning',
  'info',
  'border',
  'border-strong',
  'border-subtle',
  'border-focus',
  'ring',
  'overlay',
  'overlay-strong',
  'overlay-heavy',
];

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [],
  theme: {
    extend: {
      colors: Object.fromEntries(COLOR_TOKENS.map((name) => [`onyx-${name}`, token(name)])),
      borderRadius: {
        onyx: 'var(--onyx-radius)',
        'onyx-xs': 'var(--onyx-radius-xs)',
        'onyx-sm': 'var(--onyx-radius-sm)',
        'onyx-md': 'var(--onyx-radius-md)',
        'onyx-lg': 'var(--onyx-radius-lg)',
        'onyx-xl': 'var(--onyx-radius-xl)',
        'onyx-full': 'var(--onyx-radius-full)',
      },
      boxShadow: {
        'onyx-surface': 'var(--onyx-shadow-surface)',
        'onyx-overlay': 'var(--onyx-shadow-overlay)',
        'onyx-field': 'var(--onyx-shadow-field)',
      },
      opacity: {
        'onyx-disabled': 'var(--onyx-disabled-opacity)',
      },
      transitionDuration: {
        'onyx-fast': 'var(--onyx-transition-fast)',
        'onyx-base': 'var(--onyx-transition-base)',
        'onyx-slow': 'var(--onyx-transition-slow)',
      },
    },
  },
};
