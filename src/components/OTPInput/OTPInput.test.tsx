import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { OTPInput } from './OTPInput';

describe('OTPInput', () => {
  it('renders the correct number of inputs', () => {
    render(<OTPInput length={4} />);
    expect(screen.getAllByRole('textbox')).toHaveLength(4);
  });

  it('calls onChange when typing', () => {
    const handleChange = vi.fn();
    render(<OTPInput length={4} onChange={handleChange} />);
    fireEvent.change(screen.getAllByRole('textbox')[0], { target: { value: '1' } });
    expect(handleChange).toHaveBeenCalledWith('1');
  });

  it('calls onComplete when all digits entered', () => {
    const handleComplete = vi.fn();
    render(<OTPInput length={3} onComplete={handleComplete} />);
    const inputs = screen.getAllByRole('textbox');
    fireEvent.change(inputs[0], { target: { value: '1' } });
    fireEvent.change(inputs[1], { target: { value: '2' } });
    fireEvent.change(inputs[2], { target: { value: '3' } });
    expect(handleComplete).toHaveBeenCalledWith('123');
  });

  it('renders separator', () => {
    render(<OTPInput length={4} separator="-" />);
    expect(screen.getAllByText('-')).toHaveLength(3);
  });
});
