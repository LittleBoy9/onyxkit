import { describe, it, expect } from 'vitest';
import {
  addMonths,
  compareDay,
  daysBetween,
  getISOWeek,
  getMonthGrid,
  getRangeInvalidReason,
  getRangePosition,
  isSameDay,
  nextRange,
  withTimeOf,
} from './useCalendar';

const d = (y: number, m: number, day: number) => new Date(y, m, day);

describe('date helpers', () => {
  it('adds months without rolling the day over', () => {
    // Naive setMonth on Jan 31 gives Mar 3 — the classic overflow bug.
    expect(addMonths(d(2024, 0, 31), 1)).toEqual(d(2024, 1, 29)); // leap year
    expect(addMonths(d(2023, 0, 31), 1)).toEqual(d(2023, 1, 28));
    expect(addMonths(d(2024, 2, 31), -1)).toEqual(d(2024, 1, 29));
  });

  it('compares by day, ignoring time', () => {
    expect(compareDay(new Date(2024, 0, 5, 23, 59), new Date(2024, 0, 5, 0, 1))).toBe(0);
    expect(compareDay(d(2024, 0, 4), d(2024, 0, 5))).toBeLessThan(0);
  });

  it('counts days inclusively', () => {
    expect(daysBetween(d(2024, 0, 1), d(2024, 0, 1))).toBe(1);
    expect(daysBetween(d(2024, 0, 1), d(2024, 0, 7))).toBe(7);
    // order should not matter
    expect(daysBetween(d(2024, 0, 7), d(2024, 0, 1))).toBe(7);
  });

  it('survives a DST boundary', () => {
    // US DST springs forward 2024-03-10; a naive ms/86400000 count drifts here.
    expect(daysBetween(d(2024, 2, 9), d(2024, 2, 11))).toBe(3);
  });

  it('computes ISO week numbers', () => {
    expect(getISOWeek(d(2024, 0, 1))).toBe(1);
    expect(getISOWeek(d(2023, 0, 1))).toBe(52); // belongs to 2022's last week
    expect(getISOWeek(d(2024, 11, 30))).toBe(1); // belongs to 2025's first week
  });

  it('copies time onto a day', () => {
    const result = withTimeOf(d(2024, 5, 1), new Date(2000, 0, 1, 14, 30));
    expect(result.getHours()).toBe(14);
    expect(result.getMinutes()).toBe(30);
    expect(isSameDay(result, d(2024, 5, 1))).toBe(true);
  });
});

describe('getMonthGrid', () => {
  it('always returns six rows of seven when fixedWeeks', () => {
    const grid = getMonthGrid(d(2024, 1, 1), 0, true);
    expect(grid).toHaveLength(6);
    for (const week of grid) expect(week).toHaveLength(7);
  });

  it('starts on the requested weekday', () => {
    expect(getMonthGrid(d(2024, 0, 1), 0, true)[0][0].getDay()).toBe(0); // Sunday
    expect(getMonthGrid(d(2024, 0, 1), 1, true)[0][0].getDay()).toBe(1); // Monday
  });

  it('covers every day of the month', () => {
    const grid = getMonthGrid(d(2024, 1, 1), 0, true).flat();
    const inFeb = grid.filter((x) => x.getMonth() === 1);
    expect(inFeb).toHaveLength(29); // 2024 is a leap year
  });

  it('trims to the needed rows when not fixed', () => {
    // Feb 2021 started on a Monday and has exactly 28 days.
    expect(getMonthGrid(d(2021, 1, 1), 1, false)).toHaveLength(4);
  });
});

describe('range selection', () => {
  const none = {};

  it('opens a range on the first pick', () => {
    const r = nextRange(undefined, d(2024, 0, 10), none);
    expect(r.range.from).toEqual(d(2024, 0, 10));
    expect(r.range.to).toBeUndefined();
    expect(r.committed).toBe(false);
  });

  it('closes it on the second', () => {
    const r = nextRange({ from: d(2024, 0, 10) }, d(2024, 0, 15), none);
    expect(r.range).toEqual({ from: d(2024, 0, 10), to: d(2024, 0, 15) });
    expect(r.committed).toBe(true);
  });

  it('swaps when the second pick is earlier', () => {
    const r = nextRange({ from: d(2024, 0, 15) }, d(2024, 0, 10), none);
    expect(r.range).toEqual({ from: d(2024, 0, 10), to: d(2024, 0, 15) });
  });

  it('starts over on the third', () => {
    const r = nextRange({ from: d(2024, 0, 10), to: d(2024, 0, 15) }, d(2024, 0, 20), none);
    expect(r.range).toEqual({ from: d(2024, 0, 20), to: undefined });
  });

  it('refuses a range shorter than minRangeDays and keeps the open range', () => {
    const open = { from: d(2024, 0, 10) };
    const r = nextRange(open, d(2024, 0, 11), { minRangeDays: 3 });
    expect(r.invalid).toBe('range-too-short');
    expect(r.committed).toBe(false);
    expect(r.range).toBe(open);
  });

  it('refuses a range longer than maxRangeDays', () => {
    const r = nextRange({ from: d(2024, 0, 1) }, d(2024, 0, 20), { maxRangeDays: 7 });
    expect(r.invalid).toBe('range-too-long');
  });

  it('only refuses ranges over disabled days when asked to', () => {
    const v = { disabledDates: (x: Date) => x.getDate() === 12 };
    expect(getRangeInvalidReason(d(2024, 0, 10), d(2024, 0, 15), v)).toBeNull();
    expect(
      getRangeInvalidReason(d(2024, 0, 10), d(2024, 0, 15), { ...v, blockRangeOverDisabled: true })
    ).toBe('range-contains-disabled');
  });
});

describe('getRangePosition', () => {
  const range = { from: d(2024, 0, 10), to: d(2024, 0, 14) };

  it('marks the endpoints and the interior', () => {
    expect(getRangePosition(d(2024, 0, 10), range, null).isStart).toBe(true);
    expect(getRangePosition(d(2024, 0, 14), range, null).isEnd).toBe(true);
    expect(getRangePosition(d(2024, 0, 12), range, null).inRange).toBe(true);
    expect(getRangePosition(d(2024, 0, 15), range, null).inRange).toBe(false);
  });

  it('previews the trail while a range is open', () => {
    const open = { from: d(2024, 0, 10) };
    const mid = getRangePosition(d(2024, 0, 12), open, d(2024, 0, 14));
    expect(mid.inRange).toBe(true);
    expect(mid.preview).toBe(true);
  });

  it('previews backwards when hovering before the anchor', () => {
    const open = { from: d(2024, 0, 10) };
    const mid = getRangePosition(d(2024, 0, 8), open, d(2024, 0, 6));
    expect(mid.inRange).toBe(true);
  });

  it('does not preview once the range is closed', () => {
    expect(getRangePosition(d(2024, 0, 12), range, d(2024, 0, 20)).preview).toBe(false);
  });
});
