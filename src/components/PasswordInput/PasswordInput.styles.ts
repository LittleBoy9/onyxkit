import { cn } from '../../utils/cn';

export const wrapperBase = 'relative';

export const inputBase =
  'flex h-9 w-full rounded-veil border border-veil-border bg-veil-surface/50 px-3 py-1 text-sm text-veil-text-primary shadow-sm transition-colors placeholder:text-veil-text-placeholder focus-visible:outline-none focus-visible:border-veil-accent/40 focus-visible:ring-[1px] focus-visible:ring-veil-accent/20 disabled:cursor-not-allowed disabled:opacity-50 pr-9';

export const toggleBase =
  'absolute right-2 top-1/2 -translate-y-1/2 inline-flex h-6 w-6 items-center justify-center rounded-veil text-veil-text-muted hover:text-veil-text-secondary transition-colors';

export function passwordInputWrapperStyles(className?: string): string {
  return cn(wrapperBase, className);
}

export function passwordInputStyles(className?: string): string {
  return cn(inputBase, className);
}

export function passwordInputToggleStyles(className?: string): string {
  return cn(toggleBase, className);
}
