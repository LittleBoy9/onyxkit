import * as React from 'react';
import { buttonVariants } from './Button.styles';
import { cn } from '../../utils/cn';
import type { SlotClassNames } from '../../utils/slots';

export type ButtonSlot = 'base' | 'startContent' | 'endContent';

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'outline' | 'ghost' | 'destructive';
  size?: 'sm' | 'md' | 'lg';
  /** Corner rounding, mapped to the `--onyx-radius-*` tokens. */
  radius?: 'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full';
  /** Content rendered before the label (icon, spinner, …). */
  startContent?: React.ReactNode;
  /** Content rendered after the label. */
  endContent?: React.ReactNode;
  /** Per-slot class overrides. `base` also merges with `className`. */
  classNames?: SlotClassNames<ButtonSlot>;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    { variant = 'default', size = 'md', radius = 'md', className, classNames, startContent, endContent, children, ...props },
    ref
  ) => {
    return (
      <button
        ref={ref}
        data-slot="base"
        className={cn(buttonVariants({ variant, size, radius }), classNames?.base, className)}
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
      </button>
    );
  }
);

Button.displayName = 'Button';
