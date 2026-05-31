import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Stepper } from './Stepper';

describe('Stepper', () => {
  it('renders steps', () => {
    render(
      <Stepper
        steps={[{ title: 'Step 1' }, { title: 'Step 2' }, { title: 'Step 3' }]}
        currentStep={1}
      />
    );
    expect(screen.getAllByText('Step 1')[0]).toBeInTheDocument();
    expect(screen.getAllByText('Step 2')[0]).toBeInTheDocument();
    expect(screen.getAllByText('Step 3')[0]).toBeInTheDocument();
  });

  it('shows completed step', () => {
    render(
      <Stepper
        steps={[{ title: 'Step 1' }, { title: 'Step 2' }]}
        currentStep={1}
      />
    );
    const step1Titles = screen.getAllByText('Step 1');
    expect(step1Titles[0]).toHaveClass('text-veil-text-primary');
  });

  it('shows current step', () => {
    render(
      <Stepper
        steps={[{ title: 'Step 1' }, { title: 'Step 2' }]}
        currentStep={1}
      />
    );
    const step2Titles = screen.getAllByText('Step 2');
    expect(step2Titles[0]).toHaveClass('text-veil-accent');
  });
});
