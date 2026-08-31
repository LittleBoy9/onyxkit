import * as React from 'react';
import { selectStyles, labelBase, errorTextBase, wrapperBase, iconBase, type SelectSize } from './Select.styles';
export type { SelectSize } from './Select.styles';
import { cn } from '../../utils/cn';
import type { SlotClassNames } from '../../utils/slots';

export type SelectSlot = 'base' | 'label' | 'trigger' | 'icon' | 'error';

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
  /** Per-slot class overrides. `trigger` also merges with `className`. */
  classNames?: SlotClassNames<SelectSlot>;
}

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  ({ label, error, options, size = 'md', className, classNames, id, ...props }, ref) => {
    // useId must run unconditionally — `id || useId()` would skip the
    // hook whenever a consumer supplies an id, changing hook order.
    const generatedId = React.useId();
    const selectId = id ?? generatedId;

    return (
      <div data-slot="base" className={cn('w-full', classNames?.base)}>
        {label && (
          <label htmlFor={selectId} data-slot="label" className={cn(labelBase, classNames?.label)}>
            {label}
          </label>
        )}
        <div className={wrapperBase}>
          <select
            id={selectId}
            ref={ref}
            data-slot="trigger"
            className={selectStyles({ size, error: !!error, className: cn(classNames?.trigger, className) })}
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
          <div data-slot="icon" className={cn(iconBase, classNames?.icon)}>
            <svg width="15" height="15" viewBox="0 0 15 15" fill="none" className="h-4 w-4">
              <path d="M3.13523 6.15803C3.3241 5.95657 3.64052 5.94637 3.84197 6.13523L7.5 9.56464L11.158 6.13523C11.3595 5.94637 11.6759 5.95657 11.8648 6.15803C12.0536 6.35949 12.0434 6.67591 11.842 6.86477L7.84197 10.6148C7.64964 10.7951 7.35036 10.7951 7.15803 10.6148L3.15803 6.86477C2.95657 6.67591 2.94637 6.35949 3.13523 6.15803Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" />
            </svg>
          </div>
        </div>
        {error && (
          <p id={`${selectId}-error`} data-slot="error" className={cn(errorTextBase, classNames?.error)}>
            {error}
          </p>
        )}
      </div>
    );
  }
);

Select.displayName = 'Select';
