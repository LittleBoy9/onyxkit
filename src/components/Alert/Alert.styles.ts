import { cva, type VariantProps } from 'class-variance-authority';

export const alertVariants = cva(
  'relative w-full rounded-veil-lg border p-4 [&>svg]:absolute [&>svg]:left-4 [&>svg]:top-4 [&>svg]:h-4 [&>svg]:w-4 [&>svg]:text-current',
  {
    variants: {
      variant: {
        info: 'bg-veil-info/10 border-veil-info/20 text-veil-info',
        success: 'bg-veil-success/10 border-veil-success/20 text-veil-success',
        warning: 'bg-veil-warning/10 border-veil-warning/20 text-veil-warning',
        error: 'bg-veil-danger/10 border-veil-danger/20 text-veil-danger',
      },
    },
    defaultVariants: {
      variant: 'info',
    },
  }
);

export type AlertVariant = VariantProps<typeof alertVariants>['variant'];

export const titleBase = 'mb-1 font-medium leading-none tracking-tight text-veil-text-primary';
export const descriptionBase = 'text-sm leading-relaxed opacity-90';
