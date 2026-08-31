import * as React from 'react';
import { avatarGroupStyles, avatarGroupOverflowStyles } from './AvatarGroup.styles';
import { cn } from '../../utils/cn';
import type { SlotClassNames } from '../../utils/slots';

export type AvatarGroupSlot = 'base' | 'item' | 'overflow';


export interface AvatarGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  limit?: number;
  /** Per-slot class overrides. `base` also merges with `className`. */
  classNames?: SlotClassNames<AvatarGroupSlot>;
}

export const AvatarGroup = React.forwardRef<HTMLDivElement, AvatarGroupProps>(
  ({ children, limit = 3, className, classNames, ...props }, ref) => {
    const childArray = React.Children.toArray(children);
    const visible = limit ? childArray.slice(0, limit) : childArray;
    const overflow = limit ? Math.max(0, childArray.length - limit) : 0;

    return (
      <div ref={ref} data-slot="base" className={avatarGroupStyles(cn(classNames?.base, className))} {...props}>
        {visible.map((child, i) => (
          <div key={i} data-slot="item" className={cn('relative z-10 hover:z-20 transition-transform hover:scale-110', classNames?.item)}>
            {child}
          </div>
        ))}
        {overflow > 0 && (
          <div data-slot="overflow" className={cn(avatarGroupOverflowStyles(), classNames?.overflow)}>+{overflow}</div>
        )}
      </div>
    );
  }
);
AvatarGroup.displayName = 'AvatarGroup';
