import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent, within } from '@testing-library/react';
import * as React from 'react';
import { Calendar } from './Calendar';

// A fixed month keeps these deterministic regardless of when they run.
const JAN_2024 = new Date(2024, 0, 1);

/*
 * Day labels and the month heading are Intl-formatted in the ambient locale, so
 * build the expected strings the same way the component does. Hardcoding the US
 * format made this file pass only where Node resolves to en-US: on an en-GB or
 * en-IN machine every lookup missed, because the label reads
 * "Monday, 15 January 2024". The format itself is pinned deliberately, once, in
 * 'labels days and the heading in the requested locale'.
 */
const fullDate = (d: Date) =>
  new Intl.DateTimeFormat(undefined, { dateStyle: 'full' }).format(d);
const monthYear = (d: Date) =>
  new Intl.DateTimeFormat(undefined, { month: 'long', year: 'numeric' }).format(d);

const day = (n: number) => screen.getByRole('button', { name: fullDate(new Date(2024, 0, n)) });

describe('Calendar', () => {
  it('renders the month it is told to show', () => {
    render(<Calendar defaultMonth={JAN_2024} />);
    expect(screen.getByText(monthYear(JAN_2024))).toBeInTheDocument();
  });

  it('labels days and the heading in the requested locale', () => {
    render(<Calendar defaultMonth={JAN_2024} locale="en-US" />);
    expect(screen.getByRole('button', { name: 'Monday, January 15, 2024' })).toBeInTheDocument();
    expect(screen.getByText('January 2024')).toBeInTheDocument();
  });

  it('renders a fixed six-week grid so the height never jumps', () => {
    const { container } = render(<Calendar defaultMonth={JAN_2024} />);
    expect(container.querySelectorAll('tbody tr')).toHaveLength(6);
  });

  it('selects a single date', () => {
    const onValueChange = vi.fn();
    render(<Calendar defaultMonth={JAN_2024} onValueChange={onValueChange} />);
    fireEvent.click(day(15));

    expect(onValueChange).toHaveBeenCalledTimes(1);
    expect(onValueChange).toHaveBeenCalledWith(new Date(2024, 0, 15));
    expect(day(15)).toHaveAttribute('aria-selected', 'true');
  });

  it('navigates months', () => {
    render(<Calendar defaultMonth={JAN_2024} />);
    fireEvent.click(screen.getByLabelText('Next month'));
    expect(screen.getByText(monthYear(new Date(2024, 1, 1)))).toBeInTheDocument();

    fireEvent.click(screen.getByLabelText('Previous month'));
    fireEvent.click(screen.getByLabelText('Previous month'));
    expect(screen.getByText(monthYear(new Date(2023, 11, 1)))).toBeInTheDocument();
  });

  /* ── range ── */

  it('builds a range from two clicks', () => {
    const onRangeChange = vi.fn();
    render(<Calendar mode="range" defaultMonth={JAN_2024} onRangeChange={onRangeChange} />);

    fireEvent.click(day(10));
    expect(onRangeChange).toHaveBeenLastCalledWith({ from: new Date(2024, 0, 10), to: undefined });

    fireEvent.click(day(14));
    expect(onRangeChange).toHaveBeenLastCalledWith({
      from: new Date(2024, 0, 10),
      to: new Date(2024, 0, 14),
    });
  });

  it('swaps the ends when the second click is earlier', () => {
    const onRangeChange = vi.fn();
    render(<Calendar mode="range" defaultMonth={JAN_2024} onRangeChange={onRangeChange} />);
    fireEvent.click(day(20));
    fireEvent.click(day(12));

    expect(onRangeChange).toHaveBeenLastCalledWith({
      from: new Date(2024, 0, 12),
      to: new Date(2024, 0, 20),
    });
  });

  it('marks interior days as in-range', () => {
    render(
      <Calendar
        mode="range"
        defaultMonth={JAN_2024}
        defaultRange={{ from: new Date(2024, 0, 10), to: new Date(2024, 0, 14) }}
      />
    );
    expect(day(12)).toHaveAttribute('data-in-range', 'true');
    expect(day(10)).toHaveAttribute('aria-selected', 'true');
    expect(day(14)).toHaveAttribute('aria-selected', 'true');
    expect(day(16)).not.toHaveAttribute('data-in-range');
  });

  /* ── validation ── */

  it('disables days outside min/max', () => {
    render(
      <Calendar
        defaultMonth={JAN_2024}
        minDate={new Date(2024, 0, 10)}
        maxDate={new Date(2024, 0, 20)}
      />
    );
    expect(day(9)).toBeDisabled();
    expect(day(10)).toBeEnabled();
    expect(day(20)).toBeEnabled();
    expect(day(21)).toBeDisabled();
  });

  it('disables days rejected by disabledDates', () => {
    render(<Calendar defaultMonth={JAN_2024} disabledDates={(d) => d.getDay() === 0} />);
    expect(day(7)).toBeDisabled(); // a Sunday
    expect(day(8)).toBeEnabled();
  });

  it('does not select a disabled day', () => {
    const onValueChange = vi.fn();
    render(
      <Calendar
        defaultMonth={JAN_2024}
        minDate={new Date(2024, 0, 10)}
        onValueChange={onValueChange}
      />
    );
    fireEvent.click(day(5));
    expect(onValueChange).not.toHaveBeenCalled();
  });

  it('refuses a range that breaks maxRangeDays and reports why', () => {
    const onRangeChange = vi.fn();
    const onInvalid = vi.fn();
    render(
      <Calendar
        mode="range"
        defaultMonth={JAN_2024}
        maxRangeDays={5}
        onRangeChange={onRangeChange}
        onInvalid={onInvalid}
      />
    );
    fireEvent.click(day(1));
    onRangeChange.mockClear();
    fireEvent.click(day(20));

    expect(onRangeChange).not.toHaveBeenCalled();
    expect(onInvalid).toHaveBeenCalledWith('range-too-long', expect.any(Date));
    expect(screen.getByRole('alert')).toHaveTextContent(/too long/i);
  });

  it('keeps the open range after a refusal so another end can be picked', () => {
    const onRangeChange = vi.fn();
    render(
      <Calendar mode="range" defaultMonth={JAN_2024} maxRangeDays={5} onRangeChange={onRangeChange} />
    );
    fireEvent.click(day(1));
    fireEvent.click(day(20)); // refused
    fireEvent.click(day(4)); // still closing the range opened on the 1st

    expect(onRangeChange).toHaveBeenLastCalledWith({
      from: new Date(2024, 0, 1),
      to: new Date(2024, 0, 4),
    });
  });

  it('stops month nav at min/max', () => {
    render(<Calendar defaultMonth={JAN_2024} minDate={JAN_2024} maxDate={new Date(2024, 0, 31)} />);
    expect(screen.getByLabelText('Previous month')).toBeDisabled();
    expect(screen.getByLabelText('Next month')).toBeDisabled();
  });

  it('prefers an explicit error over the built-in message', () => {
    render(<Calendar defaultMonth={JAN_2024} error="Pick a weekday" />);
    expect(screen.getByRole('alert')).toHaveTextContent('Pick a weekday');
  });

  /* ── multiple ── */

  it('toggles dates in multiple mode', () => {
    const onDatesChange = vi.fn();
    render(<Calendar mode="multiple" defaultMonth={JAN_2024} onDatesChange={onDatesChange} />);

    fireEvent.click(day(5));
    fireEvent.click(day(9));
    expect(onDatesChange).toHaveBeenLastCalledWith([new Date(2024, 0, 5), new Date(2024, 0, 9)]);

    fireEvent.click(day(5));
    expect(onDatesChange).toHaveBeenLastCalledWith([new Date(2024, 0, 9)]);
  });

  /* ── time ── */

  it('shows a time input only when asked, and applies it to the date', () => {
    let applied: Date | undefined;
    const onValueChange = vi.fn((d?: Date) => { applied = d; });
    const { rerender } = render(<Calendar defaultMonth={JAN_2024} />);
    expect(screen.queryByLabelText('Time')).not.toBeInTheDocument();

    rerender(
      <Calendar
        defaultMonth={JAN_2024}
        withTime
        value={new Date(2024, 0, 15)}
        onValueChange={onValueChange}
      />
    );
    const input = screen.getByLabelText('Time');
    fireEvent.change(input, { target: { value: '14:30' } });

    expect(applied?.getHours()).toBe(14);
    expect(applied?.getMinutes()).toBe(30);
    expect(applied?.getDate()).toBe(15);
  });

  it('gives a range two time inputs', () => {
    render(
      <Calendar
        mode="range"
        withTime
        defaultMonth={JAN_2024}
        defaultRange={{ from: new Date(2024, 0, 10), to: new Date(2024, 0, 14) }}
      />
    );
    expect(screen.getByLabelText('Start time')).toBeEnabled();
    expect(screen.getByLabelText('End time')).toBeEnabled();
  });

  it('keeps the chosen time when a new day is picked', () => {
    let applied: Date | undefined;
    const onValueChange = vi.fn((d?: Date) => { applied = d; });
    render(
      <Calendar
        defaultMonth={JAN_2024}
        withTime
        value={new Date(2024, 0, 15, 9, 45)}
        onValueChange={onValueChange}
      />
    );
    fireEvent.click(day(20));

    expect(applied?.getHours()).toBe(9);
    expect(applied?.getMinutes()).toBe(45);
  });

  /* ── presentation & control ── */

  it('renders several months side by side', () => {
    render(<Calendar defaultMonth={JAN_2024} numberOfMonths={2} />);
    expect(screen.getByText(monthYear(JAN_2024))).toBeInTheDocument();
    expect(screen.getByText(monthYear(new Date(2024, 1, 1)))).toBeInTheDocument();
  });

  it('shows week numbers on request', () => {
    const { container } = render(<Calendar defaultMonth={JAN_2024} showWeekNumbers />);
    expect(container.querySelectorAll('[data-slot="weekNumber"]').length).toBeGreaterThan(0);
  });

  it('honours weekStartsOn', () => {
    const { container, rerender } = render(<Calendar defaultMonth={JAN_2024} weekStartsOn={0} />);
    const first = () => within(container.querySelector('thead')!).getAllByRole('columnheader')[0];
    expect(first()).toHaveTextContent(/Su/i);

    rerender(<Calendar defaultMonth={JAN_2024} weekStartsOn={1} />);
    expect(first()).toHaveTextContent(/Mo/i);
  });

  it('hides outside days on request', () => {
    render(<Calendar defaultMonth={JAN_2024} showOutsideDays={false} />);
    // Dec 31 2023 leads the grid; with outside days off it should be gone.
    expect(screen.queryByRole('button', { name: fullDate(new Date(2023, 11, 31)) })).not.toBeInTheDocument();
  });

  it('treats the visible month as controlled', () => {
    const onMonthChange = vi.fn();
    render(<Calendar month={JAN_2024} onMonthChange={onMonthChange} />);
    fireEvent.click(screen.getByLabelText('Next month'));

    expect(onMonthChange).toHaveBeenCalledWith(new Date(2024, 1, 1));
    expect(screen.getByText(monthYear(JAN_2024))).toBeInTheDocument(); // did not move itself
  });

  it('does not move a controlled value on its own', () => {
    const onValueChange = vi.fn();
    render(
      <Calendar defaultMonth={JAN_2024} value={new Date(2024, 0, 5)} onValueChange={onValueChange} />
    );
    fireEvent.click(day(20));

    expect(onValueChange).toHaveBeenCalled();
    expect(day(5)).toHaveAttribute('aria-selected', 'true');
    expect(day(20)).toHaveAttribute('aria-selected', 'false');
  });

  /* ── keyboard ── */

  it('moves focus with the arrow keys', () => {
    render(<Calendar defaultMonth={JAN_2024} defaultValue={new Date(2024, 0, 15)} />);
    const start = day(15);
    start.focus();

    fireEvent.keyDown(start, { key: 'ArrowRight' });
    expect(day(16)).toHaveAttribute('data-focused', 'true');

    fireEvent.keyDown(day(16), { key: 'ArrowDown' });
    expect(day(23)).toHaveAttribute('data-focused', 'true');
  });

  it('pages the month when focus leaves it', () => {
    render(<Calendar defaultMonth={JAN_2024} defaultValue={new Date(2024, 0, 15)} />);
    const start = day(15);
    start.focus();
    fireEvent.keyDown(start, { key: 'PageDown' });
    expect(screen.getByText(monthYear(new Date(2024, 1, 1)))).toBeInTheDocument();
  });

  it('selects with Enter', () => {
    let applied: Date | undefined;
    const onValueChange = vi.fn((d?: Date) => { applied = d; });
    render(
      <Calendar defaultMonth={JAN_2024} defaultValue={new Date(2024, 0, 15)} onValueChange={onValueChange} />
    );
    const start = day(15);
    start.focus();
    fireEvent.keyDown(start, { key: 'ArrowRight' });
    fireEvent.keyDown(day(16), { key: 'Enter' });

    expect(applied).toEqual(new Date(2024, 0, 16));
  });

  it('keeps exactly one day tabbable', () => {
    const { container } = render(<Calendar defaultMonth={JAN_2024} defaultValue={new Date(2024, 0, 15)} />);
    const tabbable = [...container.querySelectorAll('[data-slot="day"]')].filter(
      (b) => b.getAttribute('tabindex') === '0'
    );
    expect(tabbable).toHaveLength(1);
  });

  /* ── misc ── */

  it('marks today', () => {
    render(<Calendar />);
    expect(document.querySelector('[data-today="true"]')).toBeInTheDocument();
  });

  it('renders a footer', () => {
    render(<Calendar defaultMonth={JAN_2024} footer={<button>Clear</button>} />);
    expect(screen.getByRole('button', { name: 'Clear' })).toBeInTheDocument();
  });

  it('disables every day when disabled', () => {
    const onValueChange = vi.fn();
    render(<Calendar defaultMonth={JAN_2024} disabled onValueChange={onValueChange} />);
    expect(day(15)).toBeDisabled();
    fireEvent.click(day(15));
    expect(onValueChange).not.toHaveBeenCalled();
  });

  it('forwards its ref and merges className', () => {
    const ref = React.createRef<HTMLDivElement>();
    render(<Calendar defaultMonth={JAN_2024} ref={ref} className="custom-x" />);
    expect(ref.current).toBeInstanceOf(HTMLDivElement);
    expect(ref.current).toHaveClass('custom-x');
  });
});
