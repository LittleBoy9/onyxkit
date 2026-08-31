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
        'veil-ink': 'color-mix(in srgb, var(--veil-ink) calc(<alpha-value> * 100%), transparent)',
        'veil-surface': 'color-mix(in srgb, var(--veil-surface) calc(<alpha-value> * 100%), transparent)',
        'veil-surface-elevated': 'color-mix(in srgb, var(--veil-surface-elevated) calc(<alpha-value> * 100%), transparent)',
        'veil-surface-2': 'color-mix(in srgb, var(--veil-surface-2) calc(<alpha-value> * 100%), transparent)',
        'veil-surface-3': 'color-mix(in srgb, var(--veil-surface-3) calc(<alpha-value> * 100%), transparent)',
        'veil-text-primary': 'color-mix(in srgb, var(--veil-text-primary) calc(<alpha-value> * 100%), transparent)',
        'veil-text-secondary': 'color-mix(in srgb, var(--veil-text-secondary) calc(<alpha-value> * 100%), transparent)',
        'veil-text-muted': 'color-mix(in srgb, var(--veil-text-muted) calc(<alpha-value> * 100%), transparent)',
        'veil-text-placeholder': 'color-mix(in srgb, var(--veil-text-placeholder) calc(<alpha-value> * 100%), transparent)',
        'veil-accent': 'color-mix(in srgb, var(--veil-accent) calc(<alpha-value> * 100%), transparent)',
        'veil-accent-hover': 'color-mix(in srgb, var(--veil-accent-hover) calc(<alpha-value> * 100%), transparent)',
        'veil-accent-active': 'color-mix(in srgb, var(--veil-accent-active) calc(<alpha-value> * 100%), transparent)',
        'veil-accent-secondary': 'color-mix(in srgb, var(--veil-accent-secondary) calc(<alpha-value> * 100%), transparent)',
        'veil-accent-ink': 'color-mix(in srgb, var(--veil-accent-ink) calc(<alpha-value> * 100%), transparent)',
        'veil-danger': 'color-mix(in srgb, var(--veil-danger) calc(<alpha-value> * 100%), transparent)',
        'veil-success': 'color-mix(in srgb, var(--veil-success) calc(<alpha-value> * 100%), transparent)',
        'veil-warning': 'color-mix(in srgb, var(--veil-warning) calc(<alpha-value> * 100%), transparent)',
        'veil-info': 'color-mix(in srgb, var(--veil-info) calc(<alpha-value> * 100%), transparent)',
        'veil-border': 'color-mix(in srgb, var(--veil-border) calc(<alpha-value> * 100%), transparent)',
        'veil-border-strong': 'color-mix(in srgb, var(--veil-border-strong) calc(<alpha-value> * 100%), transparent)',
        'veil-border-subtle': 'color-mix(in srgb, var(--veil-border-subtle) calc(<alpha-value> * 100%), transparent)',
        'veil-border-focus': 'color-mix(in srgb, var(--veil-border-focus) calc(<alpha-value> * 100%), transparent)',
        'veil-ring': 'color-mix(in srgb, var(--veil-ring) calc(<alpha-value> * 100%), transparent)',
        'veil-overlay': 'color-mix(in srgb, var(--veil-overlay) calc(<alpha-value> * 100%), transparent)',
        'veil-overlay-strong': 'color-mix(in srgb, var(--veil-overlay-strong) calc(<alpha-value> * 100%), transparent)',
        'veil-overlay-heavy': 'color-mix(in srgb, var(--veil-overlay-heavy) calc(<alpha-value> * 100%), transparent)',
        iris: {
          accent: '#7B6BF7',
        },
        purple: {
          muted: '#A78BFA',
        },
      },
      borderRadius: {
        veil: 'var(--veil-radius)',
        'veil-xs': 'var(--veil-radius-xs)',
        'veil-sm': 'var(--veil-radius-sm)',
        'veil-md': 'var(--veil-radius-md)',
        'veil-lg': 'var(--veil-radius-lg)',
        'veil-xl': 'var(--veil-radius-xl)',
        'veil-full': 'var(--veil-radius-full)',
      },
      boxShadow: {
        'veil-surface': 'var(--veil-shadow-surface)',
        'veil-overlay': 'var(--veil-shadow-overlay)',
        'veil-field': 'var(--veil-shadow-field)',
      },
      opacity: {
        'veil-disabled': 'var(--veil-disabled-opacity)',
      },
      transitionDuration: {
        'veil-fast': 'var(--veil-transition-fast)',
        'veil-base': 'var(--veil-transition-base)',
        'veil-slow': 'var(--veil-transition-slow)',
      },
    },
  },
  plugins: [],
};
