import { cva, type VariantProps } from 'class-variance-authority';

export const toastVariants = cva(
  'relative w-full rounded-onyx-lg border p-4 shadow-lg shadow-onyx-overlay-strong pointer-events-auto',
  {
    variants: {
      variant: {
        default: 'bg-onyx-surface border-onyx-border text-onyx-text-primary',
        success: 'bg-onyx-success/10 border-onyx-success/20 text-onyx-success',
        warning: 'bg-onyx-warning/10 border-onyx-warning/20 text-onyx-warning',
        error: 'bg-onyx-danger/10 border-onyx-danger/20 text-onyx-danger',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
);

export type ToastVariant = VariantProps<typeof toastVariants>['variant'];

export const titleBase = 'text-sm font-semibold text-onyx-text-primary';
export const descriptionBase = 'text-sm text-onyx-text-muted mt-1';
export const actionBase = 'inline-flex items-center justify-center rounded-onyx text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-onyx-accent/70';

export const viewportBase =
  'fixed bottom-0 right-0 z-[100] flex flex-col gap-2 p-4 w-full max-w-sm';
