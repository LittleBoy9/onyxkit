import * as React from 'react';
import { inputVariants } from './Input.styles';
import { cn } from '../../utils/cn';

export interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  inputSize?: 'sm' | 'md' | 'lg';
  error?: boolean;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ inputSize, error, className, ...props }, ref) => {
    return (
      <input
        ref={ref}
        className={cn(inputVariants({ size: inputSize, error }), className)}
        {...props}
      />
    );
  }
);

Input.displayName = 'Input';
