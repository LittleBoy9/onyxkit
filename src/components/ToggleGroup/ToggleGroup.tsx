"use client";
import * as React from 'react';
import { toggleGroupStyles, toggleGroupItemStyles } from './ToggleGroup.styles';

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
  children,
}: ToggleGroupProps) {
  const isControlled = controlledValue !== undefined;
  const initialValue = Array.isArray(defaultValue)
    ? defaultValue
    : defaultValue
    ? [defaultValue]
    : [];
  const [internalValue, setInternalValue] = React.useState<string[]>(initialValue);

  const value = isControlled
    ? Array.isArray(controlledValue)
      ? controlledValue
      : controlledValue
      ? [controlledValue]
      : []
    : internalValue;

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
        className={toggleGroupStyles(className)}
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
}

export const ToggleGroupItem = React.forwardRef<HTMLButtonElement, ToggleGroupItemProps>(
  ({ value, ariaLabel, className, onClick, ...props }, ref) => {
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
        className={toggleGroupItemStyles({ size, className })}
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
