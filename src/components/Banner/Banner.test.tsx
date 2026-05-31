import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Banner } from './Banner';

describe('Banner', () => {
  it('renders with default variant', () => {
    render(<Banner>Banner message</Banner>);
    expect(screen.getByRole('alert')).toBeInTheDocument();
    expect(screen.getByText('Banner message')).toBeInTheDocument();
  });

  it('applies variant classes', () => {
    const { rerender } = render(<Banner variant="success">Success</Banner>);
    expect(screen.getByRole('alert')).toHaveClass('bg-veil-success/10');

    rerender(<Banner variant="error">Error</Banner>);
    expect(screen.getByRole('alert')).toHaveClass('bg-veil-danger/10');
  });

  it('renders dismiss button when dismissible', () => {
    render(<Banner dismissible>Banner</Banner>);
    expect(screen.getByLabelText('Dismiss')).toBeInTheDocument();
  });

  it('calls onDismiss when clicking dismiss', () => {
    const handleDismiss = vi.fn();
    render(<Banner dismissible onDismiss={handleDismiss}>Banner</Banner>);
    fireEvent.click(screen.getByLabelText('Dismiss'));
    expect(handleDismiss).toHaveBeenCalled();
  });
});
