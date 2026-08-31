import { cn } from '../../utils/cn';

export type SheetSide = 'left' | 'right' | 'top' | 'bottom';

export const overlayBase =
  'fixed inset-0 z-50 bg-veil-overlay-strong backdrop-blur-sm transition-opacity';

const contentBase =
  'fixed z-50 bg-veil-surface border border-veil-border shadow-2xl shadow-veil-overlay-heavy transition-transform duration-300 ease-out p-6';

const sides: Record<SheetSide, string> = {
  left: 'inset-y-0 left-0 h-full w-3/4 max-w-sm border-r border-l-0 rounded-r-veil-lg',
  right: 'inset-y-0 right-0 h-full w-3/4 max-w-sm border-l border-r-0 rounded-l-veil-lg',
  top: 'inset-x-0 top-0 w-full h-auto max-h-[50vh] border-b border-t-0 rounded-b-veil-lg',
  bottom: 'inset-x-0 bottom-0 w-full h-auto max-h-[50vh] border-t border-b-0 rounded-t-veil-lg',
};

const closedTransforms: Record<SheetSide, string> = {
  left: '-translate-x-full',
  right: 'translate-x-full',
  top: '-translate-y-full',
  bottom: 'translate-y-full',
};

export interface SheetContentStyleProps {
  side?: SheetSide;
  className?: string;
}

export function sheetContentStyles({ side = 'right', className }: SheetContentStyleProps): string {
  return cn(contentBase, sides[side], className);
}

export function sheetClosedTransform(side: SheetSide): string {
  return closedTransforms[side];
}

export const headerBase = 'flex flex-col space-y-1.5 mb-4';
export const titleBase = 'text-base font-semibold leading-none tracking-tight text-veil-text-primary';
export const descriptionBase = 'text-sm text-veil-text-muted leading-relaxed';
export const footerBase = 'flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2 mt-6';

export const closeButtonBase =
  'absolute right-4 top-4 rounded-veil p-1 text-veil-text-muted hover:text-veil-text-primary hover:bg-veil-text-primary/[0.05] transition-colors focus-visible:outline-none focus-visible:ring-[1.5px] focus-visible:ring-veil-accent/70';
