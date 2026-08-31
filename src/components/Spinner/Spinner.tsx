import * as React from 'react';
import { spinnerStyles, type SpinnerSize } from './Spinner.styles';
export type { SpinnerSize } from './Spinner.styles';
import { cn } from '../../utils/cn';
import type { SlotClassNames } from '../../utils/slots';

export type SpinnerSlot = 'base' | 'indicator' | 'label';

export interface SpinnerProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: SpinnerSize;
  label?: string;
  /** Per-slot class overrides. `indicator` also merges with `className`. */
  classNames?: SlotClassNames<SpinnerSlot>;
}

export const Spinner = React.forwardRef<HTMLDivElement, SpinnerProps>(
  ({ size = 'md', label, className, classNames, ...props }, ref) => {
    return (
      <div ref={ref} data-slot="base" className={cn('inline-flex items-center gap-2', classNames?.base)} {...props}>
        <div
          data-slot="indicator"
          className={spinnerStyles({ size, className: cn(classNames?.indicator, className) })}
          role="status"
          aria-label={label || 'Loading'}
        />
        {label && <span data-slot="label" className={cn('text-xs text-onyx-text-muted', classNames?.label)}>{label}</span>}
      </div>
    );
  }
);

Spinner.displayName = 'Spinner';
