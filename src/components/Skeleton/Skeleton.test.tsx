import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Skeleton } from './Skeleton';

describe('Skeleton', () => {
  it('has an intrinsic size so a bare skeleton is visible', () => {
    // Regression: Skeleton had no default width/height, so inside a flex
    // container it collapsed to 0×0 and rendered as nothing.
    render(<Skeleton />);
    const el = screen.getByRole('status');
    expect(el).toHaveClass('w-full');
    expect(el).toHaveClass('h-16');
  });

  it('renders a circle as an actual circle', () => {
    render(<Skeleton shape="circle" />);
    const el = screen.getByRole('status');
    expect(el).toHaveClass('rounded-full');
    expect(el).toHaveClass('h-10');
    expect(el).toHaveClass('w-10');
  });

  it('supports a text shape', () => {
    render(<Skeleton shape="text" />);
    expect(screen.getByRole('status')).toHaveClass('h-4');
  });

  it('renders a stack of lines with a shorter last line', () => {
    const { container } = render(<Skeleton lines={3} />);
    const lines = container.querySelectorAll('[data-slot="line"]');
    expect(lines).toHaveLength(3);
    expect(lines[0]).toHaveClass('w-full');
    expect(lines[2]).toHaveClass('w-3/5');
  });

  it('switches animation', () => {
    const { rerender } = render(<Skeleton />);
    expect(screen.getByRole('status')).toHaveClass('animate-pulse');

    rerender(<Skeleton animation="shimmer" />);
    expect(screen.getByRole('status')).toHaveClass('onyx-skeleton-shimmer');

    rerender(<Skeleton animation="none" />);
    const el = screen.getByRole('status');
    expect(el).not.toHaveClass('animate-pulse');
    expect(el).not.toHaveClass('onyx-skeleton-shimmer');
  });

  it('accepts explicit width and height', () => {
    render(<Skeleton width={120} height="2rem" />);
    expect(screen.getByRole('status')).toHaveStyle({ width: '120px', height: '2rem' });
  });

  it('announces itself as busy', () => {
    render(<Skeleton />);
    expect(screen.getByRole('status')).toHaveAttribute('aria-busy', 'true');
  });

  it('lets className override the default size', () => {
    render(<Skeleton className="h-24" />);
    const el = screen.getByRole('status');
    expect(el).toHaveClass('h-24');
    expect(el).not.toHaveClass('h-16');
  });
});
