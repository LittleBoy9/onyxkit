import * as React from 'react';
import { progressTrackVariants, progressIndicatorStyles, type ProgressSize } from './Progress.styles';
import { cn } from '../../utils/cn';
import type { SlotClassNames } from '../../utils/slots';

export type ProgressSlot = 'base' | 'indicator';

export interface ProgressProps extends React.HTMLAttributes<HTMLDivElement> {
  value?: number;
  max?: number;
  size?: ProgressSize;
  indeterminate?: boolean;
  /** Per-slot class overrides. `base` also merges with `className`. */
  classNames?: SlotClassNames<ProgressSlot>;
}

export const Progress = React.forwardRef<HTMLDivElement, ProgressProps>(
  ({ value = 0, max = 100, size = 'md', indeterminate, className, classNames, ...props }, ref) => {
    const percentage = max > 0 ? Math.min(100, Math.max(0, (value / max) * 100)) : 0;

    return (
      <div
        ref={ref}
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={max}
        aria-valuenow={indeterminate ? undefined : value}
        data-slot="base"
        className={progressTrackVariants({ size, className: cn(classNames?.base, className) })}
        {...props}
      >
        <div
          data-slot="indicator"
          className={cn(progressIndicatorStyles({ value, max, indeterminate }), classNames?.indicator)}
          style={{ transform: indeterminate ? undefined : `translateX(-${100 - percentage}%)` }}
        />
      </div>
    );
  }
);

Progress.displayName = 'Progress';
