"use client";
import * as React from 'react';
import { toggleStyles, type ToggleStyleProps } from './Toggle.styles';
export type { ToggleVariant, ToggleSize } from './Toggle.styles';

export interface ToggleProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    ToggleStyleProps {
  pressed?: boolean;
  defaultPressed?: boolean;
  onPressedChange?: (pressed: boolean) => void;
}

export const Toggle = React.forwardRef<HTMLButtonElement, ToggleProps>(
  (
    {
      pressed: controlledPressed,
      defaultPressed = false,
      onPressedChange,
      variant = 'default',
      size = 'md',
      className,
      onClick,
      ...props
    },
    ref
  ) => {
    const isControlled = controlledPressed !== undefined;
    const [internalPressed, setInternalPressed] = React.useState(defaultPressed);

    const pressed = isControlled ? controlledPressed : internalPressed;

    const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
      const next = !pressed;
      if (!isControlled) {
        setInternalPressed(next);
      }
      onPressedChange?.(next);
      onClick?.(e);
    };

    return (
      <button
        ref={ref}
        type="button"
        aria-pressed={pressed}
        data-state={pressed ? 'on' : 'off'}
        className={toggleStyles({ variant, size, className })}
        onClick={handleClick}
        {...props}
      />
    );
  }
);

Toggle.displayName = 'Toggle';
