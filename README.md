# onyxkit

[![npm](https://img.shields.io/npm/v/onyxkit.svg)](https://www.npmjs.com/package/onyxkit)
[![license](https://img.shields.io/npm/l/onyxkit.svg)](./LICENSE)

A lightweight React component library built on Tailwind CSS, with **no CSS-in-JS
and no runtime style generation** — every style is a static Tailwind class string.

### 🔗 [Live docs & demos — onyxkit.vercel.app](https://onyxkit.vercel.app)

**72 components** · dark-first with light mode · fully typed · tree-shakeable ·
works in React Server Components.

## Philosophy

- **Zero runtime styling.** No CSS-in-JS engine, no style injection at render.
  Classes are composed once with `cn()` (`clsx` + `tailwind-merge`).
- **Style anything.** Components expose a typed `classNames` map and
  `data-slot` attributes, so you can restyle *any* internal element — not just
  the root.
- **Themeable by tokens.** Every colour, radius and duration is a `--onyx-*`
  CSS variable, overridable in CSS or at runtime via `<ThemeProvider>`.
- **Bring your own Tailwind.** React, React DOM and Tailwind are peer
  dependencies.

## Install

```bash
npm install onyxkit
```

`react`, `react-dom` and `tailwindcss` are peer dependencies you almost
certainly already have. `clsx` and `tailwind-merge` come along automatically —
they are imported at runtime and left external in the bundle, so they are real
dependencies rather than something for you to install by hand.

Add the onyxkit preset to your Tailwind config, and point `content` at the
library so Tailwind finds the classes the components use:

```js
// tailwind.config.js
import onyxkit from 'onyxkit/tailwind-preset';

/** @type {import('tailwindcss').Config} */
export default {
  presets: [onyxkit],
  content: [
    './src/**/*.{ts,tsx}',
    './node_modules/onyxkit/dist/**/*.js',
  ],
};
```

You need both. The preset defines the `onyx-*` theme values (`bg-onyx-surface`,
`rounded-onyx-lg`, `shadow-onyx-overlay`, …), and the `content` glob is what
makes Tailwind scan onyxkit's files for them. With `content` alone, Tailwind
finds the class names but has nothing to map them to, so the components render
unstyled. In a CommonJS config, use
`presets: [require('onyxkit/tailwind-preset')]`.

Import the design tokens once, at your app entry:

```ts
import 'onyxkit/styles';
```

### Requirements

| | |
|---|---|
| React | 18 or 19 |
| Tailwind CSS | 3 |
| Browsers | Any with [`color-mix()`](https://caniuse.com/mdn-css_types_color_color-mix) — Chrome/Edge 111+, Safari 16.2+, Firefox 113+ |

Every colour token is read through `color-mix()`, which is what makes opacity
modifiers like `bg-onyx-accent/10` work on any colour format. In a browser
without it, colours will not resolve.

## Usage

```tsx
import { Button, Card, CardHeader, CardContent, Input, Badge } from 'onyxkit';

export default function App() {
  return (
    <>
      <Button variant="destructive" size="lg">Delete</Button>

      <Card>
        <CardHeader>Project settings</CardHeader>
        <CardContent>
          <Input placeholder="you@example.com" />
        </CardContent>
      </Card>

      <Badge variant="success">Live</Badge>
    </>
  );
}
```

### Server Components

Every interactive component ships with a `"use client"` directive already
applied, so you can import them straight into a Next.js App Router server
component without wrapping them yourself. Purely presentational components carry
no directive, so they stay on the server.

## Styling internal parts

Most components accept a `classNames` map keyed by slot. Each slot also carries
a `data-slot` attribute, so you can target it from plain CSS too.

```tsx
<Button
  startContent={<PlusIcon />}
  classNames={{
    base: 'rounded-full',
    startContent: 'text-onyx-accent',
  }}
>
  New project
</Button>
```

```css
/* or globally, without touching the markup */
[data-slot='startContent'] { opacity: 0.7; }
```

Multi-part components export their slot union (`ButtonSlot`, `DialogSlot`, …),
so the map is autocompleted and typo-checked. Single-element components such as
`Kbd` and `Typography` have no slots — `className` is already their whole API.

## Theming

Every token is a `--onyx-*` CSS variable holding a plain CSS colour — hex,
`rgb()`, `hsl()`, `oklch()`, a named colour, whatever you prefer. Tailwind reads
them through `color-mix()`, so opacity modifiers such as `bg-onyx-accent/10`
work regardless of the format you choose.

Override them in CSS:

```css
:root {
  --onyx-accent: oklch(62% 0.2 285);
  --onyx-radius: 8px;
}
```

…or at runtime for a subtree:

```tsx
import { ThemeProvider, createTheme } from 'onyxkit';

const theme = createTheme({
  colors: { accent: '#2FA084', danger: '#ef4444' },
  radius: { base: '8px', lg: '14px' },
});

<ThemeProvider theme={theme}>
  <App />
</ThemeProvider>;
```

Hover/active states, the focus ring and `--onyx-accent-secondary` (a lighter
tint used by selected/highlighted states) are derived from `--onyx-accent`, so
one override recolours them all. Set `--onyx-accent-secondary` (or
`colors.accentSecondary`) yourself to decouple it.

**Light mode** ships built in — set `data-theme="light"` on `<html>` or any
ancestor. The neutrals flip; your accent carries across both modes.

## Dialog

`Dialog` is controlled (`open` + `onClose`). It traps focus, closes on Escape or
an overlay click, returns focus to the trigger, and is labelled by its
`DialogTitle` and described by its `DialogDescription` automatically. With no
title, pass `aria-label`.

It portals to `document.body` by default. To render it inside a scoped subtree
instead — an embedded demo, a shadow root, or inside a `ThemeProvider` so it
picks up the provider's tokens — pass `container`:

```tsx
const [host, setHost] = React.useState<HTMLElement | null>(null);

<div ref={setHost} className="themed-area">
  <Dialog open={open} onClose={() => setOpen(false)} container={host}>
    <DialogHeader>
      <DialogTitle>Delete this project?</DialogTitle>
      <DialogDescription>This can’t be undone.</DialogDescription>
    </DialogHeader>
  </Dialog>
</div>;
```

A `container` of `null` or `undefined` falls back to `document.body`, and
nothing is portalled during server rendering. The overlay and panel stay
`position: fixed`, so they still cover the viewport; give the container a
containing block (`transform: translateZ(0)` or `contain: layout`) to confine
them to it.

The panel keeps a 1rem gutter on small screens and scrolls internally when its
content is taller than the screen. Because it is a scroll container, popups that
render in place rather than in a portal (`Combobox`, `DropdownMenu`,
`DatePicker`, `SearchInput`, `HoverCard`) are clipped at its edges; for a short
dialog that needs them to overflow, opt out with
`classNames={{ content: 'overflow-visible max-h-[none]' }}`.

## Components

73 documented pages across seven categories — Foundation (13), Forms (19),
Feedback (6), Navigation (6), Overlay (10), Data Display (15) and Advanced (4).

**[Browse every component with live examples, copyable code and a full API
reference →](https://onyxkit.vercel.app)**

To run the docs site locally:

```bash
npm install
npm run build                      # the playground consumes dist/
npm install --prefix playground
npm run dev --prefix playground    # http://localhost:5173
```

## Development

```bash
npm run lint         # ESLint (flat config, type-aware on src/)
npm run typecheck    # tsc --noEmit
npm test             # Vitest + Testing Library
npm run build        # Rollup → dist/{esm,cjs,types,styles}
```

> The playground imports the **built** library through a symlink, so run
> `npm run build` after changing anything under `src/` before checking the
> docs site.

## License

MIT © [Sounak Das](https://github.com/LittleBoy9)
