import { cn } from '../../utils/cn';

/**
 * Two overlay modes, because a spotlight and a plain scrim cannot share one.
 *
 * With a target, the dimming comes entirely from the spotlight's ring shadow,
 * so the overlay itself must be fully transparent — it used to paint its own
 * background *and* a backdrop blur across the whole viewport, which meant the
 * element the tour was pointing at sat behind 0.6 black and a 4px blur while
 * the surround got dimmed twice.
 */
export const overlayBase = 'fixed inset-0 z-50 transition-opacity';

/** No target for this step — fall back to an ordinary modal scrim. */
export const overlayScrim = 'bg-veil-overlay backdrop-blur-sm';

export const spotlightBase =
  'absolute z-50 rounded-veil-lg border-2 border-veil-accent/60 shadow-[0_0_0_9999px_var(--veil-overlay-strong)] transition-all duration-300';

/**
 * shadow-veil-overlay is the system's elevation token. This was
 * `shadow-2xl shadow-veil-overlay-heavy`, which mixes a Tailwind geometry with
 * a 0.9-alpha black — a 50px near-opaque smudge around the panel.
 */
export const tooltipBase =
  'absolute z-[60] w-80 rounded-veil-lg border border-veil-border bg-veil-surface-elevated p-4 shadow-veil-overlay';

export const headerBase = 'flex items-center justify-between mb-2';

export const titleBase = 'text-sm font-semibold text-veil-text-primary';

export const descriptionBase = 'text-sm text-veil-text-muted leading-relaxed mb-4';

export const footerBase = 'flex items-center justify-between pt-3 border-t border-veil-border-subtle';

export const stepBase = 'text-xs text-veil-text-muted';

export const navBase = 'flex items-center gap-2';

export const buttonBase =
  'inline-flex items-center justify-center rounded-veil px-3 py-1.5 text-xs font-medium transition-colors';

export const buttonPrimary = 'bg-veil-accent text-veil-accent-ink hover:bg-veil-accent-hover';

export const buttonSecondary = 'border border-veil-border text-veil-text-secondary hover:bg-veil-text-primary/[0.05]';

export function tourOverlayStyles(hasTarget: boolean, className?: string): string {
  return cn(overlayBase, !hasTarget && overlayScrim, className);
}

export function tourSpotlightStyles(className?: string): string {
  return cn(spotlightBase, className);
}

export function tourTooltipStyles(className?: string): string {
  return cn(tooltipBase, className);
}

export function tourHeaderStyles(className?: string): string {
  return cn(headerBase, className);
}

export function tourTitleStyles(className?: string): string {
  return cn(titleBase, className);
}

export function tourDescriptionStyles(className?: string): string {
  return cn(descriptionBase, className);
}

export function tourFooterStyles(className?: string): string {
  return cn(footerBase, className);
}

export function tourStepStyles(className?: string): string {
  return cn(stepBase, className);
}

export function tourNavStyles(className?: string): string {
  return cn(navBase, className);
}

export function tourButtonStyles(variant: 'primary' | 'secondary' = 'secondary', className?: string): string {
  return cn(buttonBase, variant === 'primary' ? buttonPrimary : buttonSecondary, className);
}
