import { cn } from '../../utils/cn';

export const triggerBase = 'inline-flex items-center justify-center';

export const contentBase =
  'z-50 min-w-[8rem] overflow-hidden rounded-veil-lg border border-veil-border bg-veil-surface p-1 shadow-xl shadow-veil-overlay-strong';

export const itemBase =
  'relative flex cursor-pointer select-none items-center rounded-veil px-2 py-1.5 text-sm text-veil-text-secondary outline-none transition-colors hover:bg-veil-text-primary/[0.05] hover:text-veil-text-primary focus-visible:bg-veil-text-primary/[0.05] focus-visible:text-veil-text-primary data-[disabled]:pointer-events-none data-[disabled]:opacity-40';

export const separatorBase = '-mx-1 my-1 h-px bg-veil-text-primary/[0.06]';

export const labelBase = 'px-2 py-1.5 text-xs font-medium text-veil-text-muted uppercase tracking-wider';

export const shortcutBase = 'ml-auto text-xs tracking-widest text-veil-text-muted';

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
