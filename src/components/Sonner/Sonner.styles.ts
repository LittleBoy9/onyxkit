import { cn } from '../../utils/cn';

export const toastBase =
  'pointer-events-auto relative flex w-full items-center gap-3 rounded-veil-lg border border-veil-border bg-veil-surface p-4 shadow-xl shadow-veil-overlay-strong transition-all';

export const titleBase = 'text-sm font-medium text-veil-text-primary';

export const descriptionBase = 'text-xs text-veil-text-muted';

export const closeBase =
  'absolute right-2 top-2 inline-flex h-5 w-5 items-center justify-center rounded-veil text-veil-text-muted hover:text-veil-text-secondary transition-colors';

export const iconSuccess = 'text-veil-success';
export const iconError = 'text-veil-danger';
export const iconLoading = 'text-veil-accent';
export const iconInfo = 'text-veil-info';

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
