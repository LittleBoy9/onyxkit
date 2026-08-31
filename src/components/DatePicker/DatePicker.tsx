"use client";
import * as React from 'react';
import { cn } from '../../utils/cn';
import type { SlotClassNames } from '../../utils/slots';
import { datePickerTriggerStyles, placeholderBase } from './DatePicker.styles';
import { Calendar } from '../Calendar/Calendar';

export type DatePickerSlot = 'base' | 'trigger' | 'value' | 'icon' | 'popover';

export interface DatePickerProps {
  /** Per-slot class overrides. `base` also merges with `className`. */
  classNames?: SlotClassNames<DatePickerSlot>;
  value?: Date;
  defaultValue?: Date;
  onValueChange?: (date: Date | undefined) => void;
  placeholder?: string;
  disabled?: boolean;
  disabledDates?: (date: Date) => boolean;
}

export const DatePicker = React.forwardRef<HTMLDivElement, DatePickerProps & React.HTMLAttributes<HTMLDivElement>>(
  (
    {
      value: controlledValue,
      defaultValue,
      onValueChange,
      placeholder = 'Pick a date...',
      disabled,
      disabledDates,
      className,
      classNames,
      ...props
    },
    ref
  ) => {
    const [open, setOpen] = React.useState(false);
    const isControlled = controlledValue !== undefined;
    const [internalValue, setInternalValue] = React.useState<Date | undefined>(defaultValue);
    const value = isControlled ? controlledValue : internalValue;
    const containerRef = React.useRef<HTMLDivElement>(null);

    React.useImperativeHandle(ref, () => containerRef.current!);

    const handleSelect = (date: Date | undefined) => {
      if (!isControlled) setInternalValue(date);
      onValueChange?.(date);
      setOpen(false);
    };

    React.useEffect(() => {
      function handleClickOutside(event: MouseEvent) {
        if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
          setOpen(false);
        }
      }
      if (open) {
        document.addEventListener('mousedown', handleClickOutside);
      }
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [open]);

    const formatted = value
      ? value.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
      : null;

    return (
      <div ref={containerRef} data-slot="base" className={cn('relative', classNames?.base, className)} {...props}>
        <button
          type="button"
          disabled={disabled}
          data-slot="trigger"
          className={cn(datePickerTriggerStyles(), classNames?.trigger)}
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
        >
          <span data-slot="value" className={cn(!formatted ? placeholderBase : '', classNames?.value)}>
            {formatted || placeholder}
          </span>
          <svg width="15" height="15" viewBox="0 0 15 15" fill="none" data-slot="icon" className={cn('h-3.5 w-3.5 text-veil-text-muted', classNames?.icon)}>
            <path d="M4.5 1C4.77614 1 5 1.22386 5 1.5V2H10V1.5C10 1.22386 10.2239 1 10.5 1C10.7761 1 11 1.22386 11 1.5V2H12.5C13.3284 2 14 2.67157 14 3.5V12.5C14 13.3284 13.3284 14 12.5 14H2.5C1.67157 14 1 13.3284 1 12.5V3.5C1 2.67157 1.67157 2 2.5 2H4V1.5C4 1.22386 4.22386 1 4.5 1ZM2 12.5C2 12.7761 2.22386 13 2.5 13H12.5C12.7761 13 13 12.7761 13 12.5V5H2V12.5Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" />
          </svg>
        </button>
        {open && (
          <div data-slot="popover" className={cn('absolute z-50 mt-1', classNames?.popover)}>
            <Calendar
              value={value}
              onValueChange={handleSelect}
              disabled={disabled}
              disabledDates={disabledDates}
            />
          </div>
        )}
      </div>
    );
  }
);
DatePicker.displayName = 'DatePicker';
