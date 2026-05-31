"use client";
import * as React from 'react';
import { hoverCardTriggerStyles, hoverCardContentStyles } from './HoverCard.styles';
import { cn } from '../../utils/cn';

export interface HoverCardProps {
  children: React.ReactNode;
  openDelay?: number;
  closeDelay?: number;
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
  ({ openDelay = 300, closeDelay = 150, children, className, ...props }, ref) => {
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
        <div ref={ref} className={cn('relative inline-block', className)} {...props}>
          {children}
        </div>
      </HoverCardContext.Provider>
    );
  }
);
HoverCard.displayName = 'HoverCard';

export interface HoverCardTriggerProps extends React.HTMLAttributes<HTMLSpanElement> {}

export const HoverCardTrigger = React.forwardRef<HTMLSpanElement, HoverCardTriggerProps>(
  ({ children, className, onMouseEnter, onMouseLeave, onFocus, onBlur, ...props }, ref) => {
    const { onOpenChange } = useHoverCard();

    return (
      <span
        ref={ref}
        className={hoverCardTriggerStyles(className)}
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

export interface HoverCardContentProps extends React.HTMLAttributes<HTMLDivElement> {}

export const HoverCardContent = React.forwardRef<HTMLDivElement, HoverCardContentProps>(
  ({ children, className, ...props }, ref) => {
    const { open } = useHoverCard();

    if (!open) return null;

    return (
      <div
        ref={ref}
        className={cn('absolute bottom-full left-1/2 -translate-x-1/2 mb-2', hoverCardContentStyles(className))}
        {...props}
      >
        {children}
      </div>
    );
  }
);
HoverCardContent.displayName = 'HoverCardContent';
