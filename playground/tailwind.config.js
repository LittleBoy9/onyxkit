/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{ts,tsx}',
    '../src/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        ink: '#0f0f11',
        'veil-ink': 'rgb(var(--veil-ink))',
        'veil-surface': 'rgb(var(--veil-surface))',
        'veil-surface-elevated': 'rgb(var(--veil-surface-elevated))',
        'veil-text-primary': 'rgb(var(--veil-text-primary))',
        'veil-text-secondary': 'rgb(var(--veil-text-secondary))',
        'veil-text-muted': 'rgb(var(--veil-text-muted))',
        'veil-text-placeholder': 'rgb(var(--veil-text-placeholder))',
        'veil-accent': 'var(--veil-accent)',
        'veil-accent-ink': 'rgb(var(--veil-accent-ink))',
        'veil-danger': 'var(--veil-danger)',
        'veil-success': 'var(--veil-success)',
        'veil-warning': 'var(--veil-warning)',
        'veil-info': 'var(--veil-info)',
        'veil-border': 'var(--veil-border)',
        'veil-border-strong': 'var(--veil-border-strong)',
        'veil-border-subtle': 'var(--veil-border-subtle)',
        'veil-border-focus': 'var(--veil-border-focus)',
        'veil-ring': 'var(--veil-ring)',
        'veil-overlay': 'var(--veil-overlay)',
        'veil-overlay-strong': 'var(--veil-overlay-strong)',
        'veil-overlay-heavy': 'var(--veil-overlay-heavy)',
        amber: {
          accent: '#d4a373',
        },
      },
      borderRadius: {
        veil: 'var(--veil-radius)',
        'veil-lg': 'var(--veil-radius-lg)',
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
