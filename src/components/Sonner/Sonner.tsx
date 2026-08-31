"use client";
import * as React from 'react';
import { createPortal } from 'react-dom';
import {
  sonnerToastStyles,
  sonnerTitleStyles,
  sonnerDescriptionStyles,
  sonnerCloseStyles,
  iconSuccess,
  iconError,
  iconLoading,
  iconInfo,
} from './Sonner.styles';

export type SonnerType = 'success' | 'error' | 'loading' | 'info';

export interface SonnerToast {
  id: string;
  type: SonnerType;
  title: string;
  description?: string;
  duration?: number;
}

interface SonnerContextValue {
  toasts: SonnerToast[];
  addToast: (toast: Omit<SonnerToast, 'id'>) => string;
  removeToast: (id: string) => void;
  promise: <T>(
    promise: Promise<T>,
    messages: { loading: string; success: string; error: string }
  ) => Promise<T>;
}

const SonnerContext = React.createContext<SonnerContextValue | null>(null);

export function useSonner() {
  const ctx = React.useContext(SonnerContext);
  if (!ctx) throw new Error('useSonner must be used within SonnerProvider');
  return ctx;
}

export function SonnerProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = React.useState<SonnerToast[]>([]);

  const addToast = React.useCallback((toast: Omit<SonnerToast, 'id'>) => {
    const id = Math.random().toString(36).slice(2, 9);
    const newToast: SonnerToast = { ...toast, id, duration: toast.duration ?? 4000 };
    setToasts((prev) => [...prev, newToast]);
    return id;
  }, []);

  const removeToast = React.useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const promise = React.useCallback(
    async <T,>(p: Promise<T>, messages: { loading: string; success: string; error: string }) => {
      const id = addToast({ type: 'loading', title: messages.loading, duration: Infinity });
      try {
        const result = await p;
        removeToast(id);
        addToast({ type: 'success', title: messages.success });
        return result;
      } catch {
        removeToast(id);
        addToast({ type: 'error', title: messages.error });
        throw new Error(messages.error);
      }
    },
    [addToast, removeToast]
  );

  return (
    <SonnerContext.Provider value={{ toasts, addToast, removeToast, promise }}>
      {children}
      <SonnerToasts />
    </SonnerContext.Provider>
  );
}

function SonnerToasts() {
  const { toasts, removeToast } = useSonner();

  React.useEffect(() => {
    const timers = toasts
      .filter((t) => t.duration && t.duration !== Infinity)
      .map((t) => setTimeout(() => removeToast(t.id), t.duration));
    return () => timers.forEach(clearTimeout);
  }, [toasts, removeToast]);

  if (toasts.length === 0) return null;

  return createPortal(
    <div data-slot="viewport" className="fixed bottom-4 right-4 z-[100] flex flex-col gap-2 w-[380px] max-w-[calc(100vw-2rem)]">
      {toasts.map((toast) => (
        <SonnerToastItem key={toast.id} toast={toast} onDismiss={() => removeToast(toast.id)} />
      ))}
    </div>,
    document.body
  );
}

