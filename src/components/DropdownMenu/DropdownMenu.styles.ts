import { cn } from '../../utils/cn';

export const triggerBase = 'inline-flex items-center justify-center';

export const contentBase =
  'z-50 min-w-[8rem] overflow-hidden rounded-onyx-lg border border-onyx-border bg-onyx-surface p-1 shadow-xl shadow-onyx-overlay-strong';

export const itemBase =
  'relative flex cursor-pointer select-none items-center rounded-onyx px-2 py-1.5 text-sm text-onyx-text-secondary outline-none transition-colors hover:bg-onyx-text-primary/[0.05] hover:text-onyx-text-primary focus-visible:bg-onyx-text-primary/[0.05] focus-visible:text-onyx-text-primary data-[disabled]:pointer-events-none data-[disabled]:opacity-40';

export const separatorBase = '-mx-1 my-1 h-px bg-onyx-text-primary/[0.06]';

export const labelBase = 'px-2 py-1.5 text-xs font-medium text-onyx-text-muted uppercase tracking-wider';

export const shortcutBase = 'ml-auto text-xs tracking-widest text-onyx-text-muted';

export function dropdownMenuTriggerStyles(className?: string): string {
  return cn(triggerBase, className);
}

export function dropdownMenuContentStyles(className?: string): string {
  return cn(contentBase, className);
}

export function dropdownMenuItemStyles(className?: string): string {
  return cn(itemBase, className);
}

export function dropdownMenuSeparatorStyles(className?: string): string {
  return cn(separatorBase, className);
}

export function dropdownMenuLabelStyles(className?: string): string {
  return cn(labelBase, className);
}

export function dropdownMenuShortcutStyles(className?: string): string {
  return cn(shortcutBase, className);
}
