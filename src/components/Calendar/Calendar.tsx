'use client';
import * as React from 'react';
import {
  calendarStyles,
  calendarNavButtonStyles,
  calendarDayStyles,
  monthsBase,
  monthBase,
  weekdayBase,
  weekNumberBase,
  gridBase,
  headerBase,
  titleBase,
  dayCellBase,
  rangeFillBase,
  rangeFillPreviewBase,
  rangeStartBase,
  rangeEndBase,
  timeRowBase,
  timeLabelBase,
  timeInputBase,
  footerBase,
  errorBase,
} from './Calendar.styles';
import {
  addDays,
  addMonths,
  compareDay,
  getDayInvalidReason,
  getISOWeek,
  getMonthGrid,
  getRangePosition,
  isDayDisabled,
  isSameDay,
  isSameMonth,
  isToday,
  nextRange,
  startOfMonth,
  useVisibleMonth,
  withTimeOf,
  type CalendarInvalidReason,
  type CalendarMode,
  type CalendarValidation,
  type DateRange,
} from './useCalendar';
import { cn } from '../../utils/cn';
import type { SlotClassNames } from '../../utils/slots';

export type {
  CalendarMode,
  DateRange,
  CalendarInvalidReason,
  CalendarValidation,
} from './useCalendar';

export type CalendarSlot =
  | 'base'
  | 'months'
  | 'month'
  | 'header'
  | 'nav'
  | 'title'
  | 'grid'
  | 'weekday'
  | 'weekNumber'
  | 'day'
  | 'time'
  | 'footer'
  | 'error';

export interface CalendarProps
  // `onInvalid` shadows the DOM form event of the same name.
    extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onSelect' | 'defaultValue' | 'onInvalid'>,
    CalendarValidation {
  /** `single` picks one day, `range` a start and end, `multiple` any number. */
  mode?: CalendarMode;

  /* single */
  value?: Date;
  defaultValue?: Date;
  onValueChange?: (date: Date | undefined) => void;

  /* range */
  range?: DateRange;
  defaultRange?: DateRange;
  onRangeChange?: (range: DateRange) => void;

  /* multiple */
  dates?: Date[];
  defaultDates?: Date[];
  onDatesChange?: (dates: Date[]) => void;

  /* visible month */
  month?: Date;
  defaultMonth?: Date;
  onMonthChange?: (month: Date) => void;
  numberOfMonths?: number;

  /* presentation */
  weekStartsOn?: 0 | 1 | 2 | 3 | 4 | 5 | 6;
  locale?: string;
  showWeekNumbers?: boolean;
  showOutsideDays?: boolean;
  /** Always render six week rows so the height never jumps between months. */
  fixedWeeks?: boolean;

  /* time */
  withTime?: boolean;
  /** Minute granularity of the time inputs. */
  timeStep?: number;

  /** Called when a pick is refused, with the reason. */
  onInvalid?: (reason: CalendarInvalidReason, date: Date) => void;
  /** Message shown under the grid. Overrides the built-in validation message. */
  error?: string;
  disabled?: boolean;
  footer?: React.ReactNode;
  classNames?: SlotClassNames<CalendarSlot>;
}

