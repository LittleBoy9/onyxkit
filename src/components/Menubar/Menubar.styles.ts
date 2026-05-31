import { cn } from '../../utils/cn';

export const menuBase =
  'flex h-10 items-center gap-1 rounded-veil border border-veil-border bg-veil-surface/50 px-1';

export const triggerBase =
  'relative flex cursor-pointer select-none items-center rounded-veil px-3 py-1.5 text-sm font-medium text-veil-text-secondary outline-none transition-colors hover:bg-veil-text-primary/[0.05] hover:text-veil-text-primary focus-visible:bg-veil-text-primary/[0.05] focus-visible:text-veil-text-primary data-[state=open]:bg-veil-text-primary/[0.05] data-[state=open]:text-veil-text-primary';

export const contentBase =
  'z-50 min-w-[12rem] overflow-hidden rounded-veil-lg border border-veil-border bg-veil-surface p-1 shadow-xl shadow-veil-overlay-strong';

export const itemBase =
  'relative flex cursor-pointer select-none items-center rounded-veil px-2 py-1.5 text-sm text-veil-text-secondary outline-none transition-colors hover:bg-veil-text-primary/[0.05] hover:text-veil-text-primary focus-visible:bg-veil-text-primary/[0.05] focus-visible:text-veil-text-primary data-[disabled]:pointer-events-none data-[disabled]:opacity-40';

export const separatorBase = '-mx-1 my-1 h-px bg-veil-text-primary/[0.06]';

export const labelBase = 'px-2 py-1.5 text-xs font-medium text-veil-text-muted uppercase tracking-wider';

export const subTriggerBase =
  'relative flex cursor-pointer select-none items-center justify-between rounded-veil px-2 py-1.5 text-sm text-veil-text-secondary outline-none transition-colors hover:bg-veil-text-primary/[0.05] hover:text-veil-text-primary focus-visible:bg-veil-text-primary/[0.05] focus-visible:text-veil-text-primary data-[state=open]:bg-veil-text-primary/[0.05] data-[state=open]:text-veil-text-primary';

export const subContentBase =
  'z-50 min-w-[8rem] overflow-hidden rounded-veil-lg border border-veil-border bg-veil-surface p-1 shadow-xl shadow-veil-overlay-strong';

export function menubarStyles(className?: string): string {
  return cn(menuBase, className);
}

export function menubarTriggerStyles(className?: string): string {
  return cn(triggerBase, className);
}

export function menubarContentStyles(className?: string): string {
  return cn(contentBase, className);
}

export function menubarItemStyles(className?: string): string {
  return cn(itemBase, className);
}

export function menubarSeparatorStyles(className?: string): string {
  return cn(separatorBase, className);
}

export function menubarLabelStyles(className?: string): string {
  return cn(labelBase, className);
}

export function menubarSubTriggerStyles(className?: string): string {
  return cn(subTriggerBase, className);
}

export function menubarSubContentStyles(className?: string): string {
  return cn(subContentBase, className);
}
