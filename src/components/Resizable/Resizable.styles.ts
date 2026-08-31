import { cn } from '../../utils/cn';

export const groupBase = 'flex h-full w-full overflow-hidden';

export const panelBase = 'overflow-auto';

/**
 * The handle is a real divider, not a transparent gap. It was
 * `bg-transparent` with a `bg-veil-surface-elevated` grip, which is #FFFFFF
 * under [data-theme="light"] — an invisible seam on a light surface.
 */
export const handleBase =
  'group/handle relative flex shrink-0 items-center justify-center bg-veil-border-strong transition-colors hover:bg-veil-accent focus-visible:outline-none focus-visible:bg-veil-accent focus-visible:ring-[1.5px] focus-visible:ring-veil-accent/70 data-[dragging=true]:bg-veil-accent';

/**
 * 1px of visible seam, but a 9px pointer target — a 1px hit area is close to
 * unusable with a mouse and impossible with a finger.
 */
export const handleHorizontal =
  'w-px cursor-col-resize before:absolute before:inset-y-0 before:-left-1 before:-right-1 before:content-[""]';

export const handleVertical =
  'h-px cursor-row-resize before:absolute before:inset-x-0 before:-top-1 before:-bottom-1 before:content-[""]';

export const handleDotBase =
  // shrink-0: the grip is a flex item inside a 1px-wide handle, so without it
  // the browser squeezes its 3px back down to 1px and the marker vanishes.
  'pointer-events-none relative z-10 shrink-0 rounded-full bg-veil-text-muted transition-colors group-hover/handle:bg-veil-accent-ink group-data-[dragging=true]/handle:bg-veil-accent-ink';

export const handleDotHorizontal = 'h-6 w-[3px]';
export const handleDotVertical = 'h-[3px] w-6';

export function resizableGroupStyles(className?: string): string {
  return cn(groupBase, className);
}

export function resizableHandleStyles({
  orientation,
  className,
}: {
  orientation: 'horizontal' | 'vertical';
  className?: string;
}): string {
  return cn(handleBase, orientation === 'horizontal' ? handleHorizontal : handleVertical, className);
}

export function resizableHandleDotStyles({
  orientation,
  className,
}: {
  orientation: 'horizontal' | 'vertical';
  className?: string;
}): string {
  return cn(
    handleDotBase,
    orientation === 'horizontal' ? handleDotHorizontal : handleDotVertical,
    className
  );
}

/** Kept for backwards compatibility with the previous export name. */
export const resizablePanelStyles = resizableGroupStyles;
