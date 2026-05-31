import * as React from 'react';
import { progressTrackVariants, progressIndicatorStyles, type ProgressSize } from './Progress.styles';

export interface ProgressProps extends React.HTMLAttributes<HTMLDivElement> {
  value?: number;
  max?: number;
  size?: ProgressSize;
  indeterminate?: boolean;
}

export const Progress = React.forwardRef<HTMLDivElement, ProgressProps>(
  ({ value = 0, max = 100, size = 'md', indeterminate, className, ...props }, ref) => {
    const percentage = max > 0 ? Math.min(100, Math.max(0, (value / max) * 100)) : 0;

    return (
      <div
        ref={ref}
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={max}
        aria-valuenow={indeterminate ? undefined : value}
        className={progressTrackVariants({ size, className })}
        {...props}
      >
        <div
          className={progressIndicatorStyles({ value, max, indeterminate })}
          style={{ transform: indeterminate ? undefined : `translateX(-${100 - percentage}%)` }}
        />
      </div>
    );
  }
);

Progress.displayName = 'Progress';
