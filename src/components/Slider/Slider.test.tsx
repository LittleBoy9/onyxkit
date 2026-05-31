import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Slider } from './Slider';

describe('Slider', () => {
  it('renders a range input', () => {
    render(<Slider />);
    expect(screen.getByRole('slider')).toBeInTheDocument();
  });

  it('sets default value', () => {
    render(<Slider defaultValue={50} />);
    expect(screen.getByRole('slider')).toHaveValue('50');
  });

  it('calls onValueChange when value changes', () => {
    const handleChange = vi.fn();
    render(<Slider onValueChange={handleChange} />);
    fireEvent.change(screen.getByRole('slider'), { target: { value: '75' } });
    expect(handleChange).toHaveBeenCalledWith(75);
  });

  it('forwards ref', () => {
    const ref = { current: null as HTMLInputElement | null };
    render(<Slider ref={ref} />);
    expect(ref.current).toBeInstanceOf(HTMLInputElement);
  });
});
