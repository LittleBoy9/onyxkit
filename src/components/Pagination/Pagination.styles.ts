import { cva, type VariantProps } from 'class-variance-authority';

export const paginationItemVariants = cva(
  'inline-flex items-center justify-center rounded-onyx text-sm font-medium transition-all duration-150 focus-visible:outline-none focus-visible:ring-[1.5px] focus-visible:ring-onyx-accent/70 focus-visible:ring-offset-2 focus-visible:ring-offset-onyx-ink disabled:pointer-events-none disabled:opacity-40 min-w-[2.25rem] h-9 px-3',
  {
    variants: {
      variant: {
        default: 'text-onyx-text-secondary hover:bg-onyx-text-primary/[0.05] hover:text-onyx-text-primary',
        active: 'bg-onyx-accent text-onyx-accent-ink hover:bg-onyx-accent-hover',
        outline: 'border border-onyx-border-strong text-onyx-text-secondary hover:bg-onyx-text-primary/[0.05] hover:text-onyx-text-primary hover:border-onyx-border-strong',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
);

export type PaginationItemVariant = VariantProps<typeof paginationItemVariants>['variant'];

export const ellipsisBase = 'flex h-9 min-w-[2.25rem] items-center justify-center text-onyx-text-muted';
export const wrapperBase = 'flex items-center gap-1';
