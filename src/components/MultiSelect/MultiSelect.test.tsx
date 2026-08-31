import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MultiSelect } from './MultiSelect';

const options = [
  { value: 'react', label: 'React' },
  { value: 'vue', label: 'Vue' },
  { value: 'angular', label: 'Angular', disabled: true },
  { value: 'svelte', label: 'Svelte' },
];

const setup = (props: Record<string, unknown> = {}) => {
  const onValueChange = vi.fn();
  const utils = render(<MultiSelect options={options} onValueChange={onValueChange} {...props} />);
  return { ...utils, onValueChange };
};

const trigger = () => screen.getByRole('combobox');
const list = () => screen.getByRole('listbox');
const option = (name: string) => screen.getByRole('option', { name: new RegExp(name) });

describe('MultiSelect', () => {
  it('shows the placeholder until something is chosen', () => {
    setup({ placeholder: 'Pick some' });
    expect(trigger()).toHaveTextContent('Pick some');
  });

  it('lists the chosen labels', () => {
    setup({ value: ['react', 'vue'] });
    expect(trigger()).toHaveTextContent('React, Vue');
  });

  // The options had no listbox parent, which is invalid.
  it('puts the options in a multiselectable listbox', () => {
    setup();
    fireEvent.click(trigger());
    expect(list()).toHaveAttribute('aria-multiselectable', 'true');
    expect(screen.getAllByRole('option')).toHaveLength(4);
    expect(trigger()).toHaveAttribute('aria-controls', list().id);
    expect(trigger()).toHaveAttribute('aria-haspopup', 'listbox');
  });

  it('toggles a value on click and stays open', () => {
    const { onValueChange } = setup();
    fireEvent.click(trigger());
    fireEvent.click(option('Vue'));
    expect(onValueChange).toHaveBeenCalledWith(['vue']);
    expect(list()).toBeInTheDocument();
  });

  it('removes a value that is already chosen', () => {
    const { onValueChange } = setup({ value: ['react', 'vue'] });
    fireEvent.click(trigger());
    fireEvent.click(option('React'));
    expect(onValueChange).toHaveBeenCalledWith(['vue']);
  });

  it('ignores a disabled option', () => {
    const { onValueChange } = setup();
    fireEvent.click(trigger());
    fireEvent.click(option('Angular'));
    expect(onValueChange).not.toHaveBeenCalled();
    expect(option('Angular')).toHaveAttribute('aria-disabled', 'true');
  });

  /* ── keyboard: it had none ── */

  it('opens from the trigger with the arrow keys', () => {
    setup();
    trigger().focus();
    fireEvent.keyDown(trigger(), { key: 'ArrowDown' });
    expect(list()).toBeInTheDocument();
  });

  it('moves with the arrow keys and toggles with Enter', () => {
    const { onValueChange } = setup();
    fireEvent.click(trigger());
    fireEvent.keyDown(list(), { key: 'ArrowDown' });
    fireEvent.keyDown(list(), { key: 'Enter' });
    expect(onValueChange).toHaveBeenCalledWith(['vue']);
  });

  it('skips a disabled option when arrowing', () => {
    const { onValueChange } = setup();
    fireEvent.click(trigger());
    fireEvent.keyDown(list(), { key: 'ArrowDown' }); // vue
    fireEvent.keyDown(list(), { key: 'ArrowDown' }); // skips angular -> svelte
    fireEvent.keyDown(list(), { key: 'Enter' });
    expect(onValueChange).toHaveBeenCalledWith(['svelte']);
  });

  it('tracks the active option', () => {
    setup();
    fireEvent.click(trigger());
    expect(list()).toHaveAttribute('aria-activedescendant', option('React').id);
    fireEvent.keyDown(list(), { key: 'End' });
    expect(list()).toHaveAttribute('aria-activedescendant', option('Svelte').id);
  });

  it('stays open while toggling several', () => {
    const { onValueChange } = setup();
    fireEvent.click(trigger());
    fireEvent.keyDown(list(), { key: 'Enter' });
    fireEvent.keyDown(list(), { key: 'ArrowDown' });
    fireEvent.keyDown(list(), { key: 'Enter' });
    expect(onValueChange).toHaveBeenLastCalledWith(['react', 'vue']);
    expect(list()).toBeInTheDocument();
  });

  it('closes on Escape and returns focus to the trigger', () => {
    setup();
    fireEvent.click(trigger());
    fireEvent.keyDown(list(), { key: 'Escape' });
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
    expect(document.activeElement).toBe(trigger());
  });

  it('marks chosen options selected', () => {
    setup({ value: ['vue'] });
    fireEvent.click(trigger());
    expect(option('Vue')).toHaveAttribute('aria-selected', 'true');
    expect(option('React')).toHaveAttribute('aria-selected', 'false');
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

  it('honours a controlled value', () => {
    const { onValueChange } = setup({ value: ['react'] });
    fireEvent.click(trigger());
    fireEvent.click(option('Vue'));
    expect(onValueChange).toHaveBeenCalledWith(['react', 'vue']);
    expect(option('Vue')).toHaveAttribute('aria-selected', 'false'); // did not move itself
  });
});
