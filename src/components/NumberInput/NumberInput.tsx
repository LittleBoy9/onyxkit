"use client";
import * as React from 'react';
import {
  numberInputWrapperStyles,
  numberInputStyles,
  numberInputButtonStyles,
} from './NumberInput.styles';

export interface NumberInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type' | 'onChange'> {
  value?: number;
  defaultValue?: number;
  onValueChange?: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
}

export const NumberInput = React.forwardRef<HTMLInputElement, NumberInputProps>(
  (
    {
      value: controlledValue,
      defaultValue,
      onValueChange,
      min,
      max,
      step = 1,
      className,
      disabled,
      ...props
    },
    ref
  ) => {
    const isControlled = controlledValue !== undefined;
    const [internalValue, setInternalValue] = React.useState(defaultValue ?? 0);
    const value = isControlled ? controlledValue : internalValue;

    const clamp = (v: number) => {
      let next = v;
      if (min !== undefined) next = Math.max(min, next);
      if (max !== undefined) next = Math.min(max, next);
      return next;
    };

    const update = (next: number) => {
      const clamped = clamp(next);
      if (!isControlled) setInternalValue(clamped);
      onValueChange?.(clamped);
    };

    const increment = () => update(value + step);
    const decrement = () => update(value - step);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const parsed = parseFloat(e.target.value);
      if (!isNaN(parsed)) {
        update(parsed);
      }
    };

    const canDecrement = min === undefined || value > min;
    const canIncrement = max === undefined || value < max;

    return (
      <div className={numberInputWrapperStyles()}>
        <button
          type="button"
          disabled={disabled || !canDecrement}
          className={numberInputButtonStyles({ action: 'decrement' })}
          onClick={decrement}
          aria-label="Decrease"
        >
          <svg width="15" height="15" viewBox="0 0 15 15" fill="none" className="h-3.5 w-3.5">
            <path d="M2.25 7.5C2.25 7.22386 2.47386 7 2.75 7H12.25C12.5261 7 12.75 7.22386 12.75 7.5C12.75 7.77614 12.5261 8 12.25 8H2.75C2.47386 8 2.25 7.77614 2.25 7.5Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" />
          </svg>
        </button>
        <input
          ref={ref}
          type="number"
          value={value}
          onChange={handleChange}
          disabled={disabled}
          className={numberInputStyles(className)}
          min={min}
          max={max}
          step={step}
          {...props}
        />
        <button
          type="button"
          disabled={disabled || !canIncrement}
          className={numberInputButtonStyles({ action: 'increment' })}
          onClick={increment}
          aria-label="Increase"
        >
          <svg width="15" height="15" viewBox="0 0 15 15" fill="none" className="h-3.5 w-3.5">
            <path d="M8 2.75C8 2.47386 7.77614 2.25 7.5 2.25C7.22386 2.25 7 2.47386 7 2.75V7H2.75C2.47386 7 2.25 7.22386 2.25 7.5C2.25 7.77614 2.47386 8 2.75 8H7V12.25C7 12.5261 7.22386 12.75 7.5 12.75C7.77614 12.75 8 12.5261 8 12.25V8H12.25C12.5261 8 12.75 7.77614 12.75 7.5C12.75 7.22386 12.5261 7 12.25 7H8V2.75Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" />
          </svg>
        </button>
      </div>
    );
  }
);
NumberInput.displayName = 'NumberInput';
