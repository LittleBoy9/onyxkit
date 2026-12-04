import onyxkitPreset from './tailwind-preset.cjs';

/**
 * Every onyx-* token comes from the shipped preset (tailwind-preset.cjs), so the
 * library is built against exactly the theme consumers get. Add tokens there.
 * @type {import('tailwindcss').Config}
 */
export default {
  presets: [onyxkitPreset],
  content: [
    './src/**/*.{ts,tsx}',
    './playground/src/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        ink: '#0f0f11',
        iris: {
          accent: '#7B6BF7',
        },
        purple: {
          muted: '#A78BFA',
        },
      },
    },
  },
  plugins: [],
};
