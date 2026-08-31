import { cn } from '../../utils/cn';

export const wrapperBase = 'relative';

export const inputBase =
  'flex h-9 w-full rounded-onyx border border-onyx-border bg-onyx-surface/50 pl-8 pr-8 py-1 text-sm text-onyx-text-primary shadow-sm transition-colors placeholder:text-onyx-text-placeholder focus-visible:outline-none focus-visible:border-onyx-accent/40 focus-visible:ring-[1px] focus-visible:ring-onyx-accent/20 disabled:cursor-not-allowed disabled:opacity-50';

export const iconBase = 'absolute left-2.5 top-1/2 -translate-y-1/2 text-onyx-text-muted pointer-events-none';

export const clearBase =
  'absolute right-2 top-1/2 -translate-y-1/2 inline-flex h-5 w-5 items-center justify-center rounded-onyx text-onyx-text-muted hover:text-onyx-text-secondary transition-colors';

export const spinnerBase = 'absolute right-2 top-1/2 -translate-y-1/2';

export function searchInputWrapperStyles(className?: string): string {
  return cn(wrapperBase, className);
}

export function searchInputStyles(className?: string): string {
  return cn(inputBase, className);
}

export function searchInputIconStyles(className?: string): string {
  return cn(iconBase, className);
}

export function searchInputClearStyles(className?: string): string {
  return cn(clearBase, className);
}

export function searchInputSpinnerStyles(className?: string): string {
  return cn(spinnerBase, className);
}

/* ─── Suggestions ─── */

export const listboxBase =
  'absolute left-0 right-0 top-full z-50 mt-1 max-h-64 overflow-y-auto rounded-onyx-lg border border-onyx-border bg-onyx-surface-elevated p-1 shadow-onyx-overlay';

export const optionBase =
  'flex w-full cursor-pointer flex-col items-start gap-0.5 rounded-onyx px-2 py-1.5 text-left text-sm text-onyx-text-secondary transition-colors';

// Keyed off data-active rather than :hover so the pointer and the arrow keys
// highlight the same row — two competing highlights read as a bug.
export const optionActive = 'bg-onyx-accent/[0.12] text-onyx-text-primary';

export const optionDisabled = 'pointer-events-none opacity-onyx-disabled';

export const optionDescriptionBase = 'text-xs text-onyx-text-muted';

export const highlightBase = 'bg-transparent font-semibold text-onyx-accent';

export const emptyBase = 'px-2 py-2 text-sm text-onyx-text-muted';

export function searchInputListboxStyles(className?: string): string {
  return cn(listboxBase, className);
}

export function searchInputOptionStyles({
  active,
  disabled,
  className,
}: { active?: boolean; disabled?: boolean; className?: string }): string {
  return cn(optionBase, active && optionActive, disabled && optionDisabled, className);
}

export function searchInputEmptyStyles(className?: string): string {
  return cn(emptyBase, className);
}
