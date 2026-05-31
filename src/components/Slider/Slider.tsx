"use client";
import * as React from 'react';
import { sliderTrackVariants, sliderRangeVariants, sliderThumbBase, wrapperBase, type SliderOrientation } from './Slider.styles';
import { cn } from '../../utils/cn';

export interface SliderProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type' | 'value' | 'onChange'> {
  value?: number;
  defaultValue?: number;
  min?: number;
  max?: number;
  step?: number;
  onValueChange?: (value: number) => void;
  orientation?: SliderOrientation;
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

    return (
      <div className={cn(wrapperBase, orientation === 'vertical' && 'h-32 flex-col', className)}>
        <div className={sliderTrackVariants({ orientation })}>
          <div
            className={sliderRangeVariants({ orientation })}
            style={orientation === 'horizontal' ? { width: `${percentage}%` } : { height: `${percentage}%` }}
          />
        </div>
        <input
          ref={ref}
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={handleChange}
          disabled={disabled}
          className="sr-only"
          {...props}
        />
        <div
          className={sliderThumbBase}
          style={
            orientation === 'horizontal'
              ? { position: 'absolute', left: `${percentage}%`, transform: 'translateX(-50%)' }
              : { position: 'absolute', bottom: `${percentage}%`, transform: 'translateY(50%)' }
          }
          aria-hidden="true"
        />
      </div>
    );
  }
);

Slider.displayName = 'Slider';
