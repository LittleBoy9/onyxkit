import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Stepper } from './Stepper';

const steps3 = [{ title: 'Step 1' }, { title: 'Step 2' }, { title: 'Step 3' }];

describe('Stepper', () => {
  it('renders steps', () => {
    render(<Stepper steps={steps3} currentStep={1} />);
    expect(screen.getByText('Step 1')).toBeInTheDocument();
    expect(screen.getByText('Step 2')).toBeInTheDocument();
    expect(screen.getByText('Step 3')).toBeInTheDocument();
  });

  // Horizontal used to render the whole content block twice — once `hidden
  // sm:block` beside the indicator, once `sm:hidden` below it — so every title
  // was in the DOM twice and announced twice. getByText throws on duplicates.
  it('renders each title exactly once', () => {
    render(<Stepper steps={steps3} currentStep={1} orientation="horizontal" />);
    expect(() => screen.getByText('Step 1')).not.toThrow();
    expect(screen.getAllByText('Step 1')).toHaveLength(1);
  });

  it('shows completed step', () => {
    render(<Stepper steps={steps3} currentStep={1} />);
    expect(screen.getByText('Step 1')).toHaveClass('text-veil-text-primary');
  });

  it('shows current step', () => {
    render(<Stepper steps={steps3} currentStep={1} />);
    expect(screen.getByText('Step 2')).toHaveClass('text-veil-accent');
  });

  it('draws one connector between each pair of steps, and none after the last', () => {
    const { container } = render(<Stepper steps={steps3} currentStep={1} />);
    expect(container.querySelectorAll('[data-slot="connector"]')).toHaveLength(2);
  });

  it('fills the connector behind completed steps only', () => {
    const { container } = render(<Stepper steps={steps3} currentStep={1} />);
    const connectors = [...container.querySelectorAll('[data-slot="connector"]')];
    expect(connectors.map((c) => c.getAttribute('data-state'))).toEqual([
      'completed',
      'incomplete',
    ]);
  });

  // The connector was bg-veil-surface-elevated, which is #FFFFFF under
  // [data-theme="light"] — an invisible line on a white page.
  it('does not colour the connector with a surface token', () => {
    const { container } = render(<Stepper steps={steps3} currentStep={1} />);
    for (const c of container.querySelectorAll('[data-slot="connector"]')) {
      expect(c.className).not.toMatch(/bg-veil-surface/);
    }
  });

  it('positions connectors for both orientations', () => {
    for (const orientation of ['horizontal', 'vertical'] as const) {
      const { container } = render(
        <Stepper steps={steps3} currentStep={1} orientation={orientation} />
      );
      const c = container.querySelector('[data-slot="connector"]')!;
      expect(c.className).toMatch(orientation === 'horizontal' ? /h-px/ : /w-px/);
    }
  });
});
