import { cn } from '../../utils/cn';

export const dialogBase =
  'fixed left-1/2 top-[20%] z-50 w-full max-w-lg -translate-x-1/2 rounded-onyx-lg border border-onyx-border bg-onyx-surface shadow-2xl shadow-onyx-overlay-heavy overflow-hidden';

export const inputBase =
  'flex h-11 w-full bg-transparent px-4 text-sm text-onyx-text-primary placeholder:text-onyx-text-muted outline-none border-b border-onyx-border-subtle';

export const listBase = 'max-h-[300px] overflow-y-auto p-1';

export const groupBase = 'overflow-hidden px-1 py-1.5';

export const groupHeadingBase = 'px-2 py-1.5 text-xs font-medium text-onyx-text-muted uppercase tracking-wider';

export const itemBase =
  'relative flex cursor-pointer select-none items-center rounded-onyx px-2 py-1.5 text-sm text-onyx-text-secondary outline-none transition-colors hover:bg-onyx-text-primary/[0.05] hover:text-onyx-text-primary data-[selected=true]:bg-onyx-text-primary/[0.05] data-[selected=true]:text-onyx-text-primary';

export const emptyBase = 'py-6 text-center text-sm text-onyx-text-muted';

export const shortcutBase = 'ml-auto text-xs tracking-widest text-onyx-text-muted';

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
