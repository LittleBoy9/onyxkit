import onyxkitPreset from '../tailwind-preset.cjs';

/**
 * onyx-* tokens come from the library's shipped preset; only the docs site's own
 * marketing animations are defined here.
 * @type {import('tailwindcss').Config}
 */
export default {
  presets: [onyxkitPreset],
  content: [
    './index.html',
    './src/**/*.{ts,tsx}',
    '../src/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        ink: '#0f0f11',
      },
      keyframes: {
        'onyx-fade-up': {
          '0%': { opacity: '0', transform: 'translateY(18px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'onyx-scale-in': {
          '0%': { opacity: '0', transform: 'scale(.94)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        'onyx-drift': {
          '0%,100%': { transform: 'translate3d(0,0,0) scale(1)' },
          '33%':     { transform: 'translate3d(6%,-8%,0) scale(1.15)' },
          '66%':     { transform: 'translate3d(-7%,5%,0) scale(.92)' },
        },
        'onyx-drift-slow': {
          '0%,100%': { transform: 'translate3d(0,0,0) scale(1.05)' },
          '50%':     { transform: 'translate3d(-9%,7%,0) scale(.95)' },
        },
        'onyx-shimmer': {
          '0%':   { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        'onyx-marquee': {
          '0%':   { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'onyx-pulse-ring': {
          '0%':   { transform: 'scale(.85)', opacity: '.55' },
          '70%':  { transform: 'scale(1.35)', opacity: '0' },
          '100%': { transform: 'scale(1.35)', opacity: '0' },
        },
        'onyx-float': {
          '0%,100%': { transform: 'translateY(0)' },
          '50%':     { transform: 'translateY(-7px)' },
        },
        'onyx-sweep': {
          '0%':   { transform: 'translateX(-120%) skewX(-18deg)' },
          '100%': { transform: 'translateX(220%) skewX(-18deg)' },
        },
      },
      animation: {
        'onyx-fade-up': 'onyx-fade-up .7s cubic-bezier(.16,1,.3,1) both',
        'onyx-scale-in': 'onyx-scale-in .5s cubic-bezier(.16,1,.3,1) both',
        'onyx-drift': 'onyx-drift 22s ease-in-out infinite',
        'onyx-drift-slow': 'onyx-drift-slow 30s ease-in-out infinite',
        'onyx-shimmer': 'onyx-shimmer 6s linear infinite',
        'onyx-marquee': 'onyx-marquee 40s linear infinite',
        'onyx-pulse-ring': 'onyx-pulse-ring 2.4s cubic-bezier(.24,.6,.35,1) infinite',
        'onyx-float': 'onyx-float 5s ease-in-out infinite',
        'onyx-sweep': 'onyx-sweep 2.6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
