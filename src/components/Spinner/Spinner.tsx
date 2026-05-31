import * as React from 'react';
import { spinnerStyles, type SpinnerSize } from './Spinner.styles';
export type { SpinnerSize } from './Spinner.styles';

export interface SpinnerProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: SpinnerSize;
  label?: string;
}

export const Spinner = React.forwardRef<HTMLDivElement, SpinnerProps>(
  ({ size = 'md', label, className, ...props }, ref) => {
    return (
      <div ref={ref} className="inline-flex items-center gap-2" {...props}>
        <div
          className={spinnerStyles({ size, className })}
          role="status"
          aria-label={label || 'Loading'}
        />
        {label && <span className="text-xs text-veil-text-muted">{label}</span>}
      </div>
    );
  }
);

Spinner.displayName = 'Spinner';
