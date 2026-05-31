import { cva } from 'class-variance-authority';

export const labelVariants = cva(
  'block text-xs font-medium text-veil-text-muted tracking-wide uppercase mb-1.5',
  {
    variants: {
      size: {
        sm: 'text-[10px]',
        md: 'text-xs',
        lg: 'text-sm',
      },
    },
    defaultVariants: {
      size: 'md',
    },
  }
);

export type LabelSize = 'sm' | 'md' | 'lg';

export const requiredBase = 'text-veil-danger ml-0.5';
