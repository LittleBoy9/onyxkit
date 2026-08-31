'use client';
import * as React from 'react';

/* ─────────────────────────── date helpers ───────────────────────────
   Deliberately dependency-free — the library ships no date runtime, and
   everything here is day-granularity arithmetic on the local timezone.
   Every helper returns a *new* Date; none mutate their argument.
   ──────────────────────────────────────────────────────────────────── */

export const startOfDay = (d: Date) =>
  new Date(d.getFullYear(), d.getMonth(), d.getDate());

export const isSameDay = (a?: Date | null, b?: Date | null) =>
  !!a && !!b &&
  a.getFullYear() === b.getFullYear() &&
  a.getMonth() === b.getMonth() &&
  a.getDate() === b.getDate();

export const isSameMonth = (a: Date, b: Date) =>
  a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth();

/** Day-granularity comparison: negative if a is an earlier day than b. */
export const compareDay = (a: Date, b: Date) =>
  startOfDay(a).getTime() - startOfDay(b).getTime();

export const isToday = (d: Date) => isSameDay(d, new Date());

export const addDays = (d: Date, n: number) =>
  new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);

/**
 * Adds months without the day-overflow surprise — `addMonths(Jan 31, 1)` is
 * Feb 28, not Mar 3, because setting month on a Date rolls the excess over.
 */
export const addMonths = (d: Date, n: number) => {
  const target = new Date(d.getFullYear(), d.getMonth() + n, 1);
  const lastDay = new Date(target.getFullYear(), target.getMonth() + 1, 0).getDate();
  target.setDate(Math.min(d.getDate(), lastDay));
  return target;
};

export const startOfMonth = (d: Date) => new Date(d.getFullYear(), d.getMonth(), 1);

/** Whole days from a to b, inclusive of both ends. */
export const daysBetween = (a: Date, b: Date) =>
  Math.round(Math.abs(compareDay(a, b)) / 86_400_000) + 1;

/** ISO-8601 week number (weeks start Monday; week 1 contains the first Thursday). */
export function getISOWeek(date: Date): number {
  const d = startOfDay(date);
  d.setDate(d.getDate() + 3 - ((d.getDay() + 6) % 7));
  const firstThursday = new Date(d.getFullYear(), 0, 4);
  firstThursday.setDate(firstThursday.getDate() + 3 - ((firstThursday.getDay() + 6) % 7));
  return 1 + Math.round((d.getTime() - firstThursday.getTime()) / (7 * 86_400_000));
}

/** Copies h/m/s from `time` onto `date`'s calendar day. */
export const withTimeOf = (date: Date, time?: Date | null) =>
  new Date(
    date.getFullYear(),
    date.getMonth(),
    date.getDate(),
    time?.getHours() ?? 0,
    time?.getMinutes() ?? 0,
    0,
    0
  );

/**
 * The 6-week grid for a month. Always 6 rows when `fixedWeeks`, so the
 * calendar does not change height as you page between months.
 */
export function getMonthGrid(
  month: Date,
  weekStartsOn: number,
  fixedWeeks: boolean
): Date[][] {
  const first = startOfMonth(month);
  const lead = (first.getDay() - weekStartsOn + 7) % 7;
  const gridStart = addDays(first, -lead);

  const daysInMonth = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
  const weeks = fixedWeeks ? 6 : Math.ceil((lead + daysInMonth) / 7);

  return Array.from({ length: weeks }, (_, w) =>
    Array.from({ length: 7 }, (_, d) => addDays(gridStart, w * 7 + d))
  );
}

/* ─────────────────────────── selection types ─────────────────────────── */

export type CalendarMode = 'single' | 'range' | 'multiple';

export interface DateRange {
  from?: Date;
  to?: Date;
}

/** Why a selection was refused. Surfaced through `onInvalid`. */
export type CalendarInvalidReason =
  | 'disabled'
  | 'before-min'
  | 'after-max'
  | 'range-too-short'
  | 'range-too-long'
  | 'range-contains-disabled';

export interface CalendarValidation {
  minDate?: Date;
  maxDate?: Date;
  disabledDates?: (date: Date) => boolean;
  /** Inclusive minimum length of a completed range, in days. */
  minRangeDays?: number;
  /** Inclusive maximum length of a completed range, in days. */
  maxRangeDays?: number;
  /** Refuse a range that would span a disabled day. Off by default. */
  blockRangeOverDisabled?: boolean;
}

