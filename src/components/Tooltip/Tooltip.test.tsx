import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen, fireEvent, act } from '@testing-library/react';
import { Tooltip } from './Tooltip';

afterEach(() => vi.useRealTimers());

const openIt = () => {
  fireEvent.mouseEnter(screen.getByRole('button', { name: 'Hover me' }));
  act(() => { vi.advanceTimersByTime(300); });
};

describe('Tooltip', () => {
  it('stays hidden until hovered', () => {
    render(<Tooltip content="Help text"><button>Hover me</button></Tooltip>);
    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
  });

  it('appears after the delay, not before', () => {
    vi.useFakeTimers();
    render(<Tooltip content="Help text" delay={200}><button>Hover me</button></Tooltip>);

    fireEvent.mouseEnter(screen.getByRole('button'));
    act(() => { vi.advanceTimersByTime(150); });
    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();

    act(() => { vi.advanceTimersByTime(100); });
    expect(screen.getByRole('tooltip')).toHaveTextContent('Help text');
  });

  it('cancels the pending show if the pointer leaves first', () => {
    vi.useFakeTimers();
    render(<Tooltip content="Help text" delay={200}><button>Hover me</button></Tooltip>);

    fireEvent.mouseEnter(screen.getByRole('button'));
    act(() => { vi.advanceTimersByTime(100); });
    fireEvent.mouseLeave(screen.getByRole('button'));
    act(() => { vi.advanceTimersByTime(300); });
    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
  });

  it('hides again on mouse leave', () => {
    vi.useFakeTimers();
    render(<Tooltip content="Help text"><button>Hover me</button></Tooltip>);
    openIt();
    expect(screen.getByRole('tooltip')).toBeInTheDocument();

    fireEvent.mouseLeave(screen.getByRole('button'));
    act(() => { vi.advanceTimersByTime(300); });
    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
  });

  it('opens on keyboard focus, so it is not mouse-only', () => {
    vi.useFakeTimers();
    render(<Tooltip content="Help text"><button>Hover me</button></Tooltip>);
    fireEvent.focus(screen.getByRole('button'));
    act(() => { vi.advanceTimersByTime(300); });
    expect(screen.getByRole('tooltip')).toBeInTheDocument();
  });

  /*
   * It is portalled to <body> and positioned in viewport coordinates, so it
   * must be `fixed` — an absolutely positioned portal drifts by the scroll
   * offset. jsdom applies no stylesheet, so this asserts the class.
   */
  it('is positioned fixed, not absolute', () => {
    vi.useFakeTimers();
    render(<Tooltip content="Help text"><button>Hover me</button></Tooltip>);
    openIt();
    const tip = screen.getByRole('tooltip');
    expect(tip.className).toMatch(/\bfixed\b/);
    expect(tip.className).not.toMatch(/\babsolute\b/);
  });

  it('renders into the body rather than beside the trigger', () => {
    vi.useFakeTimers();
    const { container } = render(<Tooltip content="Help text"><button>Hover me</button></Tooltip>);
    openIt();
    expect(container.contains(screen.getByRole('tooltip'))).toBe(false);
  });

  it('keeps the trigger interactive', () => {
    vi.useFakeTimers();
    const onClick = vi.fn();
    render(<Tooltip content="Help"><button onClick={onClick}>Hover me</button></Tooltip>);
    fireEvent.click(screen.getByRole('button'));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('accepts each placement', () => {
    vi.useFakeTimers();
    for (const placement of ['top', 'bottom', 'left', 'right'] as const) {
      const { unmount } = render(
        <Tooltip content="Help" placement={placement}><button>Hover me</button></Tooltip>
      );
      openIt();
      expect(screen.getByRole('tooltip')).toBeInTheDocument();
      unmount();
    }
  });
});
