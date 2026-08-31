import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { DatePicker } from './DatePicker';

const JAN_15 = new Date(2024, 0, 15);

const setup = (props: Record<string, unknown> = {}) => {
  const onValueChange = vi.fn();
  const utils = render(<DatePicker onValueChange={onValueChange} {...props} />);
  return { ...utils, onValueChange };
};

const trigger = () => screen.getAllByRole('button')[0];

// The calendar labels its days with Intl in the ambient locale — see the note in
// Calendar.test.tsx. Build the expected name instead of hardcoding a US format.
const dayName = (n: number) =>
  new Intl.DateTimeFormat(undefined, { dateStyle: 'full' }).format(new Date(2024, 0, n));

describe('DatePicker', () => {
  it('shows the placeholder until a date is chosen', () => {
    setup({ placeholder: 'Pick a date' });
    expect(trigger()).toHaveTextContent('Pick a date');
  });

  it('shows the chosen date', () => {
    setup({ value: JAN_15 });
    expect(trigger().textContent).toMatch(/2024/);
  });

  it('opens the calendar on click', () => {
    setup({ defaultValue: JAN_15 });
    expect(screen.queryByRole('grid')).not.toBeInTheDocument();
    fireEvent.click(trigger());
    expect(screen.getByRole('grid')).toBeInTheDocument();
  });

  it('reports the day that is picked and closes', () => {
    const { onValueChange } = setup({ defaultValue: JAN_15 });
    fireEvent.click(trigger());
    fireEvent.click(screen.getByRole('button', { name: dayName(20) }));

    expect(onValueChange).toHaveBeenCalledTimes(1);
    expect(onValueChange.mock.calls[0][0]).toEqual(new Date(2024, 0, 20));
    expect(screen.queryByRole('grid')).not.toBeInTheDocument();
  });

  it('passes disabledDates through to the calendar', () => {
    setup({ defaultValue: JAN_15, disabledDates: (d: Date) => d.getDay() === 0 });
    fireEvent.click(trigger());
    expect(screen.getByRole('button', { name: dayName(21) })).toBeDisabled(); // a Sunday
  });

  it('does not open when disabled', () => {
    setup({ disabled: true });
    expect(trigger()).toBeDisabled();
    fireEvent.click(trigger());
    expect(screen.queryByRole('grid')).not.toBeInTheDocument();
  });

  it('honours a controlled value', () => {
    const { onValueChange } = setup({ value: JAN_15 });
    fireEvent.click(trigger());
    fireEvent.click(screen.getByRole('button', { name: dayName(20) }));
    expect(onValueChange).toHaveBeenCalled();
    // reopening still shows the controlled date
    fireEvent.click(trigger());
    expect(screen.getByRole('button', { name: dayName(15) })).toHaveAttribute('aria-selected', 'true');
  });

  it('closes on an outside click', () => {
    setup({ defaultValue: JAN_15 });
    fireEvent.click(trigger());
    fireEvent.mouseDown(document.body);
    expect(screen.queryByRole('grid')).not.toBeInTheDocument();
  });
});
