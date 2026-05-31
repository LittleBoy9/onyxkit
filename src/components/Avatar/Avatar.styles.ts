import { cva, type VariantProps } from 'class-variance-authority';

export const avatarVariants = cva(
  'relative inline-flex items-center justify-center overflow-hidden bg-veil-surface-elevated border border-veil-border-strong font-medium text-veil-text-secondary select-none',
  {
    variants: {
      size: {
        sm: 'h-8 w-8 text-xs',
        md: 'h-10 w-10 text-sm',
        lg: 'h-14 w-14 text-base',
        xl: 'h-20 w-20 text-xl',
      },
      shape: {
        circle: 'rounded-full',
        square: 'rounded-veil',
      },
    },
    defaultVariants: {
      size: 'md',
      shape: 'circle',
    },
  }
);

export type AvatarSize = VariantProps<typeof avatarVariants>['size'];
export type AvatarShape = VariantProps<typeof avatarVariants>['shape'];

export type AvatarStatus = 'online' | 'offline' | 'away' | 'busy';

const statusBase = 'absolute block rounded-full ring-2 ring-veil-ink';

const statusSizes: Record<string, string> = {
  sm: 'h-2 w-2',
  md: 'h-2.5 w-2.5',
  lg: 'h-3 w-3',
  xl: 'h-3.5 w-3.5',
};

const statusPositions: Record<string, string> = {
  sm: 'bottom-0 right-0',
  md: 'bottom-0 right-0',
  lg: 'bottom-0.5 right-0.5',
  xl: 'bottom-0.5 right-0.5',
};

const statusColors: Record<AvatarStatus, string> = {
  online: 'bg-veil-success',
  offline: 'bg-veil-surface-elevated',
  away: 'bg-veil-warning',
  busy: 'bg-veil-danger',
};

export interface AvatarStatusStyleProps {
  status: AvatarStatus;
  size?: AvatarSize;
  className?: string;
}

export function avatarStatusStyles({ status, size = 'md', className }: AvatarStatusStyleProps): string {
  return [statusBase, statusSizes[size ?? 'md'], statusPositions[size ?? 'md'], statusColors[status], className].filter(Boolean).join(' ');
}
