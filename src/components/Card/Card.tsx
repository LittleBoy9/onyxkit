// Presentational, but the size cascade is React context — which a Server
// Component cannot evaluate.
"use client";
import * as React from 'react';
import {
  cardVariants,
  cardPadding,
  cardHeaderBase,
  cardHeaderDivider,
  cardTitleVariants,
  cardDescriptionVariants,
  cardContentBase,
  cardFooterBase,
  cardFooterDivider,
  cardMediaBase,
  cardMediaPosition,
  type CardVariant,
  type CardSize,
} from './Card.styles';
export type { CardVariant, CardSize } from './Card.styles';
import { cn } from '../../utils/cn';
import type { SlotClassNames } from '../../utils/slots';

export type CardSlot = 'base';

/** Size cascades from the Card so the parts share one padding scale. */
const CardContext = React.createContext<{ size: CardSize }>({ size: 'md' });
const useCardSize = () => React.useContext(CardContext).size;

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: CardVariant;
  /** Padding and type scale, inherited by the header, content and footer. */
  size?: CardSize;
  /** Adds hover, press and focus affordances for a clickable card. */
  interactive?: boolean;
  /** Per-slot class overrides. `base` also merges with `className`. */
  classNames?: SlotClassNames<CardSlot>;
}

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  (
    { variant = 'default', size = 'md', interactive = false, className, classNames, ...props },
    ref
  ) => (
    <CardContext.Provider value={{ size }}>
      <div
        ref={ref}
        data-slot="base"
        data-variant={variant}
        data-size={size}
        // A clickable card needs to be reachable and operable by keyboard.
        tabIndex={interactive ? (props.tabIndex ?? 0) : props.tabIndex}
        onKeyDown={
          interactive
            ? (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  e.currentTarget.click();
                }
                props.onKeyDown?.(e);
              }
            : props.onKeyDown
        }
        className={cn(
          cardVariants({ variant, interactive }),
          // Media needs the card to clip, but only when there is media.
          'overflow-hidden',
          classNames?.base,
          className
        )}
        {...props}
      />
    </CardContext.Provider>
  )
);
Card.displayName = 'Card';

export interface CardHeaderProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Right-aligned area for a menu, badge or button. */
  action?: React.ReactNode;
  /** Leading icon or avatar. */
  media?: React.ReactNode;
  /** Hairline under the header. */
  divider?: boolean;
}

export const CardHeader = React.forwardRef<HTMLDivElement, CardHeaderProps>(
  ({ action, media, divider = false, children, className, ...props }, ref) => {
    const size = useCardSize();
    return (
      <div
        ref={ref}
        data-slot="header"
        className={cn(cardHeaderBase, cardPadding[size], divider && cardHeaderDivider, className)}
        {...props}
      >
        {media && <div data-slot="headerMedia" className="shrink-0">{media}</div>}
        <div className="flex min-w-0 flex-1 flex-col gap-1">{children}</div>
        {action && <div data-slot="headerAction" className="shrink-0">{action}</div>}
      </div>
    );
  }
);
CardHeader.displayName = 'CardHeader';

export interface CardTitleProps extends React.HTMLAttributes<HTMLHeadingElement> {
  /** Heading level. Pick the one that fits the page outline. */
  as?: 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
}

export const CardTitle = React.forwardRef<HTMLHeadingElement, CardTitleProps>(
  ({ as: Tag = 'h3', className, ...props }, ref) => {
    const size = useCardSize();
    return (
      <Tag
        ref={ref}
        data-slot="title"
        className={cn(cardTitleVariants({ size }), className)}
        {...props}
      />
    );
  }
);
CardTitle.displayName = 'CardTitle';

export type CardDescriptionProps = React.HTMLAttributes<HTMLParagraphElement>;

export const CardDescription = React.forwardRef<HTMLParagraphElement, CardDescriptionProps>(
  ({ className, ...props }, ref) => {
    const size = useCardSize();
    return (
      <p
        ref={ref}
        data-slot="description"
        className={cn(cardDescriptionVariants({ size }), className)}
        {...props}
      />
    );
  }
);
CardDescription.displayName = 'CardDescription';

export interface CardMediaProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Which card edge it sits flush against, so the right corners round. */
  position?: 'top' | 'bottom' | 'none';
  /** Aspect ratio of the frame, e.g. `16/9`. */
  ratio?: string;
}

export const CardMedia = React.forwardRef<HTMLDivElement, CardMediaProps>(
  ({ position = 'top', ratio = '16/9', className, style, ...props }, ref) => (
    <div
      ref={ref}
      data-slot="media"
      style={{ aspectRatio: ratio, ...style }}
      className={cn(cardMediaBase, cardMediaPosition[position], className)}
      {...props}
    />
  )
);
CardMedia.displayName = 'CardMedia';

export interface CardContentProps extends React.HTMLAttributes<HTMLDivElement> {}

export const CardContent = React.forwardRef<HTMLDivElement, CardContentProps>(
  ({ className, ...props }, ref) => {
    const size = useCardSize();
    return (
      <div
        ref={ref}
        data-slot="content"
        className={cn(cardContentBase, cardPadding[size], 'pt-0', className)}
        {...props}
      />
    );
  }
);
CardContent.displayName = 'CardContent';

export interface CardFooterProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Hairline above the footer. */
  divider?: boolean;
}

export const CardFooter = React.forwardRef<HTMLDivElement, CardFooterProps>(
  ({ divider = false, className, ...props }, ref) => {
    const size = useCardSize();
    return (
      <div
        ref={ref}
        data-slot="footer"
        className={cn(
          cardFooterBase,
          cardPadding[size],
          divider ? cardFooterDivider : 'pt-0',
          className
        )}
        {...props}
      />
    );
  }
);
CardFooter.displayName = 'CardFooter';
