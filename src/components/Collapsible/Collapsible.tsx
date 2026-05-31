"use client";
import * as React from 'react';
import { collapsibleTriggerStyles, collapsibleContentStyles, collapsibleInnerStyles } from './Collapsible.styles';
import { cn } from '../../utils/cn';

export interface CollapsibleProps {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  children: React.ReactNode;
}

interface CollapsibleContextValue {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const CollapsibleContext = React.createContext<CollapsibleContextValue | null>(null);

function useCollapsible() {
  const context = React.useContext(CollapsibleContext);
  if (!context) {
    throw new Error('Collapsible parts must be used within a Collapsible');
  }
  return context;
}

export const Collapsible = React.forwardRef<HTMLDivElement, CollapsibleProps & React.HTMLAttributes<HTMLDivElement>>(
  ({ open: controlledOpen, defaultOpen = false, onOpenChange, children, className, ...props }, ref) => {
    const isControlled = controlledOpen !== undefined;
    const [internalOpen, setInternalOpen] = React.useState(defaultOpen);

    const open = isControlled ? controlledOpen : internalOpen;

    const handleOpenChange = (value: boolean) => {
      if (!isControlled) {
        setInternalOpen(value);
      }
      onOpenChange?.(value);
    };

    return (
      <CollapsibleContext.Provider value={{ open, onOpenChange: handleOpenChange }}>
        <div ref={ref} className={cn('w-full', className)} {...props}>
          {children}
        </div>
      </CollapsibleContext.Provider>
    );
  }
);
Collapsible.displayName = 'Collapsible';

export interface CollapsibleTriggerProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {}

export const CollapsibleTrigger = React.forwardRef<HTMLButtonElement, CollapsibleTriggerProps>(
  ({ children, className, onClick, ...props }, ref) => {
    const { open, onOpenChange } = useCollapsible();

    return (
      <button
        ref={ref}
        type="button"
        className={collapsibleTriggerStyles(className)}
        onClick={(e) => {
          onOpenChange(!open);
          onClick?.(e);
        }}
        aria-expanded={open}
        {...props}
      >
        {children}
        <svg
          width="15"
          height="15"
          viewBox="0 0 15 15"
          fill="none"
          className={cn('h-4 w-4 text-veil-text-muted transition-transform duration-200', open && 'rotate-180')}
        >
          <path d="M3.13523 6.15803C3.3241 5.95657 3.64052 5.94637 3.84197 6.13523L7.5 9.56464L11.158 6.13523C11.3595 5.94637 11.6759 5.95657 11.8648 6.15803C12.0536 6.35949 12.0434 6.67591 11.842 6.86477L7.84197 10.6148C7.64964 10.7951 7.35036 10.7951 7.15803 10.6148L3.15803 6.86477C2.95657 6.67591 2.94637 6.35949 3.13523 6.15803Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" />
        </svg>
      </button>
    );
  }
);
CollapsibleTrigger.displayName = 'CollapsibleTrigger';

export interface CollapsibleContentProps extends React.HTMLAttributes<HTMLDivElement> {}

export const CollapsibleContent = React.forwardRef<HTMLDivElement, CollapsibleContentProps>(
  ({ children, className, ...props }, ref) => {
    const { open } = useCollapsible();

    if (!open) return null;

    return (
      <div ref={ref} data-state={open ? 'open' : 'closed'} className={collapsibleContentStyles(className)} {...props}>
        <div className={collapsibleInnerStyles()}>{children}</div>
      </div>
    );
  }
);
CollapsibleContent.displayName = 'CollapsibleContent';
