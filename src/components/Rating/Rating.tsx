"use client";
import * as React from 'react';
import { ratingStyles, ratingStarStyles } from './Rating.styles';

export type RatingSize = 'sm' | 'md' | 'lg';

export interface RatingProps extends React.HTMLAttributes<HTMLDivElement> {
  value?: number;
  defaultValue?: number;
  onValueChange?: (value: number) => void;
  max?: number;
  readonly?: boolean;
  size?: RatingSize;
}

function StarIcon({ filled, half }: { filled?: boolean; half?: boolean }) {
  if (half) {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-full w-full">
        <defs>
          <linearGradient id="half">
            <stop offset="50%" stopColor="currentColor" />
            <stop offset="50%" stopColor="transparent" />
          </linearGradient>
        </defs>
        <path
          d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
          fill="url(#half)"
          stroke="currentColor"
          strokeWidth="1.5"
        />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.5" className="h-full w-full">
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  );
}

export const Rating = React.forwardRef<HTMLDivElement, RatingProps>(
  (
    {
      value: controlledValue,
      defaultValue = 0,
      onValueChange,
      max = 5,
      readonly,
      size = 'md',
      className,
      ...props
    },
    ref
  ) => {
    const isControlled = controlledValue !== undefined;
    const [internalValue, setInternalValue] = React.useState(defaultValue);
    const [hoverValue, setHoverValue] = React.useState(0);

    const value = isControlled ? controlledValue : internalValue;
    const displayValue = hoverValue || value;

    const handleClick = (index: number) => {
      if (readonly) return;
      const next = index + 1;
      if (!isControlled) setInternalValue(next);
      onValueChange?.(next);
    };

    return (
      <div ref={ref} className={ratingStyles({ readonly, className })} {...props}>
        {Array.from({ length: max }, (_, i) => {
          const filled = i < Math.floor(displayValue);
          const half = !filled && i < displayValue;
          return (
            <button
              key={i}
              type="button"
              disabled={readonly}
              className={ratingStarStyles({ filled: filled || half, size })}
              onMouseEnter={() => !readonly && setHoverValue(i + 1)}
              onMouseLeave={() => setHoverValue(0)}
              onClick={() => handleClick(i)}
              aria-label={`Rate ${i + 1} out of ${max}`}
            >
              <StarIcon filled={filled} half={half} />
            </button>
          );
        })}
      </div>
    );
  }
);
Rating.displayName = 'Rating';
