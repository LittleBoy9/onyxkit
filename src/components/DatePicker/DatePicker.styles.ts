import { cn } from '../../utils/cn';

export const triggerBase =
  'flex h-9 w-full items-center justify-between rounded-onyx border border-onyx-border bg-onyx-surface/50 px-3 py-1 text-sm text-onyx-text-primary shadow-sm transition-colors placeholder:text-onyx-text-placeholder focus-visible:outline-none focus-visible:border-onyx-accent/40 focus-visible:ring-[1px] focus-visible:ring-onyx-accent/20 disabled:cursor-not-allowed disabled:opacity-50';

export const placeholderBase = 'text-onyx-text-placeholder';

export function datePickerTriggerStyles(className?: string): string {
  return cn(triggerBase, className);
}
