import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../../utils/cn';

export const bannerVariants = cva(
  'flex items-center gap-3 rounded-onyx-lg border px-4 py-3 text-sm',
  {
    variants: {
      variant: {
        default: 'border-onyx-border bg-onyx-surface/50 text-onyx-text-secondary',
        info: 'border-onyx-info/20 bg-onyx-info/10 text-onyx-info',
        warning: 'border-onyx-warning/20 bg-onyx-warning/10 text-onyx-warning',
        success: 'border-onyx-success/20 bg-onyx-success/10 text-onyx-success',
        error: 'border-onyx-danger/20 bg-onyx-danger/10 text-onyx-danger',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
);

export type BannerVariant = VariantProps<typeof bannerVariants>['variant'];

export const closeBase =
  'ml-auto inline-flex h-6 w-6 items-center justify-center rounded-onyx text-current opacity-60 hover:opacity-100 transition-opacity';

export function bannerCloseStyles(className?: string): string {
  return cn(closeBase, className);
}
