import { cva, type VariantProps } from '../../utils/cva';

export const scrollToTopVariants = cva(
  'group fixed z-40 inline-flex items-center justify-center rounded-full border border-veil-border bg-veil-surface/90 text-veil-text-secondary shadow-veil-overlay backdrop-blur-sm transition-all duration-veil-slow hover:bg-veil-surface-elevated hover:text-veil-text-primary focus-visible:outline-none focus-visible:ring-[1.5px] focus-visible:ring-veil-accent/70 focus-visible:ring-offset-2 focus-visible:ring-offset-veil-ink',
  {
    variants: {
      size: {
        sm: 'h-9 w-9',
        md: 'h-11 w-11',
        lg: 'h-14 w-14',
      },
      position: {
        'bottom-right': 'right-[var(--veil-stt-offset)] bottom-[var(--veil-stt-offset)]',
        'bottom-left': 'left-[var(--veil-stt-offset)] bottom-[var(--veil-stt-offset)]',
        'bottom-center': 'left-1/2 -translate-x-1/2 bottom-[var(--veil-stt-offset)]',
      },
      visible: {
        true: 'scale-100 opacity-100',
        false: 'pointer-events-none translate-y-4 scale-90 opacity-0',
      },
    },
    compoundVariants: [
      // keep the centring transform while hidden
      { position: 'bottom-center', visible: true, class: 'translate-y-0' },
    ],
    defaultVariants: { size: 'md', position: 'bottom-right', visible: false },
  }
);

export type ScrollToTopSize = NonNullable<VariantProps<typeof scrollToTopVariants>['size']>;
export type ScrollToTopPosition = NonNullable<VariantProps<typeof scrollToTopVariants>['position']>;

export const ringTrackBase = 'text-veil-border-strong';
export const ringProgressBase =
  'text-veil-accent transition-[stroke-dashoffset] duration-150 ease-out';
export const percentBase = 'text-[10px] font-semibold tabular-nums';
