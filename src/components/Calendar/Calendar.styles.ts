import { cn } from '../../utils/cn';

export const calendarBase =
  'rounded-veil-lg border border-veil-border bg-veil-surface p-4 shadow-xl shadow-veil-overlay-strong w-[280px]';

export const headerBase = 'flex items-center justify-between mb-4';

export const navButtonBase =
  'inline-flex h-7 w-7 items-center justify-center rounded-veil text-veil-text-muted hover:bg-veil-text-primary/[0.05] hover:text-veil-text-primary transition-colors';

export const titleBase = 'text-sm font-semibold text-veil-text-primary';

export const gridBase = 'w-full border-collapse';

export const dayHeaderBase =
  'h-8 w-8 text-center text-[11px] font-medium text-veil-text-muted';

export const dayBase =
  'h-8 w-8 inline-flex items-center justify-center rounded-veil text-sm text-veil-text-secondary transition-colors hover:bg-veil-text-primary/[0.05] focus-visible:outline-none focus-visible:ring-[1.5px] focus-visible:ring-veil-accent/70';

export const daySelectedBase =
  'bg-veil-accent text-veil-accent-ink hover:bg-veil-accent hover:text-veil-accent-ink';

export const dayDisabledBase =
  'text-veil-text-placeholder pointer-events-none opacity-40';

export const dayOutsideBase = 'text-veil-text-placeholder';

export const dayTodayBase = 'border border-veil-accent/40 text-veil-accent';

export function calendarStyles(className?: string): string {
  return cn(calendarBase, className);
}

export function calendarNavButtonStyles(className?: string): string {
  return cn(navButtonBase, className);
}

export function calendarDayStyles({
  selected,
  disabled,
  outside,
  today,
  className,
}: {
  selected?: boolean;
  disabled?: boolean;
  outside?: boolean;
  today?: boolean;
  className?: string;
}): string {
  return cn(
    dayBase,
    selected && daySelectedBase,
    disabled && dayDisabledBase,
    outside && dayOutsideBase,
    today && !selected && dayTodayBase,
    className
  );
}
