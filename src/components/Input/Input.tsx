import * as React from 'react';
import { inputVariants } from './Input.styles';
import { cn } from '../../utils/cn';
import type { SlotClassNames } from '../../utils/slots';

export type InputSlot = 'base' | 'input' | 'startContent' | 'endContent';

export interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  inputSize?: 'sm' | 'md' | 'lg';
  error?: boolean;
  /** Content rendered inside the field, before the input (icon, prefix, …). */
  startContent?: React.ReactNode;
  /** Content rendered inside the field, after the input (icon, action, …). */
  endContent?: React.ReactNode;
  /** Per-slot class overrides. `base` applies to the wrapper (affix mode only). */
  classNames?: SlotClassNames<InputSlot>;
}

// Wrapper chrome for the affix path — mirrors inputVariants but reacts to
// focus-within so the ring shows while the inner input is focused.
const wrapperSizes = {
  sm: 'h-8 px-2.5 gap-1.5 text-xs',
  md: 'h-9 px-3 gap-2 text-sm',
  lg: 'h-10 px-4 gap-2 text-sm',
} as const;

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ inputSize = 'md', error, className, classNames, startContent, endContent, ...props }, ref) => {
    // Fast path: no affixes → bare input, identical to before.
    if (startContent == null && endContent == null) {
      return (
        <input
          ref={ref}
          data-slot="input"
          className={cn(inputVariants({ size: inputSize, error }), classNames?.input, className)}
          {...props}
        />
      );
    }

    return (
      <div
        data-slot="base"
        className={cn(
          'flex w-full items-center rounded-veil border border-veil-border bg-veil-surface/50 text-veil-text-primary shadow-sm transition-colors',
          'focus-within:border-veil-border-focus focus-within:ring-[1px] focus-within:ring-veil-ring',
          wrapperSizes[inputSize],
          error && 'border-veil-danger focus-within:border-veil-danger focus-within:ring-veil-danger/20',
          classNames?.base
        )}
      >
        {startContent != null && (
          <span data-slot="startContent" className={cn('inline-flex shrink-0 text-veil-text-muted', classNames?.startContent)}>
            {startContent}
          </span>
        )}
        <input
          ref={ref}
          data-slot="input"
          className={cn(
            'min-w-0 flex-1 bg-transparent outline-none placeholder:text-veil-text-placeholder disabled:cursor-not-allowed disabled:opacity-50',
            classNames?.input,
            className
          )}
          {...props}
        />
        {endContent != null && (
          <span data-slot="endContent" className={cn('inline-flex shrink-0 text-veil-text-muted', classNames?.endContent)}>
            {endContent}
          </span>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';
