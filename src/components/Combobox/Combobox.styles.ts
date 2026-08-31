import { cn } from '../../utils/cn';

export const triggerBase =
  'flex w-full items-center justify-between rounded-veil border border-veil-border-strong bg-veil-surface/50 px-3 py-2 text-sm text-veil-text-primary placeholder:text-veil-text-placeholder focus:outline-none focus:ring-[1.5px] focus:ring-veil-accent/60 focus:border-veil-accent/30 disabled:cursor-not-allowed disabled:opacity-40 transition-all duration-150';

export const contentBase =
  'absolute z-50 w-full mt-1 rounded-veil-lg border border-veil-border bg-veil-surface p-1 shadow-xl shadow-veil-overlay-strong max-h-60 overflow-auto';

export const itemBase =
  'relative flex cursor-pointer select-none items-center rounded-veil px-2 py-1.5 text-sm text-veil-text-secondary outline-none transition-colors hover:bg-veil-text-primary/[0.05] hover:text-veil-text-primary data-[selected=true]:bg-veil-text-primary/[0.05] data-[selected=true]:text-veil-text-primary';

export const emptyBase = 'py-4 text-center text-sm text-veil-text-muted';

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
