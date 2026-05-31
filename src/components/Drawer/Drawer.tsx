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

/* ------------------------------------------------------------------ */
// Drawer

export interface DrawerProps {
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
  side?: 'top' | 'right' | 'bottom' | 'left';
  classNames?: {
    overlay?: string;
    panel?: string;
  };
}

const closedTransforms: Record<string, string> = {
  top: '-translate-y-full',
  right: 'translate-x-full',
  bottom: 'translate-y-full',
  left: '-translate-x-full',
};

export function Drawer({ open, onClose, children, side = 'right', classNames }: DrawerProps) {
  const [mounted, setMounted] = React.useState(open);
  const [visible, setVisible] = React.useState(false);

  React.useEffect(() => {
    if (open) {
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
    <div className="fixed inset-0 z-50">
      <div
        className={cn(
          overlayBase,
          'transition-opacity duration-veil-slow',
          visible ? 'opacity-100' : 'opacity-0',
          classNames?.overlay
        )}
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        role="dialog"
        aria-modal="true"
        className={cn(
          drawerPanelStyles({ side }),
          'transition-transform duration-veil-slow ease-out',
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
    return <div ref={ref} className={cn(headerBase, className)} {...props} />;
  }
);
DrawerHeader.displayName = 'DrawerHeader';

/* ------------------------------------------------------------------ */
// DrawerTitle

export interface DrawerTitleProps extends React.HTMLAttributes<HTMLHeadingElement> {}

export const DrawerTitle = React.forwardRef<HTMLHeadingElement, DrawerTitleProps>(
  ({ className, ...props }, ref) => {
    return <h2 ref={ref} className={cn(titleBase, className)} {...props} />;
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
