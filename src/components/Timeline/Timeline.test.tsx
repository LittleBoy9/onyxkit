import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Timeline } from './Timeline';

describe('Timeline', () => {
  it('renders items', () => {
    render(
      <Timeline
        items={[
          { id: '1', title: 'Step 1', description: 'Description 1', time: '10:00' },
          { id: '2', title: 'Step 2' },
        ]}
      />
    );
    expect(screen.getByText('Step 1')).toBeInTheDocument();
    expect(screen.getByText('Description 1')).toBeInTheDocument();
    expect(screen.getByText('10:00')).toBeInTheDocument();
    expect(screen.getByText('Step 2')).toBeInTheDocument();
  });

  it('forwards ref', () => {
    const ref = { current: null as HTMLDivElement | null };
    render(<Timeline items={[{ id: '1', title: 'A' }]} ref={ref} />);
    expect(ref.current).toBeInstanceOf(HTMLDivElement);
  });
});
