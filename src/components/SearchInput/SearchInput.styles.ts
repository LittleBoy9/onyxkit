import { cn } from '../../utils/cn';

export const wrapperBase = 'relative';

export const inputBase =
  'flex h-9 w-full rounded-veil border border-veil-border bg-veil-surface/50 pl-8 pr-8 py-1 text-sm text-veil-text-primary shadow-sm transition-colors placeholder:text-veil-text-placeholder focus-visible:outline-none focus-visible:border-veil-accent/40 focus-visible:ring-[1px] focus-visible:ring-veil-accent/20 disabled:cursor-not-allowed disabled:opacity-50';

export const iconBase = 'absolute left-2.5 top-1/2 -translate-y-1/2 text-veil-text-muted pointer-events-none';

export const clearBase =
  'absolute right-2 top-1/2 -translate-y-1/2 inline-flex h-5 w-5 items-center justify-center rounded-veil text-veil-text-muted hover:text-veil-text-secondary transition-colors';

export const spinnerBase = 'absolute right-2 top-1/2 -translate-y-1/2';

export function searchInputWrapperStyles(className?: string): string {
  return cn(wrapperBase, className);
}

export function searchInputStyles(className?: string): string {
  return cn(inputBase, className);
}

export function searchInputIconStyles(className?: string): string {
  return cn(iconBase, className);
}

export function searchInputClearStyles(className?: string): string {
  return cn(clearBase, className);
}

export function searchInputSpinnerStyles(className?: string): string {
  return cn(spinnerBase, className);
}
