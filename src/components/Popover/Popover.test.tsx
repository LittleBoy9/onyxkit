import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent, act } from '@testing-library/react';
import { Popover, PopoverTrigger, PopoverContent } from './Popover';

const setup = (props: Record<string, unknown> = {}) =>
  render(
    <Popover {...props}>
      <PopoverTrigger><button>Open</button></PopoverTrigger>
      <PopoverContent>
        <p>Panel body</p>
        <button>Action</button>
      </PopoverContent>
    </Popover>
  );

const trigger = () => screen.getByRole('button', { name: 'Open' });

describe('Popover', () => {
  it('stays closed until asked', () => {
    setup();
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('opens on click', () => {
    setup();
    fireEvent.click(trigger());
    expect(screen.getByText('Panel body')).toBeInTheDocument();
  });

  it('opens by default when told to', () => {
    setup({ defaultOpen: true });
    expect(screen.getByText('Panel body')).toBeInTheDocument();
  });

  it('closes on Escape', () => {
    vi.useFakeTimers();
    try {
      setup({ defaultOpen: true });
      fireEvent.keyDown(document, { key: 'Escape' });
      act(() => { vi.advanceTimersByTime(300); });
      expect(screen.queryByText('Panel body')).not.toBeInTheDocument();
    } finally { vi.useRealTimers(); }
  });

  it('closes on an outside pointer', () => {
    vi.useFakeTimers();
    try {
      setup({ defaultOpen: true });
      fireEvent.mouseDown(document.body);
      act(() => { vi.advanceTimersByTime(300); });
      expect(screen.queryByText('Panel body')).not.toBeInTheDocument();
    } finally { vi.useRealTimers(); }
  });

  it('stays open when the panel itself is clicked', () => {
    setup({ defaultOpen: true });
    fireEvent.mouseDown(screen.getByText('Panel body'));
    expect(screen.getByText('Panel body')).toBeInTheDocument();
  });

  it('reports open changes', () => {
    const onOpenChange = vi.fn();
    setup({ onOpenChange });
    fireEvent.click(trigger());
    expect(onOpenChange).toHaveBeenCalledWith(true);
  });

  it('honours a controlled open state', () => {
    const onOpenChange = vi.fn();
    setup({ open: false, onOpenChange });
    fireEvent.click(trigger());
    expect(onOpenChange).toHaveBeenCalledWith(true);
    expect(screen.queryByText('Panel body')).not.toBeInTheDocument();
  });

  // Portalled, so it must be viewport-positioned rather than absolute.
  it('renders into the body, positioned fixed', () => {
    const { container } = setup({ defaultOpen: true });
    const panel = screen.getByText('Panel body').closest('[data-slot="content"]')!;
    expect(container.contains(panel)).toBe(false);
    expect(panel.className).toMatch(/\bfixed\b/);
  });

  it('keeps the panel interactive', () => {
    setup({ defaultOpen: true });
    expect(screen.getByRole('button', { name: 'Action' })).toBeInTheDocument();
  });
});
