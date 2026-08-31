"use client";
import * as React from 'react';
import { toggleGroupStyles, toggleGroupItemStyles } from './ToggleGroup.styles';
import { cn } from '../../utils/cn';
import type { SlotClassNames } from '../../utils/slots';

export type ToggleGroupSlot = 'base';
export type ToggleGroupItemSlot = 'base';

export type ToggleGroupType = 'single' | 'multiple';
export type ToggleGroupSize = 'sm' | 'md' | 'lg';

export interface ToggleGroupProps {
  type?: ToggleGroupType;
  value?: string | string[];
  defaultValue?: string | string[];
  onValueChange?: (value: string | string[]) => void;
  size?: ToggleGroupSize;
  disabled?: boolean;
  className?: string;
  children: React.ReactNode;
  /** Per-slot class overrides. `base` also merges with `className`. */
  classNames?: SlotClassNames<ToggleGroupSlot>;
}

interface ToggleGroupContextValue {
  type: ToggleGroupType;
  value: string[];
  onItemPress: (itemValue: string) => void;
  size: ToggleGroupSize;
  disabled: boolean;
}

const ToggleGroupContext = React.createContext<ToggleGroupContextValue | null>(null);

function useToggleGroup() {
  const context = React.useContext(ToggleGroupContext);
  if (!context) {
    throw new Error('ToggleGroupItem must be used within ToggleGroup');
  }
  return context;
}

export function ToggleGroup({
  type = 'single',
  value: controlledValue,
  defaultValue,
  onValueChange,
  size = 'md',
  disabled = false,
  className,
  classNames,
  children,
}: ToggleGroupProps) {
  const isControlled = controlledValue !== undefined;
  const initialValue = Array.isArray(defaultValue)
    ? defaultValue
    : defaultValue
    ? [defaultValue]
    : [];
  const [internalValue, setInternalValue] = React.useState<string[]>(initialValue);

  const value = React.useMemo(
    () =>
      isControlled
        ? Array.isArray(controlledValue)
          ? controlledValue
          : controlledValue
          ? [controlledValue]
          : []
        : internalValue,
    [isControlled, controlledValue, internalValue]
  );

  const handleItemPress = React.useCallback(
    (itemValue: string) => {
      let nextValue: string[];
      if (type === 'single') {
        nextValue = value.includes(itemValue) ? [] : [itemValue];
      } else {
        nextValue = value.includes(itemValue)
          ? value.filter((v) => v !== itemValue)
          : [...value, itemValue];
      }

      if (!isControlled) {
        setInternalValue(nextValue);
      }

      if (onValueChange) {
        onValueChange(type === 'single' ? nextValue[0] ?? '' : nextValue);
      }
    },
    [type, value, isControlled, onValueChange]
  );

  return (
    <ToggleGroupContext.Provider
      value={{ type, value, onItemPress: handleItemPress, size, disabled }}
    >
      <div
        role="group"
        data-slot="base"
        className={toggleGroupStyles(cn(classNames?.base, className))}
        data-disabled={disabled || undefined}
      >
        {children}
      </div>
    </ToggleGroupContext.Provider>
  );
}

export interface ToggleGroupItemProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  value: string;
  ariaLabel?: string;
  /** Per-slot class overrides. `base` also merges with `className`. */
  classNames?: SlotClassNames<ToggleGroupItemSlot>;
}

export const ToggleGroupItem = React.forwardRef<HTMLButtonElement, ToggleGroupItemProps>(
  ({ value, ariaLabel, className, classNames, onClick, ...props }, ref) => {
    const { value: groupValue, onItemPress, size, disabled } = useToggleGroup();
    const pressed = groupValue.includes(value);

    return (
      <button
        ref={ref}
        type="button"
        role="radio"
        aria-checked={pressed}
        aria-label={ariaLabel}
        data-state={pressed ? 'on' : 'off'}
        disabled={disabled}
        data-slot="base"
        className={toggleGroupItemStyles({ size, className: cn(classNames?.base, className) })}
        onClick={(e) => {
          onItemPress(value);
          onClick?.(e);
        }}
        {...props}
      />
    );
  }
);
ToggleGroupItem.displayName = 'ToggleGroupItem';
