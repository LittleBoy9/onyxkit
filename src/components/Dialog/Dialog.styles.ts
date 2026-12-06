import { cn } from '../../utils/cn';

export const overlayBase =
  'fixed inset-0 z-50 bg-onyx-overlay-strong backdrop-blur-md transition-opacity';

// The width/height caps keep a 1rem gutter on phones (w-full touched both
// screen edges at 360px) and make tall content scroll inside the panel. They
// are % of the containing block, not vw/vh, so a dialog portalled into a
// container that establishes one stays inside it.
export const contentBase =
  'fixed left-1/2 top-1/2 z-50 w-[calc(100%_-_2rem)] max-w-lg max-h-[calc(100%_-_2rem)] overflow-y-auto overscroll-contain -translate-x-1/2 -translate-y-1/2 rounded-onyx-lg border border-onyx-border bg-onyx-surface p-6 shadow-2xl shadow-onyx-overlay-heavy outline-none';

export const headerBase = 'flex flex-col space-y-1.5 mb-4';

export const titleBase = 'text-base font-semibold leading-none tracking-tight text-onyx-text-primary';

export const descriptionBase = 'text-sm text-onyx-text-muted leading-relaxed';

export const footerBase = 'flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2 mt-6 pt-4 border-t border-onyx-border-subtle';

export function overlayStyles(className?: string): string {
  return cn(overlayBase, className);
}

export function contentStyles(className?: string): string {
  return cn(contentBase, className);
}
