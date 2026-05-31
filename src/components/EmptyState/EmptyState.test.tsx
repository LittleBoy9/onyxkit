import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { EmptyState } from './EmptyState';

describe('EmptyState', () => {
  it('renders all parts', () => {
    render(
      <EmptyState
        icon={<span data-testid="icon">Icon</span>}
        heading="No results"
        description="Try adjusting your search"
        action={<button>Clear</button>}
      />
    );
    expect(screen.getByTestId('icon')).toBeInTheDocument();
    expect(screen.getByText('No results')).toBeInTheDocument();
    expect(screen.getByText('Try adjusting your search')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Clear' })).toBeInTheDocument();
  });

  it('forwards ref', () => {
    const ref = { current: null as HTMLDivElement | null };
    render(<EmptyState ref={ref} />);
    expect(ref.current).toBeInstanceOf(HTMLDivElement);
  });
});
