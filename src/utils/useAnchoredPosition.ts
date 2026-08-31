'use client';

import * as React from 'react';

export type AnchorSide = 'top' | 'bottom' | 'left' | 'right';
export type AnchorAlign = 'start' | 'center' | 'end';

export interface AnchoredPosition {
  top: number;
  left: number;
  /** The side actually used — may differ from the requested one after flipping. */
  side: AnchorSide;
}

interface Options {
  side?: AnchorSide;
  align?: AnchorAlign;
  /** Gap between anchor and floating element, in px. */
  offset?: number;
  /** Keep the element inside the viewport, flipping/clamping as needed. */
  collisionPadding?: number;
}

const OPPOSITE: Record<AnchorSide, AnchorSide> = {
  top: 'bottom',
  bottom: 'top',
  left: 'right',
  right: 'left',
};

function place(
  anchor: DOMRect,
  floating: { width: number; height: number },
  side: AnchorSide,
  align: AnchorAlign,
  offset: number
): { top: number; left: number } {
  let top = 0;
  let left = 0;

  if (side === 'top') top = anchor.top - floating.height - offset;
  if (side === 'bottom') top = anchor.bottom + offset;
  if (side === 'left') left = anchor.left - floating.width - offset;
  if (side === 'right') left = anchor.right + offset;

  if (side === 'top' || side === 'bottom') {
    if (align === 'start') left = anchor.left;
    else if (align === 'end') left = anchor.right - floating.width;
    else left = anchor.left + anchor.width / 2 - floating.width / 2;
  } else {
    if (align === 'start') top = anchor.top;
    else if (align === 'end') top = anchor.bottom - floating.height;
    else top = anchor.top + anchor.height / 2 - floating.height / 2;
  }

  return { top, left };
}

function fits(
  pos: { top: number; left: number },
  floating: { width: number; height: number },
  pad: number
): boolean {
  return (
    pos.top >= pad &&
    pos.left >= pad &&
    pos.top + floating.height <= window.innerHeight - pad &&
    pos.left + floating.width <= window.innerWidth - pad
  );
}

/**
 * Positions a floating element against an anchor using viewport (`fixed`)
 * coordinates, so it works from inside a portal where the anchor is not an
 * offset parent. Flips to the opposite side and clamps to the viewport when
 * the preferred placement would overflow.
 *
 * Recomputes while open on scroll and resize.
 */
export function useAnchoredPosition(
  anchorRef: React.RefObject<HTMLElement | null>,
  floatingRef: React.RefObject<HTMLElement | null>,
  open: boolean,
  { side = 'top', align = 'center', offset = 6, collisionPadding = 8 }: Options = {}
): AnchoredPosition | null {
  const [position, setPosition] = React.useState<AnchoredPosition | null>(null);

  const compute = React.useCallback(() => {
    const anchorEl = anchorRef.current;
    const floatingEl = floatingRef.current;
    if (!anchorEl || !floatingEl) return;

    const anchor = anchorEl.getBoundingClientRect();
    const rect = floatingEl.getBoundingClientRect();
    const floating = { width: rect.width, height: rect.height };

    let resolvedSide = side;
    let pos = place(anchor, floating, side, align, offset);

    if (!fits(pos, floating, collisionPadding)) {
      const flipped = place(anchor, floating, OPPOSITE[side], align, offset);
      if (fits(flipped, floating, collisionPadding)) {
        resolvedSide = OPPOSITE[side];
        pos = flipped;
      }
    }

    // Clamp whatever we ended up with so it never leaves the viewport.
    pos = {
      top: Math.min(
        Math.max(pos.top, collisionPadding),
        Math.max(collisionPadding, window.innerHeight - floating.height - collisionPadding)
      ),
      left: Math.min(
        Math.max(pos.left, collisionPadding),
        Math.max(collisionPadding, window.innerWidth - floating.width - collisionPadding)
      ),
    };

    setPosition({ ...pos, side: resolvedSide });
  }, [anchorRef, floatingRef, side, align, offset, collisionPadding]);

  React.useLayoutEffect(() => {
    if (!open) return;
    compute();
    window.addEventListener('scroll', compute, true);
    window.addEventListener('resize', compute);
    return () => {
      window.removeEventListener('scroll', compute, true);
      window.removeEventListener('resize', compute);
    };
  }, [open, compute]);

  // While closed there is nothing to anchor to; returning null here avoids
  // having to clear the state from inside the effect.
  return open ? position : null;
}
