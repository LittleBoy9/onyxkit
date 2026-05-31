import { cva, type VariantProps } from 'class-variance-authority';

export const skeletonVariants = cva(
  'animate-pulse bg-veil-surface-elevated',
  {
    variants: {
      shape: {
        rectangle: 'rounded-veil',
        circle: 'rounded-full',
      },
    },
    defaultVariants: {
      shape: 'rectangle',
    },
  }
);

export type SkeletonShape = VariantProps<typeof skeletonVariants>['shape'];