function SonnerToastItem({ toast, onDismiss }: { toast: SonnerToast; onDismiss: () => void }) {
  const iconMap: Record<SonnerType, React.ReactNode> = {
    success: (
      <svg width="20" height="20" viewBox="0 0 15 15" fill="none" className={iconSuccess}>
        <path d="M11.4669 3.72684C11.7558 3.91574 11.8362 4.30308 11.6473 4.59198L7.39739 11.092C7.29719 11.2452 7.13718 11.3467 6.95817 11.3697C6.77916 11.3927 6.59877 11.3346 6.46967 11.2124L3.96967 8.8791C3.67678 8.60624 3.67678 8.16051 3.94966 7.86762C4.22254 7.57473 4.66827 7.57473 4.96116 7.84761L6.81254 9.56519L10.4021 3.90792C10.591 3.61902 10.9783 3.53856 11.2672 3.72746L11.4669 3.72684Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" />
      </svg>
    ),
    error: (
      <svg width="20" height="20" viewBox="0 0 15 15" fill="none" className={iconError}>
        <path d="M11.7816 4.03157C12.0062 3.80702 12.0062 3.44295 11.7816 3.2184C11.5571 2.99385 11.193 2.99385 10.9685 3.2184L7.50005 6.68682L4.03164 3.2184C3.80708 2.99385 3.44301 2.99385 3.21846 3.2184C2.99391 3.44295 2.99391 3.80702 3.21846 4.03157L6.68688 7.49999L3.21846 10.9684C2.99391 11.193 2.99391 11.557 3.21846 11.7816C3.44301 12.0061 3.80708 12.0061 4.03164 11.7816L7.50005 8.31316L10.9685 11.7816C11.193 12.0061 11.5571 12.0061 11.7816 11.7816C12.0062 11.557 12.0062 11.193 11.7816 10.9684L8.31322 7.49999L11.7816 4.03157Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" />
      </svg>
    ),
    loading: (
      <svg width="20" height="20" viewBox="0 0 15 15" fill="none" className={`${iconLoading} animate-spin`}>
        <path d="M1.94976 3.99967C1.94976 3.99967 2.81168 2.83333 4.50177 2.33333C6.19186 1.83333 7.75 2.58333 7.75 2.58333" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
    info: (
      <svg width="20" height="20" viewBox="0 0 15 15" fill="none" className={iconInfo}>
        <path d="M7.49991 0.876892C3.84222 0.876892 0.877075 3.84204 0.877075 7.49972C0.877075 11.1574 3.84222 14.1226 7.49991 14.1226C11.1576 14.1226 14.1227 11.1574 14.1227 7.49972C14.1227 3.84204 11.1576 0.876892 7.49991 0.876892ZM1.82707 7.49972C1.82707 4.36671 4.36689 1.82689 7.49991 1.82689C10.6329 1.82689 13.1727 4.36671 13.1727 7.49972C13.1727 10.6327 10.6329 13.1726 7.49991 13.1726C4.36689 13.1726 1.82707 10.6327 1.82707 7.49972ZM7.49999 5.5C7.77613 5.5 7.99999 5.72386 7.99999 6V10C7.99999 10.2761 7.77613 10.5 7.49999 10.5C7.22385 10.5 6.99999 10.2761 6.99999 10V6C6.99999 5.72386 7.22385 5.5 7.49999 5.5ZM7.49999 3.5C7.77613 3.5 7.99999 3.72386 7.99999 4C7.99999 4.27614 7.77613 4.5 7.49999 4.5C7.22385 4.5 6.99999 4.27614 6.99999 4C6.99999 3.72386 7.22385 3.5 7.49999 3.5Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" />
      </svg>
    ),
  };

  return (
    <div data-slot="toast" className={sonnerToastStyles()}>
      {iconMap[toast.type]}
      <div data-slot="content" className="flex-1 min-w-0">
        <p data-slot="title" className={sonnerTitleStyles()}>{toast.title}</p>
        {toast.description && <p data-slot="description" className={sonnerDescriptionStyles()}>{toast.description}</p>}
      </div>
      <button
        type="button"
        data-slot="close"
        className={sonnerCloseStyles()}
        onClick={onDismiss}
        aria-label="Dismiss"
      >
        <svg width="15" height="15" viewBox="0 0 15 15" fill="none" className="h-3 w-3">
          <path d="M11.7816 4.03157C12.0062 3.80702 12.0062 3.44295 11.7816 3.2184C11.5571 2.99385 11.193 2.99385 10.9685 3.2184L7.50005 6.68682L4.03164 3.2184C3.80708 2.99385 3.44301 2.99385 3.21846 3.2184C2.99391 3.44295 2.99391 3.80702 3.21846 4.03157L6.68688 7.49999L3.21846 10.9684C2.99391 11.193 2.99391 11.557 3.21846 11.7816C3.44301 12.0061 3.80708 12.0061 4.03164 11.7816L7.50005 8.31316L10.9685 11.7816C11.193 12.0061 11.5571 12.0061 11.7816 11.7816C12.0062 11.557 12.0062 11.193 11.7816 10.9684L8.31322 7.49999L11.7816 4.03157Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" />
        </svg>
      </button>
    </div>
  );
}

export { SonnerToasts };
