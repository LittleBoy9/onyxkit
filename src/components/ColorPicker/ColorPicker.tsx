"use client";
import * as React from 'react';
import {
  colorPickerStyles,
  colorPickerPreviewStyles,
  colorPickerHexInputStyles,
  colorPickerSwatchStyles,
} from './ColorPicker.styles';

const PRESET_COLORS = [
  '#ef4444', '#f97316', '#f59e0b', '#84cc16', '#22c55e',
  '#14b8a6', '#06b6d4', '#0ea5e9', '#3b82f6', '#6366f1',
  '#8b5cf6', '#a855f7', '#d946ef', '#ec4899', '#f43f5e',
  '#d4a373', '#78716c', '#52525b', '#3f3f46', '#27272a',
  '#18181b', '#0f0f11', '#ffffff', '#000000',
];

export interface ColorPickerProps extends React.HTMLAttributes<HTMLDivElement> {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
}

function isValidHex(hex: string): boolean {
  return /^#([0-9A-Fa-f]{3}){1,2}$/.test(hex);
}

export const ColorPicker = React.forwardRef<HTMLDivElement, ColorPickerProps>(
  (
    {
      value: controlledValue,
      defaultValue = '#d4a373',
      onValueChange,
      className,
      ...props
    },
    ref
  ) => {
    const isControlled = controlledValue !== undefined;
    const [internalValue, setInternalValue] = React.useState(defaultValue);
    const [inputValue, setInputValue] = React.useState(defaultValue);
    const value = isControlled ? controlledValue : internalValue;

    React.useEffect(() => {
      setInputValue(value);
    }, [value]);

    const update = (hex: string) => {
      if (!isValidHex(hex)) return;
      if (!isControlled) setInternalValue(hex);
      onValueChange?.(hex);
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      let hex = e.target.value;
      if (!hex.startsWith('#')) hex = '#' + hex;
      setInputValue(hex);
      if (isValidHex(hex)) {
        update(hex);
      }
    };

    const handleInputBlur = () => {
      if (!isValidHex(inputValue)) {
        setInputValue(value);
      }
    };

    return (
      <div ref={ref} className={colorPickerStyles(className)} {...props}>
        <div className="flex items-center gap-2 mb-3">
          <div
            className={colorPickerPreviewStyles()}
            style={{ backgroundColor: value }}
          />
          <input
            type="text"
            value={inputValue}
            onChange={handleInputChange}
            onBlur={handleInputBlur}
            maxLength={7}
            className={colorPickerHexInputStyles()}
          />
        </div>
        <div className="grid grid-cols-6 gap-1.5">
          {PRESET_COLORS.map((color) => (
            <button
              key={color}
              type="button"
              className={colorPickerSwatchStyles({ active: value.toLowerCase() === color.toLowerCase() })}
              style={{ backgroundColor: color }}
              onClick={() => update(color)}
              aria-label={`Select color ${color}`}
            />
          ))}
        </div>
      </div>
    );
  }
);
ColorPicker.displayName = 'ColorPicker';
