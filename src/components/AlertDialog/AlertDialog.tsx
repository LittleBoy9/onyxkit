"use client";
import * as React from 'react';
import type { SlotClassNames } from '../../utils/slots';
import { createPortal } from 'react-dom';
import {
  alertOverlayStyles,
  alertContentStyles,
  headerBase,
  titleBase,
  descriptionBase,
  footerBase,
} from './AlertDialog.styles';
import { cn } from '../../utils/cn';
import { useFocusTrap } from '../../utils/useFocusTrap';

export interface AlertDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  children: React.ReactNode;
}

interface AlertDialogContextValue {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const AlertDialogContext = React.createContext<AlertDialogContextValue | null>(null);

function useAlertDialog() {
  const context = React.useContext(AlertDialogContext);
  if (!context) {
    throw new Error('AlertDialog parts must be used within AlertDialog');
  }
  return context;
}

export function AlertDialog({ open, onOpenChange, children }: AlertDialogProps) {
  return (
    <AlertDialogContext.Provider value={{ open, onOpenChange }}>
      {children}
    </AlertDialogContext.Provider>
  );
}

export interface AlertDialogTriggerProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {}

export const AlertDialogTrigger = React.forwardRef<HTMLButtonElement, AlertDialogTriggerProps>(
  ({ onClick, ...props }, ref) => {
    const { onOpenChange } = useAlertDialog();
    return (
      <button
        ref={ref}
        type="button"
        {...props}
        onClick={(e) => {
          onOpenChange(true);
          onClick?.(e);
        }}
      />
    );
  }
);
AlertDialogTrigger.displayName = 'AlertDialogTrigger';

export type AlertDialogContentSlot = 'base' | 'overlay' | 'content';

export interface AlertDialogContentProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Per-slot class overrides. `content` also merges with `className`. */
  classNames?: SlotClassNames<AlertDialogContentSlot>;
}

export const AlertDialogContent = React.forwardRef<HTMLDivElement, AlertDialogContentProps>(
  ({ children, className, classNames, ...props }, ref) => {
    const { open, onOpenChange } = useAlertDialog();
    const panelRef = React.useRef<HTMLDivElement>(null);
    React.useImperativeHandle(ref, () => panelRef.current as HTMLDivElement);
    useFocusTrap({ open, containerRef: panelRef });

    React.useEffect(() => {
      function handleKeyDown(e: KeyboardEvent) {
        if (e.key === 'Escape') {
          onOpenChange(false);
        }
      }
      if (open) {
        document.addEventListener('keydown', handleKeyDown);
        document.body.style.overflow = 'hidden';
      }
      return () => {
        document.removeEventListener('keydown', handleKeyDown);
        document.body.style.overflow = '';
      };
    }, [open, onOpenChange]);

    if (!open) return null;

    return createPortal(
      <div data-slot="base" className={cn('fixed inset-0 z-50 flex items-center justify-center', classNames?.base)}>
        <div
          data-slot="overlay"
          className={cn(alertOverlayStyles(), classNames?.overlay)}
          onClick={() => onOpenChange(false)}
          aria-hidden="true"
        />
        <div
          ref={panelRef}
          role="alertdialog"
          aria-modal="true"
          data-slot="content"
          className={alertContentStyles(cn(classNames?.content, className))}
          onClick={(e) => e.stopPropagation()}
          {...props}
        >
          {children}
        </div>
      </div>,
      document.body
    );
  }
);
AlertDialogContent.displayName = 'AlertDialogContent';

export interface AlertDialogHeaderProps extends React.HTMLAttributes<HTMLDivElement> {}

export const AlertDialogHeader = React.forwardRef<HTMLDivElement, AlertDialogHeaderProps>(
  ({ className, ...props }, ref) => {
    return <div ref={ref} data-slot="header" className={cn(headerBase, className)} {...props} />;
  }
);
AlertDialogHeader.displayName = 'AlertDialogHeader';

export interface AlertDialogTitleProps extends React.HTMLAttributes<HTMLHeadingElement> {}

export const AlertDialogTitle = React.forwardRef<HTMLHeadingElement, AlertDialogTitleProps>(
  ({ className, ...props }, ref) => {
    return <h2 ref={ref} data-slot="title" className={cn(titleBase, className)} {...props} />;
  }
);
AlertDialogTitle.displayName = 'AlertDialogTitle';

export interface AlertDialogDescriptionProps extends React.HTMLAttributes<HTMLParagraphElement> {}

export const AlertDialogDescription = React.forwardRef<HTMLParagraphElement, AlertDialogDescriptionProps>(
  ({ className, ...props }, ref) => {
    return <p ref={ref} data-slot="description" className={cn(descriptionBase, className)} {...props} />;
  }
);
AlertDialogDescription.displayName = 'AlertDialogDescription';

export interface AlertDialogFooterProps extends React.HTMLAttributes<HTMLDivElement> {}

export const AlertDialogFooter = React.forwardRef<HTMLDivElement, AlertDialogFooterProps>(
  ({ className, ...props }, ref) => {
    return <div ref={ref} data-slot="footer" className={cn(footerBase, className)} {...props} />;
  }
);
AlertDialogFooter.displayName = 'AlertDialogFooter';

export interface AlertDialogCancelProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {}

export const AlertDialogCancel = React.forwardRef<HTMLButtonElement, AlertDialogCancelProps>(
  ({ onClick, ...props }, ref) => {
    const { onOpenChange } = useAlertDialog();
    return (
      <button
        ref={ref}
        type="button"
        {...props}
        onClick={(e) => {
          onOpenChange(false);
          onClick?.(e);
        }}
      />
    );
  }
);
AlertDialogCancel.displayName = 'AlertDialogCancel';

export interface AlertDialogActionProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {}

export const AlertDialogAction = React.forwardRef<HTMLButtonElement, AlertDialogActionProps>(
  ({ onClick, ...props }, ref) => {
    const { onOpenChange } = useAlertDialog();
    return (
      <button
        ref={ref}
        type="button"
        {...props}
        onClick={(e) => {
          onClick?.(e);
          onOpenChange(false);
        }}
      />
    );
  }
);
AlertDialogAction.displayName = 'AlertDialogAction';
