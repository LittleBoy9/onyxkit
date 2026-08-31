import * as React from 'react';
import {
  emptyStateVariants,
  iconVariants,
  titleVariants,
  descriptionVariants,
  actionVariants,
  glowBase,
  patternBase,
  decorationBase,
  type EmptyStateVariant,
  type EmptyStateSize,
} from './EmptyState.styles';
export type { EmptyStateVariant, EmptyStateSize } from './EmptyState.styles';
import { cn } from '../../utils/cn';
import type { SlotClassNames } from '../../utils/slots';

export type EmptyStateSlot =
  | 'base'
  | 'icon'
  | 'title'
  | 'description'
  | 'action'
  | 'decoration';

export interface EmptyStateProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Glyph shown in the disc. Falls back to a neutral tray mark. */
  icon?: React.ReactNode;
  heading?: React.ReactNode;
  description?: React.ReactNode;
  /** Primary call to action. */
  action?: React.ReactNode;
  /** Optional second, lower-emphasis action beside the first. */
  secondaryAction?: React.ReactNode;
  variant?: EmptyStateVariant;
  size?: EmptyStateSize;
  /** Drop the icon disc entirely. */
  hideIcon?: boolean;
  /** Accent bloom and grid behind the content. On by default except for `plain`. */
  decorated?: boolean;
  /** Per-slot class overrides. `base` also merges with `className`. */
  classNames?: SlotClassNames<EmptyStateSlot>;
}

/** Neutral placeholder so a bare EmptyState still looks composed. */
const DefaultIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M3 14h4l1.5 2.5h7L17 14h4M3 14l2.6-7.4A2 2 0 0 1 7.5 5h9a2 2 0 0 1 1.9 1.6L21 14M3 14v3.5A2.5 2.5 0 0 0 5.5 20h13a2.5 2.5 0 0 0 2.5-2.5V14"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const EmptyState = React.forwardRef<HTMLDivElement, EmptyStateProps>(
  (
    {
      icon,
      heading,
      description,
      action,
      secondaryAction,
      variant = 'dashed',
      size = 'md',
      hideIcon = false,
      decorated,
      className,
      classNames,
      ...props
    },
    ref
  ) => {
    // `plain` is meant to sit inside something that already has chrome, so it
    // stays flat unless the consumer asks otherwise.
    const showDecoration = decorated ?? variant !== 'plain';

    return (
      <div
        ref={ref}
        data-slot="base"
        data-variant={variant}
        data-size={size}
        className={cn(emptyStateVariants({ variant, size }), classNames?.base, className)}
        {...props}
      >
        {showDecoration && (
          <div
            data-slot="decoration"
            aria-hidden="true"
            className={cn(decorationBase, classNames?.decoration)}
          >
            <span className={patternBase} />
            <span className={glowBase} />
          </div>
        )}

        {!hideIcon && (
          <div data-slot="icon" className={cn(iconVariants({ size }), classNames?.icon)}>
            {icon ?? <DefaultIcon />}
          </div>
        )}

        {heading && (
          <h3 data-slot="title" className={cn(titleVariants({ size }), classNames?.title)}>
            {heading}
          </h3>
        )}

        {description && (
          <p
            data-slot="description"
            className={cn(descriptionVariants({ size }), classNames?.description)}
          >
            {description}
          </p>
        )}

        {(action || secondaryAction) && (
          <div data-slot="action" className={cn(actionVariants({ size }), classNames?.action)}>
            {action}
            {secondaryAction}
          </div>
        )}
      </div>
    );
  }
);
EmptyState.displayName = 'EmptyState';
