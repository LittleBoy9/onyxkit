import { cn } from '../../utils/cn';

export const triggerBase =
  'flex h-9 w-full items-center justify-between rounded-veil border border-veil-border bg-veil-surface/50 px-3 py-1 text-sm text-veil-text-primary shadow-sm transition-colors placeholder:text-veil-text-placeholder focus-visible:outline-none focus-visible:border-veil-accent/40 focus-visible:ring-[1px] focus-visible:ring-veil-accent/20 disabled:cursor-not-allowed disabled:opacity-50';

export const placeholderBase = 'text-veil-text-placeholder';

export function datePickerTriggerStyles(className?: string): string {
  return cn(triggerBase, className);
}
