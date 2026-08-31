import { cn } from '../../utils/cn';

export const triggerBase =
  'flex h-9 w-full items-center justify-between rounded-onyx border border-onyx-border bg-onyx-surface/50 px-3 py-1 text-sm text-onyx-text-primary shadow-sm transition-colors placeholder:text-onyx-text-placeholder focus-visible:outline-none focus-visible:border-onyx-accent/40 focus-visible:ring-[1px] focus-visible:ring-onyx-accent/20 disabled:cursor-not-allowed disabled:opacity-50';

export const contentBase =
  'z-50 w-full min-w-[8rem] overflow-hidden rounded-onyx-lg border border-onyx-border bg-onyx-surface p-1 shadow-xl shadow-onyx-overlay-strong';

export const itemBase =
  'relative flex cursor-pointer select-none items-center gap-2 rounded-onyx px-2 py-1.5 text-sm text-onyx-text-secondary outline-none transition-colors hover:bg-onyx-text-primary/[0.05] hover:text-onyx-text-primary focus-visible:bg-onyx-text-primary/[0.05] focus-visible:text-onyx-text-primary data-[disabled]:pointer-events-none data-[disabled]:opacity-40';

export const checkboxBase =
  'flex h-4 w-4 items-center justify-center rounded border border-onyx-border-strong bg-onyx-surface';

export const checkboxCheckedBase = 'bg-onyx-accent border-onyx-accent';

export const placeholderBase = 'text-onyx-text-placeholder';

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
