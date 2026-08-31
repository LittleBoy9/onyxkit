import * as React from 'react';
import { labelVariants, requiredBase, type LabelSize } from './Label.styles';
import { cn } from '../../utils/cn';
import type { SlotClassNames } from '../../utils/slots';

export type LabelSlot = 'base' | 'required';

export interface LabelProps extends React.LabelHTMLAttributes<HTMLLabelElement> {
  required?: boolean;
  size?: LabelSize;
  /** Per-slot class overrides. `base` also merges with `className`. */
  classNames?: SlotClassNames<LabelSlot>;
}

export const Label = React.forwardRef<HTMLLabelElement, LabelProps>(
  ({ required, size = 'md', children, className, classNames, ...props }, ref) => {
    return (
      <label ref={ref} data-slot="base" className={labelVariants({ size, className: cn(classNames?.base, className) })} {...props}>
        {children}
        {required && <span data-slot="required" className={cn(requiredBase, classNames?.required)} aria-hidden="true">*</span>}
      </label>
    );
  }
);

Label.displayName = 'Label';
