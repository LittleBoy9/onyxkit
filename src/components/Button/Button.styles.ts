import { cva, type VariantProps } from '../../utils/cva';

export const buttonVariants = cva(
  'inline-flex items-center justify-center font-medium transition-all duration-150 focus-visible:outline-none focus-visible:ring-[1.5px] focus-visible:ring-veil-accent/70 focus-visible:ring-offset-2 focus-visible:ring-offset-veil-ink disabled:pointer-events-none disabled:opacity-40',
  {
    variants: {
      variant: {
        default: 'bg-veil-accent text-veil-accent-ink hover:bg-veil-accent-hover active:bg-veil-accent-active',
        outline:
          'border border-veil-border bg-transparent text-veil-text-primary hover:bg-veil-text-primary/[0.05] hover:border-veil-border-strong',
        ghost:
          'bg-transparent text-veil-text-secondary hover:bg-veil-text-primary/[0.05] hover:text-veil-text-primary',
        destructive:
          'bg-veil-danger/10 text-veil-danger border border-veil-danger/20 hover:bg-veil-danger/20 hover:border-veil-danger/30',
      },
      size: {
        sm: 'h-8 px-3 text-xs gap-1.5',
        md: 'h-10 px-4 text-sm gap-2',
        lg: 'h-11 px-5 text-sm gap-2',
      },
      /**
       * Corner rounding. Every option maps to a `--veil-radius-*` token, so it
       * still follows the theme rather than hardcoding pixels — `md` is the
       * library default.
       */
      radius: {
        none: 'rounded-none',
        sm: 'rounded-veil-sm',
        md: 'rounded-veil',
        lg: 'rounded-veil-lg',
        xl: 'rounded-veil-xl',
        full: 'rounded-veil-full',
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
