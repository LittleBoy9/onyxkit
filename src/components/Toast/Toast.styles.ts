import { cva, type VariantProps } from 'class-variance-authority';

export const toastVariants = cva(
  'relative w-full rounded-veil-lg border p-4 shadow-lg shadow-veil-overlay-strong pointer-events-auto',
  {
    variants: {
      variant: {
        default: 'bg-veil-surface border-veil-border text-veil-text-primary',
        success: 'bg-veil-success/10 border-veil-success/20 text-veil-success',
        warning: 'bg-veil-warning/10 border-veil-warning/20 text-veil-warning',
        error: 'bg-veil-danger/10 border-veil-danger/20 text-veil-danger',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
);

export type ToastVariant = VariantProps<typeof toastVariants>['variant'];

export const titleBase = 'text-sm font-semibold text-veil-text-primary';
export const descriptionBase = 'text-sm text-veil-text-muted mt-1';
export const actionBase = 'inline-flex items-center justify-center rounded-veil text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-veil-accent/70';

export const viewportBase =
  'fixed bottom-0 right-0 z-[100] flex flex-col gap-2 p-4 w-full max-w-sm';
