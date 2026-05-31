"use client";
import * as React from 'react';
import {
  switchTrackVariants,
  switchThumbVariants,
  labelBase,
  wrapperBase,
  type SwitchSize,
} from './Switch.styles';

export interface SwitchProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> {
  label?: string;
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  size?: SwitchSize;
}

export const Switch = React.forwardRef<HTMLInputElement, SwitchProps>(
  ({ label, checked, defaultChecked, onCheckedChange, size = 'md', className, id, onChange, ...props }, ref) => {
    const switchId = id || React.useId();
    const isControlled = checked !== undefined;
    const [internalChecked, setInternalChecked] = React.useState(defaultChecked || false);

    const isChecked = isControlled ? checked : internalChecked;

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      if (!isControlled) {
        setInternalChecked(e.target.checked);
      }
      onCheckedChange?.(e.target.checked);
      onChange?.(e);
    };

    return (
      <div className={wrapperBase}>
        <div className="relative inline-flex">
          <input
            id={switchId}
            ref={ref}
            type="checkbox"
            role="switch"
            className="sr-only peer"
            checked={isChecked}
            onChange={handleChange}
            {...props}
          />
          <span
            className={switchTrackVariants({ size, checked: isChecked, className })}
            aria-hidden="true"
          >
            <span
              className={switchThumbVariants({ size })}
              data-state={isChecked ? 'checked' : 'unchecked'}
            />
          </span>
        </div>
        {label && (
          <label htmlFor={switchId} className={labelBase}>
            {label}
          </label>
        )}
      </div>
    );
  }
);

Switch.displayName = 'Switch';
