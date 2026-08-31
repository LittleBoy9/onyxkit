# veil-uikit

A lightweight React component library built on Tailwind CSS, with **no CSS-in-JS
and no runtime style generation** — every style is a static Tailwind class string.

**72 components** · dark-first with light mode · fully typed · tree-shakeable.

## Philosophy

- **Zero runtime styling.** No CSS-in-JS engine, no style injection at render.
  Classes are composed once with `cn()` (`clsx` + `tailwind-merge`).
- **Style anything.** Components expose a typed `classNames` map and
  `data-slot` attributes, so you can restyle *any* internal element — not just
  the root.
- **Themeable by tokens.** Every colour, radius and duration is a `--veil-*`
  CSS variable, overridable in CSS or at runtime via `<ThemeProvider>`.
- **Bring your own Tailwind.** React, React DOM and Tailwind are peer
  dependencies.

## Install

```bash
npm install veil-uikit
```

`react`, `react-dom` and `tailwindcss` are peer dependencies you almost
certainly already have. `clsx` and `tailwind-merge` come along automatically —
they are imported at runtime and left external in the bundle, so they are real
dependencies rather than something for you to install by hand.

Point Tailwind at the library so it generates the classes the components use:

```js
// tailwind.config.js
export default {
  content: [
    './src/**/*.{ts,tsx}',
    './node_modules/veil-ui/dist/**/*.js',
  ],
};
```

Import the design tokens once, at your app entry:

```ts
import 'veil-uikit/styles';
```

## Usage

```tsx
import { Button, Card, CardHeader, CardContent, Input, Badge } from 'veil-uikit';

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

## Styling internal parts

Most components accept a `classNames` map keyed by slot. Each slot also carries
a `data-slot` attribute, so you can target it from plain CSS too.

```tsx
<Button
  startContent={<PlusIcon />}
  classNames={{
    base: 'rounded-full',
    startContent: 'text-veil-accent',
  }}
>
  New project
</Button>
```

```css
/* or globally, without touching the markup */
[data-slot='startContent'] { opacity: 0.7; }
```

Slot unions are exported for every component (`ButtonSlot`, `DialogSlot`, …), so
the map is autocompleted and typo-checked.

## Theming

Every token is a `--veil-*` CSS variable holding a plain CSS colour — hex,
`rgb()`, `hsl()`, `oklch()`, a named colour, whatever you prefer. Tailwind reads
them through `color-mix()`, so opacity modifiers such as `bg-veil-accent/10`
work regardless of the format you choose.

Override them in CSS:

```css
:root {
  --veil-accent: oklch(62% 0.2 285);
  --veil-radius: 8px;
}
```

…or at runtime for a subtree:

```tsx
import { ThemeProvider, createTheme } from 'veil-uikit';

const theme = createTheme({
  colors: { accent: '#2FA084', danger: '#ef4444' },
  radius: { base: '8px', lg: '14px' },
});

<ThemeProvider theme={theme}>
  <App />
</ThemeProvider>;
```

**Light mode** ships built in — set `data-theme="light"` on `<html>` or any
ancestor. The neutrals flip; your accent carries across both modes.

## Components

71 documented pages across seven categories — Foundation (12), Forms (19),
Feedback (6), Navigation (6), Overlay (10), Data Display (14) and Advanced (4).

Run the docs site locally to browse every component with live examples,
copyable code and a full API reference:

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

MIT
