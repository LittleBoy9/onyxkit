"use client";
import * as React from 'react';
import { otpInputStyles, wrapperBase, separatorBase, type OTPInputSize } from './OTPInput.styles';
import { cn } from '../../utils/cn';

export interface OTPInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size' | 'value' | 'onChange'> {
  length?: number;
  size?: OTPInputSize;
  value?: string;
  onChange?: (value: string) => void;
  onComplete?: (value: string) => void;
  error?: boolean;
  separator?: React.ReactNode;
}

export const OTPInput = React.forwardRef<HTMLDivElement, OTPInputProps>(
  ({ length = 6, size = 'md', value = '', onChange, onComplete, error, separator, className, ...props }, ref) => {
    const [internalValue, setInternalValue] = React.useState(value.split(''));
    const inputRefs = React.useRef<(HTMLInputElement | null)[]>([]);

    React.useEffect(() => {
      const newValue = value.split('');
      if (JSON.stringify(newValue) !== JSON.stringify(internalValue)) {
        setInternalValue(newValue);
      }
    }, [value]);

    const handleChange = (index: number, e: React.ChangeEvent<HTMLInputElement>) => {
      const val = e.target.value;
      const digit = val.slice(-1);

      if (!/^\d*$/.test(digit)) return;

      const newValue = [...internalValue];
      newValue[index] = digit;
      setInternalValue(newValue);
      onChange?.(newValue.join(''));

      if (digit && index < length - 1) {
        inputRefs.current[index + 1]?.focus();
      }

      if (newValue.join('').length === length) {
        onComplete?.(newValue.join(''));
      }
    };

    const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === 'Backspace') {
        e.preventDefault();
        const newValue = [...internalValue];

        if (newValue[index]) {
          newValue[index] = '';
          setInternalValue(newValue);
          onChange?.(newValue.join(''));
        } else if (index > 0) {
          newValue[index - 1] = '';
          setInternalValue(newValue);
          onChange?.(newValue.join(''));
          inputRefs.current[index - 1]?.focus();
        }
      } else if (e.key === 'ArrowLeft' && index > 0) {
        inputRefs.current[index - 1]?.focus();
      } else if (e.key === 'ArrowRight' && index < length - 1) {
        inputRefs.current[index + 1]?.focus();
      }
    };

    const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
      e.preventDefault();
      const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, length);
      const newValue = pasted.split('');
      setInternalValue(newValue);
      onChange?.(pasted);

      if (pasted.length === length) {
        onComplete?.(pasted);
      }

      const focusIndex = Math.min(pasted.length, length - 1);
      inputRefs.current[focusIndex]?.focus();
    };

    return (
      <div ref={ref} className={cn(wrapperBase, className)}>
        {Array.from({ length }, (_, i) => (
          <React.Fragment key={i}>
            {separator && i > 0 && (
              <span className={separatorBase}>{separator}</span>
            )}
            <input
              ref={(el) => { inputRefs.current[i] = el; }}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={internalValue[i] || ''}
              onChange={(e) => handleChange(i, e)}
              onKeyDown={(e) => handleKeyDown(i, e)}
              onPaste={handlePaste}
              className={otpInputStyles({ size, error })}
              aria-label={`Digit ${i + 1}`}
              {...props}
            />
          </React.Fragment>
        ))}
      </div>
    );
  }
);

OTPInput.displayName = 'OTPInput';
