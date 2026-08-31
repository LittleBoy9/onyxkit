"use client";
import * as React from 'react';
import {
  multiSelectTriggerStyles,
  multiSelectContentStyles,
  multiSelectItemStyles,
  multiSelectCheckboxStyles,
  placeholderBase,
} from './MultiSelect.styles';
import { cn } from '../../utils/cn';
import type { SlotClassNames } from '../../utils/slots';

export type MultiSelectSlot =
  | 'base' | 'trigger' | 'value' | 'icon' | 'content' | 'item' | 'checkbox';

export interface MultiSelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface MultiSelectProps {
  options: MultiSelectOption[];
  value?: string[];
  defaultValue?: string[];
  onValueChange?: (value: string[]) => void;
  placeholder?: string;
  disabled?: boolean;
  /** Per-slot class overrides. `base` also merges with `className`. */
  classNames?: SlotClassNames<MultiSelectSlot>;
}

export const MultiSelect = React.forwardRef<HTMLDivElement, MultiSelectProps & React.HTMLAttributes<HTMLDivElement>>(
  (
    {
      options,
      value: controlledValue,
      defaultValue = [],
      onValueChange,
      placeholder = 'Select items...',
      disabled,
      className,
      classNames,
      ...props
    },
    ref
  ) => {
    const [open, setOpen] = React.useState(false);
    const [activeIndex, setActiveIndex] = React.useState(0);
    const triggerRef = React.useRef<HTMLButtonElement | null>(null);
    const listRef = React.useRef<HTMLDivElement>(null);
    const baseId = React.useId();
    const listId = `${baseId}-listbox`;
    const isControlled = controlledValue !== undefined;
    const [internalValue, setInternalValue] = React.useState<string[]>(defaultValue);
    const value = isControlled ? controlledValue : internalValue;
    const contentRef = React.useRef<HTMLDivElement>(null);

    React.useImperativeHandle(ref, () => contentRef.current!);

    const toggleValue = (optionValue: string) => {
      const next = value.includes(optionValue)
        ? value.filter((v) => v !== optionValue)
        : [...value, optionValue];
      if (!isControlled) setInternalValue(next);
      onValueChange?.(next);
    };

    React.useEffect(() => {
      function handleClickOutside(event: MouseEvent) {
        if (contentRef.current && !contentRef.current.contains(event.target as Node)) {
          setOpen(false);
        }
      }
      if (open) {
        document.addEventListener('mousedown', handleClickOutside);
      }
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [open]);

    // Focus the list when it opens so the arrow keys have somewhere to land.
    React.useEffect(() => {
      if (open) listRef.current?.focus();
      else setActiveIndex(0);
    }, [open]);

    const enabled = options.map((o, i) => (o.disabled ? -1 : i)).filter((i) => i >= 0);

    /** The popup had no keyboard handling at all — it was mouse-only. */
    const onListKeyDown = (e: React.KeyboardEvent) => {
      const move = (dir: 1 | -1) => {
        if (!enabled.length) return;
        const pos = enabled.indexOf(activeIndex);
        setActiveIndex(
          pos === -1
            ? enabled[dir === 1 ? 0 : enabled.length - 1]
            : enabled[(pos + dir + enabled.length) % enabled.length]
        );
      };
      switch (e.key) {
        case 'ArrowDown': e.preventDefault(); return move(1);
        case 'ArrowUp': e.preventDefault(); return move(-1);
        case 'Home': e.preventDefault(); return setActiveIndex(enabled[0] ?? 0);
        case 'End': e.preventDefault(); return setActiveIndex(enabled[enabled.length - 1] ?? 0);
        case 'Enter':
        case ' ': {
          e.preventDefault();
          const option = options[activeIndex];
          // Stays open: picking several is the point of a multi select.
          if (option && !option.disabled) toggleValue(option.value);
          return;
        }
        case 'Escape':
        case 'Tab':
          setOpen(false);
          return triggerRef.current?.focus();
      }
    };

    const selectedLabels = options
      .filter((o) => value.includes(o.value))
      .map((o) => o.label);

    return (
      <div ref={contentRef} data-slot="base" className={cn('relative w-full', classNames?.base, className)} {...props}>
        <button
          ref={triggerRef}
          type="button"
          role="combobox"
          disabled={disabled}
          data-slot="trigger"
          data-state={open ? 'open' : 'closed'}
          className={cn(multiSelectTriggerStyles(), classNames?.trigger)}
          onClick={() => setOpen((o) => !o)}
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
          <span data-slot="value" className={cn(value.length === 0 ? placeholderBase : '', classNames?.value)}>
            {selectedLabels.length > 0 ? selectedLabels.join(', ') : placeholder}
          </span>
          <svg
            width="15"
            height="15"
            viewBox="0 0 15 15"
            fill="none"
            data-slot="icon"
            className={cn('h-3.5 w-3.5 text-veil-text-muted transition-transform', open && 'rotate-180', classNames?.icon)}
          >
            <path d="M4.93179 5.43179C4.75605 5.60753 4.75605 5.89245 4.93179 6.06819C5.10753 6.24392 5.39245 6.24392 5.56819 6.06819L7.49999 4.13638L9.43179 6.06819C9.60753 6.24392 9.89245 6.24392 10.0682 6.06819C10.2439 5.89245 10.2439 5.60753 10.0682 5.43179L7.81819 3.18179C7.73379 3.0974 7.61933 3.04999 7.49999 3.04999C7.38064 3.04999 7.26618 3.0974 7.18179 3.18179L4.93179 5.43179ZM10.0682 9.56819C10.2439 9.39245 10.2439 9.10753 10.0682 8.93179C9.89245 8.75606 9.60753 8.75606 9.43179 8.93179L7.49999 10.8636L5.56819 8.93179C5.39245 8.75606 5.10753 8.75606 4.93179 8.93179C4.75605 9.10753 4.75605 9.39245 4.93179 9.56819L7.18179 11.8182C7.26618 11.9026 7.38064 11.95 7.49999 11.95C7.61933 11.95 7.73379 11.9026 7.81819 11.8182L10.0682 9.56819Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" />
          </svg>
        </button>
        {open && (
          <div
            ref={listRef}
            id={listId}
            role="listbox"
            aria-multiselectable="true"
            tabIndex={-1}
            onKeyDown={onListKeyDown}
            aria-activedescendant={`${baseId}-opt-${activeIndex}`}
            data-slot="content"
            className={multiSelectContentStyles(cn('mt-1 absolute z-50 w-full focus:outline-none', classNames?.content))}
          >
            {options.map((option, i) => {
              const checked = value.includes(option.value);
              return (
                <div
                  key={option.value}
                  id={`${baseId}-opt-${i}`}
                  role="option"
                  aria-selected={checked}
                  aria-disabled={option.disabled || undefined}
                  data-disabled={option.disabled || undefined}
                  data-active={i === activeIndex}
                  data-slot="item"
                  className={cn(multiSelectItemStyles(), classNames?.item)}
                  onPointerEnter={() => !option.disabled && setActiveIndex(i)}
                  onClick={() => {
                    if (!option.disabled) toggleValue(option.value);
                  }}
                >
                  <span data-slot="checkbox" className={cn(multiSelectCheckboxStyles(checked), classNames?.checkbox)}>
                    {checked && (
                      <svg width="12" height="12" viewBox="0 0 15 15" fill="none">
                        <path d="M11.4669 3.72684C11.7558 3.91574 11.8362 4.30308 11.6473 4.59198L7.39739 11.092C7.29719 11.2452 7.13718 11.3467 6.95817 11.3697C6.77916 11.3927 6.59877 11.3346 6.46967 11.2124L3.96967 8.8791C3.67678 8.60624 3.67678 8.16051 3.94966 7.86762C4.22254 7.57473 4.66827 7.57473 4.96116 7.84761L6.81254 9.56519L10.4021 3.90792C10.591 3.61902 10.9783 3.53856 11.2672 3.72746L11.4669 3.72684Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" />
                      </svg>
                    )}
                  </span>
                  {option.label}
                </div>
              );
            })}
          </div>
        )}
      </div>
    );
  }
);
MultiSelect.displayName = 'MultiSelect';
