import { cn } from '../../utils/cn';

export const contentBase =
  'z-50 min-w-[10rem] overflow-hidden rounded-onyx-lg border border-onyx-border bg-onyx-surface p-1 shadow-xl shadow-onyx-overlay-strong';

export const itemBase =
  'relative flex cursor-pointer select-none items-center rounded-onyx px-2 py-1.5 text-sm text-onyx-text-secondary outline-none transition-colors hover:bg-onyx-text-primary/[0.05] hover:text-onyx-text-primary focus-visible:bg-onyx-text-primary/[0.05] focus-visible:text-onyx-text-primary data-[disabled]:pointer-events-none data-[disabled]:opacity-40';

export const separatorBase = '-mx-1 my-1 h-px bg-onyx-text-primary/[0.06]';

export const labelBase = 'px-2 py-1.5 text-xs font-medium text-onyx-text-muted uppercase tracking-wider';

export const groupBase = '';

export function contextMenuContentStyles(className?: string): string {
  return cn(contentBase, className);
}

export function contextMenuItemStyles(className?: string): string {
  return cn(itemBase, className);
}

export function contextMenuSeparatorStyles(className?: string): string {
  return cn(separatorBase, className);
}

export function contextMenuLabelStyles(className?: string): string {
  return cn(labelBase, className);
}

export function contextMenuGroupStyles(className?: string): string {
  return cn(groupBase, className);
}
