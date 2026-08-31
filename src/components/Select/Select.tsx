'use client';
import * as React from 'react';
import { createPortal } from 'react-dom';
import {
  selectStyles,
  labelBase,
  errorTextBase,
  wrapperBase,
  iconBase,
  listboxBase,
  optionBase,
  optionSizes,
  placeholderBase,
  emptyBase,
  groupLabelBase,
  type SelectSize,
} from './Select.styles';
export type { SelectSize } from './Select.styles';
import { cn } from '../../utils/cn';
import { useAnchoredPosition } from '../../utils/useAnchoredPosition';
import type { SlotClassNames } from '../../utils/slots';

export type SelectSlot =
  | 'base'
  | 'label'
  | 'trigger'
  | 'value'
  | 'icon'
  | 'listbox'
  | 'option'
  | 'groupLabel'
  | 'empty'
  | 'error';

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
  /** Optional group heading; consecutive options sharing one are rendered together. */
  group?: string;
}

export interface SelectProps
  extends Omit<
    React.ButtonHTMLAttributes<HTMLButtonElement>,
    'size' | 'value' | 'defaultValue' | 'onChange'
  > {
  options: SelectOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  label?: string;
  error?: string;
  placeholder?: string;
  size?: SelectSize;
  /**
   * Render a real `<select>` instead of the themed listbox. The OS draws the
   * popup — unstyleable, but it is the native wheel picker on touch devices.
   */
  native?: boolean;
  /** Name for form submission; a hidden input carries the value either way. */
  name?: string;
  /** Rendered when `options` is empty. */
  emptyMessage?: string;
  /** Per-slot class overrides. `trigger` also merges with `className`. */
  classNames?: SlotClassNames<SelectSlot>;
}

const ChevronIcon = ({ className }: { className?: string }) => (
  <svg width="15" height="15" viewBox="0 0 15 15" fill="none" className={cn('h-4 w-4', className)}>
    <path
      d="M3.13523 6.15803C3.3241 5.95657 3.64052 5.94637 3.84197 6.13523L7.5 9.56464L11.158 6.13523C11.3595 5.94637 11.6759 5.95657 11.8648 6.15803C12.0536 6.35949 12.0434 6.67591 11.842 6.86477L7.84197 10.6148C7.64964 10.7951 7.35036 10.7951 7.15803 10.6148L3.15803 6.86477C2.95657 6.67591 2.94637 6.35949 3.13523 6.15803Z"
      fill="currentColor"
      fillRule="evenodd"
      clipRule="evenodd"
    />
  </svg>
);

const CheckIcon = () => (
  <svg width="15" height="15" viewBox="0 0 15 15" fill="none" className="h-3.5 w-3.5 shrink-0">
    <path
      d="M11.4669 3.72684C11.7558 3.91574 11.8362 4.30308 11.6474 4.59198L7.39239 11.1873C7.30557 11.3262 7.16586 11.4232 7.00571 11.4559C6.84556 11.4886 6.67938 11.4537 6.54736 11.3604L3.32389 9.18943C3.04737 8.99842 2.9744 8.62204 3.16541 8.34552C3.35642 8.069 3.7328 7.99603 4.00932 8.18704L6.77667 10.0559L10.6619 3.96342C10.8508 3.67452 11.2381 3.59415 11.527 3.78305Z"
      fill="currentColor"
    />
  </svg>
);

