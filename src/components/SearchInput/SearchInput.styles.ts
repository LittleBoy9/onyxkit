import { cn } from '../../utils/cn';

export const wrapperBase = 'relative';

export const inputBase =
  'flex h-9 w-full rounded-onyx border border-onyx-border bg-onyx-surface/50 pl-8 pr-8 py-1 text-sm text-onyx-text-primary shadow-sm transition-colors placeholder:text-onyx-text-placeholder focus-visible:outline-none focus-visible:border-onyx-accent/40 focus-visible:ring-[1px] focus-visible:ring-onyx-accent/20 disabled:cursor-not-allowed disabled:opacity-50';

export const iconBase = 'absolute left-2.5 top-1/2 -translate-y-1/2 text-onyx-text-muted pointer-events-none';

export const clearBase =
  'absolute right-2 top-1/2 -translate-y-1/2 inline-flex h-5 w-5 items-center justify-center rounded-onyx text-onyx-text-muted hover:text-onyx-text-secondary transition-colors';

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
