import { cn } from '../../utils/cn';

export const menuBase =
  'flex h-10 items-center gap-1 rounded-onyx border border-onyx-border bg-onyx-surface/50 px-1';

export const triggerBase =
  'relative flex cursor-pointer select-none items-center rounded-onyx px-3 py-1.5 text-sm font-medium text-onyx-text-secondary outline-none transition-colors hover:bg-onyx-text-primary/[0.05] hover:text-onyx-text-primary focus-visible:bg-onyx-text-primary/[0.05] focus-visible:text-onyx-text-primary data-[state=open]:bg-onyx-text-primary/[0.05] data-[state=open]:text-onyx-text-primary';

export const contentBase =
  'z-50 min-w-[12rem] overflow-hidden rounded-onyx-lg border border-onyx-border bg-onyx-surface p-1 shadow-xl shadow-onyx-overlay-strong';

export const itemBase =
  'relative flex cursor-pointer select-none items-center rounded-onyx px-2 py-1.5 text-sm text-onyx-text-secondary outline-none transition-colors hover:bg-onyx-text-primary/[0.05] hover:text-onyx-text-primary focus-visible:bg-onyx-text-primary/[0.05] focus-visible:text-onyx-text-primary data-[disabled]:pointer-events-none data-[disabled]:opacity-40';

export const separatorBase = '-mx-1 my-1 h-px bg-onyx-text-primary/[0.06]';

export const labelBase = 'px-2 py-1.5 text-xs font-medium text-onyx-text-muted uppercase tracking-wider';

export const subTriggerBase =
  'relative flex cursor-pointer select-none items-center justify-between rounded-onyx px-2 py-1.5 text-sm text-onyx-text-secondary outline-none transition-colors hover:bg-onyx-text-primary/[0.05] hover:text-onyx-text-primary focus-visible:bg-onyx-text-primary/[0.05] focus-visible:text-onyx-text-primary data-[state=open]:bg-onyx-text-primary/[0.05] data-[state=open]:text-onyx-text-primary';

export const subContentBase =
  'z-50 min-w-[8rem] overflow-hidden rounded-onyx-lg border border-onyx-border bg-onyx-surface p-1 shadow-xl shadow-onyx-overlay-strong';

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
