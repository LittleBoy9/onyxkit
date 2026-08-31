import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Avatar } from './Avatar';

describe('Avatar', () => {
  it('renders with image', () => {
    render(<Avatar src="https://example.com/avatar.png" alt="User" />);
    expect(screen.getByAltText('User')).toBeInTheDocument();
  });

  it('renders initials from name', () => {
    render(<Avatar name="John Doe" />);
    expect(screen.getByText('JD')).toBeInTheDocument();
  });

  it('renders fallback when no name or src', () => {
    render(<Avatar />);
    expect(screen.getByText('?')).toBeInTheDocument();
  });

  it('applies size classes', () => {
    const { rerender } = render(<Avatar size="sm" name="A" />);
    expect(screen.getByText('A').parentElement).toHaveClass('h-8');

    rerender(<Avatar size="lg" name="A" />);
    expect(screen.getByText('A').parentElement).toHaveClass('h-14');
  });

  it('applies shape classes', () => {
    const { rerender } = render(<Avatar shape="circle" name="A" />);
    expect(screen.getByText('A').parentElement).toHaveClass('rounded-full');

    rerender(<Avatar shape="square" name="A" />);
    expect(screen.getByText('A').parentElement).toHaveClass('rounded-onyx');
  });

  it('renders status indicator', () => {
    render(<Avatar name="A" status="online" />);
    expect(screen.getByText('A').parentElement?.querySelector('[aria-hidden="true"]')).toBeInTheDocument();
  });
});
