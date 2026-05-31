import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Rating } from './Rating';

describe('Rating', () => {
  it('renders stars', () => {
    render(<Rating max={5} />);
    expect(screen.getAllByRole('button')).toHaveLength(5);
  });

  it('sets initial value', () => {
    render(<Rating defaultValue={3} />);
    expect(screen.getByLabelText('Rate 3 out of 5')).toHaveClass('text-veil-accent');
  });

  it('calls onValueChange when clicking a star', () => {
    const handleChange = vi.fn();
    render(<Rating onValueChange={handleChange} />);
    fireEvent.click(screen.getByLabelText('Rate 3 out of 5'));
    expect(handleChange).toHaveBeenCalledWith(3);
  });

  it('supports readonly mode', () => {
    render(<Rating readonly defaultValue={4} />);
    expect(screen.getByLabelText('Rate 1 out of 5')).toBeDisabled();
  });
});
