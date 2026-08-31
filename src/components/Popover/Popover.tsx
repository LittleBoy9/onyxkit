"use client";
import * as React from 'react';
import { useState, useRef, useEffect, useCallback, cloneElement, isValidElement } from 'react';
import { createPortal } from 'react-dom';
import { cn } from '../../utils/cn';
import { useAnchoredPosition } from '../../utils/useAnchoredPosition';

const popoverBase =
  'z-50 min-w-[8rem] rounded-onyx border border-onyx-border bg-onyx-surface-elevated p-1 shadow-xl shadow-onyx-overlay-strong text-onyx-text-primary outline-none';

/* ------------------------------------------------------------------ */
// Context

interface PopoverContextValue {
  open: boolean;
  setOpen: (v: boolean) => void;
  triggerRef: React.MutableRefObject<HTMLElement | null>;
  contentRef: React.MutableRefObject<HTMLDivElement | null>;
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
    // invokes it on attach/detach, never during render.
    // eslint-disable-next-line react-hooks/refs -- ref *callback*; React
    return cloneElement(children, {
      ref: (node: HTMLElement | null) => {
        triggerRef.current = node;
      },
      onClick: handleClick,
      'aria-expanded': open,
      'aria-haspopup': true,
    } as React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>);
  }

  return (
    <span
      ref={(node) => {
        triggerRef.current = node;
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
        // transition: the element must mount first, then flip to its visible state
        // on the next frame so the CSS transition has a starting value to animate
        // from. There is no render-time equivalent without @starting-style, whose
        // browser floor is higher than the rest of the library targets.
        // eslint-disable-next-line react-hooks/set-state-in-effect -- enter/exit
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

    // Viewport coordinates — the content is portalled, so the trigger is not
    // its offset parent and percentage offsets would resolve against <body>.
    const position = useAnchoredPosition(triggerRef, contentRef, mounted, {
      side,
      align,
      offset: 8,
    });

    if (!mounted) return null;

    return createPortal(
      <div
        ref={(node) => {
          contentRef.current = node;
          if (typeof ref === 'function') ref(node);
          else if (ref) ref.current = node;
        }}
        role="dialog"
        data-slot="content"
        data-side={position?.side ?? side}
        className={cn(
          popoverBase,
          'fixed transition-opacity duration-onyx-fast',
          visible && position ? 'opacity-100' : 'opacity-0',
          className
        )}
        style={{
          top: position?.top ?? 0,
          left: position?.left ?? 0,
          visibility: position ? 'visible' : 'hidden',
        }}
        onClick={(e) => e.stopPropagation()}
        {...props}
      >
        {children}
      </div>,
      document.body
    );
  }
);
PopoverContent.displayName = 'PopoverContent';
