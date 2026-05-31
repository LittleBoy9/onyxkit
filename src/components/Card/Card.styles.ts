import { cva, type VariantProps } from 'class-variance-authority';

export const cardVariants = cva(
  'rounded-veil-lg border transition-colors',
  {
    variants: {
      variant: {
        default: 'border-veil-border bg-veil-surface/80',
        elevated: 'border-veil-border bg-veil-surface-elevated shadow-lg shadow-black/20',
        ghost: 'border-transparent bg-transparent',
        outline: 'border-veil-border-strong bg-transparent',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
);

export type CardVariant = VariantProps<typeof cardVariants>['variant'];

export const cardHeaderBase =
  'flex flex-col space-y-1.5 p-5 border-b border-veil-border-subtle';
export const cardContentBase = 'p-5';
export const cardFooterBase =
  'flex items-center p-5 border-t border-veil-border-subtle';
