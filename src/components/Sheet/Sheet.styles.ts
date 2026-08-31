import { cn } from '../../utils/cn';

export type SheetSide = 'left' | 'right' | 'top' | 'bottom';

export const overlayBase =
  'fixed inset-0 z-50 bg-onyx-overlay-strong backdrop-blur-sm transition-opacity';

const contentBase =
  'fixed z-50 bg-onyx-surface border border-onyx-border shadow-2xl shadow-onyx-overlay-heavy transition-transform duration-300 ease-out p-6';

const sides: Record<SheetSide, string> = {
  left: 'inset-y-0 left-0 h-full w-3/4 max-w-sm border-r border-l-0 rounded-r-onyx-lg',
  right: 'inset-y-0 right-0 h-full w-3/4 max-w-sm border-l border-r-0 rounded-l-onyx-lg',
  top: 'inset-x-0 top-0 w-full h-auto max-h-[50vh] border-b border-t-0 rounded-b-onyx-lg',
  bottom: 'inset-x-0 bottom-0 w-full h-auto max-h-[50vh] border-t border-b-0 rounded-t-onyx-lg',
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
export const titleBase = 'text-base font-semibold leading-none tracking-tight text-onyx-text-primary';
export const descriptionBase = 'text-sm text-onyx-text-muted leading-relaxed';
export const footerBase = 'flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2 mt-6';

export const closeButtonBase =
  'absolute right-4 top-4 rounded-onyx p-1 text-onyx-text-muted hover:text-onyx-text-primary hover:bg-onyx-text-primary/[0.05] transition-colors focus-visible:outline-none focus-visible:ring-[1.5px] focus-visible:ring-onyx-accent/70';
