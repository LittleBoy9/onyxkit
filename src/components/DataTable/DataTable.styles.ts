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

/* ─── column visibility menu ─── */

export const columnMenuTriggerBase =
  'inline-flex items-center gap-1.5 rounded-veil border border-veil-border px-2.5 py-1.5 text-xs text-veil-text-secondary transition-colors hover:border-veil-border-strong hover:text-veil-text-primary focus-visible:outline-none focus-visible:ring-[1.5px] focus-visible:ring-veil-accent/70 data-[state=open]:border-veil-border-strong data-[state=open]:text-veil-text-primary';

/**
 * Fixed, not absolute: the menu is portalled to <body> and positioned in
 * viewport coordinates, because the table root is `overflow-hidden` and an
 * absolutely positioned menu was clipped away whenever the table was shorter
 * than the menu.
 */
export const columnMenuBase =
  'fixed z-50 max-h-72 overflow-y-auto overscroll-contain rounded-veil-lg border border-veil-border bg-veil-surface-elevated p-1 shadow-veil-overlay focus:outline-none';

export const columnMenuItemBase =
  'flex cursor-pointer select-none items-center gap-2 rounded-veil px-2 py-1.5 text-xs text-veil-text-secondary transition-colors data-[active=true]:bg-veil-accent/15 data-[active=true]:text-veil-text-primary aria-disabled:cursor-not-allowed aria-disabled:opacity-40';

/** A tick box rather than a native checkbox, so it follows the theme. */
export const columnMenuCheckBase =
  'inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-veil-xs border border-veil-border-strong text-veil-accent-ink transition-colors data-[checked=true]:border-veil-accent data-[checked=true]:bg-veil-accent';

export const columnMenuFooterBase = 'mt-1 border-t border-veil-border-subtle pt-1';

export const columnMenuActionBase =
  'w-full rounded-veil px-2 py-1.5 text-left text-xs text-veil-text-muted transition-colors hover:bg-veil-text-primary/[0.06] hover:text-veil-text-primary';
