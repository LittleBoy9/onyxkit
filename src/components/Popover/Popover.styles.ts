import { cn } from '../../utils/cn';

export const triggerBase = 'inline-flex items-center justify-center';

export const contentBase =
  'z-50 w-72 rounded-onyx-lg border border-onyx-border bg-onyx-surface p-4 shadow-xl shadow-onyx-overlay-strong outline-none';

export function popoverTriggerStyles(className?: string): string {
  return cn(triggerBase, className);
}

export function popoverContentStyles(className?: string): string {
  return cn(contentBase, className);
}
