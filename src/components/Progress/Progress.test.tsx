import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Progress } from './Progress';

describe('Progress', () => {
  it('renders as a progressbar', () => {
    render(<Progress value={50} />);
    expect(screen.getByRole('progressbar')).toBeInTheDocument();
  });

  it('sets aria values correctly', () => {
    render(<Progress value={75} max={100} />);
    expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '75');
    expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuemax', '100');
  });

  it('supports indeterminate state', () => {
    render(<Progress indeterminate />);
    expect(screen.getByRole('progressbar')).not.toHaveAttribute('aria-valuenow');
  });

  it('applies size classes', () => {
    const { rerender } = render(<Progress size="sm" />);
    expect(screen.getByRole('progressbar')).toHaveClass('h-1');

    rerender(<Progress size="lg" />);
    expect(screen.getByRole('progressbar')).toHaveClass('h-3');
  });
});
