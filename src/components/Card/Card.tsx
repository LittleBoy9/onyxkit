import * as React from 'react';
import { cardVariants, cardHeaderBase, cardContentBase, cardFooterBase, type CardVariant } from './Card.styles';
import { cn } from '../../utils/cn';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: CardVariant;
  classNames?: {
    base?: string;
    header?: string;
    content?: string;
    footer?: string;
  };
}

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ variant = 'default', className, classNames, ...props }, ref) => {
    return <div ref={ref} className={cardVariants({ variant, className: cn(classNames?.base, className) })} {...props} />;
  }
);
Card.displayName = 'Card';

export interface CardHeaderProps extends React.HTMLAttributes<HTMLDivElement> {}

export const CardHeader = React.forwardRef<HTMLDivElement, CardHeaderProps>(
  ({ className, ...props }, ref) => {
    return <div ref={ref} className={cn(cardHeaderBase, className)} {...props} />;
  }
);
CardHeader.displayName = 'CardHeader';

export interface CardContentProps extends React.HTMLAttributes<HTMLDivElement> {}

export const CardContent = React.forwardRef<HTMLDivElement, CardContentProps>(
  ({ className, ...props }, ref) => {
    return <div ref={ref} className={cn(cardContentBase, className)} {...props} />;
  }
);
CardContent.displayName = 'CardContent';

export interface CardFooterProps extends React.HTMLAttributes<HTMLDivElement> {}

export const CardFooter = React.forwardRef<HTMLDivElement, CardFooterProps>(
  ({ className, ...props }, ref) => {
    return <div ref={ref} className={cn(cardFooterBase, className)} {...props} />;
  }
);
CardFooter.displayName = 'CardFooter';
