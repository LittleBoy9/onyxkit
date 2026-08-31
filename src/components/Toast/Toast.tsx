"use client";
import * as React from 'react';
import type { SlotClassNames } from '../../utils/slots';
import { createPortal } from 'react-dom';
import { toastVariants, titleBase, descriptionBase, actionBase, viewportBase, type ToastVariant } from './Toast.styles';
export type { ToastVariant } from './Toast.styles';
import { cn } from '../../utils/cn';

export type ToastSlot =
  | 'base' | 'row' | 'content' | 'title' | 'description' | 'actions' | 'action' | 'close';
export type ToastViewportSlot = 'base';

export interface ToastProps {
  /** Per-slot class overrides. */
  classNames?: SlotClassNames<ToastSlot>;
  id: string;
  variant?: ToastVariant;
  title?: string;
  description?: string;
  action?: React.ReactNode;
  onDismiss?: (id: string) => void;
  duration?: number;
}

export const ToastItem = React.forwardRef<HTMLDivElement, ToastProps>(
  ({ id, variant = 'default', title, description, action, onDismiss, duration = 5000, classNames }, ref) => {
    const timerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);

    React.useEffect(() => {
      if (duration > 0) {
        timerRef.current = setTimeout(() => {
          onDismiss?.(id);
        }, duration);
      }
      return () => {
        if (timerRef.current) clearTimeout(timerRef.current);
      };
    }, [id, duration, onDismiss]);

    return (
      <div ref={ref} data-slot="toast" className={toastVariants({ variant, className: classNames?.base })} role="status" aria-live="polite">
        <div data-slot="row" className={cn('flex items-start gap-3', classNames?.row)}>
          <div data-slot="content" className={cn('flex-1 min-w-0', classNames?.content)}>
            {title && <div data-slot="title" className={cn(titleBase, classNames?.title)}>{title}</div>}
            {description && <div data-slot="description" className={cn(descriptionBase, classNames?.description)}>{description}</div>}
          </div>
          <div data-slot="actions" className={cn('flex items-center gap-2', classNames?.actions)}>
            {action && <div data-slot="action" className={cn(actionBase, classNames?.action)}>{action}</div>}
            <button
              onClick={() => onDismiss?.(id)}
              data-slot="close"
              className={cn('rounded-veil p-1 text-veil-text-muted hover:text-veil-text-primary hover:bg-veil-text-primary/[0.05] transition-colors', classNames?.close)}
              aria-label="Dismiss notification"
            >
              <svg width="15" height="15" viewBox="0 0 15 15" fill="none" className="h-3.5 w-3.5">
                <path d="M11.7816 4.03157C12.0062 3.80702 12.0062 3.44295 11.7816 3.2184C11.5571 2.99385 11.193 2.99385 10.9685 3.2184L7.50005 6.68682L4.03164 3.2184C3.80708 2.99385 3.44301 2.99385 3.21846 3.2184C2.99391 3.44295 2.99391 3.80702 3.21846 4.03157L6.68688 7.49999L3.21846 10.9684C2.99391 11.193 2.99391 11.557 3.21846 11.7816C3.44301 12.0061 3.80708 12.0061 4.03164 11.7816L7.50005 8.31316L10.9685 11.7816C11.193 12.0061 11.5571 12.0061 11.7816 11.7816C12.0062 11.557 12.0062 11.193 11.7816 10.9684L8.31322 7.49999L11.7816 4.03157Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    );
  }
);
ToastItem.displayName = 'ToastItem';

export interface ToastViewportProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Per-slot class overrides. `base` also merges with `className`. */
  classNames?: SlotClassNames<ToastViewportSlot>;
}

export const ToastViewport = React.forwardRef<HTMLDivElement, ToastViewportProps>(
  ({ className, classNames, ...props }, ref) => {
    return <div ref={ref} data-slot="viewport" className={cn(viewportBase, classNames?.base, className)} {...props} />;
  }
);
ToastViewport.displayName = 'ToastViewport';

export interface ToastState {
  id: string;
  variant?: ToastVariant;
  title?: string;
  description?: string;
  action?: React.ReactNode;
  duration?: number;
}

interface ToastContextValue {
  toasts: ToastState[];
  addToast: (toast: Omit<ToastState, 'id'>) => string;
  dismissToast: (id: string) => void;
}

const ToastContext = React.createContext<ToastContextValue | null>(null);

export function useToast() {
  const context = React.useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
}

export interface ToastProviderProps {
  children: React.ReactNode;
}

export function ToastProvider({ children }: ToastProviderProps) {
  const [toasts, setToasts] = React.useState<ToastState[]>([]);

  const addToast = React.useCallback((toast: Omit<ToastState, 'id'>) => {
    const id = Math.random().toString(36).slice(2, 9);
    setToasts((prev) => [...prev, { ...toast, id }]);
    return id;
  }, []);

  const dismissToast = React.useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return (
    <ToastContext.Provider value={{ toasts, addToast, dismissToast }}>
      {children}
      {createPortal(
        <ToastViewport>
          {toasts.map((toast) => (
            <ToastItem
              key={toast.id}
              {...toast}
              onDismiss={dismissToast}
            />
          ))}
        </ToastViewport>,
        document.body
      )}
    </ToastContext.Provider>
  );
}
