import * as React from 'react';
import { bottomNavStyles, bottomNavItemStyles } from './BottomNavigation.styles';
import { cn } from '../../utils/cn';
import type { SlotClassNames } from '../../utils/slots';

export type BottomNavigationSlot = 'base' | 'item' | 'icon' | 'label';

export interface BottomNavItem {
  value: string;
  label: string;
  icon: React.ReactNode;
}

export interface BottomNavigationProps extends React.HTMLAttributes<HTMLElement> {
  items: BottomNavItem[];
  value?: string;
  onValueChange?: (value: string) => void;
  /** Per-slot class overrides. `base` also merges with `className`. */
  classNames?: SlotClassNames<BottomNavigationSlot>;
}

export const BottomNavigation = React.forwardRef<HTMLElement, BottomNavigationProps>(
  ({ items, value, onValueChange, className, classNames, ...props }, ref) => {
    return (
      <nav ref={ref} data-slot="base" className={bottomNavStyles(cn(classNames?.base, className))} {...props}>
        {items.map((item) => (
          <button
            key={item.value}
            type="button"
            data-slot="item"
            className={cn(bottomNavItemStyles({ active: value === item.value }), classNames?.item)}
            onClick={() => onValueChange?.(item.value)}
          >
            <span data-slot="icon" className={cn('h-5 w-5', classNames?.icon)}>{item.icon}</span>
            <span data-slot="label" className={classNames?.label}>{item.label}</span>
          </button>
        ))}
      </nav>
    );
  }
);
BottomNavigation.displayName = 'BottomNavigation';
