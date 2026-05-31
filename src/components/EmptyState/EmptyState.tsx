import * as React from 'react';
import {
  emptyStateStyles,
  iconBase,
  titleBase,
  descriptionBase,
  actionBase,
} from './EmptyState.styles';

export interface EmptyStateProps extends React.HTMLAttributes<HTMLDivElement> {
  icon?: React.ReactNode;
  heading?: React.ReactNode;
  description?: React.ReactNode;
  action?: React.ReactNode;
}

export const EmptyState = React.forwardRef<HTMLDivElement, EmptyStateProps>(
  ({ icon, heading, description, action, className, ...props }, ref) => {
    return (
      <div ref={ref} className={emptyStateStyles(className)} {...props}>
        {icon && <div className={iconBase}>{icon}</div>}
        {heading && <h3 className={titleBase}>{heading}</h3>}
        {description && <p className={descriptionBase}>{description}</p>}
        {action && <div className={actionBase}>{action}</div>}
      </div>
    );
  }
);
EmptyState.displayName = 'EmptyState';
