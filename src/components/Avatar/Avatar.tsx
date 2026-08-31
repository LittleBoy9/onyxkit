"use client";
import * as React from 'react';
import { avatarVariants, avatarStatusStyles, type AvatarSize, type AvatarShape, type AvatarStatus } from './Avatar.styles';
import { cn } from '../../utils/cn';
import type { SlotClassNames } from '../../utils/slots';

export type AvatarSlot = 'base' | 'img' | 'fallback' | 'status';

export interface AvatarProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: AvatarSize;
  shape?: AvatarShape;
  src?: string;
  alt?: string;
  name?: string;
  status?: AvatarStatus;
  /** Per-slot class overrides. `base` also merges with `className`. */
  classNames?: SlotClassNames<AvatarSlot>;
}

function getInitials(name: string): string {
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
}

export const Avatar = React.forwardRef<HTMLDivElement, AvatarProps>(
  ({ src, alt, name, status, size = 'md', shape = 'circle', className, classNames, ...props }, ref) => {
    const [imgError, setImgError] = React.useState(false);

    return (
      <div
        ref={ref}
        data-slot="base"
        className={cn(avatarVariants({ size, shape }), classNames?.base, className)}
        {...props}
      >
        {src && !imgError ? (
          <img
            data-slot="img"
            src={src}
            alt={alt || name || 'Avatar'}
            className={cn('h-full w-full object-cover', classNames?.img)}
            onError={() => setImgError(true)}
          />
        ) : (
          <span data-slot="fallback" className={cn('font-medium', classNames?.fallback)}>
            {name ? getInitials(name) : '?'}
          </span>
        )}
        {status && (
          <span data-slot="status" className={cn(avatarStatusStyles({ status, size }), classNames?.status)} aria-hidden="true" />
        )}
      </div>
    );
  }
);

Avatar.displayName = 'Avatar';
