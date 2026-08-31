import { cn } from '../../utils/cn';

export const toolbarBase =
  'flex flex-wrap items-center justify-between gap-3 border-b border-onyx-border-subtle px-4 py-3';

export const sortButtonBase =
  'group inline-flex items-center gap-1.5 select-none transition-colors hover:text-onyx-text-primary focus-visible:outline-none focus-visible:text-onyx-text-primary';

export const sortIconBase = 'h-3 w-3 shrink-0 transition-opacity';

export const sortRankBase =
  'ml-0.5 rounded-onyx-xs bg-onyx-accent/15 px-1 text-[9px] font-semibold text-onyx-accent';

export const filterInputBase =
  'w-full rounded-onyx border border-onyx-border bg-onyx-surface/50 px-2 py-1 text-xs text-onyx-text-primary outline-none transition-colors placeholder:text-onyx-text-placeholder focus:border-onyx-border-focus';

export const emptyBase = 'px-4 py-12 text-center text-sm text-onyx-text-muted';

export const paginationBarBase =
  'flex flex-wrap items-center justify-between gap-3 border-t border-onyx-border-subtle px-4 py-3 text-xs text-onyx-text-muted';

export const resizeHandleBase =
  'absolute right-0 top-0 h-full w-1 cursor-col-resize select-none touch-none opacity-0 transition-opacity hover:bg-onyx-accent/40 group-hover/head:opacity-100';

export const expandButtonBase =
  'inline-flex h-5 w-5 items-center justify-center rounded-onyx-xs text-onyx-text-muted transition-colors hover:bg-onyx-text-primary/[0.06] hover:text-onyx-text-primary';

export const checkboxBase =
  'h-4 w-4 shrink-0 cursor-pointer appearance-none rounded-onyx-xs border border-onyx-border-strong bg-transparent transition-colors checked:border-onyx-accent checked:bg-onyx-accent indeterminate:border-onyx-accent indeterminate:bg-onyx-accent';

export function dataTableToolbarStyles(className?: string) { return cn(toolbarBase, className); }
export function dataTableEmptyStyles(className?: string) { return cn(emptyBase, className); }

/* ─── column visibility menu ─── */

export const columnMenuTriggerBase =
  'inline-flex items-center gap-1.5 rounded-onyx border border-onyx-border px-2.5 py-1.5 text-xs text-onyx-text-secondary transition-colors hover:border-onyx-border-strong hover:text-onyx-text-primary focus-visible:outline-none focus-visible:ring-[1.5px] focus-visible:ring-onyx-accent/70 data-[state=open]:border-onyx-border-strong data-[state=open]:text-onyx-text-primary';

/**
 * Fixed, not absolute: the menu is portalled to <body> and positioned in
 * viewport coordinates, because the table root is `overflow-hidden` and an
 * absolutely positioned menu was clipped away whenever the table was shorter
 * than the menu.
 */
export const columnMenuBase =
  'fixed z-50 max-h-72 overflow-y-auto overscroll-contain rounded-onyx-lg border border-onyx-border bg-onyx-surface-elevated p-1 shadow-onyx-overlay focus:outline-none';

export const columnMenuItemBase =
  'flex cursor-pointer select-none items-center gap-2 rounded-onyx px-2 py-1.5 text-xs text-onyx-text-secondary transition-colors data-[active=true]:bg-onyx-accent/15 data-[active=true]:text-onyx-text-primary aria-disabled:cursor-not-allowed aria-disabled:opacity-40';

/** A tick box rather than a native checkbox, so it follows the theme. */
export const columnMenuCheckBase =
  'inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-onyx-xs border border-onyx-border-strong text-onyx-accent-ink transition-colors data-[checked=true]:border-onyx-accent data-[checked=true]:bg-onyx-accent';

export const columnMenuFooterBase = 'mt-1 border-t border-onyx-border-subtle pt-1';

export const columnMenuActionBase =
  'w-full rounded-onyx px-2 py-1.5 text-left text-xs text-onyx-text-muted transition-colors hover:bg-onyx-text-primary/[0.06] hover:text-onyx-text-primary';
