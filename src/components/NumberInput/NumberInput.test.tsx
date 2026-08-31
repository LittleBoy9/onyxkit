import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import * as React from 'react';
import { NumberInput } from './NumberInput';

const field = () => screen.getByRole('spinbutton');
const dec = () => screen.getByRole('button', { name: 'Decrease' });
const inc = () => screen.getByRole('button', { name: 'Increase' });

describe('NumberInput', () => {
  it('renders the default value', () => {
    render(<NumberInput defaultValue={5} />);
    expect(field()).toHaveValue(5);
  });

  it('steps up and down', () => {
    const onValueChange = vi.fn();
    render(<NumberInput defaultValue={5} onValueChange={onValueChange} />);
    fireEvent.click(inc());
    expect(onValueChange).toHaveBeenLastCalledWith(6);
    fireEvent.click(dec());
    expect(onValueChange).toHaveBeenLastCalledWith(5);
  });

  it('honours a custom step', () => {
    const onValueChange = vi.fn();
    render(<NumberInput defaultValue={0} step={0.5} onValueChange={onValueChange} />);
    fireEvent.click(inc());
    expect(onValueChange).toHaveBeenLastCalledWith(0.5);
  });

  it('disables the buttons at the bounds', () => {
    const { rerender } = render(<NumberInput value={0} min={0} max={10} />);
    expect(dec()).toBeDisabled();
    expect(inc()).toBeEnabled();

    rerender(<NumberInput value={10} min={0} max={10} />);
    expect(dec()).toBeEnabled();
    expect(inc()).toBeDisabled();
  });

  it('clamps a step to the bounds', () => {
    const onValueChange = vi.fn();
    render(<NumberInput defaultValue={9} max={10} step={5} onValueChange={onValueChange} />);
    fireEvent.click(inc());
    expect(onValueChange).toHaveBeenLastCalledWith(10);
  });

  /*
   * It bound the input straight to the number and dropped anything that did
   * not parse, so clearing the field snapped the old value back and you could
   * never select-all and retype.
   */
  it('lets the field be cleared while typing', () => {
    render(<NumberInput defaultValue={42} />);
    fireEvent.change(field(), { target: { value: '' } });
    expect(field()).toHaveValue(null);
  });

  /*
   * It also clamped on every keystroke, so with min={10} typing "5" on the way
   * to "50" jumped to 10 and swallowed the rest.
   */
  it('does not clamp mid-typing', () => {
    render(<NumberInput defaultValue={20} min={10} />);
    fireEvent.change(field(), { target: { value: '5' } });
    expect(field()).toHaveValue(5);          // not snapped to 10
    fireEvent.change(field(), { target: { value: '50' } });
    expect(field()).toHaveValue(50);
  });

  it('clamps on blur instead', () => {
    const onValueChange = vi.fn();
    render(<NumberInput defaultValue={20} min={10} onValueChange={onValueChange} />);
    fireEvent.change(field(), { target: { value: '5' } });
    fireEvent.blur(field());
    expect(onValueChange).toHaveBeenLastCalledWith(10);
    expect(field()).toHaveValue(10);
  });

  it('falls back to the last good value when left empty', () => {
    render(<NumberInput defaultValue={7} />);
    fireEvent.change(field(), { target: { value: '' } });
    fireEvent.blur(field());
    expect(field()).toHaveValue(7);
  });

  it('reports typed values as they are entered', () => {
    const onValueChange = vi.fn();
    render(<NumberInput defaultValue={1} onValueChange={onValueChange} />);
    fireEvent.change(field(), { target: { value: '123' } });
    expect(onValueChange).toHaveBeenLastCalledWith(123);
  });

  it('drops a stale draft when stepping', () => {
    render(<NumberInput defaultValue={5} />);
    fireEvent.change(field(), { target: { value: '' } });
    fireEvent.click(inc());
    expect(field()).toHaveValue(6);
  });

  it('honours a controlled value', () => {
    const onValueChange = vi.fn();
    render(<NumberInput value={3} onValueChange={onValueChange} />);
    fireEvent.click(inc());
    expect(onValueChange).toHaveBeenCalledWith(4);
    expect(field()).toHaveValue(3); // did not move itself
  });

  it('disables everything when disabled', () => {
    render(<NumberInput defaultValue={1} disabled />);
    expect(field()).toBeDisabled();
    expect(inc()).toBeDisabled();
    expect(dec()).toBeDisabled();
  });

  it('forwards its ref to the input', () => {
    const ref = React.createRef<HTMLInputElement>();
    render(<NumberInput defaultValue={1} ref={ref} />);
    expect(ref.current?.tagName).toBe('INPUT');
  });

  it('composes with a consumer onBlur', () => {
    const onBlur = vi.fn();
    render(<NumberInput defaultValue={1} onBlur={onBlur} />);
    fireEvent.blur(field());
    expect(onBlur).toHaveBeenCalled();
  });
});
