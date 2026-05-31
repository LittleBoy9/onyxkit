import * as React from 'react';
import { avatarGroupStyles, avatarGroupOverflowStyles } from './AvatarGroup.styles';


export interface AvatarGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  limit?: number;
}

export const AvatarGroup = React.forwardRef<HTMLDivElement, AvatarGroupProps>(
  ({ children, limit = 3, className, ...props }, ref) => {
    const childArray = React.Children.toArray(children);
    const visible = limit ? childArray.slice(0, limit) : childArray;
    const overflow = limit ? Math.max(0, childArray.length - limit) : 0;

    return (
      <div ref={ref} className={avatarGroupStyles(className)} {...props}>
        {visible.map((child, i) => (
          <div key={i} className="relative z-10 hover:z-20 transition-transform hover:scale-110">
            {child}
          </div>
        ))}
        {overflow > 0 && (
          <div className={avatarGroupOverflowStyles()}>+{overflow}</div>
        )}
      </div>
    );
  }
);
AvatarGroup.displayName = 'AvatarGroup';
