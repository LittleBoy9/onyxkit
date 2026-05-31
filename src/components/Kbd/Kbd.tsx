import * as React from 'react';
import { kbdVariants, type KbdSize } from './Kbd.styles';

export interface KbdProps extends React.HTMLAttributes<HTMLElement> {
  size?: KbdSize;
}

export const Kbd = React.forwardRef<HTMLElement, KbdProps>(
  ({ size = 'md', children, className, ...props }, ref) => {
    return (
      <kbd ref={ref as React.Ref<HTMLElement>} className={kbdVariants({ size, className })} {...props}>
        {children}
      </kbd>
    );
  }
);

Kbd.displayName = 'Kbd';
