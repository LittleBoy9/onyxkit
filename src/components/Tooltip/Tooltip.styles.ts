import { cn } from '../../utils/cn';

export type TooltipSide = 'top' | 'bottom' | 'left' | 'right';

const base =
  // No positioning here: the component is portalled to <body> and positioned
  // in viewport coordinates, so it composes `fixed` at the call site. This used
  // to say `absolute`, which only worked because tailwind-merge let the later
  // `fixed` win — an easy thing to break by reordering.
  'z-50 px-2.5 py-1 rounded-veil text-xs font-medium bg-veil-surface-elevated text-veil-text-primary border border-veil-border-strong shadow-lg shadow-veil-overlay-heavy whitespace-nowrap pointer-events-none transition-opacity duration-150';

const sides: Record<TooltipSide, string> = {
  top: 'bottom-full left-1/2 -translate-x-1/2 mb-2',
  bottom: 'top-full left-1/2 -translate-x-1/2 mt-2',
  left: 'right-full top-1/2 -translate-y-1/2 mr-2',
  right: 'left-full top-1/2 -translate-y-1/2 ml-2',
};

export interface TooltipStyleProps {
  side?: TooltipSide;
  className?: string;
}

export function tooltipStyles({ side = 'top', className }: TooltipStyleProps): string {
  return cn(base, sides[side], className);
}

export const triggerBase = 'relative inline-flex';
