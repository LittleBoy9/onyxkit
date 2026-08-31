import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import * as React from 'react';
import { Heading, Text, Muted, Lead, Small } from './Typography';

describe('Typography', () => {
  it('renders a heading at each level via `as`', () => {
    for (const [tag, level] of [['h1', 1], ['h2', 2], ['h3', 3], ['h4', 4]] as const) {
      const { unmount } = render(<Heading as={tag}>Title</Heading>);
      expect(screen.getByRole('heading', { level })).toBeInTheDocument();
      unmount();
    }
  });

  it('defaults to h2', () => {
    render(<Heading>Default</Heading>);
    expect(screen.getByRole('heading', { level: 2 })).toBeInTheDocument();
  });

  it('lets Text pick its element', () => {
    const { container } = render(<Text as="span">inline</Text>);
    expect(container.querySelector('span')).toHaveTextContent('inline');
  });

  it('renders body text', () => {
    render(<Text>Body copy</Text>);
    expect(screen.getByText('Body copy')).toBeInTheDocument();
  });

  it('renders the muted, lead and small variants distinctly', () => {
    const { container } = render(
      <>
        <Muted>muted</Muted>
        <Lead>lead</Lead>
        <Small>small</Small>
      </>
    );
    const classes = ['muted', 'lead', 'small'].map((t) => screen.getByText(t).className);
    expect(new Set(classes).size).toBe(3);
    expect(container.childElementCount).toBe(3);
  });

  it('merges custom classNames', () => {
    render(<Text className="custom-x">t</Text>);
    expect(screen.getByText('t')).toHaveClass('custom-x');
  });

  it('forwards refs', () => {
    const h = React.createRef<HTMLHeadingElement>();
    const p = React.createRef<HTMLParagraphElement>();
    render(<><Heading ref={h}>h</Heading><Muted ref={p}>m</Muted></>);
    expect(h.current?.tagName).toMatch(/^H\d$/);
    expect(p.current?.tagName).toBe('P');
  });
});
