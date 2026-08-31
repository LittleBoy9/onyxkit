import { cva, type VariantProps } from '../../utils/cva';

export const skeletonVariants = cva(
  // A translucent tint of the text colour adapts to both themes, unlike a fixed
  // surface colour which was nearly invisible against the dark page background.
  'block shrink-0 bg-onyx-text-primary/[0.09]',
  {
    variants: {
      shape: {
        /** A line of text. */
        text: 'h-4 w-full rounded-onyx-sm',
        rectangle: 'h-16 w-full rounded-onyx',
        rounded: 'h-16 w-full rounded-onyx-lg',
        /** Square by default so it renders as an actual circle. */
        circle: 'h-10 w-10 rounded-full',
      },
      animation: {
        pulse: 'animate-pulse',
        shimmer: 'onyx-skeleton-shimmer',
        none: '',
      },
    },
    defaultVariants: { shape: 'rectangle', animation: 'pulse' },
  }
);

export type SkeletonShape = NonNullable<VariantProps<typeof skeletonVariants>['shape']>;
export type SkeletonAnimation = NonNullable<VariantProps<typeof skeletonVariants>['animation']>;
