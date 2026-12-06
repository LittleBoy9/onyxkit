/**
 * onyxkit Theme System
 *
 * Customize the library's visual appearance by overriding design tokens.
 * All properties are optional — only specify what you want to change.
 *
 * Every colour accepts ANY CSS colour format — hex, `rgb()`, `hsl()`,
 * `oklch()`, or a named colour. Opacity modifiers inside the library
 * (`bg-onyx-accent/10`) keep working whichever you pick.
 *
 * @example
 * ```tsx
 * <ThemeProvider theme={{
 *   colors: { accent: '#2FA084', accentSecondary: '#4A4466', danger: '#ef4444' },
 *   radius: { base: '8px', lg: '14px' }
 * }}>
 *   <App />
 * </ThemeProvider>
 * ```
 */

export interface OnyxColors {
  /** Page background — any CSS colour */
  ink?: string;
  /** Card/surface background — any CSS colour. */
  surface?: string;
  /** Elevated surface (cards on hover, modals) — any CSS colour. Alias of `surface2`. */
  surfaceElevated?: string;
  /** Surface ladder step 2 — any CSS colour. */
  surface2?: string;
  /** Surface ladder step 3 (highest elevation) — any CSS colour. */
  surface3?: string;

  /** Primary text — any CSS colour. */
  textPrimary?: string;
  /** Secondary text — any CSS colour. */
  textSecondary?: string;
  /** Muted/tertiary text — any CSS colour. */
  textMuted?: string;
  /** Placeholder text — any CSS colour. */
  textPlaceholder?: string;

  /** Primary accent — buttons, links, focus rings, e.g. `'#2FA084'` */
  accent?: string;
  /**
   * Secondary accent — selected states, highlights, e.g. `'#4A4466'`.
   * Defaults to a lighter tint derived from `accent`.
   */
  accentSecondary?: string;
  /** Text on accent background — any CSS colour. */
  accentInk?: string;

  /** Danger/error — any CSS colour */
  danger?: string;
  /** Success — any CSS colour */
  success?: string;
  /** Warning — any CSS colour */
  warning?: string;
  /** Info — any CSS colour */
  info?: string;

  /** Default border — any CSS colour */
  border?: string;
  /** Stronger border — any CSS colour */
  borderStrong?: string;
  /** Subtle border — any CSS colour */
  borderSubtle?: string;
  /** Focus ring border — any CSS colour */
  borderFocus?: string;

  /** Focus ring shadow — any CSS colour */
  ring?: string;
  /** Modal backdrop — any CSS colour */
  overlay?: string;
  /** Strong overlay — any CSS colour */
  overlayStrong?: string;
  /** Heavy overlay (drawers) — any CSS colour */
  overlayHeavy?: string;
}

export interface OnyxRadius {
  /** Base radius for buttons, inputs, badges — e.g. `'6px'` */
  base?: string;
  /** Large radius for cards, dialogs, modals — e.g. `'10px'` */
  lg?: string;
}

export interface OnyxTransitions {
  /** Fast interactions — e.g. `'100ms'` */
  fast?: string;
  /** Base interactions — e.g. `'150ms'` */
  base?: string;
  /** Slow interactions — e.g. `'250ms'` */
  slow?: string;
}

export interface OnyxThemeConfig {
  /**
   * Which ground the theme sits on. Decides whether the derived accent
   * hover/active states lighten or darken, and sets `color-scheme` so native
   * controls inside the provider render against the right background.
   */
  mode?: 'dark' | 'light';
  /** Color tokens */
  colors?: OnyxColors;
  /** Border radius tokens */
  radius?: OnyxRadius;
  /** Transition duration tokens */
  transitions?: OnyxTransitions;
}

/** Resolved theme with all values guaranteed */
export interface ResolvedOnyxTheme {
  mode: 'dark' | 'light';
  colors: Required<OnyxColors>;
  radius: Required<OnyxRadius>;
  transitions: Required<OnyxTransitions>;
}
