import { cn } from '../../utils/cn';

export const wrapperBase = 'relative flex items-center';

export const inputBase =
  'flex h-9 w-full rounded-veil border border-veil-border bg-veil-surface/50 px-3 py-1 text-sm text-veil-text-primary shadow-sm transition-colors placeholder:text-veil-text-placeholder focus-visible:outline-none focus-visible:border-veil-accent/40 focus-visible:ring-[1px] focus-visible:ring-veil-accent/20 disabled:cursor-not-allowed disabled:opacity-50 text-center';

export const buttonBase =
  'inline-flex h-8 w-8 items-center justify-center rounded-veil border border-veil-border bg-veil-surface text-veil-text-muted hover:bg-veil-text-primary/[0.05] hover:text-veil-text-primary transition-colors disabled:opacity-40';

export const decrementBase = 'mr-1';

export const incrementBase = 'ml-1';

export function numberInputWrapperStyles(className?: string): string {
  return cn(wrapperBase, className);
}

export function numberInputStyles(className?: string): string {
  return cn(inputBase, className);
}

export function numberInputButtonStyles({ action, className }: { action: 'decrement' | 'increment'; className?: string }): string {
  return cn(buttonBase, action === 'decrement' ? decrementBase : incrementBase, className);
}
