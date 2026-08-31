"use client";
import * as React from 'react';
import { comboboxTriggerStyles, comboboxContentStyles, comboboxItemStyles, comboboxEmptyStyles } from './Combobox.styles';
import { cn } from '../../utils/cn';
import type { SlotClassNames } from '../../utils/slots';

export type ComboboxSlot =
  | 'base' | 'trigger' | 'value' | 'icon' | 'content' | 'search' | 'item' | 'empty' | 'itemIcon';

export interface ComboboxOption {
  value: string;
  label: string;
}

export interface ComboboxProps {
  options: ComboboxOption[];
  value?: string;
  onValueChange?: (value: string) => void;
  placeholder?: string;
  disabled?: boolean;
  className?: string;
  /** Per-slot class overrides. `base` also merges with `className`. */
  classNames?: SlotClassNames<ComboboxSlot>;
}

export const Combobox = React.forwardRef<HTMLDivElement, ComboboxProps>(
  ({ options, value, onValueChange, placeholder = 'Select an option...', disabled, className, classNames }, ref) => {
    const [open, setOpen] = React.useState(false);
    const [search, setSearch] = React.useState('');
    const containerRef = React.useRef<HTMLDivElement>(null);

    const selectedOption = options.find((o) => o.value === value);

    const filteredOptions = search
      ? options.filter((o) => o.label.toLowerCase().includes(search.toLowerCase()))
      : options;

    React.useEffect(() => {
      function handleClickOutside(event: MouseEvent) {
        if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
          setOpen(false);
        }
      }
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    return (
      <div ref={containerRef} data-slot="base" className={cn('relative w-full', classNames?.base, className)}>
        <button
          ref={ref as React.Ref<HTMLButtonElement>}
          type="button"
          disabled={disabled}
          data-slot="trigger"
          className={cn(comboboxTriggerStyles(), classNames?.trigger)}
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-haspopup="listbox"
        >
          <span data-slot="value" className={cn(!selectedOption && 'text-veil-text-muted', classNames?.value)}>
            {selectedOption?.label || placeholder}
          </span>
          <svg
            width="15"
            height="15"
            viewBox="0 0 15 15"
            fill="none"
            data-slot="icon"
            className={cn('h-4 w-4 text-veil-text-muted transition-transform', open && 'rotate-180', classNames?.icon)}
          >
            <path d="M3.13523 6.15803C3.3241 5.95657 3.64052 5.94637 3.84197 6.13523L7.5 9.56464L11.158 6.13523C11.3595 5.94637 11.6759 5.95657 11.8648 6.15803C12.0536 6.35949 12.0434 6.67591 11.842 6.86477L7.84197 10.6148C7.64964 10.7951 7.35036 10.7951 7.15803 10.6148L3.15803 6.86477C2.95657 6.67591 2.94637 6.35949 3.13523 6.15803Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" />
          </svg>
        </button>

        {open && (
          <div role="listbox" data-slot="content" className={cn(comboboxContentStyles(), classNames?.content)}>
            <div className="px-2 py-1.5">
              <input
                type="text"
                data-slot="search"
                className={cn('w-full bg-transparent text-sm text-veil-text-primary placeholder:text-veil-text-muted outline-none', classNames?.search)}
                placeholder="Search..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                autoFocus
              />
            </div>
            {filteredOptions.length === 0 ? (
              <div data-slot="empty" className={cn(comboboxEmptyStyles(), classNames?.empty)}>No options found.</div>
            ) : (
              filteredOptions.map((option) => (
                <div
                  key={option.value}
                  role="option"
                  aria-selected={value === option.value}
                  data-slot="item"
                  className={cn(comboboxItemStyles(), classNames?.item)}
                  data-selected={value === option.value}
                  onClick={() => {
                    onValueChange?.(option.value);
                    setOpen(false);
                    setSearch('');
                  }}
                >
                  {option.label}
                  {value === option.value && (
                    <svg width="15" height="15" viewBox="0 0 15 15" fill="none" data-slot="itemIcon" className={cn('ml-auto h-4 w-4 text-veil-accent', classNames?.itemIcon)}>
                      <path d="M11.4669 3.72684C11.7558 3.91574 11.8362 4.30308 11.6474 4.59198L7.39239 11.1873C7.30557 11.3262 7.16586 11.4232 7.00571 11.4559C6.84556 11.4886 6.67938 11.4537 6.54736 11.3604L3.32389 9.18943C3.04737 8.99842 2.9744 8.62204 3.16541 8.34552C3.35642 8.069 3.7328 7.99603 4.00932 8.18704L6.77667 10.0559L10.6619 3.96342C10.8508 3.67452 11.2381 3.59415 11.527 3.78305C11.5408 3.79186 11.5542 3.80118 11.567 3.81099L11.4669 3.72684Z" fill="currentColor" />
                    </svg>
                  )}
                </div>
              ))
            )}
          </div>
        )}
      </div>
    );
  }
);

Combobox.displayName = 'Combobox';
