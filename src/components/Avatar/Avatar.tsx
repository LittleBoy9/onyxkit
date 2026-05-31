import * as React from 'react';
import { avatarVariants, avatarStatusStyles, type AvatarSize, type AvatarShape, type AvatarStatus } from './Avatar.styles';

export interface AvatarProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: AvatarSize;
  shape?: AvatarShape;
  src?: string;
  alt?: string;
  name?: string;
  status?: AvatarStatus;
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
  ({ src, alt, name, status, size = 'md', shape = 'circle', className, ...props }, ref) => {
    const [imgError, setImgError] = React.useState(false);

    return (
      <div ref={ref} className={avatarVariants({ size, shape, className })} {...props}>
        {src && !imgError ? (
          <img
            src={src}
            alt={alt || name || 'Avatar'}
            className="h-full w-full object-cover"
            onError={() => setImgError(true)}
          />
        ) : (
          <span className="font-medium">{name ? getInitials(name) : '?'}</span>
        )}
        {status && <span className={avatarStatusStyles({ status, size })} aria-hidden="true" />}
      </div>
    );
  }
);

Avatar.displayName = 'Avatar';
