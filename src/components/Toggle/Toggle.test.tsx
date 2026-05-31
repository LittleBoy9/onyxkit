import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Toggle } from './Toggle';

describe('Toggle', () => {
  it('renders as a button', () => {
    render(<Toggle>Option</Toggle>);
    expect(screen.getByRole('button')).toBeInTheDocument();
  });

  it('shows pressed state', () => {
    render(<Toggle pressed>Selected</Toggle>);
    expect(screen.getByRole('button')).toHaveAttribute('aria-pressed', 'true');
  });

  it('calls onPressedChange when clicked', () => {
    const handleChange = vi.fn();
    render(<Toggle onPressedChange={handleChange}>Option</Toggle>);
    fireEvent.click(screen.getByRole('button'));
    expect(handleChange).toHaveBeenCalledWith(true);
  });

  it('supports disabled state', () => {
    render(<Toggle disabled>Disabled</Toggle>);
    expect(screen.getByRole('button')).toBeDisabled();
  });
});
