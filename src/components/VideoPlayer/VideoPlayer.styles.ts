import { cn } from '../../utils/cn';

export const playerBase =
  'group/player relative isolate overflow-hidden rounded-veil-lg border border-veil-border bg-black text-veil-text-primary focus-visible:outline-none focus-visible:ring-[1.5px] focus-visible:ring-veil-accent/70 focus-visible:ring-offset-2 focus-visible:ring-offset-veil-ink';

export const videoBase = 'block h-full w-full bg-black';

export const posterBase = 'absolute inset-0 h-full w-full object-cover';

/** Gradient scrim so white controls stay legible over a bright frame. */
export const scrimBase =
  'pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/80 via-black/35 to-transparent transition-opacity duration-veil-base';

export const controlsBase =
  'absolute inset-x-0 bottom-0 flex flex-col gap-1.5 px-3 pb-2.5 pt-1 transition-all duration-veil-base';

export const controlsHiddenBase = 'pointer-events-none translate-y-2 opacity-0';

export const controlRowBase = 'flex items-center gap-1.5';

export const controlButtonBase =
  'inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-veil text-white/85 transition-colors hover:bg-white/15 hover:text-white focus-visible:outline-none focus-visible:ring-[1.5px] focus-visible:ring-veil-accent/80 disabled:pointer-events-none disabled:opacity-40 [&_svg]:h-[18px] [&_svg]:w-[18px]';

export const bigPlayBase =
  'absolute left-1/2 top-1/2 z-10 inline-flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-veil-accent text-veil-accent-ink shadow-veil-overlay transition-all duration-veil-base hover:scale-105 focus-visible:outline-none focus-visible:ring-[1.5px] focus-visible:ring-veil-accent/80 focus-visible:ring-offset-2 focus-visible:ring-offset-black [&_svg]:h-7 [&_svg]:w-7';

/* ─── seek bar ─── */

export const seekBase = 'group/seek relative flex h-4 w-full cursor-pointer items-center';
export const seekTrackBase = 'relative h-1 w-full overflow-hidden rounded-full bg-white/25';
export const seekBufferedBase = 'absolute inset-y-0 left-0 bg-white/30';
export const seekProgressBase = 'absolute inset-y-0 left-0 bg-veil-accent';

export const seekThumbBase =
  'absolute top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-veil-accent opacity-0 shadow transition-opacity group-hover/seek:opacity-100';

/** The real input sits invisible over the track so drag and keyboard both work. */
export const seekInputBase =
  'absolute inset-0 h-full w-full cursor-pointer appearance-none bg-transparent opacity-0';

export const timeBase = 'shrink-0 px-1 text-[12px] tabular-nums text-white/80';

/* ─── volume ─── */

export const volumeWrapBase = 'flex items-center';
export const volumeSliderBase =
  'h-1 w-0 cursor-pointer appearance-none rounded-full bg-white/25 opacity-0 transition-all duration-veil-base group-hover/volume:ml-1.5 group-hover/volume:w-16 group-hover/volume:opacity-100 focus:ml-1.5 focus:w-16 focus:opacity-100 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white';

/* ─── menus ─── */

export const menuBase =
  'absolute bottom-full right-0 mb-2 min-w-[7rem] overflow-hidden rounded-veil border border-veil-border bg-veil-surface-elevated p-1 shadow-veil-overlay';

export const menuItemBase =
  'flex w-full items-center justify-between gap-3 rounded-veil px-2.5 py-1.5 text-left text-[13px] text-veil-text-secondary transition-colors hover:bg-veil-accent/15 hover:text-veil-text-primary data-[active=true]:font-medium data-[active=true]:text-veil-text-primary';

export const spinnerOverlayBase =
  'pointer-events-none absolute inset-0 z-10 flex items-center justify-center';

export const errorOverlayBase =
  'absolute inset-0 z-20 flex flex-col items-center justify-center gap-2 bg-veil-ink/90 p-6 text-center';

export function videoPlayerStyles(className?: string): string {
  return cn(playerBase, className);
}
