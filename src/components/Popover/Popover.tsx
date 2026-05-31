"use client";
import * as React from 'react';
import { useState, useRef, useEffect, useCallback, cloneElement, isValidElement } from 'react';
import { createPortal } from 'react-dom';
import { cn } from '../../utils/cn';

const popoverBase =
  'z-50 min-w-[8rem] rounded-veil border border-veil-border bg-veil-surface-elevated p-1 shadow-xl shadow-black/30 text-veil-text-primary outline-none';

/* ------------------------------------------------------------------ */
// Context

interface PopoverContextValue {
  open: boolean;
  setOpen: (v: boolean) => void;
  triggerRef: React.RefObject<HTMLElement | null>;
  contentRef: React.RefObject<HTMLDivElement | null>;
}

const PopoverContext = React.createContext<PopoverContextValue | null>(null);

function usePopover() {
  const ctx = React.useContext(PopoverContext);
  if (!ctx) throw new Error('Popover sub-components must be used inside <Popover>');
  return ctx;
}

/* ------------------------------------------------------------------ */
// Popover

export interface PopoverProps {
  children: React.ReactNode;
  defaultOpen?: boolean;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

export function Popover({ children, defaultOpen = false, open: controlledOpen, onOpenChange }: PopoverProps) {
  const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen);
  const isControlled = controlledOpen !== undefined;
  const open = isControlled ? controlledOpen : uncontrolledOpen;
  const setOpen = useCallback(
    (v: boolean) => {
      if (!isControlled) setUncontrolledOpen(v);
      onOpenChange?.(v);
    },
    [isControlled, onOpenChange]
  );

  const triggerRef = useRef<HTMLElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);

  return (
    <PopoverContext.Provider value={{ open, setOpen, triggerRef, contentRef }}>
      {children}
    </PopoverContext.Provider>
  );
}

/* ------------------------------------------------------------------ */
// PopoverTrigger

export interface PopoverTriggerProps {
  children: React.ReactElement;
  asChild?: boolean;
}

export function PopoverTrigger({ children, asChild = true }: PopoverTriggerProps) {
  const { open, setOpen, triggerRef } = usePopover();

  const handleClick = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation();
      setOpen(!open);
    },
    [open, setOpen]
  );

  if (asChild && isValidElement(children)) {
    return cloneElement(children, {
      ref: (node: HTMLElement | null) => {
        (triggerRef as React.MutableRefObject<HTMLElement | null>).current = node;
      },
      onClick: handleClick,
      'aria-expanded': open,
      'aria-haspopup': true,
    } as any);
  }

  return (
    <span
      ref={(node) => {
        (triggerRef as React.MutableRefObject<HTMLElement | null>).current = node;
      }}
      onClick={handleClick}
      aria-expanded={open}
      aria-haspopup
    >
      {children}
    </span>
  );
}

/* ------------------------------------------------------------------ */
// PopoverContent

export interface PopoverContentProps extends React.HTMLAttributes<HTMLDivElement> {
  side?: 'top' | 'bottom' | 'left' | 'right';
  align?: 'start' | 'center' | 'end';
}

export const PopoverContent = React.forwardRef<HTMLDivElement, PopoverContentProps>(
  ({ side = 'bottom', align = 'center', className, children, ...props }, ref) => {
    const { open, setOpen, triggerRef, contentRef } = usePopover();
    const [mounted, setMounted] = useState(false);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
      if (open) {
        setMounted(true);
        const raf = requestAnimationFrame(() => {
          requestAnimationFrame(() => setVisible(true));
        });
        return () => cancelAnimationFrame(raf);
      } else {
        setVisible(false);
        const timer = setTimeout(() => setMounted(false), 150);
        return () => clearTimeout(timer);
      }
    }, [open]);

    useEffect(() => {
      if (!open) return;
      function handleClickOutside(e: MouseEvent) {
        if (
          contentRef.current &&
          !contentRef.current.contains(e.target as Node) &&
          triggerRef.current &&
          !triggerRef.current.contains(e.target as Node)
        ) {
          setOpen(false);
        }
      }
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [open, setOpen, triggerRef, contentRef]);

    useEffect(() => {
      function handleKeyDown(e: KeyboardEvent) {
        if (e.key === 'Escape') setOpen(false);
      }
      if (open) {
        document.addEventListener('keydown', handleKeyDown);
      }
      return () => document.removeEventListener('keydown', handleKeyDown);
    }, [open, setOpen]);

    const placementStyles: Record<string, React.CSSProperties> = {
      top: { bottom: '100%', left: '50%', transform: 'translateX(-50%)', marginBottom: '8px' },
      bottom: { top: '100%', left: '50%', transform: 'translateX(-50%)', marginTop: '8px' },
      left: { right: '100%', top: '50%', transform: 'translateY(-50%)', marginRight: '8px' },
      right: { left: '100%', top: '50%', transform: 'translateY(-50%)', marginLeft: '8px' },
    };

    if (!mounted || !triggerRef.current) return null;

    return createPortal(
      <div
        ref={(node) => {
          (contentRef as React.MutableRefObject<HTMLDivElement | null>).current = node;
          if (typeof ref === 'function') ref(node);
          else if (ref) (ref as React.MutableRefObject<HTMLDivElement | null>).current = node;
        }}
        role="dialog"
        className={cn(
          popoverBase,
          'absolute transition-all duration-veil-fast',
          visible ? 'opacity-100 scale-100' : 'opacity-0 scale-95',
          className
        )}
        style={placementStyles[side]}
        onClick={(e) => e.stopPropagation()}
        {...props}
      >
        {children}
      </div>,
      triggerRef.current.closest('body') || document.body
    );
  }
);
PopoverContent.displayName = 'PopoverContent';
