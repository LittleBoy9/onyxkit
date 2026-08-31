'use client';
import * as React from 'react';

const TABBABLE = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(',');

export interface FocusTrapOptions {
  open: boolean;
  containerRef: React.RefObject<HTMLElement | null>;
  /** Focused on open instead of the first tabbable element. */
  initialFocusRef?: React.RefObject<HTMLElement | null>;
  /** Skip restoring focus — for a dialog whose trigger is being unmounted. */
  restoreFocus?: boolean;
}

/**
 * Focus containment for the modal overlays.
 *
 * Dialog, AlertDialog, Drawer and Sheet all declared aria-modal="true" while
 * doing nothing to enforce it: opening one left focus on the page behind,
 * Tab walked straight out of the dialog into the content it was covering, and
 * closing dropped focus on <body> instead of returning it to the trigger.
 *
 * Shared rather than copied so the four cannot drift.
 */
export function useFocusTrap({
  open,
  containerRef,
  initialFocusRef,
  restoreFocus = true,
}: FocusTrapOptions) {
  const previouslyFocused = React.useRef<HTMLElement | null>(null);

  React.useEffect(() => {
    if (!open) return;
    const container = containerRef.current;
    if (!container) return;

    previouslyFocused.current = document.activeElement as HTMLElement | null;

    // Move focus in. The container itself is the fallback when a dialog has
    // nothing tabbable yet, so focus never stays behind the overlay.
    const target =
      initialFocusRef?.current ??
      container.querySelector<HTMLElement>(TABBABLE) ??
      container;
    if (target === container && !container.hasAttribute('tabindex')) container.tabIndex = -1;
    target.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Tab') return;
      // checkVisibility skips elements hidden by display/visibility/content-
      // visibility. offsetParent looks equivalent but is null for everything in
      // a layout-less DOM, which silently collapsed the trap to one element.
      const items = [...container.querySelectorAll<HTMLElement>(TABBABLE)].filter((el) =>
        typeof el.checkVisibility === 'function' ? el.checkVisibility() : true
      );
      if (!items.length) {
        e.preventDefault();
        return;
      }
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;

      // Wrap at both ends rather than letting Tab leave the dialog.
      if (e.shiftKey && (active === first || active === container)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && active === last) {
        e.preventDefault();
        first.focus();
      } else if (!container.contains(active)) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown, true);
    return () => {
      document.removeEventListener('keydown', onKeyDown, true);
      if (restoreFocus) previouslyFocused.current?.focus?.();
    };
  }, [open, containerRef, initialFocusRef, restoreFocus]);
}
