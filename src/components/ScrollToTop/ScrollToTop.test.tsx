import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, act } from '@testing-library/react';
import { ScrollToTop } from './ScrollToTop';

/**
 * The component throttles its scroll handler with requestAnimationFrame, so the
 * test has to let a real frame elapse. Stubbing rAF as synchronous would break
 * the throttle guard in a way that never happens in a browser.
 */
async function scrollTo(y: number, docHeight = 2000) {
  Object.defineProperty(document.documentElement, 'scrollHeight', { value: docHeight, configurable: true });
  Object.defineProperty(window, 'innerHeight', { value: 1000, configurable: true });
  Object.defineProperty(window, 'scrollY', { value: y, configurable: true });
  await act(async () => {
    fireEvent.scroll(window);
    await new Promise((resolve) => requestAnimationFrame(() => resolve(null)));
  });
}

const scrollToSpy = vi.fn();

beforeEach(() => {
  scrollToSpy.mockClear();
  window.scrollTo = scrollToSpy;
  // scroll position is defined on the shared window object, so reset it or the
  // previous test leaks into the next one
  Object.defineProperty(window, 'scrollY', { value: 0, configurable: true });
  Object.defineProperty(window, 'innerHeight', { value: 1000, configurable: true });
  Object.defineProperty(document.documentElement, 'scrollHeight', { value: 2000, configurable: true });
});

describe('ScrollToTop', () => {
  it('stays hidden until the threshold is passed', async () => {
    // While off-screen the control is aria-hidden, which zeroes its accessible
    // name, so it is queried structurally here.
    const { container } = render(<ScrollToTop threshold={400} />);
    const btn = container.querySelector('[data-slot="base"]')!;
    expect(btn).toHaveAttribute('aria-hidden', 'true');
    expect(btn).not.toHaveAttribute('data-visible');

    await scrollTo(500);
    expect(btn).not.toHaveAttribute('aria-hidden', 'true');
    expect(btn).toHaveAttribute('data-visible');
  });

  it('is removed from the tab order while hidden', async () => {
    const { container } = render(<ScrollToTop threshold={400} />);
    const btn = container.querySelector('[data-slot="base"]')!;
    expect(btn).toHaveAttribute('tabindex', '-1');
    await scrollTo(500);
    expect(btn).toHaveAttribute('tabindex', '0');
  });

  it('reflects scroll progress on the ring', async () => {
    const { container } = render(<ScrollToTop threshold={0} />);
    const ring = () => container.querySelector('[data-slot="ringProgress"]');
    const circumference = 2 * Math.PI * 45;

    await scrollTo(0);
    expect(Number(ring()?.getAttribute('stroke-dashoffset'))).toBeCloseTo(circumference, 1);

    // halfway: scrollY 500 of a 1000px scrollable range
    await scrollTo(500);
    expect(Number(ring()?.getAttribute('stroke-dashoffset'))).toBeCloseTo(circumference * 0.5, 1);

    await scrollTo(1000);
    expect(Number(ring()?.getAttribute('stroke-dashoffset'))).toBeCloseTo(0, 1);
  });

  it('can show the percentage instead of the arrow', async () => {
    render(<ScrollToTop threshold={0} showPercentage />);
    await scrollTo(500);
    expect(screen.getByText('50')).toBeInTheDocument();
  });

  it('omits the ring when showProgress is false', () => {
    const { container } = render(<ScrollToTop showProgress={false} />);
    expect(container.querySelector('[data-slot="ring"]')).toBeNull();
  });

  it('scrolls to the top on click', async () => {
    render(<ScrollToTop threshold={0} />);
    await scrollTo(500);
    fireEvent.click(screen.getByRole('button', { name: 'Scroll to top' }));
    expect(scrollToSpy).toHaveBeenCalledWith(expect.objectContaining({ top: 0 }));
  });

  it('accepts a custom icon and label', () => {
    const { container } = render(<ScrollToTop icon={<svg data-testid="ico" />} label="Back to top" />);
    expect(screen.getByTestId('ico')).toBeInTheDocument();
    expect(container.querySelector('[data-slot="base"]')).toHaveAttribute('aria-label', 'Back to top');
  });

  it('applies size and position variants', () => {
    const { container, rerender } = render(<ScrollToTop size="lg" position="bottom-left" />);
    const btn = container.querySelector('[data-slot="base"]');
    expect(btn).toHaveClass('h-14');
    expect(btn).toHaveClass('left-[var(--veil-stt-offset)]');
    rerender(<ScrollToTop size="sm" />);
    expect(container.querySelector('[data-slot="base"]')).toHaveClass('h-9');
  });
});
