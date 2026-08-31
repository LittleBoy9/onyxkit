'use client';
import * as React from 'react';

const ITEM_SELECTOR = '[role="menuitem"], [role="menuitemcheckbox"], [role="menuitemradio"]';

export interface MenuKeyboardOptions {
  open: boolean;
  containerRef: React.RefObject<HTMLElement | null>;
  onClose: () => void;
  /** Focused again when the menu closes, so focus never falls back to <body>. */
  returnFocusRef?: React.RefObject<HTMLElement | null>;
  /** A menubar navigates left/right; a dropdown up/down. */
  orientation?: 'vertical' | 'horizontal';
}

/**
 * Roving focus for the menu components, which shipped with `role="menu"` and
 * `role="menuitem"` but no keyboard handling at all — a keyboard user could
 * open one and then do nothing with it.
 *
 * Shared rather than copied into each menu so the three of them cannot drift.
 * Items are found in the DOM rather than registered, which keeps it working
 * with whatever the consumer nests inside the menu.
 */
export function useMenuKeyboard({
  open,
  containerRef,
  onClose,
  returnFocusRef,
  orientation = 'vertical',
}: MenuKeyboardOptions) {
  const items = React.useCallback(
    () =>
      [...(containerRef.current?.querySelectorAll<HTMLElement>(ITEM_SELECTOR) ?? [])].filter(
        (el) => el.getAttribute('data-disabled') === null && el.getAttribute('aria-disabled') !== 'true'
      ),
    [containerRef]
  );

  // Every item is tabbable-by-script but out of the tab order, so Tab leaves
  // the menu rather than walking through it.
  React.useEffect(() => {
    if (!open) return;
    const all = [...(containerRef.current?.querySelectorAll<HTMLElement>(ITEM_SELECTOR) ?? [])];
    for (const el of all) if (!el.hasAttribute('tabindex')) el.tabIndex = -1;
    items()[0]?.focus();
  }, [open, containerRef, items]);

  const close = React.useCallback(() => {
    onClose();
    returnFocusRef?.current?.focus();
  }, [onClose, returnFocusRef]);

  const onKeyDown = React.useCallback(
    (e: React.KeyboardEvent) => {
      const list = items();
      if (!list.length) return;

      const next = orientation === 'vertical' ? 'ArrowDown' : 'ArrowRight';
      const prev = orientation === 'vertical' ? 'ArrowUp' : 'ArrowLeft';
      const index = list.indexOf(document.activeElement as HTMLElement);

      switch (e.key) {
        case next:
          e.preventDefault();
          return list[(index + 1) % list.length]?.focus();
        case prev:
          e.preventDefault();
          return list[(index - 1 + list.length) % list.length]?.focus();
        case 'Home':
          e.preventDefault();
          return list[0]?.focus();
        case 'End':
          e.preventDefault();
          return list[list.length - 1]?.focus();
        case 'Enter':
        case ' ':
          // The item's own onClick does the work; this just makes the keyboard
          // reach it, since these items are divs rather than buttons.
          e.preventDefault();
          (document.activeElement as HTMLElement | null)?.click();
          return;
        case 'Escape':
          e.preventDefault();
          return close();
        case 'Tab':
          return close();
      }
    },
    [items, orientation, close]
  );

  return { onKeyDown, close };
}
