import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import * as React from 'react';
import { Kbd } from './Kbd';

describe('Kbd', () => {
  it('renders a kbd element', () => {
    render(<Kbd>⌘K</Kbd>);
    const el = screen.getByText('⌘K');
    expect(el.tagName).toBe('KBD');
  });

  it('applies each size', () => {
    const { rerender } = render(<Kbd size="sm">A</Kbd>);
    const cls = () => screen.getByText('A').className;
    const sm = cls();
    rerender(<Kbd size="lg">A</Kbd>);
    expect(cls()).not.toBe(sm);
  });

  it('merges a custom className', () => {
    render(<Kbd className="custom-x">A</Kbd>);
    expect(screen.getByText('A')).toHaveClass('custom-x');
  });

  it('spreads extra props', () => {
    render(<Kbd title="shortcut">A</Kbd>);
    expect(screen.getByText('A')).toHaveAttribute('title', 'shortcut');
  });

  it('forwards its ref', () => {
    const ref = React.createRef<HTMLElement>();
    render(<Kbd ref={ref}>A</Kbd>);
    expect(ref.current?.tagName).toBe('KBD');
  });
});
