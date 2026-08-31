import { cn } from '../../utils/cn';

export const toastBase =
  'pointer-events-auto relative flex w-full items-center gap-3 rounded-onyx-lg border border-onyx-border bg-onyx-surface p-4 shadow-xl shadow-onyx-overlay-strong transition-all';

export const titleBase = 'text-sm font-medium text-onyx-text-primary';

export const descriptionBase = 'text-xs text-onyx-text-muted';

export const closeBase =
  'absolute right-2 top-2 inline-flex h-5 w-5 items-center justify-center rounded-onyx text-onyx-text-muted hover:text-onyx-text-secondary transition-colors';

export const iconSuccess = 'text-onyx-success';
export const iconError = 'text-onyx-danger';
export const iconLoading = 'text-onyx-accent';
export const iconInfo = 'text-onyx-info';

export function sonnerToastStyles(className?: string): string {
  return cn(toastBase, className);
}

export function sonnerTitleStyles(className?: string): string {
  return cn(titleBase, className);
}

export function sonnerDescriptionStyles(className?: string): string {
  return cn(descriptionBase, className);
}

export function sonnerCloseStyles(className?: string): string {
  return cn(closeBase, className);
}
