import * as React from 'react';
import { labelVariants, requiredBase, type LabelSize } from './Label.styles';

export interface LabelProps extends React.LabelHTMLAttributes<HTMLLabelElement> {
  required?: boolean;
  size?: LabelSize;
}

export const Label = React.forwardRef<HTMLLabelElement, LabelProps>(
  ({ required, size = 'md', children, className, ...props }, ref) => {
    return (
      <label ref={ref} className={labelVariants({ size, className })} {...props}>
        {children}
        {required && <span className={requiredBase} aria-hidden="true">*</span>}
      </label>
    );
  }
);

Label.displayName = 'Label';
