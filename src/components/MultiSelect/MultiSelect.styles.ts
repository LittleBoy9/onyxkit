import { cn } from '../../utils/cn';

export const triggerBase =
  'flex h-9 w-full items-center justify-between rounded-veil border border-veil-border bg-veil-surface/50 px-3 py-1 text-sm text-veil-text-primary shadow-sm transition-colors placeholder:text-veil-text-placeholder focus-visible:outline-none focus-visible:border-veil-accent/40 focus-visible:ring-[1px] focus-visible:ring-veil-accent/20 disabled:cursor-not-allowed disabled:opacity-50';

export const contentBase =
  'z-50 w-full min-w-[8rem] overflow-hidden rounded-veil-lg border border-veil-border bg-veil-surface p-1 shadow-xl shadow-veil-overlay-strong';

export const itemBase =
  'relative flex cursor-pointer select-none items-center gap-2 rounded-veil px-2 py-1.5 text-sm text-veil-text-secondary outline-none transition-colors hover:bg-veil-text-primary/[0.05] hover:text-veil-text-primary focus-visible:bg-veil-text-primary/[0.05] focus-visible:text-veil-text-primary data-[disabled]:pointer-events-none data-[disabled]:opacity-40';

export const checkboxBase =
  'flex h-4 w-4 items-center justify-center rounded border border-veil-border-strong bg-veil-surface';

export const checkboxCheckedBase = 'bg-veil-accent border-veil-accent';

export const placeholderBase = 'text-veil-text-placeholder';

export function multiSelectTriggerStyles(className?: string): string {
  return cn(triggerBase, className);
}

export function multiSelectContentStyles(className?: string): string {
  return cn(contentBase, className);
}

export function multiSelectItemStyles(className?: string): string {
  return cn(itemBase, className);
}

export function multiSelectCheckboxStyles(checked?: boolean, className?: string): string {
  return cn(checkboxBase, checked && checkboxCheckedBase, className);
}
