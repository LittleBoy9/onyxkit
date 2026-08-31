import { cn } from '../../utils/cn';

export const toolbarBase =
  'flex flex-wrap items-center justify-between gap-3 border-b border-veil-border-subtle px-4 py-3';

export const sortButtonBase =
  'group inline-flex items-center gap-1.5 select-none transition-colors hover:text-veil-text-primary focus-visible:outline-none focus-visible:text-veil-text-primary';

export const sortIconBase = 'h-3 w-3 shrink-0 transition-opacity';

export const sortRankBase =
  'ml-0.5 rounded-veil-xs bg-veil-accent/15 px-1 text-[9px] font-semibold text-veil-accent';

export const filterInputBase =
  'w-full rounded-veil border border-veil-border bg-veil-surface/50 px-2 py-1 text-xs text-veil-text-primary outline-none transition-colors placeholder:text-veil-text-placeholder focus:border-veil-border-focus';

export const emptyBase = 'px-4 py-12 text-center text-sm text-veil-text-muted';

export const paginationBarBase =
  'flex flex-wrap items-center justify-between gap-3 border-t border-veil-border-subtle px-4 py-3 text-xs text-veil-text-muted';

export const resizeHandleBase =
  'absolute right-0 top-0 h-full w-1 cursor-col-resize select-none touch-none opacity-0 transition-opacity hover:bg-veil-accent/40 group-hover/head:opacity-100';

export const expandButtonBase =
  'inline-flex h-5 w-5 items-center justify-center rounded-veil-xs text-veil-text-muted transition-colors hover:bg-veil-text-primary/[0.06] hover:text-veil-text-primary';

export const checkboxBase =
  'h-4 w-4 shrink-0 cursor-pointer appearance-none rounded-veil-xs border border-veil-border-strong bg-transparent transition-colors checked:border-veil-accent checked:bg-veil-accent indeterminate:border-veil-accent indeterminate:bg-veil-accent';

export function dataTableToolbarStyles(className?: string) { return cn(toolbarBase, className); }
export function dataTableEmptyStyles(className?: string) { return cn(emptyBase, className); }
