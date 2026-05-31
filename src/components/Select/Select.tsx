import * as React from 'react';
import { selectStyles, labelBase, errorTextBase, wrapperBase, iconBase, type SelectSize } from './Select.styles';
export type { SelectSize } from './Select.styles';

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface SelectProps extends Omit<React.SelectHTMLAttributes<HTMLSelectElement>, 'size'> {
  label?: string;
  error?: string;
  options: SelectOption[];
  size?: SelectSize;
}

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  ({ label, error, options, size = 'md', className, id, ...props }, ref) => {
    const selectId = id || React.useId();

    return (
      <div className="w-full">
        {label && (
          <label htmlFor={selectId} className={labelBase}>
            {label}
          </label>
        )}
        <div className={wrapperBase}>
          <select
            id={selectId}
            ref={ref}
            className={selectStyles({ size, error: !!error, className })}
            aria-invalid={!!error}
            aria-describedby={error ? `${selectId}-error` : undefined}
            {...props}
          >
            {options.map((opt) => (
              <option key={opt.value} value={opt.value} disabled={opt.disabled}>
                {opt.label}
              </option>
            ))}
          </select>
          <div className={iconBase}>
            <svg width="15" height="15" viewBox="0 0 15 15" fill="none" className="h-4 w-4">
              <path d="M3.13523 6.15803C3.3241 5.95657 3.64052 5.94637 3.84197 6.13523L7.5 9.56464L11.158 6.13523C11.3595 5.94637 11.6759 5.95657 11.8648 6.15803C12.0536 6.35949 12.0434 6.67591 11.842 6.86477L7.84197 10.6148C7.64964 10.7951 7.35036 10.7951 7.15803 10.6148L3.15803 6.86477C2.95657 6.67591 2.94637 6.35949 3.13523 6.15803Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" />
            </svg>
          </div>
        </div>
        {error && (
          <p id={`${selectId}-error`} className={errorTextBase}>
            {error}
          </p>
        )}
      </div>
    );
  }
);

Select.displayName = 'Select';
