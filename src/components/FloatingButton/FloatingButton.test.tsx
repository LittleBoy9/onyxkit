import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import * as React from 'react';
import { FloatingButton } from './FloatingButton';

const actions = [
  { id: 'edit', icon: <svg />, label: 'Edit' },
  { id: 'share', icon: <svg />, label: 'Share' },
];

describe('FloatingButton', () => {
  it('renders with a default plus icon', () => {
    render(<FloatingButton aria-label="Add" />);
    expect(screen.getByRole('button', { name: 'Add' })).toBeInTheDocument();
  });

  it('renders an extended button when given a label', () => {
    render(<FloatingButton label="New post" />);
    const btn = screen.getByRole('button', { name: /new post/i });
    expect(btn).toHaveTextContent('New post');
    expect(btn).toHaveClass('w-auto');
  });

  it('applies variant and size classes', () => {
    const { rerender } = render(<FloatingButton aria-label="a" variant="danger" size="lg" />);
    expect(screen.getByRole('button')).toHaveClass('bg-onyx-danger', 'h-16');

    rerender(<FloatingButton aria-label="a" variant="surface" size="sm" />);
    expect(screen.getByRole('button')).toHaveClass('h-10');
  });

  it('sets the offset through a custom property', () => {
    render(<FloatingButton aria-label="a" offset={40} />);
    expect(screen.getByRole('button').style.getPropertyValue('--onyx-fab-offset')).toBe('40px');
  });

  it('does not pin itself when position is static', () => {
    render(<FloatingButton aria-label="a" position="static" />);
    expect(screen.getByRole('button')).not.toHaveClass('fixed');
  });

  it('shows a badge and caps it at badgeMax', () => {
    const { rerender } = render(<FloatingButton aria-label="a" badge={5} />);
    expect(screen.getByText('5')).toBeInTheDocument();

    rerender(<FloatingButton aria-label="a" badge={250} badgeMax={99} />);
    expect(screen.getByText('99+')).toBeInTheDocument();
  });

  it('hides the badge at zero', () => {
    render(<FloatingButton aria-label="a" badge={0} />);
    expect(screen.queryByText('0')).not.toBeInTheDocument();
  });

  it('fires onClick', () => {
    const onClick = vi.fn();
    render(<FloatingButton aria-label="a" onClick={onClick} />);
    fireEvent.click(screen.getByRole('button'));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  /* ── speed dial ── */

  it('exposes a menu only when it has actions', () => {
    const { rerender } = render(<FloatingButton aria-label="a" />);
    expect(screen.getByRole('button')).not.toHaveAttribute('aria-haspopup');

    rerender(<FloatingButton aria-label="a" actions={actions} />);
    expect(screen.getByRole('button', { name: 'a' })).toHaveAttribute('aria-haspopup', 'menu');
  });

  it('opens and closes the dial on click', () => {
    render(<FloatingButton aria-label="a" actions={actions} />);
    const trigger = screen.getByRole('button', { name: 'a' });

    expect(trigger).toHaveAttribute('aria-expanded', 'false');
    fireEvent.click(trigger);
    expect(trigger).toHaveAttribute('aria-expanded', 'true');
    fireEvent.click(trigger);
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
  });

  // Kept mounted so the transition can run out; must not be reachable while closed.
  it('keeps closed actions out of the tab order', () => {
    render(<FloatingButton aria-label="a" actions={actions} />);
    for (const item of screen.getAllByRole('menuitem', { hidden: true })) {
      expect(item).toHaveAttribute('tabindex', '-1');
    }

    fireEvent.click(screen.getByRole('button', { name: 'a' }));
    for (const item of screen.getAllByRole('menuitem')) {
      expect(item).toHaveAttribute('tabindex', '0');
    }
  });

  it('runs an action and closes the dial', () => {
    const onClick = vi.fn();
    render(
      <FloatingButton aria-label="a" actions={[{ ...actions[0], onClick }]} />
    );
    const trigger = screen.getByRole('button', { name: 'a' });
    fireEvent.click(trigger);
    fireEvent.click(screen.getByRole('menuitem', { name: 'Edit' }));

    expect(onClick).toHaveBeenCalledTimes(1);
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
  });

  it('does not run a disabled action', () => {
    const onClick = vi.fn();
    render(
      <FloatingButton aria-label="a" actions={[{ ...actions[0], onClick, disabled: true }]} />
    );
    fireEvent.click(screen.getByRole('button', { name: 'a' }));
    fireEvent.click(screen.getByRole('menuitem', { name: 'Edit' }));
    expect(onClick).not.toHaveBeenCalled();
  });

  it('closes the dial on Escape', () => {
    render(<FloatingButton aria-label="a" actions={actions} />);
    const trigger = screen.getByRole('button', { name: 'a' });
    fireEvent.click(trigger);
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
  });

  it('closes the dial on an outside pointer', () => {
    render(<FloatingButton aria-label="a" actions={actions} />);
    const trigger = screen.getByRole('button', { name: 'a' });
    fireEvent.click(trigger);
    fireEvent.pointerDown(document.body);
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
  });

  it('honours a controlled open state', () => {
    const onOpenChange = vi.fn();
    render(
      <FloatingButton aria-label="a" actions={actions} open={false} onOpenChange={onOpenChange} />
    );
    const trigger = screen.getByRole('button', { name: 'a' });
    fireEvent.click(trigger);

    expect(onOpenChange).toHaveBeenCalledWith(true);
    expect(trigger).toHaveAttribute('aria-expanded', 'false'); // did not move itself
  });

  it('renders a backdrop only while open and only when asked', () => {
    const { container, rerender } = render(
      <FloatingButton aria-label="a" actions={actions} backdrop />
    );
    expect(container.querySelector('[data-slot="backdrop"]')).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'a' }));
    expect(container.querySelector('[data-slot="backdrop"]')).toBeInTheDocument();

    rerender(<FloatingButton aria-label="a" actions={actions} />);
    expect(container.querySelector('[data-slot="backdrop"]')).not.toBeInTheDocument();
  });

  it('forwards its ref and merges className', () => {
    const ref = React.createRef<HTMLButtonElement>();
    render(<FloatingButton aria-label="a" ref={ref} className="custom-x" />);
    expect(ref.current?.tagName).toBe('BUTTON');
    expect(ref.current).toHaveClass('custom-x');
  });

  it('applies per-slot class overrides', () => {
    const { container } = render(
      <FloatingButton aria-label="a" badge={2} classNames={{ badge: 'custom-badge' }} />
    );
    expect(container.querySelector('[data-slot="badge"]')).toHaveClass('custom-badge');
  });
});
