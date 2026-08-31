import { cn } from '../../utils/cn';

export const overlayBase =
  'fixed inset-0 z-50 bg-veil-overlay-strong backdrop-blur-md transition-opacity';

export const contentBase =
  'fixed left-1/2 top-1/2 z-50 w-full max-w-md -translate-x-1/2 -translate-y-1/2 rounded-veil-lg border border-veil-border bg-veil-surface p-6 shadow-2xl shadow-veil-overlay-heavy outline-none';

export const headerBase = 'flex flex-col space-y-1.5 mb-4';

export const titleBase = 'text-base font-semibold leading-none tracking-tight text-veil-text-primary';

export const descriptionBase = 'text-sm text-veil-text-muted leading-relaxed';

export const footerBase = 'flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2 mt-6 pt-4 border-t border-veil-border-subtle';

export function alertOverlayStyles(className?: string): string {
  return cn(overlayBase, className);
}

export function alertContentStyles(className?: string): string {
  return cn(contentBase, className);
}
