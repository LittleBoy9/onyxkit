import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import * as React from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardMedia, CardContent, CardFooter } from './Card';

describe('Card', () => {
  it('renders every part', () => {
    render(
      <Card>
        <CardHeader action={<button>Menu</button>}>
          <CardTitle>Team plan</CardTitle>
          <CardDescription>£29 per user</CardDescription>
        </CardHeader>
        <CardContent>Body</CardContent>
        <CardFooter>Footer</CardFooter>
      </Card>
    );
    expect(screen.getByRole('heading', { name: 'Team plan' })).toBeInTheDocument();
    expect(screen.getByText('£29 per user')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Menu' })).toBeInTheDocument();
  });

  it('lets the title pick its heading level', () => {
    render(<Card><CardTitle as="h2">T</CardTitle></Card>);
    expect(screen.getByRole('heading', { level: 2 })).toBeInTheDocument();
  });

  it('cascades size to the parts', () => {
    const { container } = render(
      <Card size="lg">
        <CardHeader><CardTitle>T</CardTitle></CardHeader>
        <CardContent>c</CardContent>
      </Card>
    );
    expect(container.querySelector('[data-slot="base"]')).toHaveAttribute('data-size', 'lg');
    expect(container.querySelector('[data-slot="header"]')).toHaveClass('p-7');
    expect(container.querySelector('[data-slot="content"]')).toHaveClass('p-7');
    expect(container.querySelector('[data-slot="title"]')).toHaveClass('text-lg');
  });

  it('applies variants', () => {
    const { container, rerender } = render(<Card variant="accent">c</Card>);
    expect(container.querySelector('[data-slot="base"]')).toHaveAttribute('data-variant', 'accent');
    rerender(<Card variant="outline">c</Card>);
    expect(container.querySelector('[data-slot="base"]')!.className).toMatch(/border-veil-border-strong/);
  });

  // A clickable card has to be reachable and operable without a mouse.
  it('makes an interactive card keyboard operable', () => {
    const onClick = vi.fn();
    render(<Card interactive onClick={onClick}>c</Card>);
    const card = screen.getByText('c');
    expect(card).toHaveAttribute('tabindex', '0');

    fireEvent.keyDown(card, { key: 'Enter' });
    expect(onClick).toHaveBeenCalledTimes(1);
    fireEvent.keyDown(card, { key: ' ' });
    expect(onClick).toHaveBeenCalledTimes(2);
  });

  it('leaves a static card out of the tab order', () => {
    const { container } = render(<Card>c</Card>);
    expect(container.querySelector('[data-slot="base"]')).not.toHaveAttribute('tabindex');
  });

  it('renders media with a ratio and rounds the matching edge', () => {
    const { container } = render(
      <Card><CardMedia ratio="4/3"><img alt="" src="/x.jpg" /></CardMedia></Card>
    );
    const media = container.querySelector('[data-slot="media"]') as HTMLElement;
    expect(media).toHaveStyle({ aspectRatio: '4/3' });
    expect(media.className).toMatch(/rounded-t-veil-lg/);
  });

  it('adds dividers only when asked', () => {
    const { container, rerender } = render(
      <Card><CardHeader>h</CardHeader><CardFooter>f</CardFooter></Card>
    );
    expect(container.querySelector('[data-slot="header"]')!.className).not.toMatch(/border-b/);

    rerender(<Card><CardHeader divider>h</CardHeader><CardFooter divider>f</CardFooter></Card>);
    expect(container.querySelector('[data-slot="header"]')!.className).toMatch(/border-b/);
    expect(container.querySelector('[data-slot="footer"]')!.className).toMatch(/border-t/);
  });

  it('forwards refs and merges className', () => {
    const ref = React.createRef<HTMLDivElement>();
    render(<Card ref={ref} className="custom-x">c</Card>);
    expect(ref.current).toBeInstanceOf(HTMLDivElement);
    expect(ref.current).toHaveClass('custom-x');
  });
});
