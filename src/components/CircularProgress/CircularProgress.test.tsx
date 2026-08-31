import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import * as React from 'react';
import { CircularProgress } from './CircularProgress';

const bar = () => screen.getByRole('progressbar');

describe('CircularProgress', () => {
  // It carried no role or value, so a screen reader saw an empty box.
  it('reports itself as a progressbar with its value', () => {
    render(<CircularProgress value={42} />);
    expect(bar()).toHaveAttribute('aria-valuenow', '42');
    expect(bar()).toHaveAttribute('aria-valuemin', '0');
    expect(bar()).toHaveAttribute('aria-valuemax', '100');
    expect(bar()).toHaveAttribute('aria-valuetext', '42%');
  });

  it('clamps out-of-range values', () => {
    const { rerender } = render(<CircularProgress value={150} />);
    expect(bar()).toHaveAttribute('aria-valuenow', '100');
    rerender(<CircularProgress value={-20} />);
    expect(bar()).toHaveAttribute('aria-valuenow', '0');
  });

  it('shows the percentage by default and hides it on request', () => {
    const { rerender } = render(<CircularProgress value={60} />);
    expect(screen.getByText('60%')).toBeInTheDocument();
    rerender(<CircularProgress value={60} showValue={false} />);
    expect(screen.queryByText('60%')).not.toBeInTheDocument();
  });

  it('sizes the svg', () => {
    const { container } = render(<CircularProgress value={0} size={80} />);
    const svg = container.querySelector('svg')!;
    expect(svg).toHaveAttribute('width', '80');
    expect(svg).toHaveAttribute('height', '80');
  });

  it('draws the arc in proportion to the value', () => {
    const { container, rerender } = render(<CircularProgress value={0} />);
    const indicator = () => container.querySelector('[data-slot="indicator"]') as SVGCircleElement;
    const dashArray = Number(indicator().getAttribute('stroke-dasharray'));

    // empty: the dash is offset by the whole circumference
    expect(Number(indicator().getAttribute('stroke-dashoffset'))).toBeCloseTo(dashArray, 3);

    rerender(<CircularProgress value={100} />);
    expect(Number(indicator().getAttribute('stroke-dashoffset'))).toBeCloseTo(0, 3);

    rerender(<CircularProgress value={50} />);
    expect(Number(indicator().getAttribute('stroke-dashoffset'))).toBeCloseTo(dashArray / 2, 3);
  });

  it('honours strokeWidth', () => {
    const { container } = render(<CircularProgress value={0} strokeWidth={8} />);
    for (const c of container.querySelectorAll('circle')) {
      expect(c).toHaveAttribute('stroke-width', '8');
    }
  });

  it('rounds the label', () => {
    render(<CircularProgress value={33.6} />);
    expect(screen.getByText('34%')).toBeInTheDocument();
  });

  it('forwards its ref and merges className and slots', () => {
    const ref = React.createRef<HTMLDivElement>();
    const { container } = render(
      <CircularProgress value={10} ref={ref} className="custom-x" classNames={{ track: 'custom-track' }} />
    );
    expect(ref.current).toBeInstanceOf(HTMLDivElement);
    expect(ref.current).toHaveClass('custom-x');
    expect(container.querySelector('[data-slot="track"]')).toHaveClass('custom-track');
  });
});
