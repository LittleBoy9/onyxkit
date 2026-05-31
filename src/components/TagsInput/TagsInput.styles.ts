import { cn } from '../../utils/cn';

export const wrapperBase =
  'flex w-full flex-wrap items-center gap-1.5 rounded-veil border border-veil-border bg-veil-surface/50 px-2 py-1.5 text-sm shadow-sm transition-colors focus-within:border-veil-accent/40 focus-within:ring-[1px] focus-within:ring-veil-accent/20';

export const tagBase =
  'inline-flex items-center gap-1 rounded-veil bg-veil-text-primary/[0.06] px-2 py-0.5 text-xs text-veil-text-primary';

export const removeBase =
  'inline-flex h-3.5 w-3.5 items-center justify-center rounded-full text-veil-text-muted hover:text-veil-text-primary hover:bg-veil-text-primary/[0.1] transition-colors';

export const inputBase =
  'flex-1 bg-transparent text-veil-text-primary placeholder:text-veil-text-placeholder outline-none min-w-[80px] h-6 text-sm';

export function tagsInputWrapperStyles(className?: string): string {
  return cn(wrapperBase, className);
}

export function tagsInputTagStyles(className?: string): string {
  return cn(tagBase, className);
}

export function tagsInputRemoveStyles(className?: string): string {
  return cn(removeBase, className);
}

export function tagsInputFieldStyles(className?: string): string {
  return cn(inputBase, className);
}
