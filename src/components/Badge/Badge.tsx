import * as React from 'react';
import { badgeVariants } from './Badge.styles';
import { cn } from '../../utils/cn';
import type { SlotClassNames } from '../../utils/slots';

export type BadgeSlot = 'base' | 'startContent' | 'endContent';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'secondary' | 'outline' | 'success' | 'warning' | 'destructive';
  /** Content rendered before the label (icon, dot, …). */
  startContent?: React.ReactNode;
  /** Content rendered after the label. */
  endContent?: React.ReactNode;
  /** Per-slot class overrides. `base` also merges with `className`. */
  classNames?: SlotClassNames<BadgeSlot>;
}

export const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  ({ variant = 'default', className, classNames, startContent, endContent, children, ...props }, ref) => {
    return (
      <span
        ref={ref}
        data-slot="base"
        className={cn(badgeVariants({ variant }), classNames?.base, className)}
        {...props}
      >
        {startContent != null && (
          <span data-slot="startContent" className={cn('inline-flex shrink-0', classNames?.startContent)}>
            {startContent}
          </span>
        )}
        {children}
        {endContent != null && (
          <span data-slot="endContent" className={cn('inline-flex shrink-0', classNames?.endContent)}>
            {endContent}
          </span>
        )}
      </span>
    );
  }
);

Badge.displayName = 'Badge';
