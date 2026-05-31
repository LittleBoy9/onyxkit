import { cva, type VariantProps } from '../../utils/cva';

export const inputVariants = cva(
  'flex h-9 w-full rounded-veil border border-veil-border bg-veil-surface/50 px-3 py-1 text-sm text-veil-text-primary shadow-sm transition-colors placeholder:text-veil-text-placeholder focus-visible:outline-none focus-visible:border-veil-border-focus focus-visible:ring-[1px] focus-visible:ring-veil-ring disabled:cursor-not-allowed disabled:opacity-50',
  {
    variants: {
      size: {
        sm: 'h-8 px-2.5 text-xs',
        md: 'h-9 px-3 text-sm',
        lg: 'h-10 px-4 text-sm',
      },
      error: {
        true: 'border-veil-danger focus-visible:border-veil-danger focus-visible:ring-veil-danger/20',
      },
    },
    defaultVariants: {
      size: 'md',
    },
  }
);

export type InputSize = VariantProps<typeof inputVariants>['size'];
