import * as React from 'react';
import { bottomNavStyles, bottomNavItemStyles } from './BottomNavigation.styles';

export interface BottomNavItem {
  value: string;
  label: string;
  icon: React.ReactNode;
}

export interface BottomNavigationProps extends React.HTMLAttributes<HTMLElement> {
  items: BottomNavItem[];
  value?: string;
  onValueChange?: (value: string) => void;
}

export const BottomNavigation = React.forwardRef<HTMLElement, BottomNavigationProps>(
  ({ items, value, onValueChange, className, ...props }, ref) => {
    return (
      <nav ref={ref} className={bottomNavStyles(className)} {...props}>
        {items.map((item) => (
          <button
            key={item.value}
            type="button"
            className={bottomNavItemStyles({ active: value === item.value })}
            onClick={() => onValueChange?.(item.value)}
          >
            <span className="h-5 w-5">{item.icon}</span>
            <span>{item.label}</span>
          </button>
        ))}
      </nav>
    );
  }
);
BottomNavigation.displayName = 'BottomNavigation';
