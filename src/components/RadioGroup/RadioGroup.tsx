"use client";
import * as React from 'react';
import { radioGroupVariants, radioItemBase, labelBase, wrapperBase, type RadioGroupOrientation } from './RadioGroup.styles';

export interface RadioGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  name: string;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  orientation?: RadioGroupOrientation;
}

export const RadioGroup = React.forwardRef<HTMLDivElement, RadioGroupProps>(
  ({ name, value, defaultValue, onValueChange, orientation = 'vertical', className, children, ...props }, ref) => {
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
        <div ref={ref} role="radiogroup" className={radioGroupVariants({ orientation, className })} {...props}>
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
  label?: string;
  value: string;
}

export const RadioItem = React.forwardRef<HTMLInputElement, RadioItemProps>(
  ({ label, value, className, id, ...props }, ref) => {
    const { name, selectedValue, onChange } = useRadioGroup();
    const itemId = id || React.useId();
    const isChecked = selectedValue === value;

    return (
      <div className={wrapperBase}>
        <div className="relative flex items-center justify-center">
          <input
            id={itemId}
            ref={ref}
            type="radio"
            name={name}
            value={value}
            checked={isChecked}
            onChange={onChange}
            className={[radioItemBase, className].filter(Boolean).join(' ')}
            {...props}
          />
        </div>
        {label && (
          <label htmlFor={itemId} className={labelBase}>
            {label}
          </label>
        )}
      </div>
    );
  }
);

RadioItem.displayName = 'RadioItem';