/** Why this single day cannot be picked, or null if it can. */
export function getDayInvalidReason(
  date: Date,
  v: CalendarValidation
): CalendarInvalidReason | null {
  if (v.minDate && compareDay(date, v.minDate) < 0) return 'before-min';
  if (v.maxDate && compareDay(date, v.maxDate) > 0) return 'after-max';
  if (v.disabledDates?.(date)) return 'disabled';
  return null;
}

export const isDayDisabled = (date: Date, v: CalendarValidation) =>
  getDayInvalidReason(date, v) !== null;

/** Why this completed range is not allowed, or null if it is. */
export function getRangeInvalidReason(
  from: Date,
  to: Date,
  v: CalendarValidation
): CalendarInvalidReason | null {
  const length = daysBetween(from, to);
  if (v.minRangeDays && length < v.minRangeDays) return 'range-too-short';
  if (v.maxRangeDays && length > v.maxRangeDays) return 'range-too-long';

  if (v.blockRangeOverDisabled) {
    for (let d = startOfDay(from); compareDay(d, to) <= 0; d = addDays(d, 1)) {
      if (isDayDisabled(d, v)) return 'range-contains-disabled';
    }
  }
  return null;
}

/* ─────────────────────────── visible month ─────────────────────────── */

export function useVisibleMonth(
  month: Date | undefined,
  defaultMonth: Date | undefined,
  onMonthChange: ((month: Date) => void) | undefined,
  fallback: Date
) {
  const isControlled = month !== undefined;
  const [internal, setInternal] = React.useState(() =>
    startOfMonth(defaultMonth ?? fallback)
  );
  const visible = isControlled ? startOfMonth(month) : internal;

  const setVisible = React.useCallback(
    (next: Date) => {
      const normalised = startOfMonth(next);
      if (!isControlled) setInternal(normalised);
      onMonthChange?.(normalised);
    },
    [isControlled, onMonthChange]
  );

  return [visible, setVisible] as const;
}

/* ─────────────────────────── range state machine ───────────────────────────
   Click 1 opens a range, click 2 closes it (swapping if the second day is
   earlier), click 3 starts over. A close that fails validation is refused —
   the open range is kept so the user can pick a different end.
   ──────────────────────────────────────────────────────────────────────── */

export function nextRange(
  current: DateRange | undefined,
  day: Date,
  v: CalendarValidation
): { range: DateRange; committed: boolean; invalid: CalendarInvalidReason | null } {
  // No open range (nothing picked yet, or the last one already closed) —
  // this click starts a new one.
  if (!current?.from || current.to) {
    return { range: { from: day, to: undefined }, committed: false, invalid: null };
  }

  const anchor = current.from;
  const [from, to] = compareDay(day, anchor) < 0 ? [day, anchor] : [anchor, day];
  const invalid = getRangeInvalidReason(from, to, v);
  if (invalid) return { range: current, committed: false, invalid };

  return { range: { from, to }, committed: true, invalid: null };
}

/** Where `day` sits in a range, for styling. `preview` covers the hover trail. */
export function getRangePosition(
  day: Date,
  range: DateRange | undefined,
  hover: Date | null
): { inRange: boolean; isStart: boolean; isEnd: boolean; preview: boolean } {
  const from = range?.from;
  const to = range?.to;
  if (!from) return { inRange: false, isStart: false, isEnd: false, preview: false };

  // While a range is open, the hovered day stands in for the missing end.
  const provisional = to ?? (hover && compareDay(hover, from) >= 0 ? hover : null);
  const provisionalStart = to ?? (hover && compareDay(hover, from) < 0 ? hover : null);

  const lo = provisionalStart && compareDay(provisionalStart, from) < 0 ? provisionalStart : from;
  const hi = provisional ?? (provisionalStart && compareDay(provisionalStart, from) < 0 ? from : null);

  const isStart = isSameDay(day, lo);
  const isEnd = !!hi && isSameDay(day, hi);
  const inRange = !!hi && compareDay(day, lo) >= 0 && compareDay(day, hi) <= 0;

  return { inRange, isStart, isEnd, preview: inRange && !to };
}
