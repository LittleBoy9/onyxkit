import { cva, type VariantProps } from '../../utils/cva';

export const carouselViewportVariants = cva(
  'relative overflow-hidden rounded-onyx-lg',
  {
    variants: {
      /*
       * `touch-pan-y` lets a vertical drag scroll the page while a horizontal
       * one is claimed by the carousel — without it a swipe on a phone either
       * moves the slide or scrolls, depending on which the browser guesses.
       */
      swipeable: {
        true: 'cursor-grab touch-pan-y select-none active:cursor-grabbing',
        false: '',
      },
    },
    defaultVariants: { swipeable: false },
  }
);

export const carouselTrackVariants = cva('', {
  variants: {
    transition: {
      // Slide: one flex row shifted by translateX.
      slide: 'flex transition-transform duration-onyx-slow ease-out',
      // Fade: every slide stacked in a single grid cell, cross-faded.
      fade: 'grid',
    },
  },
  defaultVariants: { transition: 'slide' },
});

export const carouselSlideVariants = cva('min-w-0', {
  variants: {
    transition: {
      slide: 'shrink-0 grow-0 basis-full',
      fade: 'col-start-1 row-start-1 transition-opacity duration-onyx-slow ease-out',
    },
    active: { true: '', false: '' },
  },
  compoundVariants: [
    { transition: 'fade', active: true, class: 'opacity-100' },
    // Hidden slides must not swallow clicks or take Tab focus.
    { transition: 'fade', active: false, class: 'pointer-events-none opacity-0' },
  ],
  defaultVariants: { transition: 'slide', active: false },
});

/**
 * The control cluster. Overlaid it spans the viewport and passes clicks
 * through, so only the buttons themselves are hit targets.
 */
export const carouselControlsVariants = cva('', {
  variants: {
    placement: {
      overlay: 'pointer-events-none absolute inset-0',
      below: 'mt-4 flex items-center justify-center gap-2',
    },
  },
  defaultVariants: { placement: 'overlay' },
});

export const carouselButtonVariants = cva(
  'inline-flex items-center justify-center rounded-full border transition-colors focus-visible:outline-none focus-visible:ring-[1.5px] focus-visible:ring-onyx-accent/70 disabled:pointer-events-none disabled:opacity-40',
  {
    variants: {
      placement: {
        /*
         * Overlaid arrows sit on top of arbitrary slide content, so they carry
         * their own translucent surface + blur rather than trusting whatever is
         * behind them. Surface tokens keep that legible in both themes.
         */
        overlay:
          'pointer-events-auto absolute top-1/2 h-9 w-9 -translate-y-1/2 border-onyx-border-strong bg-onyx-surface/80 text-onyx-text-primary shadow-onyx-overlay backdrop-blur-sm hover:bg-onyx-surface',
        below:
          'h-8 w-8 border-onyx-border-strong bg-onyx-surface text-onyx-text-secondary hover:bg-onyx-text-primary/[0.05] hover:text-onyx-text-primary',
      },
      side: { prev: '', next: '' },
    },
    compoundVariants: [
      { placement: 'overlay', side: 'prev', class: 'left-3' },
      { placement: 'overlay', side: 'next', class: 'right-3' },
    ],
    defaultVariants: { placement: 'overlay', side: 'prev' },
  }
);

export const carouselDotsVariants = cva('flex items-center gap-1.5', {
  variants: {
    placement: {
      overlay:
        'pointer-events-auto absolute inset-x-0 bottom-3 mx-auto w-fit rounded-onyx-full border border-onyx-border bg-onyx-surface/80 px-2.5 py-1.5 shadow-onyx-surface backdrop-blur-sm',
      below: '',
    },
  },
  defaultVariants: { placement: 'overlay' },
});

export const carouselDotVariants = cva(
  'h-1.5 rounded-full transition-all duration-onyx-base focus-visible:outline-none focus-visible:ring-[1.5px] focus-visible:ring-onyx-accent/70',
  {
    variants: {
      // Inactive dots were #FFFFFF in light mode — only the active dot showed.
      active: {
        true: 'w-4 bg-onyx-accent',
        false: 'w-1.5 bg-onyx-text-muted/35 hover:bg-onyx-text-muted/60',
      },
    },
    defaultVariants: { active: false },
  }
);

export type CarouselPlacement = NonNullable<
  VariantProps<typeof carouselControlsVariants>['placement']
>;
export type CarouselTransition = NonNullable<
  VariantProps<typeof carouselTrackVariants>['transition']
>;
