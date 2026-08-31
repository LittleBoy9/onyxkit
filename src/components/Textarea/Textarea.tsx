'use client';
import * as React from 'react';
import { textareaStyles, labelBase, errorTextBase } from './Textarea.styles';
import { cn } from '../../utils/cn';
import type { SlotClassNames } from '../../utils/slots';

export type TextareaSlot = 'base' | 'label' | 'textarea' | 'error';

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: React.ReactNode;
  error?: string;
  /** Per-slot class overrides. `textarea` also merges with `className`. */
  classNames?: SlotClassNames<TextareaSlot>;
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, error, className, classNames, id, ...props }, ref) => {
    // useId must run unconditionally — `id || useId()` would skip the
    // hook whenever a consumer supplies an id, changing hook order.
    const generatedId = React.useId();
    const textareaId = id ?? generatedId;

    return (
      <div data-slot="base" className={cn('w-full', classNames?.base)}>
        {label && (
          <label htmlFor={textareaId} data-slot="label" className={cn(labelBase, classNames?.label)}>
            {label}
          </label>
        )}
        <textarea
          id={textareaId}
          ref={ref}
          data-slot="textarea"
          className={textareaStyles({ error: !!error, className: cn(classNames?.textarea, className) })}
          aria-invalid={!!error}
          aria-describedby={error ? `${textareaId}-error` : undefined}
          {...props}
        />
        {error && (
          <p id={`${textareaId}-error`} data-slot="error" className={cn(errorTextBase, classNames?.error)}>
            {error}
          </p>
        )}
      </div>
    );
  }
);

Textarea.displayName = 'Textarea';
