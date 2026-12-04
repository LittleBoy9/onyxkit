'use client';
import * as React from 'react';
import {
  collapsibleRootVariants,
  collapsibleTriggerStyles,
  collapsibleContentStyles,
  collapsibleInnerStyles,
  contentClipBase,
  iconBase,
  type CollapsibleVariant,
} from './Collapsible.styles';
export type { CollapsibleVariant } from './Collapsible.styles';
import { cn } from '../../utils/cn';
import { inertProps } from '../../utils/inert';
import { DisclosureIcon, type DisclosureIconKind } from '../../utils/DisclosureIcon';
import type { SlotClassNames } from '../../utils/slots';

export type CollapsibleSlot = 'base';
export type CollapsibleTriggerSlot = 'base' | 'icon' | 'label';
export type CollapsibleContentSlot = 'base' | 'inner';

export interface CollapsibleProps extends React.HTMLAttributes<HTMLDivElement> {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  variant?: CollapsibleVariant;
  /** Marker shown on the trigger. */
  icon?: DisclosureIconKind;
  /** Which side the marker sits on. */
  iconPosition?: 'start' | 'end';
  disabled?: boolean;
  children: React.ReactNode;
  classNames?: SlotClassNames<CollapsibleSlot>;
}

interface CollapsibleContextValue {
  open: boolean;
  disabled: boolean;
  variant: CollapsibleVariant;
  icon: DisclosureIconKind;
  iconPosition: 'start' | 'end';
  contentId: string;
  triggerId: string;
  onOpenChange: (open: boolean) => void;
}

const CollapsibleContext = React.createContext<CollapsibleContextValue | null>(null);

function useCollapsible() {
  const context = React.useContext(CollapsibleContext);
  if (!context) throw new Error('Collapsible parts must be used within a Collapsible');
  return context;
}

export const Collapsible = React.forwardRef<HTMLDivElement, CollapsibleProps>(
  (
    {
      open: controlledOpen,
      defaultOpen = false,
      onOpenChange,
      variant = 'plain',
      icon = 'chevron',
      iconPosition = 'end',
      disabled = false,
      children,
      className,
      classNames,
      ...props
    },
    ref
  ) => {
    const isControlled = controlledOpen !== undefined;
    const [internalOpen, setInternalOpen] = React.useState(defaultOpen);
    const open = isControlled ? controlledOpen : internalOpen;
    const baseId = React.useId();

    const handleOpenChange = (value: boolean) => {
      if (!isControlled) setInternalOpen(value);
      onOpenChange?.(value);
    };

    return (
      <CollapsibleContext.Provider
        value={{
          open,
          disabled,
          variant,
          icon,
          iconPosition,
          contentId: `${baseId}-content`,
          triggerId: `${baseId}-trigger`,
          onOpenChange: handleOpenChange,
        }}
      >
        <div
          ref={ref}
          data-slot="base"
          data-state={open ? 'open' : 'closed'}
          data-variant={variant}
          className={cn(collapsibleRootVariants({ variant }), classNames?.base, className)}
          {...props}
        >
          {children}
        </div>
      </CollapsibleContext.Provider>
    );
  }
);
Collapsible.displayName = 'Collapsible';

export interface CollapsibleTriggerProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Overrides the Collapsible's marker. */
  icon?: DisclosureIconKind;
  classNames?: SlotClassNames<CollapsibleTriggerSlot>;
}

export const CollapsibleTrigger = React.forwardRef<HTMLButtonElement, CollapsibleTriggerProps>(
  ({ icon, children, className, classNames, onClick, disabled, ...props }, ref) => {
    const ctx = useCollapsible();
    const isDisabled = disabled ?? ctx.disabled;

    return (
      <button
        ref={ref}
        type="button"
        id={ctx.triggerId}
        disabled={isDisabled}
        data-slot="trigger"
        data-state={ctx.open ? 'open' : 'closed'}
        aria-expanded={ctx.open}
        aria-controls={ctx.contentId}
        onClick={(e) => {
          if (isDisabled) return;
          ctx.onOpenChange(!ctx.open);
          onClick?.(e);
        }}
        className={collapsibleTriggerStyles({
          variant: ctx.variant,
          iconPosition: ctx.iconPosition,
          className: cn(classNames?.base, className),
        })}
        {...props}
      >
        <span data-slot="label" className={cn('min-w-0 flex-1', classNames?.label)}>
          {children}
        </span>
        <DisclosureIcon
          kind={icon ?? ctx.icon}
          open={ctx.open}
          className={cn(iconBase, classNames?.icon)}
        />
      </button>
    );
  }
);
CollapsibleTrigger.displayName = 'CollapsibleTrigger';

export interface CollapsibleContentProps extends React.HTMLAttributes<HTMLDivElement> {
  classNames?: SlotClassNames<CollapsibleContentSlot>;
}

export const CollapsibleContent = React.forwardRef<HTMLDivElement, CollapsibleContentProps>(
  ({ children, className, classNames, ...props }, ref) => {
    const ctx = useCollapsible();

    return (
      <div
        ref={ref}
        id={ctx.contentId}
        role="region"
        aria-labelledby={ctx.triggerId}
        data-slot="content"
        data-state={ctx.open ? 'open' : 'closed'}
        // Mounted so the height can transition; `inert` keeps a collapsed
        // panel out of the tab order and the accessibility tree.
        {...inertProps(!ctx.open)}
        className={collapsibleContentStyles(ctx.open, cn(classNames?.base, className))}
        {...props}
      >
        <div className={contentClipBase}>
          <div
            data-slot="inner"
            className={collapsibleInnerStyles(ctx.variant, classNames?.inner)}
          >
            {children}
          </div>
        </div>
      </div>
    );
  }
);
CollapsibleContent.displayName = 'CollapsibleContent';
