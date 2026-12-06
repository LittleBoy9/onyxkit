"use client";
import * as React from 'react';
import { createPortal } from 'react-dom';
import {
  overlayBase,
  headerBase,
  titleBase,
  closeBase,
  contentBase,
  footerBase,
  drawerPanelStyles,
} from './Drawer.styles';
import { cn } from '../../utils/cn';
import type { SlotClassNames } from '../../utils/slots';
import { useFocusTrap } from '../../utils/useFocusTrap';

export type DrawerSlot = 'base' | 'overlay' | 'panel';

/* ------------------------------------------------------------------ */
// Drawer

export interface DrawerProps {
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
  side?: 'top' | 'right' | 'bottom' | 'left';
  /** Per-slot class overrides. */
  classNames?: SlotClassNames<DrawerSlot>;
}

const closedTransforms: Record<string, string> = {
  top: '-translate-y-full',
  right: 'translate-x-full',
  bottom: 'translate-y-full',
  left: '-translate-x-full',
};

export function Drawer({ open, onClose, children, side = 'right', classNames }: DrawerProps) {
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
      const timer = setTimeout(() => setMounted(false), 250);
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
    <div data-slot="base" className={cn('fixed inset-0 z-50', classNames?.base)}>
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
      <div
        ref={panelRef}
        data-slot="panel"
        role="dialog"
        aria-modal="true"
        className={cn(
          drawerPanelStyles({ side }),
          'transition-transform duration-onyx-slow ease-out',
          visible ? 'translate-x-0 translate-y-0' : closedTransforms[side],
          classNames?.panel
        )}
      >
        {children}
      </div>
    </div>,
    document.body
  );
}

/* ------------------------------------------------------------------ */
// DrawerHeader

export interface DrawerHeaderProps extends React.HTMLAttributes<HTMLDivElement> {}

export const DrawerHeader = React.forwardRef<HTMLDivElement, DrawerHeaderProps>(
  ({ className, ...props }, ref) => {
    return <div ref={ref} data-slot="header" className={cn(headerBase, className)} {...props} />;
  }
);
DrawerHeader.displayName = 'DrawerHeader';

/* ------------------------------------------------------------------ */
// DrawerTitle

export interface DrawerTitleProps extends React.HTMLAttributes<HTMLHeadingElement> {}

export const DrawerTitle = React.forwardRef<HTMLHeadingElement, DrawerTitleProps>(
  ({ className, ...props }, ref) => {
    return <h2 ref={ref} data-slot="title" className={cn(titleBase, className)} {...props} />;
  }
);
DrawerTitle.displayName = 'DrawerTitle';

/* ------------------------------------------------------------------ */
// DrawerClose

export interface DrawerCloseProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {}

export const DrawerClose = React.forwardRef<HTMLButtonElement, DrawerCloseProps>(
  ({ className, ...props }, ref) => {
    return (
      <button
        ref={ref}
        type="button"
        data-slot="close"
        className={cn(closeBase, className)}
        {...props}
      />
    );
  }
);
DrawerClose.displayName = 'DrawerClose';

/* ------------------------------------------------------------------ */
// DrawerContent

export interface DrawerContentProps extends React.HTMLAttributes<HTMLDivElement> {}

export const DrawerContent = React.forwardRef<HTMLDivElement, DrawerContentProps>(
  ({ className, ...props }, ref) => {
    return <div ref={ref} className={cn(contentBase, className)} {...props} />;
  }
);
DrawerContent.displayName = 'DrawerContent';

/* ------------------------------------------------------------------ */
// DrawerFooter

export interface DrawerFooterProps extends React.HTMLAttributes<HTMLDivElement> {}

export const DrawerFooter = React.forwardRef<HTMLDivElement, DrawerFooterProps>(
  ({ className, ...props }, ref) => {
    return <div ref={ref} className={cn(footerBase, className)} {...props} />;
  }
);
DrawerFooter.displayName = 'DrawerFooter';
