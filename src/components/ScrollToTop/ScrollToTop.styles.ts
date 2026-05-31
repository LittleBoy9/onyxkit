import { cva } from 'class-variance-authority';

export const scrollToTopVariants = cva(
  'fixed bottom-6 right-6 z-40 inline-flex h-10 w-10 items-center justify-center rounded-full border border-veil-border bg-veil-surface/90 text-veil-text-secondary shadow-lg backdrop-blur-sm transition-all hover:bg-veil-surface-elevated hover:text-veil-text-primary focus-visible:outline-none focus-visible:ring-[1.5px] focus-visible:ring-veil-accent/70',
  {
    variants: {
      visible: {
        true: 'translate-y-0 opacity-100',
        false: 'translate-y-20 opacity-0 pointer-events-none',
      },
    },
    defaultVariants: {
      visible: false,
    },
  }
);
