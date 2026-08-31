"use client";
import * as React from 'react';
import { copyButtonStyles } from './CopyButton.styles';
import { cn } from '../../utils/cn';
import type { SlotClassNames } from '../../utils/slots';

export type CopyButtonSlot = 'base' | 'icon';

export interface CopyButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  text: string;
  copiedLabel?: string;
  defaultLabel?: string;
  /** Per-slot class overrides. `base` also merges with `className`. */
  classNames?: SlotClassNames<CopyButtonSlot>;
}

export const CopyButton = React.forwardRef<HTMLButtonElement, CopyButtonProps>(
  ({ text, copiedLabel = 'Copied!', defaultLabel = 'Copy', className, classNames, onClick, ...props }, ref) => {
    const [copied, setCopied] = React.useState(false);

    const handleClick = async (e: React.MouseEvent<HTMLButtonElement>) => {
      try {
        await navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } catch {
        // silently fail
      }
      onClick?.(e);
    };

    return (
      <button
        ref={ref}
        type="button"
        data-slot="base"
        className={copyButtonStyles(cn(classNames?.base, className))}
        onClick={(e) => void handleClick(e)}
        {...props}
      >
        {copied ? (
          <>
            <svg width="15" height="15" viewBox="0 0 15 15" fill="none" data-slot="icon" className={cn('h-3.5 w-3.5 text-onyx-success', classNames?.icon)}>
              <path d="M11.4669 3.72684C11.7558 3.91574 11.8362 4.30308 11.6473 4.59198L7.39739 11.092C7.29719 11.2452 7.13718 11.3467 6.95817 11.3697C6.77916 11.3927 6.59877 11.3346 6.46967 11.2124L3.96967 8.8791C3.67678 8.60624 3.67678 8.16051 3.94966 7.86762C4.22254 7.57473 4.66827 7.57473 4.96116 7.84761L6.81254 9.56519L10.4021 3.90792C10.591 3.61902 10.9783 3.53856 11.2672 3.72746L11.4669 3.72684Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" />
            </svg>
            {copiedLabel}
          </>
        ) : (
          <>
            <svg width="15" height="15" viewBox="0 0 15 15" fill="none" data-slot="icon" className={cn('h-3.5 w-3.5', classNames?.icon)}>
              <path d="M1 9.50006C1 10.3285 1.67157 11.0001 2.5 11.0001H4L4 10.0001H2.5C2.22386 10.0001 2 9.7762 2 9.50006L2 2.50006C2 2.22392 2.22386 2.00006 2.5 2.00006L9.5 2.00006C9.77614 2.00006 10 2.22392 10 2.50006V4.00002H5.5C4.67158 4.00002 4 4.67159 4 5.50002V12.5C4 13.3284 4.67158 14 5.5 14H12.5C13.3284 14 14 13.3284 14 12.5V5.50002C14 4.67159 13.3284 4.00002 12.5 4.00002H11V2.50006C11 1.67163 10.3284 1.00006 9.5 1.00006H2.5C1.67157 1.00006 1 1.67163 1 2.50006V9.50006ZM5 5.50002C5 5.22388 5.22386 5.00002 5.5 5.00002H12.5C12.7761 5.00002 13 5.22388 13 5.50002V12.5C13 12.7762 12.7761 13 12.5 13H5.5C5.22386 13 5 12.7762 5 12.5V5.50002Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" />
            </svg>
            {defaultLabel}
          </>
        )}
      </button>
    );
  }
);
CopyButton.displayName = 'CopyButton';
