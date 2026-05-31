import { cva, type VariantProps } from 'class-variance-authority';

export const separatorVariants = cva(
  'shrink-0 bg-veil-text-primary/10',
  {
    variants: {
      orientation: {
        horizontal: 'h-px w-full',
        vertical: 'h-full w-px',
      },
    },
    defaultVariants: {
      orientation: 'horizontal',
    },
  }
);

export type SeparatorOrientation = VariantProps<typeof separatorVariants>['orientation'];

export const labelWrapperBase = 'flex items-center gap-3';
export const labelTextBase = 'text-xs font-medium text-veil-text-muted uppercase tracking-wider';
