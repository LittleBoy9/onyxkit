"use client";
import * as React from 'react';
import { sliderTrackVariants, sliderRangeVariants, sliderThumbBase, wrapperBase, type SliderOrientation } from './Slider.styles';
import { cn } from '../../utils/cn';
import type { SlotClassNames } from '../../utils/slots';

export type SliderSlot = 'base' | 'track' | 'range' | 'thumb' | 'input';

export interface SliderProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type' | 'value' | 'onChange'> {
  value?: number;
  defaultValue?: number;
  min?: number;
  max?: number;
  step?: number;
  onValueChange?: (value: number) => void;
  orientation?: SliderOrientation;
  /** Per-slot class overrides. `base` also merges with `className`. */
  classNames?: SlotClassNames<SliderSlot>;
}

export const Slider = React.forwardRef<HTMLInputElement, SliderProps>(
  (
    {
      value: controlledValue,
      defaultValue = 0,
      min = 0,
      max = 100,
      step = 1,
      onValueChange,
      orientation = 'horizontal',
      className,
      classNames,
      disabled,
      ...props
    },
    ref
  ) => {
    const isControlled = controlledValue !== undefined;
    const [internalValue, setInternalValue] = React.useState(defaultValue);

    const value = isControlled ? controlledValue : internalValue;

    const percentage = max > min ? ((value - min) / (max - min)) * 100 : 0;

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const newValue = parseFloat(e.target.value);
      if (!isControlled) {
        setInternalValue(newValue);
      }
      onValueChange?.(newValue);
    };

    const isVertical = orientation === 'vertical';

    return (
      <div
        data-slot="base"
        className={cn(wrapperBase, isVertical && 'h-32 flex-col', classNames?.base, className)}
      >
        <div data-slot="track" className={cn(sliderTrackVariants({ orientation }), classNames?.track)}>
          <div
            data-slot="range"
            className={cn(sliderRangeVariants({ orientation }), classNames?.range)}
            style={isVertical ? { height: `${percentage}%` } : { width: `${percentage}%` }}
          />
        </div>
        <div
          data-slot="thumb"
          className={cn(sliderThumbBase, 'pointer-events-none', disabled && 'opacity-40', classNames?.thumb)}
          style={
            isVertical
              ? { position: 'absolute', bottom: `${percentage}%`, transform: 'translateY(50%)' }
              : { position: 'absolute', left: `${percentage}%`, transform: 'translateX(-50%)' }
          }
          aria-hidden="true"
        />
        {/* The real control sits invisibly on top of the track so pointer drags,
            keyboard steps and assistive tech all hit the same element. */}
        <input
          ref={ref}
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={handleChange}
          disabled={disabled}
          data-slot="input"
          className={cn(
            'absolute inset-0 h-full w-full cursor-pointer opacity-0 disabled:cursor-not-allowed',
            isVertical && '[writing-mode:vertical-lr] [direction:rtl]',
            classNames?.input
          )}
          {...props}
        />
      </div>
    );
  }
);

Slider.displayName = 'Slider';
