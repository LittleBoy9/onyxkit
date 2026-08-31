import * as React from 'react';
import {
  breadcrumbListStyles,
  breadcrumbItemStyles,
  breadcrumbLinkStyles,
  breadcrumbPageStyles,
  breadcrumbSeparatorStyles,
  breadcrumbEllipsisStyles,
} from './Breadcrumb.styles';

export interface BreadcrumbProps extends React.HTMLAttributes<HTMLElement> {}

export const Breadcrumb = React.forwardRef<HTMLElement, BreadcrumbProps>(
  ({ ...props }, ref) => {
    return <nav ref={ref} aria-label="breadcrumb" data-slot="base" {...props} />;
  }
);
Breadcrumb.displayName = 'Breadcrumb';

export interface BreadcrumbListProps extends React.OlHTMLAttributes<HTMLOListElement> {}

export const BreadcrumbList = React.forwardRef<HTMLOListElement, BreadcrumbListProps>(
  ({ className, ...props }, ref) => {
    return <ol ref={ref} data-slot="list" className={breadcrumbListStyles(className)} {...props} />;
  }
);
BreadcrumbList.displayName = 'BreadcrumbList';

export interface BreadcrumbItemProps extends React.LiHTMLAttributes<HTMLLIElement> {}

export const BreadcrumbItem = React.forwardRef<HTMLLIElement, BreadcrumbItemProps>(
  ({ className, ...props }, ref) => {
    return <li ref={ref} data-slot="item" className={breadcrumbItemStyles(className)} {...props} />;
  }
);
BreadcrumbItem.displayName = 'BreadcrumbItem';

export interface BreadcrumbLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {}

export const BreadcrumbLink = React.forwardRef<HTMLAnchorElement, BreadcrumbLinkProps>(
  ({ className, ...props }, ref) => {
    return <a ref={ref} data-slot="link" className={breadcrumbLinkStyles(className)} {...props} />;
  }
);
BreadcrumbLink.displayName = 'BreadcrumbLink';

export interface BreadcrumbPageProps extends React.HTMLAttributes<HTMLSpanElement> {}

export const BreadcrumbPage = React.forwardRef<HTMLSpanElement, BreadcrumbPageProps>(
  ({ className, ...props }, ref) => {
    return <span ref={ref} aria-current="page" data-slot="page" className={breadcrumbPageStyles(className)} {...props} />;
  }
);
BreadcrumbPage.displayName = 'BreadcrumbPage';

export interface BreadcrumbSeparatorProps extends React.HTMLAttributes<HTMLSpanElement> {}

export const BreadcrumbSeparator = React.forwardRef<HTMLSpanElement, BreadcrumbSeparatorProps>(
  ({ children, className, ...props }, ref) => {
    return (
      <span ref={ref} role="presentation" aria-hidden="true" data-slot="separator" className={breadcrumbSeparatorStyles(className)} {...props}>
        {children || (
          <svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5">
            <path d="M6.1584 3.13508C6.35985 2.94637 6.67627 2.95642 6.86511 3.15788L10.6151 7.15788C10.7954 7.3502 10.7954 7.64949 10.6151 7.84182L6.86511 11.8418C6.67627 12.0433 6.35985 12.0533 6.1584 11.8646C5.95694 11.6759 5.94689 11.3595 6.13561 11.158L9.565 7.49985L6.13561 3.84182C5.94689 3.64036 5.95694 3.32394 6.1584 3.13508Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" />
          </svg>
        )}
      </span>
    );
  }
);
BreadcrumbSeparator.displayName = 'BreadcrumbSeparator';

export interface BreadcrumbEllipsisProps extends React.HTMLAttributes<HTMLSpanElement> {}

export const BreadcrumbEllipsis = React.forwardRef<HTMLSpanElement, BreadcrumbEllipsisProps>(
  ({ className, ...props }, ref) => {
    return (
      <span
        ref={ref}
        role="presentation"
        aria-hidden="true"
        data-slot="ellipsis"
        className={breadcrumbEllipsisStyles(className)}
        {...props}
      >
        <svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-4 w-4">
          <path d="M3.625 7.5C3.625 7.84518 3.34518 8.125 3 8.125C2.65482 8.125 2.375 7.84518 2.375 7.5C2.375 7.15482 2.65482 6.875 3 6.875C3.34518 6.875 3.625 7.15482 3.625 7.5ZM8.125 7.5C8.125 7.84518 7.84518 8.125 7.5 8.125C7.15482 8.125 6.875 7.84518 6.875 7.5C6.875 7.15482 7.15482 6.875 7.5 6.875C7.84518 6.875 8.125 7.15482 8.125 7.5ZM12.625 7.5C12.625 7.84518 12.3452 8.125 12 8.125C11.6548 8.125 11.375 7.84518 11.375 7.5C11.375 7.15482 11.6548 6.875 12 6.875C12.3452 6.875 12.625 7.15482 12.625 7.5Z" fill="currentColor" />
        </svg>
        <span className="sr-only">More</span>
      </span>
    );
  }
);
BreadcrumbEllipsis.displayName = 'BreadcrumbEllipsis';
