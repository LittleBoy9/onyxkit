import * as React from 'react';
import {
  circularProgressStyles,
  circularProgressLabelStyles,
} from './CircularProgress.styles';
import { cn } from '../../utils/cn';
import type { SlotClassNames } from '../../utils/slots';

export type CircularProgressSlot = 'base' | 'svg' | 'track' | 'indicator' | 'label';

export interface CircularProgressProps extends React.HTMLAttributes<HTMLDivElement> {
  value?: number;
  size?: number;
  strokeWidth?: number;
  showValue?: boolean;
  /** Per-slot class overrides. `base` also merges with `className`. */
  classNames?: SlotClassNames<CircularProgressSlot>;
}

export const CircularProgress = React.forwardRef<HTMLDivElement, CircularProgressProps>(
  ({ value = 0, size = 40, strokeWidth = 3, showValue = true, className, classNames, ...props }, ref) => {
    const radius = (size - strokeWidth) / 2;
    const circumference = 2 * Math.PI * radius;
    const clamped = Math.min(100, Math.max(0, value));
    const offset = circumference - (clamped / 100) * circumference;

    return (
      // The linear Progress reports itself as a progressbar; this one carried
      // no role or value at all, so a screen reader saw an empty box.
      <div
        ref={ref}
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(clamped)}
        aria-valuetext={`${Math.round(clamped)}%`}
        data-slot="base"
        className={circularProgressStyles(cn(classNames?.base, className))}
        {...props}
      >
        <svg data-slot="svg" width={size} height={size} viewBox={`0 0 ${size} ${size}`} className={cn('-rotate-90', classNames?.svg)}>
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth={strokeWidth}
            data-slot="track"
            className={cn('text-veil-text-primary/[0.06]', classNames?.track)}
          />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            data-slot="indicator"
            className={cn('text-veil-accent transition-all duration-500 ease-out', classNames?.indicator)}
          />
        </svg>
        {showValue && (
          <span data-slot="label" className={cn(circularProgressLabelStyles(), classNames?.label)}>{Math.round(clamped)}%</span>
        )}
      </div>
    );
  }
);
CircularProgress.displayName = 'CircularProgress';
