import { cva, type VariantProps } from '../../utils/cva';

export const buttonVariants = cva(
  'inline-flex items-center justify-center font-medium transition-all duration-150 focus-visible:outline-none focus-visible:ring-[1.5px] focus-visible:ring-onyx-accent/70 focus-visible:ring-offset-2 focus-visible:ring-offset-onyx-ink disabled:pointer-events-none disabled:opacity-40',
  {
    variants: {
      variant: {
        default: 'bg-onyx-accent text-onyx-accent-ink hover:bg-onyx-accent-hover active:bg-onyx-accent-active',
        outline:
          'border border-onyx-border bg-transparent text-onyx-text-primary hover:bg-onyx-text-primary/[0.05] hover:border-onyx-border-strong',
        ghost:
          'bg-transparent text-onyx-text-secondary hover:bg-onyx-text-primary/[0.05] hover:text-onyx-text-primary',
        destructive:
          'bg-onyx-danger/10 text-onyx-danger border border-onyx-danger/20 hover:bg-onyx-danger/20 hover:border-onyx-danger/30',
      },
      size: {
        sm: 'h-8 px-3 text-xs gap-1.5',
        md: 'h-10 px-4 text-sm gap-2',
        lg: 'h-11 px-5 text-sm gap-2',
      },
      /**
       * Corner rounding. Every option maps to a `--onyx-radius-*` token, so it
       * still follows the theme rather than hardcoding pixels — `md` is the
       * library default.
       */
      radius: {
        none: 'rounded-none',
        sm: 'rounded-onyx-sm',
        md: 'rounded-onyx',
        lg: 'rounded-onyx-lg',
        xl: 'rounded-onyx-xl',
        full: 'rounded-onyx-full',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'md',
      radius: 'md',
    },
  }
);

export type ButtonVariant = VariantProps<typeof buttonVariants>['variant'];
export type ButtonSize = VariantProps<typeof buttonVariants>['size'];
export type ButtonRadius = VariantProps<typeof buttonVariants>['radius'];
