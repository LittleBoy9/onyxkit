import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import * as React from 'react';
import { Combobox } from './Combobox';

const options = [
  { value: 'react', label: 'React' },
  { value: 'vue', label: 'Vue' },
  { value: 'svelte', label: 'Svelte' },
];

const setup = (props: Record<string, unknown> = {}) => {
  const onValueChange = vi.fn();
  const utils = render(<Combobox options={options} onValueChange={onValueChange} {...props} />);
  return { ...utils, onValueChange };
};

const trigger = () => screen.getByRole('combobox');
const search = () => screen.getByLabelText('Filter options');

describe('Combobox', () => {
  it('shows the placeholder until something is chosen', () => {
    setup({ placeholder: 'Pick a framework' });
    expect(trigger()).toHaveTextContent('Pick a framework');
  });

  it('shows the selected label', () => {
    setup({ value: 'vue' });
    expect(trigger()).toHaveTextContent('Vue');
  });

  it('opens on click and lists the options', () => {
    setup();
    fireEvent.click(trigger());
    expect(screen.getByRole('listbox')).toBeInTheDocument();
    expect(screen.getAllByRole('option')).toHaveLength(3);
  });

  // A listbox may only contain options — the search box used to be inside it.
  it('keeps the search box outside the listbox', () => {
    setup();
    fireEvent.click(trigger());
    expect(screen.getByRole('listbox').contains(search())).toBe(false);
  });

  it('wires the trigger and search to the listbox', () => {
    setup();
    fireEvent.click(trigger());
    const list = screen.getByRole('listbox');
    expect(trigger()).toHaveAttribute('aria-controls', list.id);
    expect(trigger()).toHaveAttribute('aria-expanded', 'true');
    expect(search()).toHaveAttribute('aria-controls', list.id);
  });

  it('filters as you type', () => {
    setup();
    fireEvent.click(trigger());
    fireEvent.change(search(), { target: { value: 'v' } });
    expect(screen.getAllByRole('option').map((o) => o.textContent)).toEqual(['Vue', 'Svelte']);
  });

  it('shows an empty state when nothing matches', () => {
    setup();
    fireEvent.click(trigger());
    fireEvent.change(search(), { target: { value: 'zzz' } });
    expect(screen.getByText(/no options found/i)).toBeInTheDocument();
  });

  it('selects with the mouse', () => {
    const { onValueChange } = setup();
    fireEvent.click(trigger());
    fireEvent.click(screen.getByRole('option', { name: 'Svelte' }));
    expect(onValueChange).toHaveBeenCalledWith('svelte');
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
  });

  /* ── keyboard: the component had none of this ── */

  it('opens from the trigger with the arrow keys', () => {
    setup();
    trigger().focus();
    fireEvent.keyDown(trigger(), { key: 'ArrowDown' });
    expect(screen.getByRole('listbox')).toBeInTheDocument();
  });

  it('moves the active option with the arrow keys and commits with Enter', () => {
    const { onValueChange } = setup();
    fireEvent.click(trigger());
    fireEvent.keyDown(search(), { key: 'ArrowDown' });
    fireEvent.keyDown(search(), { key: 'Enter' });
    expect(onValueChange).toHaveBeenCalledWith('vue');
  });

  it('wraps at both ends', () => {
    const { onValueChange } = setup();
    fireEvent.click(trigger());
    fireEvent.keyDown(search(), { key: 'ArrowUp' }); // wraps to the last
    fireEvent.keyDown(search(), { key: 'Enter' });
    expect(onValueChange).toHaveBeenCalledWith('svelte');
  });

  it('jumps with Home and End', () => {
    const { onValueChange } = setup();
    fireEvent.click(trigger());
    fireEvent.keyDown(search(), { key: 'End' });
    fireEvent.keyDown(search(), { key: 'Enter' });
    expect(onValueChange).toHaveBeenCalledWith('svelte');

    fireEvent.click(trigger());
    fireEvent.keyDown(search(), { key: 'Home' });
    fireEvent.keyDown(search(), { key: 'Enter' });
    expect(onValueChange).toHaveBeenLastCalledWith('react');
  });

  it('tracks the active option with aria-activedescendant', () => {
    setup();
    fireEvent.click(trigger());
    const first = screen.getByRole('option', { name: 'React' });
    expect(search()).toHaveAttribute('aria-activedescendant', first.id);

    fireEvent.keyDown(search(), { key: 'ArrowDown' });
    expect(search()).toHaveAttribute(
      'aria-activedescendant',
      screen.getByRole('option', { name: 'Vue' }).id
    );
  });

  // Filtering changes what sits at each index; a stale highlight would commit
  // whatever happened to move into that slot.
  it('resets the highlight when the filter changes', () => {
    const { onValueChange } = setup();
    fireEvent.click(trigger());
    fireEvent.keyDown(search(), { key: 'End' });      // Svelte
    fireEvent.change(search(), { target: { value: 'v' } });
    fireEvent.keyDown(search(), { key: 'Enter' });
    expect(onValueChange).toHaveBeenCalledWith('vue'); // first match, not Svelte
  });

  it('closes on Escape without selecting', () => {
    const { onValueChange } = setup();
    fireEvent.click(trigger());
    fireEvent.keyDown(search(), { key: 'Escape' });
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
    expect(onValueChange).not.toHaveBeenCalled();
  });

  it('does not commit when Enter lands on an empty result', () => {
    const { onValueChange } = setup();
    fireEvent.click(trigger());
    fireEvent.change(search(), { target: { value: 'zzz' } });
    fireEvent.keyDown(search(), { key: 'Enter' });
    expect(onValueChange).not.toHaveBeenCalled();
  });

  it('marks the chosen option selected', () => {
    setup({ value: 'vue' });
    fireEvent.click(trigger());
    expect(screen.getByRole('option', { name: 'Vue' })).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('option', { name: 'React' })).toHaveAttribute('aria-selected', 'false');
  });

  it('does not open when disabled', () => {
    setup({ disabled: true });
    expect(trigger()).toBeDisabled();
    fireEvent.click(trigger());
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
  });

  it('closes on an outside click', () => {
    setup();
    fireEvent.click(trigger());
    fireEvent.mouseDown(document.body);
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
  });

  // It claimed HTMLDivElement while attaching the ref to the trigger button.
  it('forwards its ref to the trigger button', () => {
    const ref = React.createRef<HTMLButtonElement>();
    render(<Combobox options={options} ref={ref} />);
    expect(ref.current?.tagName).toBe('BUTTON');
  });
});
