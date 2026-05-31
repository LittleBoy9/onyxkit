import { cn } from '../../utils/cn';

export const dialogBase =
  'fixed left-1/2 top-[20%] z-50 w-full max-w-lg -translate-x-1/2 rounded-veil-lg border border-veil-border bg-veil-surface shadow-2xl shadow-veil-overlay-heavy overflow-hidden';

export const inputBase =
  'flex h-11 w-full bg-transparent px-4 text-sm text-veil-text-primary placeholder:text-veil-text-muted outline-none border-b border-veil-border-subtle';

export const listBase = 'max-h-[300px] overflow-y-auto p-1';

export const groupBase = 'overflow-hidden px-1 py-1.5';

export const groupHeadingBase = 'px-2 py-1.5 text-xs font-medium text-veil-text-muted uppercase tracking-wider';

export const itemBase =
  'relative flex cursor-pointer select-none items-center rounded-veil px-2 py-1.5 text-sm text-veil-text-secondary outline-none transition-colors hover:bg-veil-text-primary/[0.05] hover:text-veil-text-primary data-[selected=true]:bg-veil-text-primary/[0.05] data-[selected=true]:text-veil-text-primary';

export const emptyBase = 'py-6 text-center text-sm text-veil-text-muted';

export const shortcutBase = 'ml-auto text-xs tracking-widest text-veil-text-muted';

export function commandDialogStyles(className?: string): string {
  return cn(dialogBase, className);
}

export function commandInputStyles(className?: string): string {
  return cn(inputBase, className);
}

export function commandListStyles(className?: string): string {
  return cn(listBase, className);
}

export function commandGroupStyles(className?: string): string {
  return cn(groupBase, className);
}

export function commandGroupHeadingStyles(className?: string): string {
  return cn(groupHeadingBase, className);
}

export function commandItemStyles({ className }: { selected?: boolean; className?: string }): string {
  return cn(itemBase, className);
}

export function commandEmptyStyles(className?: string): string {
  return cn(emptyBase, className);
}

export function commandShortcutStyles(className?: string): string {
  return cn(shortcutBase, className);
}