export const Select = React.forwardRef<HTMLButtonElement, SelectProps>(
  (
    {
      options,
      value: controlledValue,
      defaultValue,
      onValueChange,
      label,
      error,
      placeholder = 'Select an option',
      size = 'md',
      native = false,
      name,
      emptyMessage = 'No options',
      disabled,
      className,
      classNames,
      id,
      ...props
    },
    ref
  ) => {
    // useId must run unconditionally — `id || useId()` would skip the hook
    // whenever a consumer supplies an id, changing hook order between renders.
    const generatedId = React.useId();
    const selectId = id ?? generatedId;
    const listboxId = `${selectId}-listbox`;

    const isControlled = controlledValue !== undefined;
    const [internalValue, setInternalValue] = React.useState(defaultValue);
    const selected = isControlled ? controlledValue : internalValue;
    const selectedOption = options.find((o) => o.value === selected);

    const [open, setOpen] = React.useState(false);
    const [activeIndex, setActiveIndex] = React.useState(-1);
    const [triggerWidth, setTriggerWidth] = React.useState<number>();

    const triggerRef = React.useRef<HTMLButtonElement>(null);
    const listRef = React.useRef<HTMLDivElement>(null);
    React.useImperativeHandle(ref, () => triggerRef.current as HTMLButtonElement);

    const position = useAnchoredPosition(triggerRef, listRef, open, {
      side: 'bottom',
      align: 'start',
      offset: 6,
    });

    const enabledIndexes = React.useMemo(
      () => options.map((o, i) => (o.disabled ? -1 : i)).filter((i) => i >= 0),
      [options]
    );

    // Indices that open a new group heading. Precomputed rather than tracked
    // with a mutable cursor during the render pass.
    const groupStarts = React.useMemo(() => {
      const starts = new Set<number>();
      let previous: string | undefined;
      options.forEach((o, i) => {
        if (o.group && o.group !== previous) starts.add(i);
        previous = o.group;
      });
      return starts;
    }, [options]);

    const commit = React.useCallback(
      (option: SelectOption) => {
        if (option.disabled) return;
        if (!isControlled) setInternalValue(option.value);
        onValueChange?.(option.value);
        setOpen(false);
        triggerRef.current?.focus();
      },
      [isControlled, onValueChange]
    );

    const openWith = React.useCallback(
      (index: number) => {
        setActiveIndex(index);
        setOpen(true);
      },
      []
    );

    // Close on outside pointer or Escape, and keep the active option in view.
    React.useEffect(() => {
      if (!open) return;

      const onPointerDown = (e: PointerEvent) => {
        const target = e.target as Node;
        if (triggerRef.current?.contains(target) || listRef.current?.contains(target)) return;
        setOpen(false);
      };
      const onKey = (e: KeyboardEvent) => {
        if (e.key === 'Escape') {
          e.stopPropagation();
          setOpen(false);
          triggerRef.current?.focus();
        }
      };

      document.addEventListener('pointerdown', onPointerDown, true);
      document.addEventListener('keydown', onKey);
      return () => {
        document.removeEventListener('pointerdown', onPointerDown, true);
        document.removeEventListener('keydown', onKey);
      };
    }, [open]);

    React.useLayoutEffect(() => {
      if (!open) return;
      setTriggerWidth(triggerRef.current?.offsetWidth);
    }, [open]);

    React.useEffect(() => {
      if (!open || activeIndex < 0) return;
      // Optional call: scrollIntoView is absent in jsdom and other non-browser DOMs.
      listRef.current
        ?.querySelector(`[data-index="${activeIndex}"]`)
        ?.scrollIntoView?.({ block: 'nearest' });
    }, [open, activeIndex]);

    const move = (dir: 1 | -1) => {
      if (!enabledIndexes.length) return;
      const pos = enabledIndexes.indexOf(activeIndex);
      const next =
        pos === -1
          ? enabledIndexes[dir === 1 ? 0 : enabledIndexes.length - 1]
          : enabledIndexes[(pos + dir + enabledIndexes.length) % enabledIndexes.length];
      setActiveIndex(next);
    };

    const onTriggerKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
      switch (e.key) {
        case 'ArrowDown':
        case 'ArrowUp':
          e.preventDefault();
          if (!open) {
            const start = selected ? options.findIndex((o) => o.value === selected) : -1;
            openWith(start >= 0 ? start : (enabledIndexes[0] ?? -1));
          } else {
            move(e.key === 'ArrowDown' ? 1 : -1);
          }
          break;
        case 'Enter':
        case ' ':
          e.preventDefault();
          if (!open) {
            const start = selected ? options.findIndex((o) => o.value === selected) : -1;
            openWith(start >= 0 ? start : (enabledIndexes[0] ?? -1));
          } else if (activeIndex >= 0) {
            commit(options[activeIndex]);
          }
          break;
        case 'Home':
          if (open) { e.preventDefault(); setActiveIndex(enabledIndexes[0] ?? -1); }
          break;
        case 'End':
          if (open) { e.preventDefault(); setActiveIndex(enabledIndexes[enabledIndexes.length - 1] ?? -1); }
          break;
        case 'Tab':
          setOpen(false);
          break;
      }
    };

    const describedBy = error ? `${selectId}-error` : undefined;

    const labelEl = label && (
      <label htmlFor={selectId} data-slot="label" className={cn(labelBase, classNames?.label)}>
        {label}
      </label>
    );
    const errorEl = error && (
      <p id={`${selectId}-error`} data-slot="error" className={cn(errorTextBase, classNames?.error)}>
        {error}
      </p>
    );

    /* ── native escape hatch ── */
    if (native) {
      return (
        <div data-slot="base" className={cn('w-full', classNames?.base)}>
          {labelEl}
          <div className={wrapperBase}>
            <select
              id={selectId}
              name={name}
              disabled={disabled}
              value={isControlled ? controlledValue : undefined}
              defaultValue={isControlled ? undefined : defaultValue}
              onChange={(e) => {
                if (!isControlled) setInternalValue(e.target.value);
                onValueChange?.(e.target.value);
              }}
              data-slot="trigger"
              className={selectStyles({ size, error: !!error, className: cn(classNames?.trigger, className) })}
              aria-invalid={!!error}
              aria-describedby={describedBy}
            >
              {!selected && <option value="">{placeholder}</option>}
              {options.map((opt) => (
                <option key={opt.value} value={opt.value} disabled={opt.disabled}>
                  {opt.label}
                </option>
              ))}
            </select>
            <div
              data-slot="icon"
              className={cn('absolute right-3 top-1/2 -translate-y-1/2', iconBase, classNames?.icon)}
            >
              <ChevronIcon />
            </div>
          </div>
          {errorEl}
        </div>
      );
    }

    /* ── themed listbox ── */
    return (
      <div data-slot="base" className={cn('w-full', classNames?.base)}>
        {labelEl}
        <div className={wrapperBase}>
          <button
            {...props}
            id={selectId}
            ref={triggerRef}
            type="button"
            role="combobox"
            disabled={disabled}
            data-slot="trigger"
            data-state={open ? 'open' : 'closed'}
            aria-haspopup="listbox"
            aria-expanded={open}
            aria-controls={open ? listboxId : undefined}
            aria-invalid={!!error}
            aria-describedby={describedBy}
            aria-activedescendant={
              open && activeIndex >= 0 ? `${selectId}-opt-${activeIndex}` : undefined
            }
            onClick={() => {
              if (open) return setOpen(false);
              const start = selected ? options.findIndex((o) => o.value === selected) : -1;
              openWith(start >= 0 ? start : (enabledIndexes[0] ?? -1));
            }}
            onKeyDown={onTriggerKeyDown}
            className={selectStyles({ size, error: !!error, className: cn(classNames?.trigger, className) })}
          >
            <span
              data-slot="value"
              className={cn('truncate', !selectedOption && placeholderBase, classNames?.value)}
            >
              {selectedOption?.label ?? placeholder}
            </span>
            <span data-slot="icon" className={cn(iconBase, open && 'rotate-180', classNames?.icon)}>
              <ChevronIcon />
            </span>
          </button>

          {/* Always present so the value posts with a surrounding form. */}
          {name && <input type="hidden" name={name} value={selected ?? ''} />}

          {open &&
            typeof document !== 'undefined' &&
            createPortal(
              <div
                ref={listRef}
                id={listboxId}
                role="listbox"
                data-slot="listbox"
                aria-labelledby={label ? selectId : undefined}
                style={{
                  top: position?.top ?? -9999,
                  left: position?.left ?? -9999,
                  minWidth: triggerWidth,
                  // Hidden until measured, so it never flashes at the fallback origin.
                  visibility: position ? 'visible' : 'hidden',
                }}
                className={cn(listboxBase, classNames?.listbox)}
              >
                {options.length === 0 && (
                  <div data-slot="empty" className={cn(emptyBase, classNames?.empty)}>
                    {emptyMessage}
                  </div>
                )}
                {options.map((opt, i) => {
                  const showGroup = groupStarts.has(i);
                  const isSelected = opt.value === selected;
                  return (
                    <React.Fragment key={opt.value}>
                      {showGroup && (
                        <div
                          data-slot="groupLabel"
                          role="presentation"
                          className={cn(groupLabelBase, classNames?.groupLabel)}
                        >
                          {opt.group}
                        </div>
                      )}
                      <div
                        id={`${selectId}-opt-${i}`}
                        data-slot="option"
                        data-index={i}
                        data-selected={isSelected}
                        data-active={i === activeIndex}
                        role="option"
                        aria-selected={isSelected}
                        aria-disabled={opt.disabled || undefined}
                        onPointerEnter={() => !opt.disabled && setActiveIndex(i)}
                        onClick={() => commit(opt)}
                        className={cn(optionBase, optionSizes[size], classNames?.option)}
                      >
                        <span className="truncate">{opt.label}</span>
                        {isSelected && <CheckIcon />}
                      </div>
                    </React.Fragment>
                  );
                })}
              </div>,
              document.body
            )}
        </div>
        {errorEl}
      </div>
    );
  }
);

Select.displayName = 'Select';
