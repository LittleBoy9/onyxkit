"use client";
import * as React from 'react';
import {
  calendarStyles,
  calendarNavButtonStyles,
  calendarDayStyles,
  dayHeaderBase,
  gridBase,
  headerBase,
  titleBase,
} from './Calendar.styles';

const DAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

function getDaysInMonth(year: number, month: number): number {
  return new Date(year, month + 1, 0).getDate();
}

function getFirstDayOfMonth(year: number, month: number): number {
  return new Date(year, month, 1).getDay();
}

function isSameDay(a: Date, b: Date): boolean {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

function isToday(date: Date): boolean {
  return isSameDay(date, new Date());
}

export interface CalendarProps {
  value?: Date;
  defaultValue?: Date;
  onValueChange?: (date: Date | undefined) => void;
  disabled?: boolean;
  disabledDates?: (date: Date) => boolean;
  className?: string;
}

export const Calendar = React.forwardRef<HTMLDivElement, CalendarProps>(
  (
    {
      value: controlledValue,
      defaultValue,
      onValueChange,
      disabled,
      disabledDates,
      className,
    },
    ref
  ) => {
    const isControlled = controlledValue !== undefined;
    const [internalValue, setInternalValue] = React.useState<Date | undefined>(defaultValue);
    const [viewDate, setViewDate] = React.useState<Date>(controlledValue || defaultValue || new Date());

    const selectedDate = isControlled ? controlledValue : internalValue;

    React.useEffect(() => {
      if (controlledValue) {
        setViewDate(controlledValue);
      }
    }, [controlledValue]);

    const year = viewDate.getFullYear();
    const month = viewDate.getMonth();

    const daysInMonth = getDaysInMonth(year, month);
    const firstDay = getFirstDayOfMonth(year, month);
    const daysInPrevMonth = getDaysInMonth(year, month - 1);

    const handleSelect = (day: number, isCurrentMonth: boolean) => {
      if (disabled) return;

      const date = new Date(year, month + (isCurrentMonth ? 0 : day > 15 ? -1 : 1), day);
      if (disabledDates?.(date)) return;

      if (!isControlled) {
        setInternalValue(date);
      }
      onValueChange?.(date);

      if (isCurrentMonth) {
        setViewDate(date);
      } else {
        setViewDate(new Date(year, month + (day > 15 ? -1 : 1), 1));
      }
    };

    const prevMonth = () => setViewDate(new Date(year, month - 1, 1));
    const nextMonth = () => setViewDate(new Date(year, month + 1, 1));

    const monthName = viewDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

    const weeks: { day: number; current: boolean; date: Date }[][] = [];
    let currentWeek: { day: number; current: boolean; date: Date }[] = [];

    // Previous month padding
    for (let i = firstDay - 1; i >= 0; i--) {
      const day = daysInPrevMonth - i;
      currentWeek.push({
        day,
        current: false,
        date: new Date(year, month - 1, day),
      });
    }

    // Current month
    for (let day = 1; day <= daysInMonth; day++) {
      currentWeek.push({
        day,
        current: true,
        date: new Date(year, month, day),
      });
      if (currentWeek.length === 7) {
        weeks.push(currentWeek);
        currentWeek = [];
      }
    }

    // Next month padding
    if (currentWeek.length > 0) {
      for (let day = 1; currentWeek.length < 7; day++) {
        currentWeek.push({
          day,
          current: false,
          date: new Date(year, month + 1, day),
        });
      }
      weeks.push(currentWeek);
    }

    return (
      <div ref={ref} className={calendarStyles(className)}>
        <div className={headerBase}>
          <button
            type="button"
            className={calendarNavButtonStyles()}
            onClick={prevMonth}
            aria-label="Previous month"
          >
            <svg width="15" height="15" viewBox="0 0 15 15" fill="none" className="h-4 w-4">
              <path d="M8.84182 3.13514C9.04327 3.32401 9.05353 3.64042 8.86465 3.84188L5.43521 7.49991L8.86465 11.1579C9.05353 11.3594 9.04327 11.6758 8.84182 11.8647C8.64036 12.0535 8.32394 12.0433 8.13508 11.8418L4.38508 7.84188C4.20488 7.64955 4.20488 7.35027 4.38508 7.15794L8.13508 3.15794C8.32394 2.95648 8.64036 2.94622 8.84182 3.13514Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" />
            </svg>
          </button>
          <span className={titleBase}>{monthName}</span>
          <button
            type="button"
            className={calendarNavButtonStyles()}
            onClick={nextMonth}
            aria-label="Next month"
          >
            <svg width="15" height="15" viewBox="0 0 15 15" fill="none" className="h-4 w-4">
              <path d="M6.1584 3.13514C5.95694 3.32401 5.94668 3.64042 6.13557 3.84188L9.56501 7.49991L6.13557 11.1579C5.94668 11.3594 5.95694 11.6758 6.1584 11.8647C6.35986 12.0535 6.67627 12.0433 6.86514 11.8418L10.6151 7.84188C10.7953 7.64955 10.7953 7.35027 10.6151 7.15794L6.86514 3.15794C6.67627 2.95648 6.35986 2.94622 6.1584 3.13514Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" />
            </svg>
          </button>
        </div>

        <table className={gridBase} role="grid">
          <thead>
            <tr>
              {DAYS.map((d) => (
                <th key={d} className={dayHeaderBase} scope="col" aria-label={d}>
                  {d}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {weeks.map((week, wi) => (
              <tr key={wi}>
                {week.map(({ day, current, date }, di) => {
                  const selected = selectedDate ? isSameDay(date, selectedDate) : false;
                  const dayDisabled = disabled || disabledDates?.(date) || false;
                  const today = isToday(date);

                  return (
                    <td key={di} className="text-center p-0">
                      <button
                        type="button"
                        role="gridcell"
                        aria-selected={selected}
                        disabled={dayDisabled}
                        className={calendarDayStyles({
                          selected,
                          disabled: dayDisabled,
                          outside: !current,
                          today,
                        })}
                        onClick={() => handleSelect(day, current)}
                      >
                        {day}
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
  }
);

Calendar.displayName = 'Calendar';
