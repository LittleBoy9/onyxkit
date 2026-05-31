import * as React from 'react';
import {
  circularProgressStyles,
  circularProgressLabelStyles,
} from './CircularProgress.styles';

export interface CircularProgressProps extends React.HTMLAttributes<HTMLDivElement> {
  value?: number;
  size?: number;
  strokeWidth?: number;
  showValue?: boolean;
}

export const CircularProgress = React.forwardRef<HTMLDivElement, CircularProgressProps>(
  ({ value = 0, size = 40, strokeWidth = 3, showValue = true, className, ...props }, ref) => {
    const radius = (size - strokeWidth) / 2;
    const circumference = 2 * Math.PI * radius;
    const clamped = Math.min(100, Math.max(0, value));
    const offset = circumference - (clamped / 100) * circumference;

    return (
      <div ref={ref} className={circularProgressStyles(className)} {...props}>
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90">
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth={strokeWidth}
            className="text-veil-text-primary/[0.06]"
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
            className="text-veil-accent transition-all duration-500 ease-out"
          />
        </svg>
        {showValue && (
          <span className={circularProgressLabelStyles()}>{Math.round(clamped)}%</span>
        )}
      </div>
    );
  }
);
CircularProgress.displayName = 'CircularProgress';
