"use client";
import * as React from 'react';
import {
  switchTrackVariants,
  switchThumbVariants,
  labelBase,
  wrapperBase,
  type SwitchSize,
} from './Switch.styles';
import { cn } from '../../utils/cn';
import type { SlotClassNames } from '../../utils/slots';

export type SwitchSlot = 'base' | 'control' | 'input' | 'track' | 'thumb' | 'label';

export interface SwitchProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> {
  label?: React.ReactNode;
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  size?: SwitchSize;
  /** Per-slot class overrides. `track` also merges with `className`. */
  classNames?: SlotClassNames<SwitchSlot>;
}

export const Switch = React.forwardRef<HTMLInputElement, SwitchProps>(
  ({ label, checked, defaultChecked, onCheckedChange, size = 'md', className, classNames, id, onChange, ...props }, ref) => {
    // useId must run unconditionally — `id || useId()` would skip the
    // hook whenever a consumer supplies an id, changing hook order.
    const generatedId = React.useId();
    const switchId = id ?? generatedId;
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
      <div data-slot="base" className={cn(wrapperBase, classNames?.base)}>
        <div data-slot="control" className={cn('relative inline-flex', classNames?.control)}>
          <input
            id={switchId}
            ref={ref}
            type="checkbox"
            role="switch"
            data-slot="input"
            className={cn('sr-only peer', classNames?.input)}
            checked={isChecked}
            onChange={handleChange}
            {...props}
          />
          {/* A <label> rather than a <span>: the real input is visually hidden,
              so the track must forward clicks to it or the switch cannot be
              toggled with a pointer at all. */}
          <label
            htmlFor={switchId}
            data-slot="track"
            data-state={isChecked ? 'checked' : 'unchecked'}
            className={switchTrackVariants({ size, checked: isChecked, className: cn(classNames?.track, className) })}
          >
            <span
              data-slot="thumb"
              className={cn(switchThumbVariants({ size }), classNames?.thumb)}
              data-state={isChecked ? 'checked' : 'unchecked'}
            />
          </label>
        </div>
        {label && (
          <label htmlFor={switchId} data-slot="label" className={cn(labelBase, classNames?.label)}>
            {label}
          </label>
        )}
      </div>
    );
  }
);

Switch.displayName = 'Switch';
