import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { ColorPicker } from './ColorPicker';

const setup = (props: Record<string, unknown> = {}) => {
  const onValueChange = vi.fn();
  const utils = render(<ColorPicker onValueChange={onValueChange} {...props} />);
  return { ...utils, onValueChange };
};

const hexField = () => screen.getByRole('textbox');

describe('ColorPicker', () => {
  it('shows the current value', () => {
    setup({ value: '#FF0000' });
    expect(hexField()).toHaveValue('#FF0000');
  });

  it('accepts a valid six-digit hex', () => {
    const { onValueChange } = setup({ defaultValue: '#000000' });
    fireEvent.change(hexField(), { target: { value: '#1A2B3C' } });
    expect(onValueChange).toHaveBeenCalledWith('#1A2B3C');
  });

  it('accepts shorthand three-digit hex', () => {
    const { onValueChange } = setup({ defaultValue: '#000000' });
    fireEvent.change(hexField(), { target: { value: '#abc' } });
    expect(onValueChange).toHaveBeenCalledWith('#abc');
  });

  it('adds the missing hash', () => {
    const { onValueChange } = setup({ defaultValue: '#000000' });
    fireEvent.change(hexField(), { target: { value: '00FF00' } });
    expect(onValueChange).toHaveBeenCalledWith('#00FF00');
  });

  // A half-typed hex must not be reported as a colour.
  it('ignores an incomplete or invalid hex', () => {
    const { onValueChange } = setup({ defaultValue: '#000000' });
    fireEvent.change(hexField(), { target: { value: '#12' } });
    fireEvent.change(hexField(), { target: { value: '#GGGGGG' } });
    expect(onValueChange).not.toHaveBeenCalled();
  });

  it('keeps typing visible even while the value is invalid', () => {
    setup({ defaultValue: '#000000' });
    fireEvent.change(hexField(), { target: { value: '#12' } });
    expect(hexField()).toHaveValue('#12');
  });

  it('picks a preset swatch', () => {
    const { container, onValueChange } = setup({ defaultValue: '#000000' });
    const swatches = container.querySelectorAll('[data-slot="swatch"]');
    expect(swatches.length).toBeGreaterThan(0);
    fireEvent.click(swatches[1]);
    expect(onValueChange).toHaveBeenCalled();
    expect(onValueChange.mock.calls[0][0]).toMatch(/^#[0-9A-Fa-f]{3,6}$/);
  });

  // Duplicate presets would collide as React keys and mislead the eye.
  it('has no duplicate presets', () => {
    const { container } = setup();
    const colours = [...container.querySelectorAll('[data-slot="swatch"]')].map(
      (s) => getComputedStyle(s).backgroundColor || s.getAttribute('style')
    );
    expect(new Set(colours).size).toBe(colours.length);
  });

  it('honours a controlled value', () => {
    const { onValueChange } = setup({ value: '#111111' });
    fireEvent.change(hexField(), { target: { value: '#222222' } });
    expect(onValueChange).toHaveBeenCalledWith('#222222');
    expect(hexField()).toHaveValue('#222222');
  });

  it('shows a preview of the chosen colour', () => {
    const { container } = setup({ value: '#FF0000' });
    const preview = container.querySelector('[data-slot="preview"]') as HTMLElement;
    expect(preview.getAttribute('style')).toContain('rgb(255, 0, 0)');
  });
});
