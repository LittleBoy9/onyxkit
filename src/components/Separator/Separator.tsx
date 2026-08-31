import * as React from 'react';
import { separatorVariants, labelWrapperBase, labelTextBase } from './Separator.styles';
import { cn } from '../../utils/cn';
import type { SlotClassNames } from '../../utils/slots';

export type SeparatorSlot = 'base' | 'line' | 'label';

export interface SeparatorProps extends React.HTMLAttributes<HTMLDivElement> {
  orientation?: 'horizontal' | 'vertical';
  label?: React.ReactNode;
  /** Per-slot class overrides. `base` also merges with `className`. */
  classNames?: SlotClassNames<SeparatorSlot>;
}

export const Separator = React.forwardRef<HTMLDivElement, SeparatorProps>(
  ({ orientation = 'horizontal', label, className, classNames, ...props }, ref) => {
    if (label && orientation === 'horizontal') {
      return (
        <div ref={ref} data-slot="base" className={cn(labelWrapperBase, classNames?.base, className)} {...props}>
          <div data-slot="line" className={separatorVariants({ orientation: 'horizontal', className: cn('flex-1', classNames?.line) })} />
          <span data-slot="label" className={cn(labelTextBase, classNames?.label)}>{label}</span>
          <div data-slot="line" className={separatorVariants({ orientation: 'horizontal', className: cn('flex-1', classNames?.line) })} />
        </div>
      );
    }

    return (
      <div
        ref={ref}
        role="separator"
        aria-orientation={orientation}
        data-slot="base"
        className={separatorVariants({ orientation, className: cn(classNames?.base, className) })}
        {...props}
      />
    );
  }
);

Separator.displayName = 'Separator';
