import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Timeline, type TimelineItemData } from './Timeline';

const items: TimelineItemData[] = [
  { id: '1', title: 'Step 1', description: 'Description 1', time: '10:00', variant: 'success' },
  { id: '2', title: 'Step 2', variant: 'active' },
  { id: '3', title: 'Step 3' },
];

describe('Timeline', () => {
  it('renders every item with its title, description and time', () => {
    render(<Timeline items={items} />);
    expect(screen.getByText('Step 1')).toBeInTheDocument();
    expect(screen.getByText('Description 1')).toBeInTheDocument();
    expect(screen.getByText('10:00')).toBeInTheDocument();
    expect(screen.getByText('Step 3')).toBeInTheDocument();
  });

  it('is an ordered list of list items', () => {
    render(<Timeline items={items} />);
    expect(screen.getByRole('list')).toBeInTheDocument();
    expect(screen.getAllByRole('listitem')).toHaveLength(3);
  });

  it('renders one connector fewer than items, and never after the last', () => {
    const { container } = render(<Timeline items={items} />);
    const connectors = container.querySelectorAll('[data-slot="connector"]');
    expect(connectors).toHaveLength(items.length - 1);
    // the connector grows to fill the rail rather than being absolutely positioned
    expect(connectors[0]).toHaveClass('flex-1');
    expect(connectors[0]).not.toHaveClass('absolute');
  });

  it('renders a custom icon inside the dot', () => {
    render(
      <Timeline
        items={[{ id: '1', title: 'With icon', icon: <svg data-testid="custom-icon" /> }]}
      />
    );
    const icon = screen.getByTestId('custom-icon');
    expect(icon).toBeInTheDocument();
    expect(icon.closest('[data-slot="dot"]')).not.toBeNull();
  });

  it('exposes orientation on the root', () => {
    const { rerender, container } = render(<Timeline items={items} />);
    expect(container.querySelector('[data-slot="base"]')).toHaveAttribute('data-orientation', 'vertical');
    rerender(<Timeline items={items} orientation="horizontal" />);
    expect(container.querySelector('[data-slot="base"]')).toHaveAttribute('data-orientation', 'horizontal');
  });

  it('lays the rail out along the axis', () => {
    const { container, rerender } = render(<Timeline items={items} orientation="vertical" />);
    expect(container.querySelector('[data-slot="connector"]')).toHaveClass('w-px');
    rerender(<Timeline items={items} orientation="horizontal" responsive={false} />);
    expect(container.querySelector('[data-slot="connector"]')).toHaveClass('h-px');
  });

  it('stacks horizontal timelines on small screens when responsive', () => {
    const { container, rerender } = render(
      <Timeline items={items} orientation="horizontal" responsive />
    );
    expect(container.querySelector('[data-slot="base"]')).toHaveClass('sm:flex-row');
    rerender(<Timeline items={items} orientation="horizontal" responsive={false} />);
    expect(container.querySelector('[data-slot="base"]')).not.toHaveClass('sm:flex-row');
  });

  it('does not let the horizontal rail claim full width once stacked', () => {
    // Regression: the responsive layout previously kept an unscoped `w-full`
    // on the rail, pushing content off screen below the sm breakpoint.
    const { container } = render(<Timeline items={items} orientation="horizontal" responsive />);
    const rail = container.querySelector('[data-slot="indicator"]');
    expect(rail).not.toHaveClass('w-full');
    expect(rail).toHaveClass('sm:w-full');
  });

  it('keeps full width on the rail when responsive is off', () => {
    const { container } = render(
      <Timeline items={items} orientation="horizontal" responsive={false} />
    );
    expect(container.querySelector('[data-slot="indicator"]')).toHaveClass('w-full');
  });

  it('omits the trailing gap on the last item', () => {
    const { container } = render(<Timeline items={items} />);
    const contents = container.querySelectorAll('[data-slot="content"]');
    expect(contents[0]).toHaveClass('pb-6');
    expect(contents[contents.length - 1]).not.toHaveClass('pb-6');
  });

  it('applies size to the dot', () => {
    const { container, rerender } = render(<Timeline items={items} size="sm" />);
    expect(container.querySelector('[data-slot="dot"]')).toHaveClass('h-5');
    rerender(<Timeline items={items} size="lg" />);
    expect(container.querySelector('[data-slot="dot"]')).toHaveClass('h-9');
  });

  it('exposes the item variant for styling hooks', () => {
    const { container } = render(<Timeline items={items} />);
    const first = container.querySelectorAll('[data-slot="item"]')[0];
    expect(first).toHaveAttribute('data-variant', 'success');
  });

  it('forwards ref to the list element', () => {
    const ref = { current: null as HTMLOListElement | null };
    render(<Timeline items={[{ id: '1', title: 'A' }]} ref={ref} />);
    expect(ref.current).toBeInstanceOf(HTMLOListElement);
  });
});
