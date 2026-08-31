import * as React from 'react';
import { alertVariants, titleBase, descriptionBase, type AlertVariant } from './Alert.styles';
export type { AlertVariant } from './Alert.styles';
import { cn } from '../../utils/cn';
import type { SlotClassNames } from '../../utils/slots';

export type AlertSlot = 'base' | 'icon' | 'content';

export interface AlertProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: AlertVariant;
  /** Leading icon rendered beside the content. */
  icon?: React.ReactNode;
  /** Per-slot class overrides. `base` also merges with `className`. */
  classNames?: SlotClassNames<AlertSlot>;
}

export const Alert = React.forwardRef<HTMLDivElement, AlertProps>(
  ({ variant = 'info', className, classNames, icon, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        role="alert"
        data-slot="base"
        className={cn(alertVariants({ variant }), icon != null && 'flex gap-3', classNames?.base, className)}
        {...props}
      >
        {icon != null && (
          <span data-slot="icon" className={cn('shrink-0', classNames?.icon)}>
            {icon}
          </span>
        )}
        {icon != null ? (
          <div data-slot="content" className={cn('min-w-0 flex-1', classNames?.content)}>
            {children}
          </div>
        ) : (
          children
        )}
      </div>
    );
  }
);
Alert.displayName = 'Alert';

export interface AlertTitleProps extends React.HTMLAttributes<HTMLHeadingElement> {}

export const AlertTitle = React.forwardRef<HTMLHeadingElement, AlertTitleProps>(
  ({ className, ...props }, ref) => {
    return <h5 ref={ref} className={cn(titleBase, className)} {...props} />;
  }
);
AlertTitle.displayName = 'AlertTitle';

export interface AlertDescriptionProps extends React.HTMLAttributes<HTMLDivElement> {}

export const AlertDescription = React.forwardRef<HTMLDivElement, AlertDescriptionProps>(
  ({ className, ...props }, ref) => {
    return <div ref={ref} className={cn(descriptionBase, className)} {...props} />;
  }
);
AlertDescription.displayName = 'AlertDescription';
