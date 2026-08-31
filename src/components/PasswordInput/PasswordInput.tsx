"use client";
import * as React from 'react';
import {
  passwordInputWrapperStyles,
  passwordInputStyles,
  passwordInputToggleStyles,
} from './PasswordInput.styles';
import { cn } from '../../utils/cn';
import type { SlotClassNames } from '../../utils/slots';

export type PasswordInputSlot = 'base' | 'input' | 'toggle';

export interface PasswordInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  /** Per-slot class overrides. `input` also merges with `className`. */
  classNames?: SlotClassNames<PasswordInputSlot>;
}

export const PasswordInput = React.forwardRef<HTMLInputElement, PasswordInputProps>(
  ({ className, classNames, ...props }, ref) => {
    const [visible, setVisible] = React.useState(false);

    return (
      <div data-slot="base" className={cn(passwordInputWrapperStyles(), classNames?.base)}>
        <input
          ref={ref}
          type={visible ? 'text' : 'password'}
          data-slot="input"
          className={passwordInputStyles(cn(classNames?.input, className))}
          {...props}
        />
        <button
          type="button"
          tabIndex={-1}
          data-slot="toggle"
          className={cn(passwordInputToggleStyles(), classNames?.toggle)}
          onClick={() => setVisible((v) => !v)}
          aria-label={visible ? 'Hide password' : 'Show password'}
        >
          {visible ? (
            <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
              <path d="M13.3536 2.35355C13.5488 2.15829 13.5488 1.84171 13.3536 1.64645C13.1583 1.45118 12.8417 1.45118 12.6464 1.64645L10.6828 3.61012C9.70652 3.21671 8.59159 3 7.5 3C5.39294 3 3.58333 3.94711 2.41592 5.26637L1.91415 5.85668C1.70828 6.09943 1.70828 6.45748 1.91415 6.70023L2.41592 7.29054C3.17977 8.17658 4.21968 8.88819 5.46667 9.29109L1.64645 13.1113C1.45118 13.3066 1.45118 13.6232 1.64645 13.8184C1.84171 14.0137 2.15829 14.0137 2.35355 13.8184L13.3536 2.81842C13.5488 2.62316 13.5488 2.30658 13.3536 2.11132L13.3536 2.35355ZM10.25 7.5C10.25 8.4665 9.4665 9.25 8.5 9.25C8.30883 9.25 8.1248 9.22001 7.95237 9.16427L10.4684 6.64822C10.5241 6.82065 10.5541 7.00469 10.5541 7.19585C10.5541 7.38702 10.5241 7.57105 10.4684 7.74349L10.25 7.5Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" />
              <path d="M10.75 7.5C10.75 7.69534 10.7284 7.88532 10.687 8.06726L13.293 5.46126C13.5188 5.74109 13.7121 6.03478 13.8701 6.33717C14.0433 6.6682 14.0433 7.06624 13.8701 7.39727L13.3536 8.00017C12.1909 9.42724 10.0952 11.25 7.5 11.25C6.97507 11.25 6.46422 11.1776 5.97421 11.0452L7.44975 9.56968C7.61667 9.60613 7.7895 9.625 7.96667 9.625C9.48988 9.625 10.75 8.36488 10.75 7.5Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" />
              <path d="M5.52402 9.45883L3.51796 11.4649C3.34712 11.3494 3.18193 11.2272 3.02329 11.0987C2.81379 10.9285 2.61524 10.7495 2.42914 10.5634L1.91415 9.97073C1.70828 9.72798 1.70828 9.36993 1.91415 9.12718L2.41592 8.53687C3.34712 7.44869 4.84907 6.375 7.03333 6.375C7.2105 6.375 7.38333 6.39387 7.55025 6.43032L5.52402 9.45883Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" />
            </svg>
          ) : (
            <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
              <path d="M7.5 11C4.80285 11 2.52952 9.62184 1.09622 7.50001C2.52952 5.37816 4.80285 4 7.5 4C10.1971 4 12.4705 5.37816 13.9038 7.50001C12.4705 9.62183 10.1971 11 7.5 11ZM7.5 3C4.30786 3 1.65639 4.70638 0.0760002 7.23501C-0.0253338 7.39715 -0.0253334 7.60288 0.0760014 7.76501C1.65639 10.2936 4.30786 12 7.5 12C10.6921 12 13.3436 10.2936 14.924 7.76501C15.0253 7.60288 15.0253 7.39715 14.924 7.23501C13.3436 4.70638 10.6921 3 7.5 3ZM7.5 9.5C8.60457 9.5 9.5 8.60457 9.5 7.5C9.5 6.39543 8.60457 5.5 7.5 5.5C6.39543 5.5 5.5 6.39543 5.5 7.5C5.5 8.60457 6.39543 9.5 7.5 9.5Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" />
            </svg>
          )}
        </button>
      </div>
    );
  }
);
PasswordInput.displayName = 'PasswordInput';
