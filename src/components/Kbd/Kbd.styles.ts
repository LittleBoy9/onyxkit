import { cva } from 'class-variance-authority';

export const kbdVariants = cva(
  'inline-flex items-center justify-center rounded px-1.5 py-0.5 font-mono font-medium tracking-wider text-onyx-text-secondary border border-onyx-border bg-onyx-surface shadow-[0_1px_0px_0px_rgba(255,255,255,0.06)]',
  {
    variants: {
      size: {
        sm: 'text-[10px]',
        md: 'text-[11px]',
        lg: 'text-xs px-2 py-1',
      },
    },
    defaultVariants: {
      size: 'md',
    },
  }
);

export type KbdSize = 'sm' | 'md' | 'lg';
