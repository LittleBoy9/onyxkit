import * as React from 'react';
import { textareaStyles, labelBase, errorTextBase } from './Textarea.styles';

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, error, className, id, ...props }, ref) => {
    const textareaId = id || React.useId();

    return (
      <div className="w-full">
        {label && (
          <label htmlFor={textareaId} className={labelBase}>
            {label}
          </label>
        )}
        <textarea
          id={textareaId}
          ref={ref}
          className={textareaStyles({ error: !!error, className })}
          aria-invalid={!!error}
          aria-describedby={error ? `${textareaId}-error` : undefined}
          {...props}
        />
        {error && (
          <p id={`${textareaId}-error`} className={errorTextBase}>
            {error}
          </p>
        )}
      </div>
    );
  }
);

Textarea.displayName = 'Textarea';
