import { cn } from '../../utils/cn';

export const calendarBase =
  'inline-block rounded-onyx-lg border border-onyx-border bg-onyx-surface p-4 text-onyx-text-primary shadow-onyx-overlay';

export const monthsBase = 'flex flex-col gap-4 sm:flex-row sm:gap-6';
export const monthBase = 'w-[252px]';

export const headerBase = 'relative mb-3 flex items-center justify-between gap-2';

export const navButtonBase =
  'inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-onyx text-onyx-text-muted transition-colors hover:bg-onyx-text-primary/[0.06] hover:text-onyx-text-primary focus-visible:outline-none focus-visible:ring-[1.5px] focus-visible:ring-onyx-accent/70 disabled:pointer-events-none disabled:opacity-30';

export const titleBase = 'text-sm font-semibold text-onyx-text-primary';

export const gridBase = 'w-full border-collapse';
export const weekdayBase =
  'h-8 w-8 text-center text-[11px] font-medium uppercase text-onyx-text-muted';
export const weekNumberBase =
  'h-8 w-7 pr-1 text-right align-middle text-[11px] tabular-nums text-onyx-text-placeholder';

const dayBase =
  'relative h-8 w-8 inline-flex items-center justify-center text-sm tabular-nums transition-colors focus-visible:outline-none focus-visible:ring-[1.5px] focus-visible:ring-onyx-accent/70 focus-visible:z-10';

const dayInteractive =
  'cursor-pointer text-onyx-text-secondary hover:bg-onyx-text-primary/[0.06] hover:text-onyx-text-primary';

// Range fills are square so adjacent days form one continuous bar; only the
// ends round off. Applied to the cell, not the button, or the bar breaks.
export const dayCellBase = 'p-0';
export const rangeFillBase = 'bg-onyx-accent/[0.12]';
export const rangeFillPreviewBase = 'bg-onyx-accent/[0.07]';
export const rangeStartBase = 'rounded-l-onyx';
export const rangeEndBase = 'rounded-r-onyx';

export interface CalendarDayStyleProps {
  selected?: boolean;
  disabled?: boolean;
  outside?: boolean;
  today?: boolean;
  inRange?: boolean;
  rangeEnd?: boolean;
  className?: string;
}

export function calendarDayStyles({
  selected,
  disabled,
  outside,
  today,
  inRange,
  rangeEnd,
  className,
}: CalendarDayStyleProps): string {
  return cn(
    dayBase,
    'rounded-onyx',
    !disabled && dayInteractive,
    // A day that anchors a range reads like a selected day.
    (selected || rangeEnd) && 'bg-onyx-accent text-onyx-accent-ink hover:bg-onyx-accent hover:text-onyx-accent-ink font-medium',
    inRange && !selected && !rangeEnd && 'text-onyx-text-primary hover:bg-onyx-accent/20',
    today && !selected && !rangeEnd && 'font-semibold text-onyx-accent ring-1 ring-inset ring-onyx-accent/40',
    outside && !selected && !rangeEnd && 'text-onyx-text-placeholder',
    disabled && 'cursor-not-allowed text-onyx-text-placeholder opacity-40 line-through decoration-1',
    className
  );
}

/* ─── time + footer ─── */

export const timeRowBase =
  'mt-3 flex items-center gap-2 border-t border-onyx-border-subtle pt-3';
export const timeLabelBase =
  'text-[11px] font-medium uppercase tracking-wide text-onyx-text-muted';
export const timeInputBase =
  'h-8 flex-1 rounded-onyx border border-onyx-border-strong bg-onyx-surface/50 px-2 text-sm tabular-nums text-onyx-text-primary transition-colors focus:border-onyx-accent/30 focus:outline-none focus:ring-[1.5px] focus:ring-onyx-accent/60 disabled:cursor-not-allowed disabled:opacity-40';

export const footerBase = 'mt-3 border-t border-onyx-border-subtle pt-3';
export const errorBase = 'mt-2 text-xs font-medium text-onyx-danger';

export function calendarStyles(className?: string): string {
  return cn(calendarBase, className);
}

export function calendarNavButtonStyles(className?: string): string {
  return cn(navButtonBase, className);
}
