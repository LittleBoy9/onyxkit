import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent, act } from '@testing-library/react';
import { Drawer, DrawerHeader, DrawerTitle, DrawerClose, DrawerContent, DrawerFooter } from './Drawer';

function Harness({ open, onClose, side }: { open: boolean; onClose: () => void; side?: 'top' | 'right' | 'bottom' | 'left' }) {
  return (
    <>
      <button>outside</button>
      <Drawer open={open} onClose={onClose} side={side}>
        <DrawerHeader>
          <DrawerTitle>Notifications</DrawerTitle>
          <DrawerClose onClick={onClose}>×</DrawerClose>
        </DrawerHeader>
        <DrawerContent>Nothing new.</DrawerContent>
        <DrawerFooter><button onClick={onClose}>Done</button></DrawerFooter>
      </Drawer>
    </>
  );
}

const panel = () => screen.getByRole('dialog');

describe('Drawer', () => {
  it('renders nothing while closed', () => {
    render(<Harness open={false} onClose={vi.fn()} />);
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('renders its content when open', () => {
    render(<Harness open onClose={vi.fn()} />);
    expect(panel()).toHaveAttribute('aria-modal', 'true');
    expect(screen.getByText('Notifications')).toBeInTheDocument();
  });

  it('opens from any of the four sides', () => {
    for (const side of ['top', 'right', 'bottom', 'left'] as const) {
      const { unmount } = render(<Harness open onClose={vi.fn()} side={side} />);
      // each side gets its own placement classes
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

  it('closes from the close button', () => {
    const onClose = vi.fn();
    render(<Harness open onClose={onClose} />);
    fireEvent.click(screen.getByText('×'));
    expect(onClose).toHaveBeenCalled();
  });

  it('locks body scroll while open', () => {
    const { unmount } = render(<Harness open onClose={vi.fn()} />);
    expect(document.body.style.overflow).toBe('hidden');
    unmount();
    expect(document.body.style.overflow).toBe('');
  });

  // aria-modal="true" was declared with nothing enforcing it.
  it('moves focus into the drawer and keeps Tab inside', () => {
    render(<Harness open onClose={vi.fn()} />);
    expect(panel().contains(document.activeElement)).toBe(true);

    screen.getByRole('button', { name: 'Done' }).focus();
    fireEvent.keyDown(document, { key: 'Tab' });
    expect(panel().contains(document.activeElement)).toBe(true);
  });

  it('stays mounted briefly so it can animate out', () => {
    vi.useFakeTimers();
    try {
      const { rerender } = render(<Harness open onClose={vi.fn()} />);
      rerender(<Harness open={false} onClose={vi.fn()} />);
      // still present while the transition runs
      expect(screen.queryByRole('dialog')).toBeInTheDocument();
      act(() => { vi.advanceTimersByTime(600); });
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    } finally {
      vi.useRealTimers();
    }
  });
});

describe('Drawer focus trap', () => {
  it('moves focus into the panel when it opens after mounting', async () => {
    const onClose = vi.fn();
    const { rerender } = render(<Harness open={false} onClose={onClose} />);
    screen.getByRole('button', { name: 'outside' }).focus();
    rerender(<Harness open onClose={onClose} />);
    await act(async () => { await new Promise((r) => setTimeout(r, 50)); });
    const panel = screen.getByText('Notifications').closest('[role="dialog"]') as HTMLElement;
    expect(panel).not.toBeNull();
    expect(panel.contains(document.activeElement)).toBe(true);
  });
});
