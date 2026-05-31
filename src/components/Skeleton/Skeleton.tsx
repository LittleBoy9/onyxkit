import * as React from 'react';
import { skeletonVariants, type SkeletonShape } from './Skeleton.styles';

export interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  shape?: SkeletonShape;
}

export const Skeleton = React.forwardRef<HTMLDivElement, SkeletonProps>(
  ({ shape = 'rectangle', className, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={skeletonVariants({ shape, className })}
        aria-busy="true"
        aria-live="polite"
        {...props}
      />
    );
  }
);

Skeleton.displayName = 'Skeleton';
