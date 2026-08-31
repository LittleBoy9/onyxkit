"use client";
import * as React from 'react';
import { hoverCardTriggerStyles, hoverCardContentStyles } from './HoverCard.styles';
import { cn } from '../../utils/cn';
import type { SlotClassNames } from '../../utils/slots';

export type HoverCardSlot = 'base';
export type HoverCardTriggerSlot = 'base';
export type HoverCardContentSlot = 'base';

export interface HoverCardProps {
  children: React.ReactNode;
  openDelay?: number;
  closeDelay?: number;
  /** Per-slot class overrides. `base` also merges with `className`. */
  classNames?: SlotClassNames<HoverCardSlot>;
}

interface HoverCardContextValue {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const HoverCardContext = React.createContext<HoverCardContextValue | null>(null);

function useHoverCard() {
  const context = React.useContext(HoverCardContext);
  if (!context) {
    throw new Error('HoverCard parts must be used within a HoverCard');
  }
  return context;
}

export const HoverCard = React.forwardRef<HTMLDivElement, HoverCardProps & React.HTMLAttributes<HTMLDivElement>>(
  ({ openDelay = 300, closeDelay = 150, children, className, classNames, ...props }, ref) => {
    const [open, setOpen] = React.useState(false);
    const openTimerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);
    const closeTimerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);

    const handleOpenChange = (value: boolean) => {
      if (value) {
        if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
        openTimerRef.current = setTimeout(() => setOpen(true), openDelay);
      } else {
        if (openTimerRef.current) clearTimeout(openTimerRef.current);
        closeTimerRef.current = setTimeout(() => setOpen(false), closeDelay);
      }
    };

    React.useEffect(() => {
      return () => {
        if (openTimerRef.current) clearTimeout(openTimerRef.current);
        if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
      };
    }, []);

    return (
      <HoverCardContext.Provider value={{ open, onOpenChange: handleOpenChange }}>
        <div ref={ref} data-slot="base" className={cn('relative inline-block', classNames?.base, className)} {...props}>
          {children}
        </div>
      </HoverCardContext.Provider>
    );
  }
);
HoverCard.displayName = 'HoverCard';

export interface HoverCardTriggerProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Per-slot class overrides. `base` also merges with `className`. */
  classNames?: SlotClassNames<HoverCardTriggerSlot>;
}

export const HoverCardTrigger = React.forwardRef<HTMLSpanElement, HoverCardTriggerProps>(
  ({ children, className, classNames, onMouseEnter, onMouseLeave, onFocus, onBlur, ...props }, ref) => {
    const { onOpenChange } = useHoverCard();

    return (
      <span
        ref={ref}
        data-slot="trigger"
        className={hoverCardTriggerStyles(cn(classNames?.base, className))}
        onMouseEnter={(e) => {
          onOpenChange(true);
          onMouseEnter?.(e);
        }}
        onMouseLeave={(e) => {
          onOpenChange(false);
          onMouseLeave?.(e);
        }}
        onFocus={(e) => {
          onOpenChange(true);
          onFocus?.(e);
        }}
        onBlur={(e) => {
          onOpenChange(false);
          onBlur?.(e);
        }}
        {...props}
      >
        {children}
      </span>
    );
  }
);
HoverCardTrigger.displayName = 'HoverCardTrigger';

export interface HoverCardContentProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Per-slot class overrides. `base` also merges with `className`. */
  classNames?: SlotClassNames<HoverCardContentSlot>;
}

export const HoverCardContent = React.forwardRef<HTMLDivElement, HoverCardContentProps>(
  ({ children, className, classNames, ...props }, ref) => {
    const { open } = useHoverCard();

    if (!open) return null;

    return (
      <div
        ref={ref}
        data-slot="content"
        className={cn('absolute z-50 bottom-full left-1/2 -translate-x-1/2 mb-2', hoverCardContentStyles(cn(classNames?.base, className)))}
        {...props}
      >
        {children}
      </div>
    );
  }
);
HoverCardContent.displayName = 'HoverCardContent';
