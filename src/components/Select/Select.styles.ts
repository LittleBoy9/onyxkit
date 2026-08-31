import { cn } from '../../utils/cn';

export type SelectSize = 'sm' | 'md' | 'lg';

const base =
  'flex w-full appearance-none items-center justify-between gap-2 rounded-veil border bg-veil-surface/50 px-3 py-2 text-sm text-veil-text-primary focus:outline-none focus:ring-[1.5px] focus:ring-veil-accent/60 focus:border-veil-accent/30 disabled:cursor-not-allowed disabled:opacity-40 transition-all duration-150';

const sizes: Record<SelectSize, string> = {
  sm: 'h-8 text-xs',
  md: 'h-10 text-sm',
  lg: 'h-11 text-base',
};

const normalBorder = 'border-veil-border-strong';
const errorBorder = 'border-veil-danger/40 focus:ring-veil-danger/50 focus:border-veil-danger/30';

export interface SelectStyleProps {
  size?: SelectSize;
  error?: boolean;
  className?: string;
}

export function selectStyles({ size = 'md', error, className }: SelectStyleProps): string {
  return cn(base, sizes[size], error ? errorBorder : normalBorder, className);
}

export const labelBase = 'block text-xs font-medium text-veil-text-muted mb-1.5 tracking-wide uppercase';
export const errorTextBase = 'mt-1.5 text-xs text-veil-danger font-medium';
export const wrapperBase = 'relative w-full';
export const iconBase =
  'pointer-events-none shrink-0 text-veil-text-muted transition-transform duration-veil-base';

/* ─── listbox popup ─── */

/**
 * Fixed, not absolute: the popup is portalled to <body>, so it is positioned in
 * viewport coordinates by useAnchoredPosition (with flip + clamp). Anything
 * portalled that positions itself `absolute` lands hundreds of pixels away.
 */
export const listboxBase =
  'fixed z-50 max-h-60 overflow-y-auto overscroll-contain rounded-veil-lg border border-veil-border bg-veil-surface-elevated p-1 shadow-veil-overlay focus:outline-none';

export const optionBase =
  'flex cursor-pointer select-none items-center justify-between gap-2 rounded-veil px-2.5 py-1.5 text-sm text-veil-text-secondary transition-colors data-[active=true]:bg-veil-accent/15 data-[active=true]:text-veil-text-primary data-[selected=true]:text-veil-text-primary data-[selected=true]:font-medium aria-disabled:cursor-not-allowed aria-disabled:opacity-40';

export const optionSizes: Record<SelectSize, string> = {
  sm: 'py-1 text-xs',
  md: 'py-1.5 text-sm',
  lg: 'py-2 text-base',
};

export const placeholderBase = 'text-veil-text-placeholder';
export const emptyBase = 'px-2.5 py-6 text-center text-sm text-veil-text-muted';
export const groupLabelBase =
  'px-2.5 pb-1 pt-2 text-[11px] font-medium uppercase tracking-wider text-veil-text-muted';
