"use client";
import * as React from 'react';
import { checkboxVariants, checkIconBase, indeterminateIconBase, labelBase, wrapperBase } from './Checkbox.styles';
import { cn } from '../../utils/cn';
import type { SlotClassNames } from '../../utils/slots';

export type CheckboxSlot = 'base' | 'control' | 'input' | 'icon' | 'label';

export interface CheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: React.ReactNode;
  indeterminate?: boolean;
  /** Per-slot class overrides. `input` also merges with `className`. */
  classNames?: SlotClassNames<CheckboxSlot>;
}

export const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  ({ label, indeterminate, className, classNames, id, ...props }, ref) => {
    // useId must run unconditionally — `id || useId()` would skip the
    // hook whenever a consumer supplies an id, changing hook order.
    const generatedId = React.useId();
    const checkboxId = id ?? generatedId;
    const innerRef = React.useRef<HTMLInputElement>(null);

    React.useImperativeHandle(ref, () => innerRef.current!);

    React.useEffect(() => {
      if (innerRef.current) {
        innerRef.current.indeterminate = indeterminate || false;
      }
    }, [indeterminate]);

    return (
      <div data-slot="base" className={cn(wrapperBase, classNames?.base)}>
        <div data-slot="control" className={cn('relative flex items-center justify-center', classNames?.control)}>
          <input
            id={checkboxId}
            ref={innerRef}
            type="checkbox"
            data-slot="input"
            className={checkboxVariants({ indeterminate, className: cn(classNames?.input, className) })}
            {...props}
          />
          <svg
            data-slot="icon"
            className={cn(checkIconBase, classNames?.icon)}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={3}
            strokeLinecap="round"
            strokeLinejoin="round"
            width="12"
            height="12"
          >
            <polyline points="20 6 9 17 4 12" />
          </svg>
          <svg
            data-slot="icon"
            className={cn(indeterminateIconBase, classNames?.icon)}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={3}
            strokeLinecap="round"
            strokeLinejoin="round"
            width="12"
            height="12"
          >
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
        </div>
        {label && (
          <label htmlFor={checkboxId} data-slot="label" className={cn(labelBase, classNames?.label)}>
            {label}
          </label>
        )}
      </div>
    );
  }
);

Checkbox.displayName = 'Checkbox';
