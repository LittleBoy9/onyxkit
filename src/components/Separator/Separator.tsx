import * as React from 'react';
import { separatorVariants, labelWrapperBase, labelTextBase } from './Separator.styles';
import { cn } from '../../utils/cn';

export interface SeparatorProps extends React.HTMLAttributes<HTMLDivElement> {
  orientation?: 'horizontal' | 'vertical';
  label?: string;
}

export const Separator = React.forwardRef<HTMLDivElement, SeparatorProps>(
  ({ orientation = 'horizontal', label, className, ...props }, ref) => {
    if (label && orientation === 'horizontal') {
      return (
        <div ref={ref} className={cn(labelWrapperBase, className)} {...props}>
          <div className={separatorVariants({ orientation: 'horizontal', className: 'flex-1' })} />
          <span className={labelTextBase}>{label}</span>
          <div className={separatorVariants({ orientation: 'horizontal', className: 'flex-1' })} />
        </div>
      );
    }

    return (
      <div
        ref={ref}
        role="separator"
        aria-orientation={orientation}
        className={separatorVariants({ orientation, className })}
        {...props}
      />
    );
  }
);

Separator.displayName = 'Separator';
