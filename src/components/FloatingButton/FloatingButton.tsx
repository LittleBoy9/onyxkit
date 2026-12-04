'use client';
import * as React from 'react';
import {
  floatingButtonVariants,
  dialWrapperBase,
  dialWrapperPositions,
  dialListBase,
  dialListDown,
  dialListUp,
  dialActionBase,
  dialActionHiddenBase,
  dialActionButtonBase,
  dialActionLabelBase,
  dialBackdropBase,
  badgeBase,
  type FloatingButtonVariant,
  type FloatingButtonSize,
  type FloatingButtonPosition,
} from './FloatingButton.styles';
export type {
  FloatingButtonVariant,
  FloatingButtonSize,
  FloatingButtonPosition,
} from './FloatingButton.styles';
import { cn } from '../../utils/cn';
import { inertProps } from '../../utils/inert';
import type { SlotClassNames } from '../../utils/slots';

export type FloatingButtonSlot =
  | 'base'
  | 'icon'
  | 'label'
  | 'badge'
  | 'dial'
  | 'action'
  | 'actionButton'
  | 'actionLabel'
  | 'backdrop';

export interface FloatingButtonAction {
  /** Stable key, also used as the fallback accessible name. */
  id: string;
  icon: React.ReactNode;
  label: string;
  onClick?: () => void;
  disabled?: boolean;
}

export interface FloatingButtonProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  icon?: React.ReactNode;
  /** Text beside the icon. Implies the extended, pill-shaped form. */
  label?: string;
  variant?: FloatingButtonVariant;
  size?: FloatingButtonSize;
  position?: FloatingButtonPosition;
  /** Distance from the viewport edges, in px. Ignored when `position` is static. */
  offset?: number;
  /** Count shown in a corner bubble. Anything over `badgeMax` renders as `n+`. */
  badge?: number;
  badgeMax?: number;
  /** Turns the button into a speed dial that reveals these on open. */
  actions?: FloatingButtonAction[];
  /** Controlled open state of the speed dial. */
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Reveal the dial on hover as well as click. */
  openOnHover?: boolean;
  /** Dim the page behind an open dial. */
  backdrop?: boolean;
  /** Rotation applied to the icon while the dial is open, in degrees. */
  openIconRotation?: number;
  /** Hide the button entirely — animates out rather than unmounting. */
  hidden?: boolean;
  classNames?: SlotClassNames<FloatingButtonSlot>;
}

