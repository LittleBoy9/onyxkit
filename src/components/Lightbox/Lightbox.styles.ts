import { cn } from '../../utils/cn';

export const overlayBase =
  'fixed inset-0 z-50 bg-veil-overlay-heavy backdrop-blur-md flex items-center justify-center';

export const imageBase = 'max-h-[85vh] max-w-[90vw] rounded-veil-lg object-contain shadow-2xl';

export const closeBase =
  'absolute top-4 right-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-veil-text-primary/10 text-veil-text-primary hover:bg-veil-text-primary/20 transition-colors';

export const navBase =
  'absolute top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-veil-text-primary/10 text-veil-text-primary hover:bg-veil-text-primary/20 transition-colors';

export const counterBase = 'absolute bottom-4 left-1/2 -translate-x-1/2 text-sm text-veil-text-primary/70';

export function lightboxOverlayStyles(className?: string): string {
  return cn(overlayBase, className);
}

export function lightboxImageStyles(className?: string): string {
  return cn(imageBase, className);
}

export function lightboxCloseStyles(className?: string): string {
  return cn(closeBase, className);
}

export function lightboxNavStyles(className?: string): string {
  return cn(navBase, className);
}
