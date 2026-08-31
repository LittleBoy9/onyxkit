import { cn } from '../../utils/cn';

export const triggerBase =
  'flex w-full items-center justify-between rounded-onyx border border-onyx-border-strong bg-onyx-surface/50 px-3 py-2 text-sm text-onyx-text-primary placeholder:text-onyx-text-placeholder focus:outline-none focus:ring-[1.5px] focus:ring-onyx-accent/60 focus:border-onyx-accent/30 disabled:cursor-not-allowed disabled:opacity-40 transition-all duration-150';

export const contentBase =
  'absolute z-50 w-full mt-1 rounded-onyx-lg border border-onyx-border bg-onyx-surface p-1 shadow-xl shadow-onyx-overlay-strong max-h-60 overflow-auto';

export const itemBase =
  'relative flex cursor-pointer select-none items-center rounded-onyx px-2 py-1.5 text-sm text-onyx-text-secondary outline-none transition-colors hover:bg-onyx-text-primary/[0.05] hover:text-onyx-text-primary data-[selected=true]:bg-onyx-text-primary/[0.05] data-[selected=true]:text-onyx-text-primary';

export const emptyBase = 'py-4 text-center text-sm text-onyx-text-muted';

export function comboboxTriggerStyles(className?: string): string {
  return cn(triggerBase, className);
}

export function comboboxContentStyles(className?: string): string {
  return cn(contentBase, className);
}

export function comboboxItemStyles(className?: string): string {
  return cn(itemBase, className);
}

export function comboboxEmptyStyles(className?: string): string {
  return cn(emptyBase, className);
}
