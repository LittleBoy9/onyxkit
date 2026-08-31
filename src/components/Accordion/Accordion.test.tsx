import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from './Accordion';

function Three(props: Record<string, unknown> = {}) {
  return (
    <Accordion {...props}>
      {['one', 'two', 'three'].map((v) => (
        <AccordionItem key={v} value={v} disabled={v === 'three' && props.disableThird === true}>
          <AccordionTrigger>Section {v}</AccordionTrigger>
          <AccordionContent>Body {v}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}

const trig = (v: string) => screen.getByRole('button', { name: `Section ${v}` });
const panelFor = (c: HTMLElement, v: string) =>
  c.querySelector(`[data-value="${v}"] [data-slot="content"]`)!;

describe('Accordion', () => {
  it('renders all sections collapsed', () => {
    const { container } = render(<Three />);
    for (const v of ['one', 'two', 'three']) {
      expect(trig(v)).toHaveAttribute('aria-expanded', 'false');
      expect(panelFor(container, v)).toHaveAttribute('data-state', 'closed');
    }
  });

  // Panels stay mounted so their height can transition; closed ones must be
  // inert so they are neither tabbable nor announced.
  it('keeps closed panels mounted but inert', () => {
    const { container } = render(<Three />);
    const panel = panelFor(container, 'one');
    expect(panel).toBeInTheDocument();
    expect(panel).toHaveAttribute('inert');
    expect(panel.className).toMatch(/grid-rows-\[0fr\]/);
  });

  it('opens a section on click', () => {
    const { container } = render(<Three />);
    fireEvent.click(trig('two'));
    expect(trig('two')).toHaveAttribute('aria-expanded', 'true');
    expect(panelFor(container, 'two')).not.toHaveAttribute('inert');
  });

  it('opens one at a time by default', () => {
    const { container } = render(<Three />);
    fireEvent.click(trig('one'));
    fireEvent.click(trig('two'));
    expect(panelFor(container, 'one')).toHaveAttribute('data-state', 'closed');
    expect(panelFor(container, 'two')).toHaveAttribute('data-state', 'open');
  });

  it('keeps several open when type is multiple', () => {
    const { container } = render(<Three type="multiple" />);
    fireEvent.click(trig('one'));
    fireEvent.click(trig('two'));
    expect(panelFor(container, 'one')).toHaveAttribute('data-state', 'open');
    expect(panelFor(container, 'two')).toHaveAttribute('data-state', 'open');
  });

  it('only closes the open one when collapsible', () => {
    const { container } = render(<Three collapsible />);
    fireEvent.click(trig('one'));
    fireEvent.click(trig('one'));
    expect(panelFor(container, 'one')).toHaveAttribute('data-state', 'closed');
  });

  it('refuses to close the last one when not collapsible', () => {
    const { container } = render(<Three />);
    fireEvent.click(trig('one'));
    fireEvent.click(trig('one'));
    expect(panelFor(container, 'one')).toHaveAttribute('data-state', 'open');
  });

  it('reports the value', () => {
    const onValueChange = vi.fn();
    render(<Three onValueChange={onValueChange} />);
    fireEvent.click(trig('two'));
    expect(onValueChange).toHaveBeenCalledWith('two');
  });

  it('reports an array when type is multiple', () => {
    const onValueChange = vi.fn();
    render(<Three type="multiple" onValueChange={onValueChange} />);
    fireEvent.click(trig('one'));
    expect(onValueChange).toHaveBeenCalledWith(['one']);
  });

  it('honours a controlled value', () => {
    const { container } = render(<Three value="one" />);
    expect(panelFor(container, 'one')).toHaveAttribute('data-state', 'open');
    fireEvent.click(trig('two'));
    expect(panelFor(container, 'two')).toHaveAttribute('data-state', 'closed');
  });

  /* ── accessibility ── */

  it('wraps each trigger in a heading', () => {
    render(<Three headingLevel={4} />);
    const headings = screen.getAllByRole('heading', { level: 4 });
    expect(headings).toHaveLength(3);
    expect(headings[0]).toContainElement(trig('one'));
  });

  it('links each trigger to its panel', () => {
    const { container } = render(<Three />);
    const panel = panelFor(container, 'one');
    expect(trig('one')).toHaveAttribute('aria-controls', panel.id);
    expect(panel).toHaveAttribute('role', 'region');
    expect(panel).toHaveAttribute('aria-labelledby', trig('one').id);
  });

  it('moves focus between triggers with the arrow keys', () => {
    render(<Three />);
    trig('one').focus();

    fireEvent.keyDown(trig('one'), { key: 'ArrowDown' });
    expect(document.activeElement).toBe(trig('two'));

    fireEvent.keyDown(trig('two'), { key: 'ArrowUp' });
    expect(document.activeElement).toBe(trig('one'));

    // wraps around
    fireEvent.keyDown(trig('one'), { key: 'ArrowUp' });
    expect(document.activeElement).toBe(trig('three'));
  });

  it('jumps to the first and last with Home and End', () => {
    render(<Three />);
    trig('two').focus();
    fireEvent.keyDown(trig('two'), { key: 'End' });
    expect(document.activeElement).toBe(trig('three'));
    fireEvent.keyDown(trig('three'), { key: 'Home' });
    expect(document.activeElement).toBe(trig('one'));
  });

  it('skips a disabled trigger when arrowing', () => {
    render(<Three disableThird />);
    trig('two').focus();
    fireEvent.keyDown(trig('two'), { key: 'ArrowDown' });
    expect(document.activeElement).toBe(trig('one'));
  });

  it('does not open a disabled item', () => {
    const { container } = render(<Three disableThird />);
    expect(trig('three')).toBeDisabled();
    fireEvent.click(trig('three'));
    expect(panelFor(container, 'three')).toHaveAttribute('data-state', 'closed');
  });

  /* ── icon and variants ── */

  it('shows a plus marker when asked', () => {
    const { container } = render(<Three icon="plus" />);
    expect(container.querySelectorAll('[data-slot="icon"] span').length).toBeGreaterThan(0);
  });

  it('lets one trigger override the marker', () => {
    render(
      <Accordion icon="chevron">
        <AccordionItem value="a">
          <AccordionTrigger icon="none">A</AccordionTrigger>
          <AccordionContent>body</AccordionContent>
        </AccordionItem>
      </Accordion>
    );
    expect(document.querySelector('[data-slot="icon"]')).not.toBeInTheDocument();
  });

  it('applies the separated variant', () => {
    const { container } = render(<Three variant="separated" />);
    const root = container.querySelector('[data-slot="base"]')!;
    expect(root).toHaveAttribute('data-variant', 'separated');
    expect(root.className).toMatch(/gap-2/);
  });

  it('gives each part its own slot name', () => {
    const { container } = render(<Three />);
    expect(container.querySelector('[data-slot="base"]')).toBeInTheDocument();
    expect(container.querySelectorAll('[data-slot="item"]')).toHaveLength(3);
    expect(container.querySelectorAll('[data-slot="trigger"]')).toHaveLength(3);
    expect(container.querySelectorAll('[data-slot="content"]')).toHaveLength(3);
  });
});
