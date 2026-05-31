import { describe, it, expect } from 'vitest';
import { render } from '@testing-library/react';
import { Skeleton } from './Skeleton';

describe('Skeleton', () => {
  it('renders with rectangle shape by default', () => {
    const { container } = render(<Skeleton />);
    expect(container.firstChild).toHaveClass('rounded-veil');
  });

  it('renders with circle shape', () => {
    const { container } = render(<Skeleton shape="circle" />);
    expect(container.firstChild).toHaveClass('rounded-full');
  });

  it('sets aria-busy and aria-live', () => {
    const { container } = render(<Skeleton />);
    const skeleton = container.firstChild as HTMLElement;
    expect(skeleton).toHaveAttribute('aria-busy', 'true');
    expect(skeleton).toHaveAttribute('aria-live', 'polite');
  });
});
