import { cva, type VariantProps } from '../../utils/cva';

export const badgeVariants = cva(
  'inline-flex items-center rounded-veil border px-2 py-0.5 text-xs font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-veil-accent focus:ring-offset-1 focus:ring-offset-veil-ink',
  {
    variants: {
      variant: {
        default: 'border-transparent bg-veil-accent text-veil-accent-ink',
        secondary: 'border-transparent bg-veil-text-primary/[0.1] text-veil-text-muted',
        outline: 'border-veil-border text-veil-text-secondary',
        success: 'border-transparent bg-veil-success/10 text-veil-success',
        warning: 'border-transparent bg-veil-warning/10 text-veil-warning',
        destructive: 'border-transparent bg-veil-danger/10 text-veil-danger',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
);

export type BadgeVariant = VariantProps<typeof badgeVariants>['variant'];
