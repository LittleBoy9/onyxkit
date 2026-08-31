import { cva, type VariantProps } from 'class-variance-authority';

export const paginationItemVariants = cva(
  'inline-flex items-center justify-center rounded-veil text-sm font-medium transition-all duration-150 focus-visible:outline-none focus-visible:ring-[1.5px] focus-visible:ring-veil-accent/70 focus-visible:ring-offset-2 focus-visible:ring-offset-veil-ink disabled:pointer-events-none disabled:opacity-40 min-w-[2.25rem] h-9 px-3',
  {
    variants: {
      variant: {
        default: 'text-veil-text-secondary hover:bg-veil-text-primary/[0.05] hover:text-veil-text-primary',
        active: 'bg-veil-accent text-veil-accent-ink hover:bg-veil-accent-hover',
        outline: 'border border-veil-border-strong text-veil-text-secondary hover:bg-veil-text-primary/[0.05] hover:text-veil-text-primary hover:border-veil-border-strong',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
);

export type PaginationItemVariant = VariantProps<typeof paginationItemVariants>['variant'];

export const ellipsisBase = 'flex h-9 min-w-[2.25rem] items-center justify-center text-veil-text-muted';
export const wrapperBase = 'flex items-center gap-1';
