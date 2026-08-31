import { cva, type VariantProps } from 'class-variance-authority';

export const alertVariants = cva(
  'relative w-full rounded-onyx-lg border p-4 [&>svg]:absolute [&>svg]:left-4 [&>svg]:top-4 [&>svg]:h-4 [&>svg]:w-4 [&>svg]:text-current',
  {
    variants: {
      variant: {
        info: 'bg-onyx-info/10 border-onyx-info/20 text-onyx-info',
        success: 'bg-onyx-success/10 border-onyx-success/20 text-onyx-success',
        warning: 'bg-onyx-warning/10 border-onyx-warning/20 text-onyx-warning',
        error: 'bg-onyx-danger/10 border-onyx-danger/20 text-onyx-danger',
      },
    },
    defaultVariants: {
      variant: 'info',
    },
  }
);

export type AlertVariant = VariantProps<typeof alertVariants>['variant'];

export const titleBase = 'mb-1 font-medium leading-none tracking-tight text-onyx-text-primary';
export const descriptionBase = 'text-sm leading-relaxed opacity-90';
