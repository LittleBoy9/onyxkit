import { cva, type VariantProps } from '../../utils/cva';

export const badgeVariants = cva(
  'inline-flex items-center rounded-onyx border px-2 py-0.5 text-xs font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-onyx-accent focus:ring-offset-1 focus:ring-offset-onyx-ink',
  {
    variants: {
      variant: {
        default: 'border-transparent bg-onyx-accent text-onyx-accent-ink',
        secondary: 'border-transparent bg-onyx-accent-secondary text-onyx-accent-ink',
        outline: 'border-onyx-border text-onyx-text-secondary',
        success: 'border-transparent bg-onyx-success/10 text-onyx-success',
        warning: 'border-transparent bg-onyx-warning/10 text-onyx-warning',
        destructive: 'border-transparent bg-onyx-danger/10 text-onyx-danger',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
);

export type BadgeVariant = VariantProps<typeof badgeVariants>['variant'];
