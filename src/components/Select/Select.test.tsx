import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import * as React from 'react';
import { Select } from './Select';

const options = [
  { value: 'uk', label: 'United Kingdom' },
  { value: 'de', label: 'Germany' },
  { value: 'jp', label: 'Japan', disabled: true },
];

describe('Select', () => {
  it('renders a combobox showing the placeholder', () => {
    render(<Select options={options} placeholder="Pick one" />);
    expect(screen.getByRole('combobox')).toHaveTextContent('Pick one');
  });

  it('opens the listbox on click and lists every option', () => {
    render(<Select options={options} />);
    fireEvent.click(screen.getByRole('combobox'));

    expect(screen.getByRole('listbox')).toBeInTheDocument();
    expect(screen.getAllByRole('option')).toHaveLength(3);
  });

  it('selects an option and reports it', () => {
    const onValueChange = vi.fn();
    render(<Select options={options} onValueChange={onValueChange} />);

    fireEvent.click(screen.getByRole('combobox'));
    fireEvent.click(screen.getByRole('option', { name: /germany/i }));

    expect(onValueChange).toHaveBeenCalledWith('de');
    expect(screen.getByRole('combobox')).toHaveTextContent('Germany');
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
  });

  it('does not select a disabled option', () => {
    const onValueChange = vi.fn();
    render(<Select options={options} onValueChange={onValueChange} />);

    fireEvent.click(screen.getByRole('combobox'));
    fireEvent.click(screen.getByRole('option', { name: /japan/i }));

    expect(onValueChange).not.toHaveBeenCalled();
    expect(screen.getByRole('listbox')).toBeInTheDocument();
  });

  it('opens with the keyboard and commits with Enter', () => {
    const onValueChange = vi.fn();
    render(<Select options={options} onValueChange={onValueChange} />);

    screen.getByRole('combobox').focus();
    fireEvent.keyDown(screen.getByRole('combobox'), { key: 'ArrowDown' });
    expect(screen.getByRole('listbox')).toBeInTheDocument();

    fireEvent.keyDown(screen.getByRole('combobox'), { key: 'ArrowDown' });
    fireEvent.keyDown(screen.getByRole('combobox'), { key: 'Enter' });
    expect(onValueChange).toHaveBeenCalledWith('de');
  });

  it('skips disabled options when arrowing', () => {
    const onValueChange = vi.fn();
    render(<Select options={options} onValueChange={onValueChange} />);

    screen.getByRole('combobox').focus();
    // open on uk, down -> de, down wraps past the disabled jp back to uk
    const trigger = screen.getByRole('combobox');
    fireEvent.keyDown(trigger, { key: 'ArrowDown' });
    fireEvent.keyDown(trigger, { key: 'ArrowDown' });
    fireEvent.keyDown(trigger, { key: 'ArrowDown' });
    fireEvent.keyDown(trigger, { key: 'Enter' });
    expect(onValueChange).toHaveBeenCalledWith('uk');
  });

  it('closes on Escape without selecting', () => {
    const onValueChange = vi.fn();
    render(<Select options={options} onValueChange={onValueChange} />);

    fireEvent.click(screen.getByRole('combobox'));
    fireEvent.keyDown(document, { key: 'Escape' });

    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
    expect(onValueChange).not.toHaveBeenCalled();
  });

  it('marks the selected option with aria-selected', () => {
    render(<Select options={options} defaultValue="de" />);
    fireEvent.click(screen.getByRole('combobox'));

    expect(screen.getByRole('option', { name: /germany/i })).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('option', { name: /united kingdom/i })).toHaveAttribute('aria-selected', 'false');
  });

  it('honours a controlled value', () => {
    const onValueChange = vi.fn();
    render(<Select options={options} value="uk" onValueChange={onValueChange} />);

    fireEvent.click(screen.getByRole('combobox'));
    fireEvent.click(screen.getByRole('option', { name: /germany/i }));

    // reports the change but does not move on its own
    expect(onValueChange).toHaveBeenCalledWith('de');
    expect(screen.getByRole('combobox')).toHaveTextContent('United Kingdom');
  });

  it('wires label, error and aria-invalid together', () => {
    render(<Select options={options} label="Country" error="Required" />);
    const trigger = screen.getByRole('combobox');

    expect(trigger).toHaveAttribute('aria-invalid', 'true');
    expect(trigger).toHaveAccessibleDescription('Required');
    expect(screen.getByText('Country')).toHaveAttribute('for', trigger.id);
  });

  it('posts its value through a hidden input when named', () => {
    const { container } = render(<Select options={options} name="country" defaultValue="jp" />);
    expect(container.querySelector('input[name="country"]')).toHaveValue('jp');
  });

  it('renders an empty message with no options', () => {
    render(<Select options={[]} emptyMessage="Nothing here" />);
    fireEvent.click(screen.getByRole('combobox'));
    expect(screen.getByText('Nothing here')).toBeInTheDocument();
  });

  it('renders group headings once per group', () => {
    render(
      <Select
        options={[
          { value: 'uk', label: 'United Kingdom', group: 'Europe' },
          { value: 'de', label: 'Germany', group: 'Europe' },
          { value: 'jp', label: 'Japan', group: 'Asia' },
        ]}
      />
    );
    fireEvent.click(screen.getByRole('combobox'));
    expect(screen.getAllByText('Europe')).toHaveLength(1);
    expect(screen.getAllByText('Asia')).toHaveLength(1);
  });

  it('renders a real select when native', () => {
    render(<Select options={options} native label="Country" />);
    const el = screen.getByLabelText('Country');
    expect(el.tagName).toBe('SELECT');
    expect(el.querySelectorAll('option')).toHaveLength(4); // + placeholder
  });

  it('does not open when disabled', () => {
    render(<Select options={options} disabled />);
    fireEvent.click(screen.getByRole('combobox'));
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
  });

  it('forwards its ref to the trigger', () => {
    const ref = React.createRef<HTMLButtonElement>();
    render(<Select options={options} ref={ref} />);
    expect(ref.current?.tagName).toBe('BUTTON');
  });

  it('merges a custom className onto the trigger', () => {
    render(<Select options={options} className="custom-x" />);
    expect(screen.getByRole('combobox')).toHaveClass('custom-x');
  });
});
