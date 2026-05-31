"use client";
import * as React from 'react';
import { checkboxVariants, checkIconBase, indeterminateIconBase, labelBase, wrapperBase } from './Checkbox.styles';

export interface CheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: string;
  indeterminate?: boolean;
}

export const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  ({ label, indeterminate, className, id, ...props }, ref) => {
    const checkboxId = id || React.useId();
    const innerRef = React.useRef<HTMLInputElement>(null);

    React.useImperativeHandle(ref, () => innerRef.current!);

    React.useEffect(() => {
      if (innerRef.current) {
        innerRef.current.indeterminate = indeterminate || false;
      }
    }, [indeterminate]);

    return (
      <div className={wrapperBase}>
        <div className="relative flex items-center justify-center">
          <input
            id={checkboxId}
            ref={innerRef}
            type="checkbox"
            className={checkboxVariants({ indeterminate, className })}
            {...props}
          />
          <svg
            className={checkIconBase}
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
            className={indeterminateIconBase}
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
          <label htmlFor={checkboxId} className={labelBase}>
            {label}
          </label>
        )}
      </div>
    );
  }
);

Checkbox.displayName = 'Checkbox';
