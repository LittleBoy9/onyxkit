import { cva, type VariantProps } from '../../utils/cva';

export const scrollToTopVariants = cva(
  'group fixed z-40 inline-flex items-center justify-center rounded-full border border-onyx-border bg-onyx-surface/90 text-onyx-text-secondary shadow-onyx-overlay backdrop-blur-sm transition-all duration-onyx-slow hover:bg-onyx-surface-elevated hover:text-onyx-text-primary focus-visible:outline-none focus-visible:ring-[1.5px] focus-visible:ring-onyx-accent/70 focus-visible:ring-offset-2 focus-visible:ring-offset-onyx-ink',
  {
    variants: {
      size: {
        sm: 'h-9 w-9',
        md: 'h-11 w-11',
        lg: 'h-14 w-14',
      },
      position: {
        'bottom-right': 'right-[var(--onyx-stt-offset)] bottom-[var(--onyx-stt-offset)]',
        'bottom-left': 'left-[var(--onyx-stt-offset)] bottom-[var(--onyx-stt-offset)]',
        'bottom-center': 'left-1/2 -translate-x-1/2 bottom-[var(--onyx-stt-offset)]',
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

export const ringTrackBase = 'text-onyx-border-strong';
export const ringProgressBase =
  'text-onyx-accent transition-[stroke-dashoffset] duration-150 ease-out';
export const percentBase = 'text-[10px] font-semibold tabular-nums';
