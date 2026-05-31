import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Switch } from './Switch';

describe('Switch', () => {
  it('renders as a switch', () => {
    render(<Switch />);
    expect(screen.getByRole('switch')).toBeInTheDocument();
  });

  it('renders with label', () => {
    render(<Switch label="Enable feature" />);
    expect(screen.getByLabelText('Enable feature')).toBeInTheDocument();
  });

  it('calls onCheckedChange when toggled', () => {
    const handleChange = vi.fn();
    render(<Switch onCheckedChange={handleChange} />);
    fireEvent.click(screen.getByRole('switch'));
    expect(handleChange).toHaveBeenCalledWith(true);
  });

  it('supports controlled state', () => {
    const { rerender } = render(<Switch checked={false} readOnly />);
    expect(screen.getByRole('switch')).not.toBeChecked();

    rerender(<Switch checked={true} readOnly />);
    expect(screen.getByRole('switch')).toBeChecked();
  });

  it('forwards ref', () => {
    const ref = { current: null as HTMLInputElement | null };
    render(<Switch ref={ref} />);
    expect(ref.current).toBeInstanceOf(HTMLInputElement);
  });
});
