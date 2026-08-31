/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './src/**/*.{ts,tsx}',
    './playground/src/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        ink: '#0f0f11',
        'onyx-ink': 'color-mix(in srgb, var(--onyx-ink) calc(<alpha-value> * 100%), transparent)',
        'onyx-surface': 'color-mix(in srgb, var(--onyx-surface) calc(<alpha-value> * 100%), transparent)',
        'onyx-surface-elevated': 'color-mix(in srgb, var(--onyx-surface-elevated) calc(<alpha-value> * 100%), transparent)',
        'onyx-surface-2': 'color-mix(in srgb, var(--onyx-surface-2) calc(<alpha-value> * 100%), transparent)',
        'onyx-surface-3': 'color-mix(in srgb, var(--onyx-surface-3) calc(<alpha-value> * 100%), transparent)',
        'onyx-text-primary': 'color-mix(in srgb, var(--onyx-text-primary) calc(<alpha-value> * 100%), transparent)',
        'onyx-text-secondary': 'color-mix(in srgb, var(--onyx-text-secondary) calc(<alpha-value> * 100%), transparent)',
        'onyx-text-muted': 'color-mix(in srgb, var(--onyx-text-muted) calc(<alpha-value> * 100%), transparent)',
        'onyx-text-placeholder': 'color-mix(in srgb, var(--onyx-text-placeholder) calc(<alpha-value> * 100%), transparent)',
        'onyx-accent': 'color-mix(in srgb, var(--onyx-accent) calc(<alpha-value> * 100%), transparent)',
        'onyx-accent-hover': 'color-mix(in srgb, var(--onyx-accent-hover) calc(<alpha-value> * 100%), transparent)',
        'onyx-accent-active': 'color-mix(in srgb, var(--onyx-accent-active) calc(<alpha-value> * 100%), transparent)',
        'onyx-accent-secondary': 'color-mix(in srgb, var(--onyx-accent-secondary) calc(<alpha-value> * 100%), transparent)',
        'onyx-accent-ink': 'color-mix(in srgb, var(--onyx-accent-ink) calc(<alpha-value> * 100%), transparent)',
        'onyx-danger': 'color-mix(in srgb, var(--onyx-danger) calc(<alpha-value> * 100%), transparent)',
        'onyx-success': 'color-mix(in srgb, var(--onyx-success) calc(<alpha-value> * 100%), transparent)',
        'onyx-warning': 'color-mix(in srgb, var(--onyx-warning) calc(<alpha-value> * 100%), transparent)',
        'onyx-info': 'color-mix(in srgb, var(--onyx-info) calc(<alpha-value> * 100%), transparent)',
        'onyx-border': 'color-mix(in srgb, var(--onyx-border) calc(<alpha-value> * 100%), transparent)',
        'onyx-border-strong': 'color-mix(in srgb, var(--onyx-border-strong) calc(<alpha-value> * 100%), transparent)',
        'onyx-border-subtle': 'color-mix(in srgb, var(--onyx-border-subtle) calc(<alpha-value> * 100%), transparent)',
        'onyx-border-focus': 'color-mix(in srgb, var(--onyx-border-focus) calc(<alpha-value> * 100%), transparent)',
        'onyx-ring': 'color-mix(in srgb, var(--onyx-ring) calc(<alpha-value> * 100%), transparent)',
        'onyx-overlay': 'color-mix(in srgb, var(--onyx-overlay) calc(<alpha-value> * 100%), transparent)',
        'onyx-overlay-strong': 'color-mix(in srgb, var(--onyx-overlay-strong) calc(<alpha-value> * 100%), transparent)',
        'onyx-overlay-heavy': 'color-mix(in srgb, var(--onyx-overlay-heavy) calc(<alpha-value> * 100%), transparent)',
        iris: {
          accent: '#7B6BF7',
        },
        purple: {
          muted: '#A78BFA',
        },
      },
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
  plugins: [],
};
