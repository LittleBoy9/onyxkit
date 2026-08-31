import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Collapsible, CollapsibleTrigger, CollapsibleContent } from './Collapsible';

const setup = (props = {}) =>
  render(
    <Collapsible {...props}>
      <CollapsibleTrigger>Toggle</CollapsibleTrigger>
      <CollapsibleContent>Hidden content</CollapsibleContent>
    </Collapsible>
  );

const trigger = () => screen.getByRole('button', { name: 'Toggle' });
const panel = (c: HTMLElement) => c.querySelector('[data-slot="content"]')!;

describe('Collapsible', () => {
  it('renders closed by default', () => {
    const { container } = setup();
    expect(trigger()).toHaveAttribute('aria-expanded', 'false');
    expect(panel(container)).toHaveAttribute('data-state', 'closed');
  });

  /*
   * The panel stays mounted so its height can transition — it used to unmount,
   * which is why `transition-all` never did anything. Closed content must
   * therefore be inert: out of the tab order and the accessibility tree.
   */
  it('keeps a closed panel mounted but inert', () => {
    const { container } = setup();
    const content = panel(container);
    expect(content).toBeInTheDocument();
    expect(content).toHaveAttribute('inert');
    expect(content.className).toMatch(/grid-rows-\[0fr\]/);
  });

  it('drops inert and grows the row when open', () => {
    const { container } = setup({ defaultOpen: true });
    const content = panel(container);
    expect(content).not.toHaveAttribute('inert');
    expect(content.className).toMatch(/grid-rows-\[1fr\]/);
  });

  it('opens when the trigger is clicked', () => {
    const { container } = setup();
    fireEvent.click(trigger());
    expect(trigger()).toHaveAttribute('aria-expanded', 'true');
    expect(panel(container)).toHaveAttribute('data-state', 'open');
  });

  it('calls onOpenChange when toggled', () => {
    const onOpenChange = vi.fn();
    setup({ onOpenChange });
    fireEvent.click(trigger());
    expect(onOpenChange).toHaveBeenCalledWith(true);
    fireEvent.click(trigger());
    expect(onOpenChange).toHaveBeenLastCalledWith(false);
  });

  it('supports a controlled open state', () => {
    const onOpenChange = vi.fn();
    const { container } = setup({ open: true, onOpenChange });
    expect(panel(container)).toHaveAttribute('data-state', 'open');

    fireEvent.click(trigger());
    expect(onOpenChange).toHaveBeenCalledWith(false);
    expect(panel(container)).toHaveAttribute('data-state', 'open'); // did not move itself
  });

  it('wires the trigger to the panel', () => {
    const { container } = setup();
    const content = panel(container);
    expect(trigger()).toHaveAttribute('aria-controls', content.id);
    expect(content).toHaveAttribute('role', 'region');
    expect(content).toHaveAttribute('aria-labelledby', trigger().id);
  });

  it('does not toggle when disabled', () => {
    const onOpenChange = vi.fn();
    setup({ disabled: true, onOpenChange });
    expect(trigger()).toBeDisabled();
    fireEvent.click(trigger());
    expect(onOpenChange).not.toHaveBeenCalled();
  });

  /* ── icon ── */

  it('shows a chevron by default', () => {
    const { container } = setup();
    expect(container.querySelector('[data-slot="icon"]')?.tagName.toLowerCase()).toBe('svg');
  });

  it('shows a plus that becomes a minus', () => {
    const { container, rerender } = render(
      <Collapsible icon="plus">
        <CollapsibleTrigger>Toggle</CollapsibleTrigger>
        <CollapsibleContent>c</CollapsibleContent>
      </Collapsible>
    );
    const bars = () => container.querySelectorAll('[data-slot="icon"] span');
    expect(bars()).toHaveLength(2);
    // closed: the vertical bar is at full height, so the mark reads as +
    expect(bars()[1].className).toMatch(/scale-y-100/);

    rerender(
      <Collapsible icon="plus" open>
        <CollapsibleTrigger>Toggle</CollapsibleTrigger>
        <CollapsibleContent>c</CollapsibleContent>
      </Collapsible>
    );
    // open: it collapses away, leaving the horizontal bar — a minus
    expect(bars()[1].className).toMatch(/scale-y-0/);
  });

  it('can drop the icon', () => {
    const { container } = render(
      <Collapsible icon="none">
        <CollapsibleTrigger>Toggle</CollapsibleTrigger>
        <CollapsibleContent>c</CollapsibleContent>
      </Collapsible>
    );
    expect(container.querySelector('[data-slot="icon"]')).not.toBeInTheDocument();
  });

  it('puts the icon before the label when asked', () => {
    const { container } = render(
      <Collapsible iconPosition="start">
        <CollapsibleTrigger>Toggle</CollapsibleTrigger>
        <CollapsibleContent>c</CollapsibleContent>
      </Collapsible>
    );
    expect(container.querySelector('[data-slot="trigger"]')!.className).toMatch(/flex-row-reverse/);
  });

  it('applies the card variant', () => {
    const { container } = setup({ variant: 'card' });
    expect(container.querySelector('[data-slot="base"]')).toHaveAttribute('data-variant', 'card');
  });

  // animate-collapsible-up/down were never defined anywhere in the project.
  it('does not reference undefined animations', () => {
    const { container } = setup();
    expect(panel(container).className).not.toMatch(/animate-collapsible/);
  });
});