const Chevron = ({ dir }: { dir: 'left' | 'right' }) => (
  <svg viewBox="0 0 15 15" fill="none" className="h-4 w-4" aria-hidden="true">
    <path
      d={dir === 'left' ? 'M9 3 5 7.5 9 12' : 'M6 3l4 4.5L6 12'}
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const REASON_TEXT: Record<CalendarInvalidReason, string> = {
  disabled: 'That date is unavailable.',
  'before-min': 'That date is before the earliest allowed.',
  'after-max': 'That date is after the latest allowed.',
  'range-too-short': 'That range is too short.',
  'range-too-long': 'That range is too long.',
  'range-contains-disabled': 'That range includes an unavailable date.',
};

const toTimeValue = (d?: Date) =>
  d ? `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}` : '';

export const Calendar = React.forwardRef<HTMLDivElement, CalendarProps>(
  (
    {
      mode = 'single',
      value: controlledValue,
      defaultValue,
      onValueChange,
      range: controlledRange,
      defaultRange,
      onRangeChange,
      dates: controlledDates,
      defaultDates,
      onDatesChange,
      month,
      defaultMonth,
      onMonthChange,
      numberOfMonths = 1,
      weekStartsOn = 0,
      locale,
      showWeekNumbers = false,
      showOutsideDays = true,
      fixedWeeks = true,
      withTime = false,
      timeStep = 60,
      minDate,
      maxDate,
      disabledDates,
      minRangeDays,
      maxRangeDays,
      blockRangeOverDisabled,
      onInvalid,
      error,
      disabled,
      footer,
      className,
      classNames,
      ...props
    },
    ref
  ) => {
    const validation: CalendarValidation = React.useMemo(
      () => ({ minDate, maxDate, disabledDates, minRangeDays, maxRangeDays, blockRangeOverDisabled }),
      [minDate, maxDate, disabledDates, minRangeDays, maxRangeDays, blockRangeOverDisabled]
    );

    /* ── selection state ── */
    const singleControlled = controlledValue !== undefined;
    const [singleInternal, setSingleInternal] = React.useState(defaultValue);
    const single = singleControlled ? controlledValue : singleInternal;

    const rangeControlled = controlledRange !== undefined;
    const [rangeInternal, setRangeInternal] = React.useState<DateRange>(defaultRange ?? {});
    const rangeValue = rangeControlled ? controlledRange : rangeInternal;

    const datesControlled = controlledDates !== undefined;
    const [datesInternal, setDatesInternal] = React.useState<Date[]>(defaultDates ?? []);
    const dates = datesControlled ? controlledDates : datesInternal;

    const [hover, setHover] = React.useState<Date | null>(null);
    const [invalid, setInvalid] = React.useState<CalendarInvalidReason | null>(null);

    const anchor =
      mode === 'range' ? rangeValue?.from : mode === 'multiple' ? dates[0] : single;

    const [visibleMonth, setVisibleMonth] = useVisibleMonth(
      month,
      defaultMonth,
      onMonthChange,
      anchor ?? new Date()
    );

    /* ── keyboard focus (roving tabindex over the grid) ── */
    const [focusedDate, setFocusedDate] = React.useState<Date>(
      () => anchor ?? startOfMonth(visibleMonth)
    );
    const gridsRef = React.useRef<HTMLDivElement>(null);
    const shouldFocusRef = React.useRef(false);

    React.useEffect(() => {
      if (!shouldFocusRef.current) return;
      shouldFocusRef.current = false;
      gridsRef.current
        ?.querySelector<HTMLElement>('[data-focused="true"]')
        ?.focus?.();
    }, [focusedDate]);

    const moveFocus = (next: Date) => {
      shouldFocusRef.current = true;
      setFocusedDate(next);
      // Page the view when focus leaves the months on screen.
      const lastVisible = addMonths(visibleMonth, numberOfMonths - 1);
      if (compareDay(next, startOfMonth(visibleMonth)) < 0) setVisibleMonth(next);
      else if (!isSameMonth(next, lastVisible) && compareDay(next, startOfMonth(lastVisible)) > 0)
        setVisibleMonth(addMonths(next, -(numberOfMonths - 1)));
    };

    /* ── committing a pick ── */
    const reject = (reason: CalendarInvalidReason, day: Date) => {
      setInvalid(reason);
      onInvalid?.(reason, day);
    };

    const select = (day: Date) => {
      if (disabled) return;

      const dayReason = getDayInvalidReason(day, validation);
      if (dayReason) return reject(dayReason, day);

      setInvalid(null);

      if (mode === 'single') {
        const next = withTimeOf(day, single);
        if (!singleControlled) setSingleInternal(next);
        onValueChange?.(next);
        return;
      }

      if (mode === 'multiple') {
        const exists = dates.some((d) => isSameDay(d, day));
        const next = exists
          ? dates.filter((d) => !isSameDay(d, day))
          : [...dates, day].sort((a, b) => compareDay(a, b));
        if (!datesControlled) setDatesInternal(next);
        onDatesChange?.(next);
        return;
      }

      const result = nextRange(rangeValue, day, validation);
      if (result.invalid) return reject(result.invalid, day);

      // Carry any times already chosen onto the new endpoints.
      const next: DateRange = {
        from: result.range.from ? withTimeOf(result.range.from, rangeValue?.from) : undefined,
        to: result.range.to ? withTimeOf(result.range.to, rangeValue?.to) : undefined,
      };
      if (!rangeControlled) setRangeInternal(next);
      onRangeChange?.(next);
    };

    const onDayKeyDown = (e: React.KeyboardEvent, day: Date) => {
      const jump: Record<string, number> = {
        ArrowLeft: -1,
        ArrowRight: 1,
        ArrowUp: -7,
        ArrowDown: 7,
      };
      if (e.key in jump) {
        e.preventDefault();
        return moveFocus(addDays(day, jump[e.key]));
      }
      switch (e.key) {
        case 'Home':
          e.preventDefault();
          return moveFocus(addDays(day, -((day.getDay() - weekStartsOn + 7) % 7)));
        case 'End':
          e.preventDefault();
          return moveFocus(addDays(day, 6 - ((day.getDay() - weekStartsOn + 7) % 7)));
        case 'PageUp':
          e.preventDefault();
          return moveFocus(addMonths(day, e.shiftKey ? -12 : -1));
        case 'PageDown':
          e.preventDefault();
          return moveFocus(addMonths(day, e.shiftKey ? 12 : 1));
        case 'Enter':
        case ' ':
          e.preventDefault();
          return select(day);
      }
    };

    /* ── time ── */
    const applyTime = (which: 'single' | 'from' | 'to', raw: string) => {
      const [h, m] = raw.split(':').map(Number);
      if (Number.isNaN(h) || Number.isNaN(m)) return;
      const stamp = new Date(2000, 0, 1, h, m);

      if (which === 'single') {
        if (!single) return;
        const next = withTimeOf(single, stamp);
        if (!singleControlled) setSingleInternal(next);
        onValueChange?.(next);
        return;
      }
      const base = rangeValue?.[which];
      if (!base) return;
      const next = { ...rangeValue, [which]: withTimeOf(base, stamp) };
      if (!rangeControlled) setRangeInternal(next);
      onRangeChange?.(next);
    };

    /* ── labels ── */
    const weekdayFmt = React.useMemo(
      () => new Intl.DateTimeFormat(locale, { weekday: 'short' }),
      [locale]
    );
    const titleFmt = React.useMemo(
      () => new Intl.DateTimeFormat(locale, { month: 'long', year: 'numeric' }),
      [locale]
    );
    const dayLabelFmt = React.useMemo(
      () => new Intl.DateTimeFormat(locale, { dateStyle: 'full' }),
      [locale]
    );

    const weekdayNames = React.useMemo(
      () =>
        Array.from({ length: 7 }, (_, i) =>
          weekdayFmt.format(new Date(2021, 7, 1 + ((i + weekStartsOn) % 7)))
        ),
      [weekdayFmt, weekStartsOn]
    );

    const isSelected = (day: Date) =>
      mode === 'single'
        ? isSameDay(day, single)
        : mode === 'multiple'
          ? dates.some((d) => isSameDay(d, day))
          : false;

    const prevDisabled =
      !!minDate && compareDay(addMonths(visibleMonth, -1), startOfMonth(minDate)) < 0;
    const nextDisabled =
      !!maxDate &&
      compareDay(addMonths(visibleMonth, numberOfMonths), startOfMonth(maxDate)) > 0;

    const message = error ?? (invalid ? REASON_TEXT[invalid] : null);

    return (
      <div
        ref={ref}
        data-slot="base"
        data-mode={mode}
        aria-disabled={disabled || undefined}
        className={cn(calendarStyles(), classNames?.base, className)}
        {...props}
      >
        <div ref={gridsRef} data-slot="months" className={cn(monthsBase, classNames?.months)}>
          {Array.from({ length: numberOfMonths }, (_, offset) => {
            const displayed = addMonths(visibleMonth, offset);
            const weeks = getMonthGrid(displayed, weekStartsOn, fixedWeeks);

            return (
              <div
                key={offset}
                data-slot="month"
                className={cn(monthBase, classNames?.month)}
              >
                <div data-slot="header" className={cn(headerBase, classNames?.header)}>
                  {offset === 0 ? (
                    <button
                      type="button"
                      data-slot="nav"
                      aria-label="Previous month"
                      disabled={disabled || prevDisabled}
                      onClick={() => setVisibleMonth(addMonths(visibleMonth, -1))}
                      className={cn(calendarNavButtonStyles(), classNames?.nav)}
                    >
                      <Chevron dir="left" />
                    </button>
                  ) : (
                    <span className="h-7 w-7" />
                  )}

                  <div
                    data-slot="title"
                    aria-live="polite"
                    className={cn(titleBase, classNames?.title)}
                  >
                    {titleFmt.format(displayed)}
                  </div>

                  {offset === numberOfMonths - 1 ? (
                    <button
                      type="button"
                      data-slot="nav"
                      aria-label="Next month"
                      disabled={disabled || nextDisabled}
                      onClick={() => setVisibleMonth(addMonths(visibleMonth, 1))}
                      className={cn(calendarNavButtonStyles(), classNames?.nav)}
                    >
                      <Chevron dir="right" />
                    </button>
                  ) : (
                    <span className="h-7 w-7" />
                  )}
                </div>

                <table
                  role="grid"
                  data-slot="grid"
                  className={cn(gridBase, classNames?.grid)}
                >
                  <thead>
                    <tr>
                      {showWeekNumbers && <th className={weekNumberBase} aria-label="Week" />}
                      {weekdayNames.map((name) => (
                        <th
                          key={name}
                          scope="col"
                          abbr={name}
                          data-slot="weekday"
                          className={cn(weekdayBase, classNames?.weekday)}
                        >
                          {name.slice(0, 2)}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody onPointerLeave={() => setHover(null)}>
                    {weeks.map((week) => (
                      <tr key={week[0].toISOString()}>
                        {showWeekNumbers && (
                          <td
                            data-slot="weekNumber"
                            className={cn(weekNumberBase, classNames?.weekNumber)}
                          >
                            {getISOWeek(week[0])}
                          </td>
                        )}
                        {week.map((day) => {
                          const outside = !isSameMonth(day, displayed);
                          if (outside && !showOutsideDays) {
                            return <td key={day.toISOString()} className={dayCellBase} />;
                          }

                          const dayDisabled = disabled || isDayDisabled(day, validation);
                          const selected = isSelected(day);
                          const pos =
                            mode === 'range'
                              ? getRangePosition(day, rangeValue, hover)
                              : { inRange: false, isStart: false, isEnd: false, preview: false };
                          const isEndpoint = pos.isStart || pos.isEnd;
                          const focused = isSameDay(day, focusedDate);

                          return (
                            <td
                              key={day.toISOString()}
                              className={cn(
                                dayCellBase,
                                pos.inRange && (pos.preview ? rangeFillPreviewBase : rangeFillBase),
                                pos.isStart && rangeStartBase,
                                pos.isEnd && rangeEndBase
                              )}
                            >
                              <button
                                type="button"
                                data-slot="day"
                                data-focused={focused}
                                data-selected={selected || isEndpoint}
                                data-today={isToday(day) || undefined}
                                data-outside={outside || undefined}
                                data-in-range={pos.inRange || undefined}
                                tabIndex={focused ? 0 : -1}
                                disabled={dayDisabled}
                                aria-label={dayLabelFmt.format(day)}
                                aria-selected={selected || isEndpoint}
                                aria-current={isToday(day) ? 'date' : undefined}
                                onClick={() => select(day)}
                                onPointerEnter={() => mode === 'range' && setHover(day)}
                                onKeyDown={(e) => onDayKeyDown(e, day)}
                                onFocus={() => setFocusedDate(day)}
                                className={cn(
                                  calendarDayStyles({
                                    selected,
                                    disabled: dayDisabled,
                                    outside,
                                    today: isToday(day),
                                    inRange: pos.inRange,
                                    rangeEnd: isEndpoint,
                                  }),
                                  classNames?.day
                                )}
                              >
                                {day.getDate()}
                              </button>
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          })}
        </div>

        {withTime && mode !== 'multiple' && (
          <div data-slot="time" className={cn(timeRowBase, classNames?.time)}>
            {mode === 'single' ? (
              <>
                <label htmlFor="onyx-cal-time" className={timeLabelBase}>
                  Time
                </label>
                <input
                  id="onyx-cal-time"
                  type="time"
                  step={timeStep * 60}
                  disabled={disabled || !single}
                  value={toTimeValue(single)}
                  onChange={(e) => applyTime('single', e.target.value)}
                  className={timeInputBase}
                />
              </>
            ) : (
              <>
                <input
                  type="time"
                  aria-label="Start time"
                  step={timeStep * 60}
                  disabled={disabled || !rangeValue?.from}
                  value={toTimeValue(rangeValue?.from)}
                  onChange={(e) => applyTime('from', e.target.value)}
                  className={timeInputBase}
                />
                <span className="text-onyx-text-muted">–</span>
                <input
                  type="time"
                  aria-label="End time"
                  step={timeStep * 60}
                  disabled={disabled || !rangeValue?.to}
                  value={toTimeValue(rangeValue?.to)}
                  onChange={(e) => applyTime('to', e.target.value)}
                  className={timeInputBase}
                />
              </>
            )}
          </div>
        )}

        {message && (
          <p role="alert" data-slot="error" className={cn(errorBase, classNames?.error)}>
            {message}
          </p>
        )}

        {footer && (
          <div data-slot="footer" className={cn(footerBase, classNames?.footer)}>
            {footer}
          </div>
        )}
      </div>
    );
  }
);

Calendar.displayName = 'Calendar';
