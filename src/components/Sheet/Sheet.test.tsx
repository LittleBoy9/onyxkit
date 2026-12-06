import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent, act } from '@testing-library/react';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription, SheetFooter, SheetClose } from './Sheet';

function Harness({ open, onClose, side }: { open: boolean; onClose: () => void; side?: 'top' | 'right' | 'bottom' | 'left' }) {
  return (
    <>
      <button>outside</button>
      <Sheet open={open} onClose={onClose}>
        <SheetContent side={side}>
          <SheetHeader>
            <SheetTitle>Filters</SheetTitle>
            <SheetDescription>Narrow the results.</SheetDescription>
          </SheetHeader>
          <SheetFooter>
            <SheetClose onClick={onClose}>Close</SheetClose>
            <button>Apply</button>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </>
  );
}

const panel = () => screen.getByRole('dialog');

describe('Sheet', () => {
  it('renders nothing while closed', () => {
    render(<Harness open={false} onClose={vi.fn()} />);
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('renders its content when open', () => {
    render(<Harness open onClose={vi.fn()} />);
    expect(panel()).toHaveAttribute('aria-modal', 'true');
    expect(screen.getByText('Filters')).toBeInTheDocument();
    expect(screen.getByText('Narrow the results.')).toBeInTheDocument();
  });

  it('opens from any side', () => {
    for (const side of ['top', 'right', 'bottom', 'left'] as const) {
      const { unmount } = render(<Harness open onClose={vi.fn()} side={side} />);
      expect(panel().className).toMatch(
        side === 'right' ? /right-0/ : side === 'left' ? /left-0/ : side === 'top' ? /top-0/ : /bottom-0/
      );
      unmount();
    }
  });

  it('closes on Escape', () => {
    const onClose = vi.fn();
    render(<Harness open onClose={onClose} />);
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(onClose).toHaveBeenCalled();
  });

  it('closes when the overlay is clicked', () => {
    const onClose = vi.fn();
    const { baseElement } = render(<Harness open onClose={onClose} />);
    fireEvent.click(baseElement.querySelector('[data-slot="overlay"]')!);
    expect(onClose).toHaveBeenCalled();
  });

  it('closes from SheetClose', () => {
    const onClose = vi.fn();
    render(<Harness open onClose={onClose} />);
    fireEvent.click(screen.getByRole('button', { name: 'Close' }));
    expect(onClose).toHaveBeenCalled();
  });

  it('locks body scroll while open', () => {
    const { unmount } = render(<Harness open onClose={vi.fn()} />);
    expect(document.body.style.overflow).toBe('hidden');
    unmount();
    expect(document.body.style.overflow).toBe('');
  });

  it('moves focus in and keeps Tab inside', () => {
    const { baseElement } = render(<Harness open onClose={vi.fn()} />);
    const root = baseElement.querySelector('[data-slot="base"]')!;
    expect(root.contains(document.activeElement)).toBe(true);

    screen.getByRole('button', { name: 'Apply' }).focus();
    fireEvent.keyDown(document, { key: 'Tab' });
    expect(root.contains(document.activeElement)).toBe(true);
  });

  it('stays mounted briefly so it can animate out', () => {
    vi.useFakeTimers();
    try {
      const { rerender } = render(<Harness open onClose={vi.fn()} />);
      rerender(<Harness open={false} onClose={vi.fn()} />);
      expect(screen.queryByRole('dialog')).toBeInTheDocument();
      act(() => { vi.advanceTimersByTime(600); });
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    } finally {
      vi.useRealTimers();
    }
  });
});

describe('Sheet focus trap', () => {
  it('moves focus into the panel when it opens after mounting', async () => {
    const onClose = vi.fn();
    const { rerender } = render(<Harness open={false} onClose={onClose} />);
    screen.getByRole('button', { name: 'outside' }).focus();
    rerender(<Harness open onClose={onClose} />);
    await act(async () => { await new Promise((r) => setTimeout(r, 50)); });
    const panel = screen.getByText('Filters').closest('[role="dialog"]') as HTMLElement;
    expect(panel).not.toBeNull();
    expect(panel.contains(document.activeElement)).toBe(true);
  });
});
