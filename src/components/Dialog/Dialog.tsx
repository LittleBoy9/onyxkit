"use client";
import * as React from 'react';
import { createPortal } from 'react-dom';
import {
  overlayBase,
  contentBase,
  headerBase,
  titleBase,
  descriptionBase,
  footerBase,
} from './Dialog.styles';
import { cn } from '../../utils/cn';
import type { SlotClassNames } from '../../utils/slots';
import { useFocusTrap } from '../../utils/useFocusTrap';

export type DialogSlot = 'base' | 'overlay' | 'content';

export interface DialogProps {
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
  /** Per-slot class overrides. */
  classNames?: SlotClassNames<DialogSlot>;
}

export function Dialog({ open, onClose, children, classNames }: DialogProps) {
  const [mounted, setMounted] = React.useState(open);
  const [visible, setVisible] = React.useState(false);
  const contentRef = React.useRef<HTMLDivElement>(null);
    useFocusTrap({ open, containerRef: contentRef });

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
      const timer = setTimeout(() => setMounted(false), 200);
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
    <div
      data-slot="base"
      className={cn('fixed inset-0 z-50 flex items-center justify-center', classNames?.base)}
    >
      <div
        data-slot="overlay"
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
        ref={contentRef}
        data-slot="content"
        role="dialog"
        aria-modal="true"
        className={cn(
          contentBase,
          'transition-all duration-veil-slow',
          visible ? 'opacity-100 scale-100' : 'opacity-0 scale-95',
          classNames?.content
        )}
        onClick={(e) => e.stopPropagation()}
      >
        {children}
      </div>
    </div>,
    document.body
  );
}

export interface DialogHeaderProps extends React.HTMLAttributes<HTMLDivElement> {}

export const DialogHeader = React.forwardRef<HTMLDivElement, DialogHeaderProps>(
  ({ className, ...props }, ref) => {
    return <div ref={ref} data-slot="header" className={cn(headerBase, className)} {...props} />;
  }
);
DialogHeader.displayName = 'DialogHeader';

export interface DialogTitleProps extends React.HTMLAttributes<HTMLHeadingElement> {}

export const DialogTitle = React.forwardRef<HTMLHeadingElement, DialogTitleProps>(
  ({ className, ...props }, ref) => {
    return <h2 ref={ref} data-slot="title" className={cn(titleBase, className)} {...props} />;
  }
);
DialogTitle.displayName = 'DialogTitle';

export interface DialogDescriptionProps extends React.HTMLAttributes<HTMLParagraphElement> {}

export const DialogDescription = React.forwardRef<HTMLParagraphElement, DialogDescriptionProps>(
  ({ className, ...props }, ref) => {
    return <p ref={ref} data-slot="description" className={cn(descriptionBase, className)} {...props} />;
  }
);
DialogDescription.displayName = 'DialogDescription';

export interface DialogFooterProps extends React.HTMLAttributes<HTMLDivElement> {}

export const DialogFooter = React.forwardRef<HTMLDivElement, DialogFooterProps>(
  ({ className, ...props }, ref) => {
    return <div ref={ref} data-slot="footer" className={cn(footerBase, className)} {...props} />;
  }
);
DialogFooter.displayName = 'DialogFooter';
