"use client";
import * as React from 'react';
import { radioGroupVariants, radioItemBase, labelBase, wrapperBase, type RadioGroupOrientation } from './RadioGroup.styles';
import { cn } from '../../utils/cn';
import type { SlotClassNames } from '../../utils/slots';

export type RadioGroupSlot = 'base';
export type RadioItemSlot = 'base' | 'control' | 'input' | 'label';

export interface RadioGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  name: string;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  orientation?: RadioGroupOrientation;
  /** Per-slot class overrides. `base` also merges with `className`. */
  classNames?: SlotClassNames<RadioGroupSlot>;
}

export const RadioGroup = React.forwardRef<HTMLDivElement, RadioGroupProps>(
  ({ name, value, defaultValue, onValueChange, orientation = 'vertical', className, classNames, children, ...props }, ref) => {
    const isControlled = value !== undefined;
    const [internalValue, setInternalValue] = React.useState(defaultValue || '');

    const selectedValue = isControlled ? value : internalValue;

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      if (!isControlled) {
        setInternalValue(e.target.value);
      }
      onValueChange?.(e.target.value);
    };

    return (
      <RadioGroupContext.Provider value={{ name, selectedValue, onChange: handleChange }}>
        <div ref={ref} role="radiogroup" data-slot="base" className={radioGroupVariants({ orientation, className: cn(classNames?.base, className) })} {...props}>
          {children}
        </div>
      </RadioGroupContext.Provider>
    );
  }
);

RadioGroup.displayName = 'RadioGroup';

interface RadioGroupContextValue {
  name: string;
  selectedValue: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const RadioGroupContext = React.createContext<RadioGroupContextValue | null>(null);

function useRadioGroup() {
  const context = React.useContext(RadioGroupContext);
  if (!context) {
    throw new Error('RadioItem must be used within a RadioGroup');
  }
  return context;
}

export interface RadioItemProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type' | 'name'> {
  label?: React.ReactNode;
  value: string;
  /** Per-slot class overrides. `input` also merges with `className`. */
  classNames?: SlotClassNames<RadioItemSlot>;
}

export const RadioItem = React.forwardRef<HTMLInputElement, RadioItemProps>(
  ({ label, value, className, classNames, id, ...props }, ref) => {
    const { name, selectedValue, onChange } = useRadioGroup();
    // useId must run unconditionally — `id || useId()` would skip the
    // hook whenever a consumer supplies an id, changing hook order.
    const generatedId = React.useId();
    const itemId = id ?? generatedId;
    const isChecked = selectedValue === value;

    return (
      <div data-slot="item" className={cn(wrapperBase, classNames?.base)}>
        <div data-slot="control" className={cn('relative flex items-center justify-center', classNames?.control)}>
          <input
            id={itemId}
            ref={ref}
            type="radio"
            name={name}
            value={value}
            checked={isChecked}
            onChange={onChange}
            data-slot="input"
            className={cn(radioItemBase, classNames?.input, className)}
            {...props}
          />
        </div>
        {label && (
          <label htmlFor={itemId} data-slot="label" className={cn(labelBase, classNames?.label)}>
            {label}
          </label>
        )}
      </div>
    );
  }
);

RadioItem.displayName = 'RadioItem';
