import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import * as React from 'react';
import { EmptyState } from './EmptyState';

describe('EmptyState', () => {
  it('renders heading, description and action', () => {
    render(
      <EmptyState
        heading="No projects yet"
        description="Create your first project."
        action={<button>New project</button>}
      />
    );
    expect(screen.getByRole('heading', { name: 'No projects yet' })).toBeInTheDocument();
    expect(screen.getByText('Create your first project.')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'New project' })).toBeInTheDocument();
  });

  // A bare EmptyState used to render an empty box when no icon was passed.
  it('falls back to a default icon', () => {
    const { container } = render(<EmptyState heading="Nothing here" />);
    expect(container.querySelector('[data-slot="icon"] svg')).toBeInTheDocument();
  });

  it('uses a supplied icon instead', () => {
    const { container } = render(
      <EmptyState heading="x" icon={<svg data-testid="custom" />} />
    );
    expect(screen.getByTestId('custom')).toBeInTheDocument();
    expect(container.querySelectorAll('[data-slot="icon"] svg')).toHaveLength(1);
  });

  it('can drop the icon entirely', () => {
    const { container } = render(<EmptyState heading="x" hideIcon />);
    expect(container.querySelector('[data-slot="icon"]')).not.toBeInTheDocument();
  });

  it('renders a second action beside the first', () => {
    render(
      <EmptyState heading="x" action={<button>Create</button>} secondaryAction={<button>Import</button>} />
    );
    expect(screen.getByRole('button', { name: 'Create' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Import' })).toBeInTheDocument();
  });

  it('omits the action row when there is no action', () => {
    const { container } = render(<EmptyState heading="x" />);
    expect(container.querySelector('[data-slot="action"]')).not.toBeInTheDocument();
  });

  it('applies variant and size', () => {
    const { container, rerender } = render(<EmptyState heading="x" variant="solid" size="lg" />);
    const base = () => container.querySelector('[data-slot="base"]')!;
    expect(base()).toHaveAttribute('data-variant', 'solid');
    expect(base()).toHaveAttribute('data-size', 'lg');
    expect(base().className).not.toMatch(/border-dashed/);

    rerender(<EmptyState heading="x" variant="dashed" />);
    expect(base().className).toMatch(/border-dashed/);
  });

  it('drops all chrome for the plain variant', () => {
    const { container } = render(<EmptyState heading="x" variant="plain" />);
    const base = container.querySelector('[data-slot="base"]')!;
    expect(base.className).not.toMatch(/border-veil-border/);
    expect(base.className).not.toMatch(/bg-veil-surface/);
  });

  // Decoration is behind the content, so it must never swallow a click on the
  // action button underneath it.
  it('keeps the decoration behind and non-interactive', () => {
    const { container } = render(<EmptyState heading="x" />);
    const deco = container.querySelector('[data-slot="decoration"]')!;
    expect(deco.className).toMatch(/-z-10/);
    expect(deco.className).toMatch(/pointer-events-none/);
    expect(deco).toHaveAttribute('aria-hidden', 'true');
  });

  it('leaves the plain variant undecorated unless asked', () => {
    const { container, rerender } = render(<EmptyState heading="x" variant="plain" />);
    expect(container.querySelector('[data-slot="decoration"]')).not.toBeInTheDocument();

    rerender(<EmptyState heading="x" variant="plain" decorated />);
    expect(container.querySelector('[data-slot="decoration"]')).toBeInTheDocument();
  });

  it('forwards its ref and merges className and slots', () => {
    const ref = React.createRef<HTMLDivElement>();
    const { container } = render(
      <EmptyState ref={ref} heading="x" className="custom-x" classNames={{ title: 'custom-title' }} />
    );
    expect(ref.current).toBeInstanceOf(HTMLDivElement);
    expect(ref.current).toHaveClass('custom-x');
    expect(container.querySelector('[data-slot="title"]')).toHaveClass('custom-title');
  });
});
