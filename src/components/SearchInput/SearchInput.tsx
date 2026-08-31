import * as React from 'react';
import {
  searchInputWrapperStyles,
  searchInputStyles,
  searchInputIconStyles,
  searchInputClearStyles,
  searchInputSpinnerStyles,
} from './SearchInput.styles';
import { cn } from '../../utils/cn';
import type { SlotClassNames } from '../../utils/slots';

export type SearchInputSlot = 'base' | 'icon' | 'input' | 'clear' | 'spinner';

export interface SearchInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  loading?: boolean;
  onClear?: () => void;
  /** Per-slot class overrides. `input` also merges with `className`. */
  classNames?: SlotClassNames<SearchInputSlot>;
}

export const SearchInput = React.forwardRef<HTMLInputElement, SearchInputProps>(
  ({ loading, onClear, value, onChange, className, classNames, ...props }, ref) => {
    const hasValue = value !== undefined && value !== '';

    return (
      <div data-slot="base" className={cn(searchInputWrapperStyles(), classNames?.base)}>
        <span data-slot="icon" className={cn(searchInputIconStyles(), classNames?.icon)}>
          <svg width="15" height="15" viewBox="0 0 15 15" fill="none" className="h-3.5 w-3.5">
            <path d="M10 6.5C10 8.433 8.433 10 6.5 10C4.567 10 3 8.433 3 6.5C3 4.567 4.567 3 6.5 3C8.433 3 10 4.567 10 6.5ZM9.30884 10.0159C8.53901 10.6318 7.56251 11 6.5 11C4.01472 11 2 8.98528 2 6.5C2 4.01472 4.01472 2 6.5 2C8.98528 2 11 4.01472 11 6.5C11 7.56251 10.6318 8.53901 10.0159 9.30884L12.8536 12.1464C13.0488 12.3417 13.0488 12.6583 12.8536 12.8536C12.6583 13.0488 12.3417 13.0488 12.1464 12.8536L9.30884 10.0159Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" />
          </svg>
        </span>
        <input
          ref={ref}
          type="search"
          data-slot="input"
          className={searchInputStyles(cn(classNames?.input, className))}
          value={value}
          onChange={onChange}
          {...props}
        />
        {loading ? (
          <div data-slot="spinner" className={cn(searchInputSpinnerStyles(), classNames?.spinner)}>
            <svg width="15" height="15" viewBox="0 0 15 15" fill="none" className="animate-spin h-4 w-4 text-veil-text-muted">
              <path d="M1.94976 3.99967C1.94976 3.99967 2.81168 2.83333 4.50177 2.33333C6.19186 1.83333 7.75 2.58333 7.75 2.58333" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </div>
        ) : hasValue && onClear ? (
          <button
            type="button"
            data-slot="clear"
            className={cn(searchInputClearStyles(), classNames?.clear)}
            onClick={onClear}
            aria-label="Clear search"
          >
            <svg width="15" height="15" viewBox="0 0 15 15" fill="none" className="h-3.5 w-3.5">
              <path d="M11.7816 4.03157C12.0062 3.80702 12.0062 3.44295 11.7816 3.2184C11.5571 2.99385 11.193 2.99385 10.9685 3.2184L7.50005 6.68682L4.03164 3.2184C3.80708 2.99385 3.44301 2.99385 3.21846 3.2184C2.99391 3.44295 2.99391 3.80702 3.21846 4.03157L6.68688 7.49999L3.21846 10.9684C2.99391 11.193 2.99391 11.557 3.21846 11.7816C3.44301 12.0061 3.80708 12.0061 4.03164 11.7816L7.50005 8.31316L10.9685 11.7816C11.193 12.0061 11.5571 12.0061 11.7816 11.7816C12.0062 11.557 12.0062 11.193 11.7816 10.9684L8.31322 7.49999L11.7816 4.03157Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" />
            </svg>
          </button>
        ) : null}
      </div>
    );
  }
);
SearchInput.displayName = 'SearchInput';
