import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent, act } from '@testing-library/react';
import { Carousel } from './Carousel';

const slides = ['One', 'Two', 'Three'].map((t) => <div key={t}>{t}</div>);
const region = () => screen.getByRole('region');
const track = (c: HTMLElement) => c.querySelector('[data-slot="track"]') as HTMLElement;
const viewport = (c: HTMLElement) => c.querySelector('[data-slot="viewport"]') as HTMLElement;

/** A pointer press-and-release across `dx` px on the viewport. */
const swipe = (c: HTMLElement, dx: number) => {
  const el = viewport(c);
  fireEvent.pointerDown(el, { pointerId: 1, button: 0, clientX: 200 });
  fireEvent.pointerUp(el, { pointerId: 1, clientX: 200 + dx });
};

describe('Carousel', () => {
  it('renders every slide', () => {
    const { container } = render(<Carousel>{slides}</Carousel>);
    expect(container.querySelectorAll('[data-slot="slide"]')).toHaveLength(3);
  });

  it('starts on the first slide', () => {
    const { container } = render(<Carousel>{slides}</Carousel>);
    expect(track(container).style.transform).toContain('0%');
  });

  it('advances and goes back with the controls', () => {
    const { container } = render(<Carousel>{slides}</Carousel>);
    fireEvent.click(screen.getByLabelText('Next slide'));
    expect(track(container).style.transform).toContain('-100%');
    fireEvent.click(screen.getByLabelText('Previous slide'));
    expect(track(container).style.transform).toContain('0%');
  });

  it('wraps at both ends', () => {
    const { container } = render(<Carousel>{slides}</Carousel>);
    fireEvent.click(screen.getByLabelText('Previous slide'));
    expect(track(container).style.transform).toContain('-200%'); // wrapped to last
    fireEvent.click(screen.getByLabelText('Next slide'));
    expect(track(container).style.transform).toContain('0%');
  });

  it('jumps from the dots', () => {
    const { container } = render(<Carousel>{slides}</Carousel>);
    fireEvent.click(screen.getByLabelText('Go to slide 3'));
    expect(track(container).style.transform).toContain('-200%');
  });

  /* ── keyboard: the carousel was mouse-only ── */

  it('is a labelled carousel region and takes focus', () => {
    render(<Carousel>{slides}</Carousel>);
    expect(region()).toHaveAttribute('aria-roledescription', 'carousel');
    expect(region()).toHaveAttribute('tabindex', '0');
  });

  it('moves with the arrow keys', () => {
    const { container } = render(<Carousel>{slides}</Carousel>);
    fireEvent.keyDown(region(), { key: 'ArrowRight' });
    expect(track(container).style.transform).toContain('-100%');
    fireEvent.keyDown(region(), { key: 'ArrowLeft' });
    expect(track(container).style.transform).toContain('0%');
  });

  it('jumps to the ends with Home and End', () => {
    const { container } = render(<Carousel>{slides}</Carousel>);
    fireEvent.keyDown(region(), { key: 'End' });
    expect(track(container).style.transform).toContain('-200%');
    fireEvent.keyDown(region(), { key: 'Home' });
    expect(track(container).style.transform).toContain('0%');
  });

  /* ── autoplay ── */

  it('advances on its own when autoPlay is set', () => {
    vi.useFakeTimers();
    try {
      const { container } = render(<Carousel autoPlay interval={1000}>{slides}</Carousel>);
      act(() => { vi.advanceTimersByTime(1000); });
      expect(track(container).style.transform).toContain('-100%');
      act(() => { vi.advanceTimersByTime(1000); });
      expect(track(container).style.transform).toContain('-200%');
    } finally { vi.useRealTimers(); }
  });

  it('does not advance on its own by default', () => {
    vi.useFakeTimers();
    try {
      const { container } = render(<Carousel interval={1000}>{slides}</Carousel>);
      act(() => { vi.advanceTimersByTime(3000); });
      expect(track(container).style.transform).toContain('0%');
    } finally { vi.useRealTimers(); }
  });

  it('can hide the controls and the dots', () => {
    render(<Carousel showControls={false} showDots={false}>{slides}</Carousel>);
    expect(screen.queryByLabelText('Next slide')).not.toBeInTheDocument();
    expect(screen.queryByLabelText('Go to slide 1')).not.toBeInTheDocument();
  });

  /* ── placement / transition ── */

  it('overlays the controls on the viewport by default', () => {
    const { container } = render(<Carousel>{slides}</Carousel>);
    expect(viewport(container).querySelector('[data-slot="controls"]')).toBeInTheDocument();
  });

  it('can put the controls in a row below instead', () => {
    const { container } = render(<Carousel controlsPlacement="below">{slides}</Carousel>);
    expect(viewport(container).querySelector('[data-slot="controls"]')).not.toBeInTheDocument();
    expect(container.querySelector('[data-slot="controls"]')).toBeInTheDocument();
  });

  it('cross-fades in place rather than translating', () => {
    const { container } = render(<Carousel transition="fade">{slides}</Carousel>);
    expect(track(container).style.transform).toBe('');

    const slide = () => container.querySelectorAll('[data-slot="slide"]');
    expect(slide()[0]).toHaveClass('opacity-100');
    expect(slide()[1]).toHaveClass('opacity-0');
    // a faded-out slide must not be reachable by pointer or screen reader
    expect(slide()[1]).toHaveAttribute('aria-hidden', 'true');

    fireEvent.click(screen.getByLabelText('Next slide'));
    expect(slide()[1]).toHaveClass('opacity-100');
  });

  /* ── swipe ── */

  it('advances on a swipe left and goes back on a swipe right', () => {
    const { container } = render(<Carousel>{slides}</Carousel>);
    swipe(container, -120);
    expect(track(container).style.transform).toContain('-100%');
    swipe(container, 120);
    expect(track(container).style.transform).toContain('0%');
  });

  it('ignores a drag shorter than the threshold', () => {
    const { container } = render(<Carousel>{slides}</Carousel>);
    swipe(container, -20);
    expect(track(container).style.transform).toContain('0%');
  });

  it('does not swipe when swipeable is off', () => {
    const { container } = render(<Carousel swipeable={false}>{slides}</Carousel>);
    swipe(container, -120);
    expect(track(container).style.transform).toContain('0%');
  });

  it('disables the controls with a single slide', () => {
    render(<Carousel>{[<div key="a">Only</div>]}</Carousel>);
    expect(screen.getByLabelText('Next slide')).toBeDisabled();
  });
});
