import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../../utils/cn';

export const bannerVariants = cva(
  'flex items-center gap-3 rounded-veil-lg border px-4 py-3 text-sm',
  {
    variants: {
      variant: {
        default: 'border-veil-border bg-veil-surface/50 text-veil-text-secondary',
        info: 'border-veil-info/20 bg-veil-info/10 text-veil-info',
        warning: 'border-veil-warning/20 bg-veil-warning/10 text-veil-warning',
        success: 'border-veil-success/20 bg-veil-success/10 text-veil-success',
        error: 'border-veil-danger/20 bg-veil-danger/10 text-veil-danger',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
);

export type BannerVariant = VariantProps<typeof bannerVariants>['variant'];

export const closeBase =
  'ml-auto inline-flex h-6 w-6 items-center justify-center rounded-veil text-current opacity-60 hover:opacity-100 transition-opacity';

export function bannerCloseStyles(className?: string): string {
  return cn(closeBase, className);
}
