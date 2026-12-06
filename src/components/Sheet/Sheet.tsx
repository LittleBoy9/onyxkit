"use client";
import * as React from 'react';
import { createPortal } from 'react-dom';
import {
  overlayBase,
  sheetContentStyles,
  sheetClosedTransform,
  type SheetSide,
  headerBase,
  titleBase,
  descriptionBase,
  footerBase,
  closeButtonBase,
} from './Sheet.styles';
import { cn } from '../../utils/cn';
import type { SlotClassNames } from '../../utils/slots';
import { useFocusTrap } from '../../utils/useFocusTrap';

export type SheetSlot = 'base' | 'overlay';

/* ------------------------------------------------------------------ */
// Context

interface SheetContextValue {
  open: boolean;
  visible: boolean;
  onClose: () => void;
}

const SheetContext = React.createContext<SheetContextValue | null>(null);

function useSheet() {
  const ctx = React.useContext(SheetContext);
  if (!ctx) throw new Error('Sheet sub-components must be used inside <Sheet>');
  return ctx;
}

/* ------------------------------------------------------------------ */
// Sheet

export interface SheetProps {
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
  /** Per-slot class overrides. */
  classNames?: SlotClassNames<SheetSlot>;
}

export function Sheet({ open, onClose, children, classNames }: SheetProps) {
  const [mounted, setMounted] = React.useState(open);
  const panelRef = React.useRef<HTMLDivElement>(null);
  useFocusTrap({ open: open && mounted, containerRef: panelRef });
  const [visible, setVisible] = React.useState(false);

  React.useEffect(() => {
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
      const timer = setTimeout(() => setMounted(false), 300);
      return () => clearTimeout(timer);
    }
  }, [open]);

  React.useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    if (open) {
      document.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  if (!mounted) return null;

  return createPortal(
    <SheetContext.Provider value={{ open, visible, onClose }}>
      <div ref={panelRef} data-slot="base" className={cn('fixed inset-0 z-50', classNames?.base)}>
        <div
          data-slot="overlay"
          className={cn(
            overlayBase,
            'transition-opacity duration-onyx-slow',
            visible ? 'opacity-100' : 'opacity-0',
            classNames?.overlay
          )}
          onClick={onClose}
          aria-hidden="true"
        />
        {children}
      </div>
    </SheetContext.Provider>,
    document.body
  );
}

/* ------------------------------------------------------------------ */
// SheetContent

export interface SheetContentProps extends React.HTMLAttributes<HTMLDivElement> {
  side?: SheetSide;
}

export const SheetContent = React.forwardRef<HTMLDivElement, SheetContentProps>(
  ({ side = 'right', className, ...props }, ref) => {
    const { visible } = useSheet();
    return (
      <div
        ref={ref}
        data-slot="content"
        role="dialog"
        aria-modal="true"
        className={cn(
          sheetContentStyles({ side }),
          'transition-transform duration-onyx-slow ease-out',
          visible ? 'translate-x-0 translate-y-0' : sheetClosedTransform(side),
          className
        )}
        {...props}
      />
    );
  }
);
SheetContent.displayName = 'SheetContent';

/* ------------------------------------------------------------------ */
// SheetHeader

export interface SheetHeaderProps extends React.HTMLAttributes<HTMLDivElement> {}

export const SheetHeader = React.forwardRef<HTMLDivElement, SheetHeaderProps>(
  ({ className, ...props }, ref) => {
    useSheet();
    return <div ref={ref} data-slot="header" className={cn(headerBase, className)} {...props} />;
  }
);
SheetHeader.displayName = 'SheetHeader';

/* ------------------------------------------------------------------ */
// SheetTitle

export interface SheetTitleProps extends React.HTMLAttributes<HTMLHeadingElement> {}

export const SheetTitle = React.forwardRef<HTMLHeadingElement, SheetTitleProps>(
  ({ className, ...props }, ref) => {
    useSheet();
    return <h2 ref={ref} data-slot="title" className={cn(titleBase, className)} {...props} />;
  }
);
SheetTitle.displayName = 'SheetTitle';

/* ------------------------------------------------------------------ */
// SheetDescription

export interface SheetDescriptionProps extends React.HTMLAttributes<HTMLParagraphElement> {}

export const SheetDescription = React.forwardRef<HTMLParagraphElement, SheetDescriptionProps>(
  ({ className, ...props }, ref) => {
    useSheet();
    return <p ref={ref} data-slot="description" className={cn(descriptionBase, className)} {...props} />;
  }
);
SheetDescription.displayName = 'SheetDescription';

/* ------------------------------------------------------------------ */
// SheetFooter

export interface SheetFooterProps extends React.HTMLAttributes<HTMLDivElement> {}

export const SheetFooter = React.forwardRef<HTMLDivElement, SheetFooterProps>(
  ({ className, ...props }, ref) => {
    useSheet();
    return <div ref={ref} data-slot="footer" className={cn(footerBase, className)} {...props} />;
  }
);
SheetFooter.displayName = 'SheetFooter';

/* ------------------------------------------------------------------ */
// SheetClose

export interface SheetCloseProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  onClose?: () => void;
}

export const SheetClose = React.forwardRef<HTMLButtonElement, SheetCloseProps>(
  ({ onClose, className, ...props }, ref) => {
    const { onClose: ctxOnClose } = useSheet();
    return (
      <button
        ref={ref}
        type="button"
        data-slot="close"
        className={cn(closeButtonBase, className)}
        onClick={() => {
          onClose?.();
          ctxOnClose();
        }}
        {...props}
      />
    );
  }
);
SheetClose.displayName = 'SheetClose';

/* Re-export type for convenience */
export type { SheetSide } from './Sheet.styles';