const PlusIcon = () => (
  <svg viewBox="0 0 15 15" fill="none" aria-hidden="true">
    <path d="M7.5 2.5v10M2.5 7.5h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

export const FloatingButton = React.forwardRef<HTMLButtonElement, FloatingButtonProps>(
  (
    {
      icon,
      label,
      variant = 'primary',
      size = 'md',
      position = 'bottom-right',
      offset = 24,
      badge,
      badgeMax = 99,
      actions,
      open: controlledOpen,
      defaultOpen = false,
      onOpenChange,
      openOnHover = false,
      backdrop = false,
      openIconRotation = 45,
      hidden = false,
      disabled,
      className,
      classNames,
      style,
      ...props
    },
    ref
  ) => {
    const isControlled = controlledOpen !== undefined;
    const [internalOpen, setInternalOpen] = React.useState(defaultOpen);
    const open = isControlled ? controlledOpen : internalOpen;

    const hasDial = !!actions?.length;
    const wrapperRef = React.useRef<HTMLDivElement>(null);

    const setOpen = React.useCallback(
      (next: boolean) => {
        if (!isControlled) setInternalOpen(next);
        onOpenChange?.(next);
      },
      [isControlled, onOpenChange]
    );

    // Close the dial on outside pointer or Escape.
    React.useEffect(() => {
      if (!hasDial || !open) return;
      const onPointerDown = (e: PointerEvent) => {
        if (wrapperRef.current?.contains(e.target as Node)) return;
        setOpen(false);
      };
      const onKey = (e: KeyboardEvent) => {
        if (e.key === 'Escape') setOpen(false);
      };
      document.addEventListener('pointerdown', onPointerDown, true);
      document.addEventListener('keydown', onKey);
      return () => {
        document.removeEventListener('pointerdown', onPointerDown, true);
        document.removeEventListener('keydown', onKey);
      };
    }, [hasDial, open, setOpen]);

    const extended = !!label;
    const offsetStyle = position === 'static' ? undefined : { '--onyx-fab-offset': `${offset}px` };

    const badgeNode =
      badge !== undefined && badge > 0 ? (
        <span data-slot="badge" className={cn(badgeBase, classNames?.badge)}>
          {badge > badgeMax ? `${badgeMax}+` : badge}
        </span>
      ) : null;

    const trigger = (
      <button
        ref={ref}
        type="button"
        data-slot="base"
        data-state={hasDial ? (open ? 'open' : 'closed') : undefined}
        aria-expanded={hasDial ? open : undefined}
        aria-haspopup={hasDial ? 'menu' : undefined}
        aria-label={!label ? props['aria-label'] : undefined}
        disabled={disabled}
        onClick={(e) => {
          if (hasDial) setOpen(!open);
          props.onClick?.(e);
        }}
        {...props}
        style={{
          ...(hasDial ? undefined : offsetStyle),
          ...style,
        }}
        className={cn(
          floatingButtonVariants({
            variant,
            size,
            extended,
            // Inside a dial the wrapper owns the placement.
            position: hasDial ? 'static' : position,
          }),
          hidden && 'pointer-events-none scale-90 opacity-0',
          'relative',
          classNames?.base,
          className
        )}
      >
        <span
          data-slot="icon"
          className={cn(
            'inline-flex transition-transform duration-onyx-base',
            classNames?.icon
          )}
          style={open && hasDial ? { transform: `rotate(${openIconRotation}deg)` } : undefined}
        >
          {icon ?? <PlusIcon />}
        </span>
        {label && (
          <span data-slot="label" className={cn(classNames?.label)}>
            {label}
          </span>
        )}
        {badgeNode}
      </button>
    );

    if (!hasDial) return trigger;

    // Anchored to the top edge? Then the actions must open downward.
    const opensDown = position === 'top-right' || position === 'top-left';

    return (
      <>
        {backdrop && open && (
          <div
            data-slot="backdrop"
            aria-hidden="true"
            onClick={() => setOpen(false)}
            className={cn(dialBackdropBase, classNames?.backdrop)}
          />
        )}
        <div
          ref={wrapperRef}
          data-slot="dial"
          data-state={open ? 'open' : 'closed'}
          style={offsetStyle as React.CSSProperties}
          className={cn(
            dialWrapperBase,
            dialWrapperPositions[position],
            hidden && 'pointer-events-none opacity-0',
            classNames?.dial
          )}
        >
          <div
            role="menu"
            aria-orientation="vertical"
            // Kept mounted so the transition can run in both directions;
            // inert while closed so it never takes focus or clicks.
            {...inertProps(!open)}
            aria-hidden={!open}
            className={cn(dialListBase, opensDown ? dialListDown : dialListUp)}
          >
            {actions.map((action, i) => (
              <div
                key={action.id}
                data-slot="action"
                className={cn(
                  dialActionBase,
                  position.endsWith('left') ? 'flex-row-reverse justify-end' : 'justify-end',
                  !open && dialActionHiddenBase,
                  classNames?.action
                )}
                style={{
                  // Cascade out from the button and back in again.
                  transitionDelay: `${(open ? i : actions.length - 1 - i) * 35}ms`,
                }}
              >
                <span
                  data-slot="actionLabel"
                  className={cn(dialActionLabelBase, classNames?.actionLabel)}
                >
                  {action.label}
                </span>
                <button
                  type="button"
                  role="menuitem"
                  data-slot="actionButton"
                  tabIndex={open ? 0 : -1}
                  disabled={action.disabled || disabled}
                  aria-label={action.label}
                  onClick={() => {
                    action.onClick?.();
                    setOpen(false);
                  }}
                  className={cn(dialActionButtonBase, classNames?.actionButton)}
                >
                  {action.icon}
                </button>
              </div>
            ))}
          </div>

          <div
            onPointerEnter={openOnHover ? () => setOpen(true) : undefined}
            onPointerLeave={openOnHover ? () => setOpen(false) : undefined}
          >
            {trigger}
          </div>
        </div>
      </>
    );
  }
);

FloatingButton.displayName = 'FloatingButton';
