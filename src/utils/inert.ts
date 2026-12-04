import { version } from 'react';

/**
 * React 19 knows `inert` as a boolean prop; React 18 doesn't, and only renders
 * an unknown attribute when it gets a string. The old `inert: ''` workaround
 * therefore *removes* inertness on React 19, where an empty string is false —
 * collapsed panels stayed focusable.
 */
const BOOLEAN_INERT = parseInt(version, 10) >= 19;

/**
 * Props that make an element inert (no focus, no clicks, hidden from assistive
 * tech) on both React 18 and 19. Spread onto the element:
 * `<div {...inertProps(!isOpen)} />`.
 */
export function inertProps(isInert: boolean): { inert?: boolean } {
  if (!isInert) return {};
  // Typed as boolean so it type-checks against React 19's types; on React 18
  // the runtime value must be the string form.
  return (BOOLEAN_INERT ? { inert: true } : { inert: '' }) as { inert?: boolean };
}
