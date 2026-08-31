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

// The ref lands on the trigger button, which is what a consumer wants to
// focus or measure — it used to claim HTMLDivElement and cast.
export const Combobox = React.forwardRef<HTMLButtonElement, ComboboxProps>(
  ({ options, value, onValueChange, placeholder = 'Select an option...', disabled, className, classNames }, ref) => {
    const [open, setOpen] = React.useState(false);
    const [search, setSearch] = React.useState('');
    const [activeIndex, setActiveIndex] = React.useState(0);
    const containerRef = React.useRef<HTMLDivElement>(null);
    const triggerRef = React.useRef<HTMLButtonElement | null>(null);
    const listRef = React.useRef<HTMLDivElement>(null);
    const baseId = React.useId();
    const listId = `${baseId}-listbox`;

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

    // Filtering changes what is at each index, so the highlight has to reset
    // or it points at whatever happens to be there now.
    React.useEffect(() => setActiveIndex(0), [search, open]);

    React.useEffect(() => {
      if (!open) return;
      listRef.current
        ?.querySelector(`[data-index="${activeIndex}"]`)
        ?.scrollIntoView?.({ block: 'nearest' });
    }, [open, activeIndex]);

    const commit = (option: ComboboxOption) => {
      onValueChange?.(option.value);
      setOpen(false);
      setSearch('');
      triggerRef.current?.focus();
    };

    /**
     * The combobox had no keyboard handling at all — the options were plain
     * divs with an onClick, so it could only be used with a mouse.
     */
    const onSearchKeyDown = (e: React.KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowDown':
          e.preventDefault();
          return setActiveIndex((i) => (filteredOptions.length ? (i + 1) % filteredOptions.length : 0));
        case 'ArrowUp':
          e.preventDefault();
          return setActiveIndex((i) =>
            filteredOptions.length ? (i - 1 + filteredOptions.length) % filteredOptions.length : 0
          );
        case 'Home':
          e.preventDefault();
          return setActiveIndex(0);
        case 'End':
          e.preventDefault();
          return setActiveIndex(Math.max(0, filteredOptions.length - 1));
        case 'Enter': {
          e.preventDefault();
          const option = filteredOptions[activeIndex];
          if (option) commit(option);
          return;
        }
        case 'Escape':
          e.preventDefault();
          setOpen(false);
          setSearch('');
          return triggerRef.current?.focus();
        case 'Tab':
          return setOpen(false);
      }
    };

    return (
      <div ref={containerRef} data-slot="base" className={cn('relative w-full', classNames?.base, className)}>
        <button
          ref={(node) => {
            triggerRef.current = node;
            if (typeof ref === 'function') ref(node);
            else if (ref) ref.current = node;
          }}
          type="button"
          role="combobox"
          disabled={disabled}
          data-slot="trigger"
          data-state={open ? 'open' : 'closed'}
          className={cn(comboboxTriggerStyles(), classNames?.trigger)}
          onClick={() => setOpen(!open)}
          onKeyDown={(e) => {
            if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
              e.preventDefault();
              setOpen(true);
            }
          }}
          aria-expanded={open}
          aria-haspopup="listbox"
          aria-controls={open ? listId : undefined}
        >
          <span data-slot="value" className={cn(!selectedOption && 'text-onyx-text-muted', classNames?.value)}>
            {selectedOption?.label || placeholder}
          </span>
          <svg
            width="15"
            height="15"
            viewBox="0 0 15 15"
            fill="none"
            data-slot="icon"
            className={cn('h-4 w-4 text-onyx-text-muted transition-transform', open && 'rotate-180', classNames?.icon)}
          >
            <path d="M3.13523 6.15803C3.3241 5.95657 3.64052 5.94637 3.84197 6.13523L7.5 9.56464L11.158 6.13523C11.3595 5.94637 11.6759 5.95657 11.8648 6.15803C12.0536 6.35949 12.0434 6.67591 11.842 6.86477L7.84197 10.6148C7.64964 10.7951 7.35036 10.7951 7.15803 10.6148L3.15803 6.86477C2.95657 6.67591 2.94637 6.35949 3.13523 6.15803Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" />
          </svg>
        </button>

        {open && (
          <div data-slot="content" className={cn(comboboxContentStyles(), classNames?.content)}>
            {/* The search box sits beside the listbox, not inside it — a
                listbox may only contain options. */}
            <div className="px-2 py-1.5">
              <input
                type="text"
                data-slot="search"
                aria-label="Filter options"
                aria-controls={listId}
                aria-activedescendant={
                  filteredOptions.length ? `${baseId}-opt-${activeIndex}` : undefined
                }
                className={cn('w-full bg-transparent text-sm text-onyx-text-primary placeholder:text-onyx-text-muted outline-none', classNames?.search)}
                placeholder="Search..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                onKeyDown={onSearchKeyDown}
                autoFocus
              />
            </div>
            <div ref={listRef} id={listId} role="listbox">
            {filteredOptions.length === 0 ? (
              <div data-slot="empty" className={cn(comboboxEmptyStyles(), classNames?.empty)}>No options found.</div>
            ) : (
              filteredOptions.map((option, i) => (
                <div
                  key={option.value}
                  id={`${baseId}-opt-${i}`}
                  role="option"
                  aria-selected={value === option.value}
                  data-slot="item"
                  data-index={i}
                  data-active={i === activeIndex}
                  className={cn(comboboxItemStyles(), classNames?.item)}
                  data-selected={value === option.value}
                  onPointerEnter={() => setActiveIndex(i)}
                  onClick={() => commit(option)}
                >
                  {option.label}
                  {value === option.value && (
                    <svg width="15" height="15" viewBox="0 0 15 15" fill="none" data-slot="itemIcon" className={cn('ml-auto h-4 w-4 text-onyx-accent', classNames?.itemIcon)}>
                      <path d="M11.4669 3.72684C11.7558 3.91574 11.8362 4.30308 11.6474 4.59198L7.39239 11.1873C7.30557 11.3262 7.16586 11.4232 7.00571 11.4559C6.84556 11.4886 6.67938 11.4537 6.54736 11.3604L3.32389 9.18943C3.04737 8.99842 2.9744 8.62204 3.16541 8.34552C3.35642 8.069 3.7328 7.99603 4.00932 8.18704L6.77667 10.0559L10.6619 3.96342C10.8508 3.67452 11.2381 3.59415 11.527 3.78305C11.5408 3.79186 11.5542 3.80118 11.567 3.81099L11.4669 3.72684Z" fill="currentColor" />
                    </svg>
                  )}
                </div>
              ))
            )}
            </div>
          </div>
        )}
      </div>
    );
  }
);

Combobox.displayName = 'Combobox';
