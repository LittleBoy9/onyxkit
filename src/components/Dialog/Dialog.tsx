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
  /**
   * Element the dialog is portalled into. Defaults to `document.body`; pass an
   * element to render inside a scoped subtree (an embedded demo, a shadow root,
   * a `ThemeProvider`). The overlay stays `position: fixed`, so it covers the
   * viewport unless the container creates a containing block (e.g. `transform`
   * or `contain: layout`).
   */
  container?: HTMLElement | null;
  /** Accessible name when there is no `DialogTitle`. */
  'aria-label'?: string;
  /** Overrides the id wired up from `DialogTitle`. */
  'aria-labelledby'?: string;
  /** Overrides the id wired up from `DialogDescription`. */
  'aria-describedby'?: string;
}

interface DialogContextValue {
  titleId: string;
  descriptionId: string;
  setTitleId: (id: string | undefined) => void;
  setDescriptionId: (id: string | undefined) => void;
}

const DialogContext = React.createContext<DialogContextValue | null>(null);

const noopSubscribe = () => () => {};

/**
 * False during server rendering and hydration, true after. Portals cannot be
 * server-rendered, and `document` does not exist there, so an initially open
 * Dialog renders nothing on the server and portals in once hydrated.
 */
function useIsClient() {
  return React.useSyncExternalStore(noopSubscribe, () => true, () => false);
}

// useLayoutEffect warns during server rendering on React 18; the title and
// description register before paint on the client so the first frame a screen
// reader sees is already labelled.
const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? React.useLayoutEffect : React.useEffect;

/**
 * Registers a DialogTitle / DialogDescription with its Dialog, so the dialog
 * only points aria-labelledby / aria-describedby at ids that exist — including
 * an `id` the consumer set on the part themselves.
 */
function usePart(kind: 'title' | 'description', id: string | undefined) {
  const ctx = React.useContext(DialogContext);
  const resolved = id ?? (ctx ? (kind === 'title' ? ctx.titleId : ctx.descriptionId) : undefined);
  const register = kind === 'title' ? ctx?.setTitleId : ctx?.setDescriptionId;
  useIsomorphicLayoutEffect(() => {
    if (!register) return;
    register(resolved);
    return () => register(undefined);
  }, [register, resolved]);
  return resolved;
}

export function Dialog({
  open,
  onClose,
  children,
  classNames,
  container,
  'aria-label': ariaLabel,
  'aria-labelledby': ariaLabelledBy,
  'aria-describedby': ariaDescribedBy,
}: DialogProps) {
  const [mounted, setMounted] = React.useState(open);
  const [visible, setVisible] = React.useState(false);
  const [labelledBy, setTitleId] = React.useState<string | undefined>(undefined);
  const [describedBy, setDescriptionId] = React.useState<string | undefined>(undefined);
  const contentRef = React.useRef<HTMLDivElement>(null);
  const isClient = useIsClient();
  const baseId = React.useId();
  const titleId = `${baseId}-title`;
  const descriptionId = `${baseId}-description`;

  // Gated on `mounted`: on open the first render still returns null, so a trap
  // keyed on `open` alone ran against an empty ref and never re-ran — focus
  // stayed on the trigger and Tab walked out of the dialog.
  useFocusTrap({ open: open && mounted, containerRef: contentRef });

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

  const context = React.useMemo(
    () => ({ titleId, descriptionId, setTitleId, setDescriptionId }),
    [titleId, descriptionId]
  );

  if (!mounted || !isClient) return null;
  const target = container ?? document.body;

  return createPortal(
    <div
      data-slot="base"
      className={cn('fixed inset-0 z-50 flex items-center justify-center', classNames?.base)}
    >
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
        ref={contentRef}
        data-slot="content"
        role="dialog"
        aria-modal="true"
        aria-label={ariaLabel}
        aria-labelledby={ariaLabelledBy ?? labelledBy}
        aria-describedby={ariaDescribedBy ?? describedBy}
        className={cn(
          contentBase,
          'transition-all duration-onyx-slow',
          visible ? 'opacity-100 scale-100' : 'opacity-0 scale-95',
          classNames?.content
        )}
        onClick={(e) => e.stopPropagation()}
      >
        <DialogContext.Provider value={context}>{children}</DialogContext.Provider>
      </div>
    </div>,
    target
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
  ({ className, id, ...props }, ref) => {
    const resolvedId = usePart('title', id);
    return <h2 ref={ref} id={resolvedId} data-slot="title" className={cn(titleBase, className)} {...props} />;
  }
);
DialogTitle.displayName = 'DialogTitle';

export interface DialogDescriptionProps extends React.HTMLAttributes<HTMLParagraphElement> {}

export const DialogDescription = React.forwardRef<HTMLParagraphElement, DialogDescriptionProps>(
  ({ className, id, ...props }, ref) => {
    const resolvedId = usePart('description', id);
    return <p ref={ref} id={resolvedId} data-slot="description" className={cn(descriptionBase, className)} {...props} />;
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
