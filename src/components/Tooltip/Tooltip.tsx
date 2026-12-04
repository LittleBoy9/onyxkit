"use client";
import * as React from 'react';
import { useState, useRef, useEffect, cloneElement } from 'react';
import { createPortal } from 'react-dom';
import { cn } from '../../utils/cn';
import { useAnchoredPosition } from '../../utils/useAnchoredPosition';
import type { SlotClassNames } from '../../utils/slots';

const tooltipBase =
  'z-50 rounded-onyx border border-onyx-border bg-onyx-surface-elevated px-3 py-1.5 text-xs text-onyx-text-secondary shadow-lg shadow-onyx-overlay-strong';

export type TooltipSlot = 'base' | 'content';

export interface TooltipProps {
  children: React.ReactElement;
  content: React.ReactNode;
  placement?: 'top' | 'bottom' | 'left' | 'right';
  side?: 'top' | 'bottom' | 'left' | 'right';
  className?: string;
  delay?: number;
  /** Gap between trigger and tooltip, in px. */
  offset?: number;
  /** Per-slot class overrides. `content` also merges with `className`. */
  classNames?: SlotClassNames<TooltipSlot>;
}

export function Tooltip({
  children,
  content,
  placement = 'top',
  side,
  className,
  classNames,
  delay = 200,
  offset = 6,
}: TooltipProps) {
  const placementProp = side ?? placement;
  const [open, setOpen] = useState(false);
  const [visible, setVisible] = useState(false);
  const [mounted, setMounted] = useState(false);
  const triggerRef = useRef<HTMLElement | null>(null);
  const tooltipRef = useRef<HTMLDivElement>(null);
  const delayTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => {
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
      const timer = setTimeout(() => setMounted(false), 150);
      return () => clearTimeout(timer);
    }
  }, [open]);

  useEffect(() => () => {
    if (delayTimer.current) clearTimeout(delayTimer.current);
  }, []);

  // Viewport coordinates — the tooltip lives in a portal, so it cannot rely on
  // the trigger being its offset parent.
  const position = useAnchoredPosition(triggerRef, tooltipRef, mounted, {
    side: placementProp,
    offset,
  });

  const show = () => {
    delayTimer.current = setTimeout(() => setOpen(true), delay);
  };
  const hide = () => {
    if (delayTimer.current) clearTimeout(delayTimer.current);
    setOpen(false);
  };

  // React invokes it on attach/detach, never during render.
  // eslint-disable-next-line react-hooks/refs -- this is a ref *callback*;
  const trigger = cloneElement(children, {
    ref: (node: HTMLElement | null) => {
      triggerRef.current = node;
    },
    onMouseEnter: show,
    onMouseLeave: hide,
    onFocus: show,
    onBlur: hide,
  } as React.Attributes);

  return (
    <span data-slot="base" className={cn('relative inline-block', classNames?.base)}>
      {trigger}
      {mounted &&
        createPortal(
          <div
            ref={tooltipRef}
            role="tooltip"
            data-slot="content"
            data-side={position?.side ?? placementProp}
            className={cn(
              tooltipBase,
              'fixed transition-opacity duration-onyx-fast',
              visible && position ? 'opacity-100' : 'opacity-0',
              classNames?.content,
              className
            )}
            style={{
              top: position?.top ?? 0,
              left: position?.left ?? 0,
              // Keep it out of the way until measured, so it never flashes at 0,0.
              visibility: position ? 'visible' : 'hidden',
            }}
          >
            {content}
          </div>,
          document.body
        )}
    </span>
  );
}
